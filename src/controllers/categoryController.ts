import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { createThread, getThreads } from '../services/threadService';
import { logger } from '../utils/logger';

export const createThreadController = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { title } = req.body;
    const newThread = await createThread(title);

    res.status(201).json(newThread);
  } catch (error) {
    logger.error('Error creating thread', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};

export const getThreadsController = async (req: Request, res: Response) => {
  try {
    const threads = await getThreads();

    res.status(200).json(threads);
  } catch (error) {
    logger.error('Error fetching threads', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};