import jwt from 'jsonwebtoken';
import config from '../config/config.js';
const JWT_SECRET = config.jwt_secret;
export function generateToken(payload, expiresIn = '1h') {
    return jwt.sign(payload, JWT_SECRET, {
        expiresIn,
        algorithm: 'HS256',
    });
}
export function verifyToken(token) {
    const decoded = jwt.verify(token, JWT_SECRET);
    // jwt.verify can return a string or JwtPayload; narrow the type
    if (typeof decoded === 'string') {
        throw new Error('Invalid token payload format');
    }
    return decoded;
}
