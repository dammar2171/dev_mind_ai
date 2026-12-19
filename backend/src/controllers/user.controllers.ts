import userServices from "../services/user.services.js";
import { ApiResponse } from "../types/api.types.js";
import { asyncHandler } from "../utils/asynHandler.js";
import { Request,Response } from "express";

const send = <T>(res: Response, statusCode: number, message: string, data: T) => {
  const response: ApiResponse<T> = { success: true, message, data };
  res.status(statusCode).json(response);
};

const getprofile = asyncHandler(async(req:Request,res:Response)=>{
  const data = await userServices.getprofile(req.body.id);
  send(res,200,"Profile get successfully!",data);
});

export default {getprofile};