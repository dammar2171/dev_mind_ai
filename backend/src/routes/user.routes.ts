import express from 'express';
import { protect } from '../middlewares/authenticate.js';
import userControllers from '../controllers/user.controllers.js';

const router = express.Router();

router.get("/me" ,protect, userControllers.getprofile);

export default router;