import { RegisterUserData } from "../types/user.types.js";
const registerUser = (data: RegisterUserData) =>{
  console.log(data)
  return {Data:"User created succesfully"};
}

export default {registerUser};