import express from 'express';
import { validate } from '../middlewares/validate.js';
import { loginSchema, registerSchema } from '../libs/validations/auth.validation.js';
import authControllers from '../controllers/auth.controllers.js';
const router = express.Router();
router.post("/register", validate(registerSchema), authControllers.registerUser);
router.post("/login", validate(loginSchema), authControllers.loginUser);
export default router;
