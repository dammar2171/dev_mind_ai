import { z } from 'zod';
import prisma from '../config/db.js';
import { AppError } from '../utils/AppError.js';
import aiServices from './ai.services.js';
import type { CreateMessageInput } from '../libs/validations/message.validation.js';
import type { ChatMessage } from '../types/ai.types.js';

const messageSelect = {
  id: true,
  conversationId: true,
  modelId: true,
  role: true,
  content: true,
  status: true,
  metadata: true,
  createdAt: true,
  updatedAt: true,
} as const;

const uuidSchema = z.string().uuid();

const assertOwnedConversation = async (userId: string, conversationId: string) => {
  if (!uuidSchema.safeParse(conversationId).success) {
    throw new AppError(404, 'Conversation not found');
  }

  const conversation = await prisma.conversation.findFirst({
    where: { id: conversationId, userId },
    select: { id: true, defaultModelId: true, title: true },
  });

  if (!conversation) {
    throw new AppError(404, 'Conversation not found');
  }

  return conversation;
};

const resolveModelId = async (userId: string, conversationId: string, modelId?: string) => {
  if (modelId) {
    const model = await prisma.aIModel.findFirst({
      where: { id: modelId, isActive: true, provider: { isActive: true } },
      select: { id: true },
    });
    if (!model) throw new AppError(400, 'Selected model does not exist or is inactive');
    return model.id;
  }

  const conversation = await assertOwnedConversation(userId, conversationId);
  if (conversation.defaultModelId) return conversation.defaultModelId;

  const settings = await prisma.userSettings.findUnique({
    where: { userId },
    select: { defaultModelId: true },
  });
  if (settings?.defaultModelId) {
    const model = await prisma.aIModel.findFirst({
      where: { id: settings.defaultModelId, isActive: true, provider: { isActive: true } },
      select: { id: true },
    });
    if (model) return model.id;
  }

  const fallback = await prisma.aIModel.findFirst({
    where: { isActive: true, provider: { isActive: true } },
    select: { id: true },
    orderBy: { createdAt: 'asc' },
  });
  if (!fallback) throw new AppError(400, 'No active AI model is available');
  return fallback.id;
};

const listMessages = async (userId: string, conversationId: string) => {
  await assertOwnedConversation(userId, conversationId);

  return prisma.message.findMany({
    where: { conversationId },
    select: messageSelect,
    orderBy: { createdAt: 'asc' },
  });
};

const createMessage = async (userId: string, conversationId: string, input: CreateMessageInput) => {
  const conversation = await assertOwnedConversation(userId, conversationId);
  const modelId = await resolveModelId(userId, conversationId, input.modelId);

  const userMessage = await prisma.message.create({
    data: {
      conversationId,
      modelId,
      role: 'USER',
      content: input.content,
      status: 'COMPLETED',
      metadata: {},
    },
    select: messageSelect,
  });

  const history = await prisma.message.findMany({
    where: { conversationId, status: 'COMPLETED' },
    select: { role: true, content: true },
    orderBy: { createdAt: 'asc' },
  });

  const chatMessages: ChatMessage[] = history
    .filter((m) => m.role === 'USER' || m.role === 'ASSISTANT')
    .map((m) => ({
      role: m.role === 'USER' ? 'user' : 'assistant',
      content: m.content,
    }));

  try {
    const assistantContent = await aiServices.generateReply(modelId, chatMessages);

    const assistantMessage = await prisma.message.create({
      data: {
        conversationId,
        modelId,
        role: 'ASSISTANT',
        content: assistantContent || '(empty response)',
        status: 'COMPLETED',
        metadata: {},
      },
      select: messageSelect,
    });

    const shouldSetTitle = conversation.title === 'New chat';
    const nextTitle = shouldSetTitle ? input.content.trim().slice(0, 60) || 'New chat' : undefined;
    await prisma.conversation.update({
      where: { id: conversationId },
      data: { ...(nextTitle ? { title: nextTitle } : {}), updatedAt: new Date() },
    });

    return { userMessage, assistantMessage };
  } catch (err) {
    const message = err instanceof Error ? err.message : 'AI generation failed';
    const failedMessage = await prisma.message.create({
      data: {
        conversationId,
        modelId,
        role: 'ASSISTANT',
        content: '',
        status: 'FAILED',
        metadata: { error: message },
      },
      select: messageSelect,
    });

    throw new AppError(502, `AI generation failed: ${message}`);
  }
};

export default {
  listMessages,
  createMessage,
};
