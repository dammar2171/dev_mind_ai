import prisma from '../config/db.js';
import { AppError } from '../utils/AppError.js';

export const publicUserFields = {
  id: true,
  name: true,
  email: true,
  role: true,
  createdAt: true,
  updatedAt: true,
} as const;

const getprofile = async (userId: string) => {
  const user = await prisma.user.findUnique({
    where: { id: userId },
    select: publicUserFields,
  });

  if (!user) {
    throw new AppError(404, 'User not found!');
  }

  return user;
};

export default { getprofile };
