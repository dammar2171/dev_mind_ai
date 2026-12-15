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
export default { registerUser };
