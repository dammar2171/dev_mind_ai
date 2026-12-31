import { Request,Response } from "express"
import { asyncHandler } from "../utils/asynHandler.js"
import modelServices from "../services/model.services.js"
import { sendResponse } from "../utils/sendResponse.js";

const getModels = asyncHandler(async(re:Request,res:Response)=>{
  const data = await modelServices.getModels();
  sendResponse(res,200,"Model fetched successfully!",data);
})

export default {getModels}