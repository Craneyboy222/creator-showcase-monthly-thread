import { Request, Response } from 'express';
import { validationResult } from 'express-validator';
import { getUserProfile } from '../services/userService';
import { logger } from '../utils/logger';

export const getUserProfileController = async (req: Request, res: Response) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const userId = parseInt(req.params.id, 10);
    const userProfile = await getUserProfile(userId);

    if (!userProfile) {
      return res.status(404).json({ message: 'User not found' });
    }

    res.status(200).json(userProfile);
  } catch (error) {
    logger.error('Error fetching user profile', error);
    res.status(500).json({ message: 'Internal server error' });
  }
};