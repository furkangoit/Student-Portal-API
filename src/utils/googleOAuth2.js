import { OAuth2Client } from 'google-auth-library';
import createHttpError from 'http-errors';
import { env } from './env.js';

// Google Client Ayarları
const googleOAuthClient = new OAuth2Client({
  clientId: env('GOOGLE_CLIENT_ID'),
  clientSecret: env('GOOGLE_CLIENT_SECRET'),
  redirectUri: env('GOOGLE_REDIRECT_URI', 'http://localhost:3000/auth/confirm-google-auth'),
});

// Google Giriş URL'ini Üretir
export const generateAuthUrl = () =>
  googleOAuthClient.generateAuthUrl({
    scope: [
      'https://www.googleapis.com/auth/userinfo.email',
      'https://www.googleapis.com/auth/userinfo.profile',
    ],
  });

// Google'dan Gelen Kodu Doğrular
export const validateCode = async (code) => {
  const response = await googleOAuthClient.getToken(code);
  if (!response.tokens.id_token) throw createHttpError(401, 'Unauthorized');

  const ticket = await googleOAuthClient.verifyIdToken({
    idToken: response.tokens.id_token,
  });
  return ticket;
};

// Token'dan Kullanıcı Adını Çıkarır
export const getFullNameFromGoogleTokenPayload = (payload) =>
  `${payload.given_name || ''} ${payload.family_name || ''}`.trim() || 'Guest';