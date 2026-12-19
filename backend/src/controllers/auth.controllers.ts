import { Request, Response } from 'express';
import { asyncHandler } from '../utils/asynHandler.js';
import authServices from '../services/auth.services.js';
import { ApiResponse } from '../types/api.types.js';

const send = <T>(res: Response, statusCode: number, message: string, data: T) => {
  const response: ApiResponse<T> = { success: true, message, data };
  res.status(statusCode).json(response);
};

const registerUser = asyncHandler(async (req: Request, res: Response) => {
  const data = await authServices.registerUser(req.body);
  send(res, 201, 'User created successfully', data);
});

const loginUser = asyncHandler(async (req: Request, res: Response) => {
  const data = await authServices.loginUser(req.body);
  send(res, 200, 'Logged in successfully', data);
});

const refreshToken = asyncHandler(async (req: Request, res: Response) => {
  const data = await authServices.refreshToken(req.body.refreshToken);
  send(res, 200, 'Access token refreshed successfully', data);
});

const logout = asyncHandler(async(req:Request,res:Response)=>{
  const data = await authServices.logout(req.body.refreshToken);

  send(res,200,"Account logout successfully!",data);
})

export default { registerUser, loginUser, refreshToken, logout };
