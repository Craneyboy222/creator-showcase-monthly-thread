import express from 'express';
import authRoutes from './auth';
import userRoutes from './users';
import threadRoutes from './threads';
import postRoutes from './posts';
import commentRoutes from './comments';

const router = express.Router();

router.use('/auth', authRoutes);
router.use('/users', userRoutes);
router.use('/threads', threadRoutes);
router.use('/posts', postRoutes);
router.use('/comments', commentRoutes);

export default router;