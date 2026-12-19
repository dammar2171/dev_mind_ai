import { createHash } from 'node:crypto';
import bcrypt from 'bcrypt';
import prisma from '../config/db.js';
import { AppError } from '../utils/AppError.js';
import { generateAccessToken, generateRefreshToken, getTokenExpiryDate, verifyRefreshToken, } from '../utils/jwt.js';
const userFields = {
    id: true,
    name: true,
    email: true,
    role: true,
    createdAt: true,
    updatedAt: true,
};
const hashToken = (token) => createHash('sha256').update(token).digest('hex');
const toPublicUser = (user) => {
    const { passwordHash: _passwordHash, ...publicUser } = user;
    return publicUser;
};
const issueTokens = async (user) => {
    const payload = { userId: user.id, role: user.role };
    const accessToken = generateAccessToken(payload);
    const refreshToken = generateRefreshToken(payload);
    await prisma.refreshToken.create({
        data: {
            userId: user.id,
            tokenHash: hashToken(refreshToken),
            expiresAt: getTokenExpiryDate(refreshToken),
        },
    });
    return { accessToken, refreshToken };
};
const validateRefreshToken = (token) => {
    try {
        return verifyRefreshToken(token);
    }
    catch {
        throw new AppError(401, 'Invalid or expired refresh token');
    }
};
const registerUser = async (data) => {
    const existingUser = await prisma.user.findUnique({
        where: { email: data.email },
    });
    if (existingUser) {
        throw new AppError(409, 'Email already in use');
    }
    const passwordHash = await bcrypt.hash(data.password, 10);
    const user = await prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            passwordHash,
        },
        select: userFields,
    });
    const tokens = await issueTokens(user);
    return { ...tokens, user: toPublicUser(user) };
};
const loginUser = async (data) => {
    const user = await prisma.user.findUnique({
        where: { email: data.email },
        select: { ...userFields, passwordHash: true },
    });
    if (!user || !(await bcrypt.compare(data.password, user.passwordHash))) {
        throw new AppError(401, 'Invalid email or password');
    }
    const tokens = await issueTokens(user);
    return { ...tokens, user: toPublicUser(user) };
};
const refreshToken = async (token) => {
    const payload = validateRefreshToken(token);
    const tokenHash = hashToken(token);
    const storedToken = await prisma.refreshToken.findUnique({
        where: { tokenHash },
    });
    if (!storedToken ||
        storedToken.userId !== payload.userId ||
        storedToken.revokedAt ||
        storedToken.expiresAt <= new Date()) {
        throw new AppError(401, 'Invalid or expired refresh token');
    }
    const user = await prisma.user.findUnique({
        where: { id: storedToken.userId },
        select: { id: true, role: true },
    });
    if (!user) {
        throw new AppError(401, 'Invalid or expired refresh token');
    }
    const tokens = await issueTokens(user);
    await prisma.refreshToken.update({
        where: { id: storedToken.id },
        data: { revokedAt: new Date() },
    });
    return tokens;
};
export default { registerUser, loginUser, refreshToken };
