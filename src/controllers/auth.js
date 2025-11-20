import { generateAuthUrl } from '../utils/googleOAuth2.js';
import * as authService from '../services/auth.js';
import { setupSession } from '../utils/jwt.js';
import createHttpError from 'http-errors';

// 1. Google giriş linkini istemciye gönderir
export const getGoogleOAuthUrlController = async (req, res) => {
  const url = generateAuthUrl();
  
  res.json({
    status: 200,
    message: 'Successfully retrieved Google OAuth URL',
    data: { url } 
  });
};

// 2. Google'dan gelen kod ile giriş yapar
export const loginWithGoogleController = async (req, res) => {
  const { code } = req.body;
  
  // Servis katmanında giriş/kayıt işlemini yap
  const session = await authService.loginOrSignupWithGoogle(code);
  
  // Çerezleri (cookies) tarayıcıya yaz
  setupSession(res, session);
  
  res.json({
    status: 200,
    message: 'Successfully logged in via Google OAuth!',
    data: { accessToken: session.accessToken },
  });
};

// 3. Çıkış Yapma (Logout)
export const logoutController = async (req, res) => {
  if (req.cookies.sessionId) {
    await authService.logout(req.cookies.sessionId);
  }

  // Çerezleri temizle
  res.clearCookie('sessionId');
  res.clearCookie('refreshToken');

  res.status(204).send();
};

// 4. Token Yenileme (Refresh)
export const refreshController = async (req, res) => {
  const { sessionId, refreshToken } = req.cookies;

  if (!sessionId || !refreshToken) {
    throw createHttpError(401, 'Session not found');
  }

  const session = await authService.refreshUserSession({
    sessionId,
    refreshToken,
  });

  setupSession(res, session);

  res.json({
    status: 200,
    message: 'Successfully refreshed session!',
    data: { accessToken: session.accessToken },
  });
};