import { z } from 'zod';
import prisma from '../config/db.js';
import { AppError } from '../utils/AppError.js';
import type {
  CreateConversationInput,
  UpdateConversationInput,
} from '../libs/validations/conversation.validation.js';

const conversationSelect = {
  id: true,
  userId: true,
  defaultModelId: true,
  title: true,
  preset: true,
  status: true,
  createdAt: true,
  updatedAt: true,
} as const;

const assertActiveModel = async (modelId: string): Promise<void> => {
  const model = await prisma.aIModel.findFirst({
    where: {
      id: modelId,
      isActive: true,
      provider: { isActive: true },
    },
    select: { id: true },
  });

  if (!model) {
    throw new AppError(400, 'Selected model does not exist or is inactive');
  }
};

const assertOwnedConversation = async (userId: string, id: string) => {
  if (!z.string().uuid().safeParse(id).success) {
    throw new AppError(404, 'Conversation not found');
  }

  const conversation = await prisma.conversation.findFirst({
    where: { id, userId },
    select: { id: true },
  });

  if (!conversation) {
    throw new AppError(404, 'Conversation not found');
  }
};

const createConversation = async (
  userId: string,
  input: CreateConversationInput
) => {
  if (input.defaultModelId) {
    await assertActiveModel(input.defaultModelId);
  }

  return prisma.conversation.create({
    data: { userId, ...input },
    select: conversationSelect,
  });
};

const listConversations = async (
  userId: string,
  status: 'ACTIVE' | 'ARCHIVED' | 'ALL'
) =>
  prisma.conversation.findMany({
    where: {
      userId,
      ...(status !== 'ALL' ? { status } : {}),
    },
    select: conversationSelect,
    orderBy: { updatedAt: 'desc' },
  });

const getConversation = async (userId: string, id: string) => {
  if (!z.string().uuid().safeParse(id).success) {
    throw new AppError(404, 'Conversation not found');
  }

  const conversation = await prisma.conversation.findFirst({
    where: { id, userId },
    select: {
      ...conversationSelect,
      messages: {
        select: {
          id: true,
          modelId: true,
          role: true,
          content: true,
          status: true,
          metadata: true,
          createdAt: true,
          updatedAt: true,
        },
        orderBy: { createdAt: 'asc' },
      },
    },
  });

  if (!conversation) {
    throw new AppError(404, 'Conversation not found');
  }

  return conversation;
};

const updateConversation = async (
  userId: string,
  id: string,
  input: UpdateConversationInput
) => {
  await assertOwnedConversation(userId, id);

  if (input.defaultModelId) {
    await assertActiveModel(input.defaultModelId);
  }

  return prisma.conversation.update({
    where: { id },
    data: input,
    select: conversationSelect,
  });
};

const deleteConversation = async (userId: string, id: string) => {
  await assertOwnedConversation(userId, id);
  await prisma.conversation.delete({ where: { id } });
};

export default {
  createConversation,
  listConversations,
  getConversation,
  updateConversation,
  deleteConversation,
};
