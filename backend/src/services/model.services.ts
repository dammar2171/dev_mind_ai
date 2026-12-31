import prisma from '../config/db.js';

const getModels = async () => {
  return prisma.aIModel.findMany({
    where: { isActive: true, provider: { isActive: true } },
    select: {
      id: true,
      modelName: true,
      displayName: true,
      isActive: true,
      supportsStreaming: true,
      capabilities: true,
      createdAt: true,
      provider: {
        select: {
          id: true,
          name: true,
          apiType: true,
        },
      },
    },
    orderBy: [{ provider: { name: 'asc' } }, { displayName: 'asc' }],
  });
};

export default { getModels };