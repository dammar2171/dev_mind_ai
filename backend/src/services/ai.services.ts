import prisma from '../config/db.js';
import { AppError } from '../utils/AppError.js';
import { geminiProvider } from '../providers/gemini.provider.js';
import type { ChatMessage } from '../types/ai.types.js';

type ResolvedModel = {
  id: string;
  modelName: string;
  provider: { apiType: 'GEMINI' | 'OPENAI_COMPATIBLE' };
};

const getActiveModel = async (modelId: string): Promise<ResolvedModel> => {
  const model = await prisma.aIModel.findFirst({
    where: { id: modelId, isActive: true, provider: { isActive: true } },
    select: {
      id: true,
      modelName: true,
      provider: { select: { apiType: true } },
    },
  });

  if (!model) {
    throw new AppError(400, 'Selected model does not exist or is inactive');
  }

  return model as ResolvedModel;
};

const generateReply = async (modelId: string, messages: ChatMessage[]): Promise<string> => {
  const model = await getActiveModel(modelId);

  if (model.provider.apiType === 'GEMINI') {
    return geminiProvider.generate(model.modelName, messages);
  }

  throw new AppError(400, `Provider ${model.provider.apiType} is not supported yet`);
};

export default { getActiveModel, generateReply };
