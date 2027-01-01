import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asynHandler.js';
import { sendResponse } from '../utils/sendResponse.js';
import { getAuthenticatedUserId } from '../middlewares/authenticate.js';
import messageServices from '../services/message.services.js';

const listMessages = asyncHandler(async (req: Request, res: Response) => {
  const messages = await messageServices.listMessages(
    getAuthenticatedUserId(req),
    req.params.id as string
  );
  sendResponse(res, 200, 'Messages fetched successfully', messages);
});

const createMessage = asyncHandler(async (req: Request, res: Response) => {
  const result = await messageServices.createMessage(
    getAuthenticatedUserId(req),
    req.params.id as string,
    req.body
  );
  sendResponse(res, 201, 'Message created successfully', result);
});

export default {
  listMessages,
  createMessage,
};
