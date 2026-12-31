import prisma from '../config/db.js';

const getModels = async () => {
  return prisma.aiModel.findMany({
    where: { isActive: true },
    select: {
      id: true,
      name: true,
      provider: true,
      isActive: true,
      createdAt: true,
      updatedAt: true,
    },
    orderBy: { name: 'asc' },
  });
};

export default { getModels };