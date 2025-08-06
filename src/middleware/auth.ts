import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';
import { logger } from '../utils/logger';
import { User } from '../models/user';

interface JwtPayload {
  userId: string;
  username: string;
}

const authenticateToken = (req: Request, res: Response, next: NextFunction): void => {
  // Validate request header
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    logger.error('Validation error', { errors: errors.array() });
    return res.status(400).json({ errors: errors.array() });
  }

  // Extract token from headers
  const authHeader = req.headers['authorization'];
  const token = authHeader && authHeader.split(' ')[1];

  if (!token) {
    logger.warn('Token missing from request header');
    return res.sendStatus(401);
  }

  // Verify token
  jwt.verify(token, process.env.ACCESS_TOKEN_SECRET as string, async (err, payload) => {
    if (err) {
      logger.error('Invalid token', { error: err.message });
      return res.sendStatus(403);
    }

    // Extract user information from token
    const { userId } = payload as JwtPayload;

    try {
      // Check if user exists in the database
      const user = await User.findByPk(userId);
      if (!user) {
        logger.warn('User not found', { userId });
        return res.sendStatus(403);
      }

      // Attach user information to request object
      req.user = { id: user.id, username: user.username };
      next();
    } catch (error) {
      logger.error('Database error', { error: error.message });
      return res.sendStatus(500);
    }
  });
};

export { authenticateToken };