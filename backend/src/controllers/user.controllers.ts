import { Request, Response } from 'express';
import userServices from '../services/user.services.js';
import { getAuthenticatedUserId } from '../middlewares/authenticate.js';
import { asyncHandler } from '../utils/asynHandler.js';
import { sendResponse } from '../utils/sendResponse.js';

const getprofile = asyncHandler(async (req: Request, res: Response) => {
  const data = await userServices.getprofile(getAuthenticatedUserId(req));
  sendResponse(res, 200, 'Profile get successfully!', data);
});

export default { getprofile };
