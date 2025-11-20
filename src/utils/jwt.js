import jwt from 'jsonwebtoken';
import { env } from './env.js';
import { ONE_DAY } from '../constants/index.js';

// Basit Token Oluşturma
export const createToken = (payload) => {
  return jwt.sign(payload, env('JWT_SECRET'), { expiresIn: '24h' });
};

// Oturum (Session) Nesnesi Oluşturma
// ARTIK PAYLOAD ALIYOR (userId, email vs.)
export const createSession = (payload = {}) => {
  const accessToken = jwt.sign(payload, env('JWT_SECRET'), { expiresIn: '15m' }); 
  const refreshToken = jwt.sign(payload, env('JWT_SECRET'), { expiresIn: '30d' });

  return {
    accessToken,
    refreshToken,
    accessTokenValidUntil: new Date(Date.now() + 15 * 60 * 1000),
    refreshTokenValidUntil: new Date(Date.now() + ONE_DAY * 30),
  };
};

export const setupSession = (res, session) => {
  res.cookie('refreshToken', session.refreshToken, {
    httpOnly: true,
    expires: session.refreshTokenValidUntil,
  });
  
  res.cookie('sessionId', session._id, {
    httpOnly: true,
    expires: session.refreshTokenValidUntil,
  });
};

export const verifyToken = (token) => {
  try {
    return jwt.verify(token, env('JWT_SECRET'));
  } catch (err) {
    throw new Error('Invalid token');
  }
};