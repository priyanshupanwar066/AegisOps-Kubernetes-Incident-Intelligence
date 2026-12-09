
import jwt from 'jsonwebtoken';

const getJwtSecret = (): jwt.Secret => process.env.JWT_SECRET || 'cartix_secret_key';

export const createAccessToken = (payload: object) => {
  const secret = getJwtSecret();
  const expiresIn = process.env.JWT_EXPIRES_IN || '15m';
  return jwt.sign(payload, secret, { expiresIn } as jwt.SignOptions);
};

export const createRefreshToken = (payload: object) => {
  const secret = getJwtSecret();
  const expiresIn = process.env.REFRESH_TOKEN_EXPIRES_IN || '7d';
  return jwt.sign(payload, secret, { expiresIn } as jwt.SignOptions);
};
