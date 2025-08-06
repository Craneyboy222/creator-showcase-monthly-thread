import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { createComment, getCommentsByPost } from '../services/commentService';
import { logger } from '../utils/logger';

export const createCommentController = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { content } = req.body;
    const postId = parseInt(req.params.id, 10);
    const userId = req.user.id;

    const newComment = await createComment(userId, postId, content);

    res.status(201).json(newComment);
  } catch (error) {
    logger.error('Error creating comment', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getCommentsByPostController = async (req: Request, res: Response) => {
  try {
    const postId = parseInt(req.params.id, 10);
    const comments = await getCommentsByPost(postId);

    res.status(200).json(comments);
  } catch (error) {
    logger.error('Error fetching comments for post', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};