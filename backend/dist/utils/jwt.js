import { randomUUID } from 'node:crypto';
import jwt from 'jsonwebtoken';
import config from '../config/config.js';
const sign = (payload, secret, expiresIn) => jwt.sign(payload, secret, {
    expiresIn: expiresIn,
    algorithm: 'HS256',
});
const verify = (token, secret) => {
    const decoded = jwt.verify(token, secret);
    if (typeof decoded === 'string' ||
        typeof decoded.userId !== 'string' ||
        (decoded.role !== 'user' && decoded.role !== 'admin')) {
        throw new Error('Invalid token payload');
    }
    return decoded;
};
export const generateAccessToken = (payload) => sign(payload, config.jwtSecret, config.jwtExpiresIn);
export const generateRefreshToken = (payload) => sign({ ...payload, jti: randomUUID() }, config.jwtRefreshSecret, config.jwtRefreshExpiresIn);
export const verifyAccessToken = (token) => verify(token, config.jwtSecret);
export const verifyRefreshToken = (token) => verify(token, config.jwtRefreshSecret);
export const getTokenExpiryDate = (token) => {
    const decoded = jwt.decode(token);
    if (!decoded || typeof decoded === 'string' || typeof decoded.exp !== 'number') {
        throw new Error('Token has no expiry date');
    }
    return new Date(decoded.exp * 1000);
};
