import express from 'express';
import modelControllers from '../controllers/model.controllers.js';

const router = express.Router();

router.get("/",modelControllers.getModels);

export default router;