import { asyncHandler } from '../utils/asynHandler.js';
import authServices from '../services/auth.services.js';
const send = (res, statusCode, message, data) => {
    const response = { success: true, message, data };
    res.status(statusCode).json(response);
};
const registerUser = asyncHandler(async (req, res) => {
    const data = await authServices.registerUser(req.body);
    send(res, 201, 'User created successfully', data);
});
const loginUser = asyncHandler(async (req, res) => {
    const data = await authServices.loginUser(req.body);
    send(res, 200, 'Logged in successfully', data);
});
const refreshToken = asyncHandler(async (req, res) => {
    const data = await authServices.refreshToken(req.body.refreshToken);
    send(res, 200, 'Access token refreshed successfully', data);
});
export default { registerUser, loginUser, refreshToken };
