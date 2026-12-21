import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asynHandler.js';
import { sendResponse } from '../utils/sendResponse.js';
import { getAuthenticatedUserId } from '../middlewares/authenticate.js';
import settingsServices from '../services/settings.service.js';

const getSettings = asyncHandler(async (req: Request, res: Response) => {
  const settings = await settingsServices.getSettingsService(
    getAuthenticatedUserId(req)
  );
  sendResponse(res, 200, 'Settings fetched successfully', settings);
});

const updateSettings = asyncHandler(async (req: Request, res: Response) => {
  const settings = await settingsServices.updateSettingsService(
    getAuthenticatedUserId(req),
    req.body
  );
  sendResponse(res, 200, 'Settings updated successfully', settings);
});

export default { getSettings, updateSettings };
