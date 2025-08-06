import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { createPost, getPostsByThread } from '../services/postService';
import { logger } from '../utils/logger';

export const createPostController = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title, description } = req.body;
    const threadId = parseInt(req.params.id, 10);
    const userId = req.user.id;

    const newPost = await createPost(userId, threadId, title, description);

    res.status(201).json(newPost);
  } catch (error) {
    logger.error('Error creating post', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getPostsByThreadController = async (req: Request, res: Response) => {
  try {
    const threadId = parseInt(req.params.id, 10);
    const posts = await getPostsByThread(threadId);

    res.status(200).json(posts);
  } catch (error) {
    logger.error('Error fetching posts for thread', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};