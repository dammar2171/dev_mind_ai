import { asyncHandler } from "../utils/asynHandler.js";
import { registerSchema } from "../validations/auth.validation.js";
import authServices from "../services/auth.services.js";
import { ApiError } from "../utils/ApiError.js";
const registerUser = asyncHandler(async (req, res) => {
    const parsed = registerSchema.safeParse(req.body);
    if (!parsed.success) {
        throw new ApiError(400, "validation failed!", parsed.error.flatten().fieldErrors);
    }
    const user = await authServices.registerUser();
    const response = {
        success: true,
        message: "User created successfully!",
        data: user
    };
    res.status(201).json(response);
});
export default { registerUser };
