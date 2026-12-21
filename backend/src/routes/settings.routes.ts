import express from 'express';
import { protect } from '../middlewares/authenticate.js';
import { validate } from '../middlewares/validate.js';
import { updateSettingsSchema } from '../libs/validations/settings.validation.js';
import settingsControllers from '../controllers/settings.controller.js';

const router = express.Router();

router.use(protect);

router.get('/', settingsControllers.getSettings);
router.patch('/', validate(updateSettingsSchema), settingsControllers.updateSettings);

export default router;
