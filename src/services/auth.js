import bcrypt from 'bcrypt';
import { randomBytes } from 'crypto';
import createHttpError from 'http-errors';
import { validateCode, getFullNameFromGoogleTokenPayload } from '../utils/googleOAuth2.js';
import { createSession } from '../utils/jwt.js';
import { UsersCollection, SessionsCollection } from '../db/collections.js';

export const loginOrSignupWithGoogle = async (code) => {
  const loginTicket = await validateCode(code);
  const payload = loginTicket.getPayload();
  if (!payload) throw createHttpError(401);

  let user = await UsersCollection.findOne({ email: payload.email });
  
  if (!user) {
    const password = await bcrypt.hash(randomBytes(10).toString('hex'), 10);
    user = await UsersCollection.create({
      email: payload.email,
      name: getFullNameFromGoogleTokenPayload(payload),
      password,
      role: 'parent',
    });
  }

  // GÜNCELLEME: Kullanıcı bilgilerini session/token içine ekliyoruz
  const newSession = createSession({
    userId: user._id,
    email: user.email,
    role: user.role
  });
  
  return await SessionsCollection.create({
    userId: user._id,
    ...newSession,
  });
};

export const logout = async (sessionId) => {
  await SessionsCollection.deleteOne({ _id: sessionId });
};

export const refreshUserSession = async ({ sessionId, refreshToken }) => {
  const session = await SessionsCollection.findOne({
    _id: sessionId,
    refreshToken,
  });

  if (!session) {
    throw createHttpError(401, 'Session not found');
  }

  const isSessionTokenExpired = new Date() > new Date(session.refreshTokenValidUntil);

  if (isSessionTokenExpired) {
    throw createHttpError(401, 'Session token expired');
  }

  await SessionsCollection.deleteOne({ _id: sessionId });

  // GÜNCELLEME: Yenilerken de kullanıcı ID'sini koruyoruz
  const newSession = createSession({ userId: session.userId });

  return await SessionsCollection.create({
    userId: session.userId,
    ...newSession,
  });
};