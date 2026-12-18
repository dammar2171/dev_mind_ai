import bcrypt from "bcrypt";
import prisma from "../config/db.js";
import { AppError } from "../utils/AppError.js";
import { generateToken } from "../utils/jwt.js";
const registerUser = async (data) => {
    const existingUser = await prisma.user.findUnique({
        where: { email: data.email },
    });
    if (existingUser) {
        throw new AppError(409, "Email already in use");
    }
    const passwordHash = await bcrypt.hash(data.password, 10);
    const user = await prisma.user.create({
        data: {
            name: data.name,
            email: data.email,
            passwordHash,
        },
        select: {
            id: true,
            name: true,
            email: true,
            role: true,
            createdAt: true,
            updatedAt: true,
        },
    });
    const token = generateToken({ userId: user.id, role: user.role });
    return { token, user };
};
const loginUser = async (data) => {
    const existingUser = await prisma.user.findUnique({
        where: {
            email: data.email,
        },
    });
    if (!existingUser) {
        throw new AppError(401, "Invalid email or password");
    }
    const isPasswordValid = await bcrypt.compare(data.password, existingUser.passwordHash);
    if (!isPasswordValid) {
        throw new AppError(401, "Invalid email or password");
    }
    const token = generateToken({ userId: existingUser.id, role: existingUser.role });
    const { passwordHash: _, ...user } = existingUser;
    return { token, user };
};
export default { registerUser, loginUser };
