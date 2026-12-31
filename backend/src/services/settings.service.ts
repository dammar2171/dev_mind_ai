import prisma from '../config/db.js';
import { AppError } from '../utils/AppError.js';
import type { UpdateSettingsInput } from '../libs/validations/settings.validation.js';

const settingsSelect = {
  theme: true,
  defaultModelId: true,
  streamEnabled: true,
  updatedAt: true,
} as const;

export const getSettingsService = (userId: string) =>
  prisma.userSettings.upsert({
    where: { userId },
    update: {},
    create: { userId },
    select: settingsSelect,
  });

export const updateSettingsService = async (
  userId: string,
  input: UpdateSettingsInput
) => {
  if (input.defaultModelId) {
    const model = await prisma.aIModel.findFirst({
      where: {
        id: input.defaultModelId,
        isActive: true,
        provider: { isActive: true },
      },
      select: { id: true },
    });

    if (!model) {
      throw new AppError(400, 'Selected model does not exist or is inactive');
    }
  }

  return prisma.userSettings.upsert({
    where: { userId },
    update: input,
    create: { userId, ...input },
    select: settingsSelect,
  });
};

export default { getSettingsService, updateSettingsService };
