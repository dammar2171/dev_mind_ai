import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asynHandler.js';
import { sendResponse } from '../utils/sendResponse.js';
import { AppError } from '../utils/AppError.js';
import { getAuthenticatedUserId } from '../middlewares/authenticate.js';
import conversationServices from '../services/conversation.services.js';
import { listConversationsQuerySchema } from '../libs/validations/conversation.validation.js';

const createConversation = asyncHandler(async (req: Request, res: Response) => {
  const conversation = await conversationServices.createConversation(
    getAuthenticatedUserId(req),
    req.body
  );
  sendResponse(res, 201, 'Conversation created successfully', conversation);
});

const getConversations = asyncHandler(async (req: Request, res: Response) => {
  const query = listConversationsQuerySchema.safeParse(req.query);

  if (!query.success) {
    throw new AppError(400, 'Invalid query parameters');
  }

  const conversations = await conversationServices.listConversations(
    getAuthenticatedUserId(req),
    query.data.status
  );
  sendResponse(res, 200, 'Conversations fetched successfully', conversations);
});

const getConversation = asyncHandler(async (req: Request, res: Response) => {
  const conversation = await conversationServices.getConversation(
    getAuthenticatedUserId(req),
    req.params.id as string
  );
  sendResponse(res, 200, 'Conversation fetched successfully', conversation);
});

const updateConversation = asyncHandler(async (req: Request, res: Response) => {
  const conversation = await conversationServices.updateConversation(
    getAuthenticatedUserId(req),
    req.params.id as string,
    req.body
  );
  sendResponse(res, 200, 'Conversation updated successfully', conversation);
});

const deleteConversation = asyncHandler(async (req: Request, res: Response) => {
  await conversationServices.deleteConversation(
    getAuthenticatedUserId(req),
    req.params.id as string
  );
  res.status(204).send();
});

export default {
  createConversation,
  getConversations,
  getConversation,
  updateConversation,
  deleteConversation,
};
