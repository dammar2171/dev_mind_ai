import express from 'express';
import { validate } from '../middlewares/validate.js';
import { loginSchema, refreshTokenSchema, registerSchema } from '../libs/validations/auth.validation.js';
import authControllers from '../controllers/auth.controllers.js';

const router = express.Router();

router.post('/register', validate(registerSchema), authControllers.registerUser);
router.post('/login', validate(loginSchema), authControllers.loginUser);
router.post('/refresh-token', validate(refreshTokenSchema), authControllers.refreshToken);
router.post("/logout",validate(refreshTokenSchema),authControllers.logout);

export default router;
