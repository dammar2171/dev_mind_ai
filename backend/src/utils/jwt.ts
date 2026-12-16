import jwt, { JwtPayload, Secret, SignOptions } from 'jsonwebtoken';
import config from '../config/config.js';

export interface CustomJwtPayload extends JwtPayload {
  userId: string;
  role: 'user' | 'admin';
}

const JWT_SECRET: Secret = config.jwt_secret;

export function generateToken(
  payload: Omit<CustomJwtPayload, keyof JwtPayload>,
  expiresIn: SignOptions['expiresIn'] = '1h'
): string {
  return jwt.sign(payload, JWT_SECRET, {
    expiresIn,
    algorithm: 'HS256',
  });
}


export function verifyToken(token: string): CustomJwtPayload {
  const decoded = jwt.verify(token, JWT_SECRET);

  // jwt.verify can return a string or JwtPayload; narrow the type
  if (typeof decoded === 'string') {
    throw new Error('Invalid token payload format');
  }

  return decoded as CustomJwtPayload;
}
