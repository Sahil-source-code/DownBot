import { Router } from 'express';
import authRoutes from './auth.routes.js';
import { ConversationModel } from '../models/conversation.model.js';
import conversationalRoutes from "../routes/conversation.routes.js"

const router = Router();
router.use('/auth', (_req, res, next) => {
  res.set('Cache-Control', 'no-store');
  next();
}, authRoutes);

router.use("/conversation",conversationalRoutes)


export default router;
