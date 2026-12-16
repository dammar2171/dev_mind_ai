import { asyncHandler } from "../utils/asynHandler.js";
import authServices from "../services/auth.services.js";
const registerUser = asyncHandler(async (req, res) => {
    const user = await authServices.registerUser(req.body);
    const response = {
        success: true,
        message: "User created successfully!",
        data: user,
    };
    res.status(201).json(response);
});
const loginUser = asyncHandler(async (req, res) => {
    const user = await authServices.loginUser(req.body);
    const response = {
        success: true,
        message: "Logged in successfully!",
        data: user
    };
    res.status(200).json(response);
});
export default { registerUser, loginUser };
