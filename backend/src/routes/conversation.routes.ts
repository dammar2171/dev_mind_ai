import express from 'express';
import { protect } from '../middlewares/authenticate.js';
import { validate } from '../middlewares/validate.js';
import {
  createConversationSchema,
  updateConversationSchema,
} from '../libs/validations/conversation.validation.js';
import conversationControllers from '../controllers/conversation.controllers.js';

const router = express.Router();

router.use(protect);

router.post('/', validate(createConversationSchema), conversationControllers.createConversation);
router.get('/', conversationControllers.getConversations);
router.get('/:id', conversationControllers.getConversation);
router.patch('/:id', validate(updateConversationSchema), conversationControllers.updateConversation);
router.delete('/:id', conversationControllers.deleteConversation);

export default router;
