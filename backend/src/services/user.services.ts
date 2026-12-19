import prisma from "../config/db.js";
import { AppError } from "../utils/AppError.js";

const getprofile = async(userId:string)=>{
  const user = await prisma.user.findUnique({where:{
    id:userId
  }});

  if(!user){
    throw new AppError(404,"User not found!");
  }

  return user;
}

export default {getprofile};