import express from 'express';
import { body, validationResult } from 'express-validator';
import bcrypt from 'bcrypt';
import jwt from 'jsonwebtoken';
import { User } from '../models/User';
import { logger } from '../utils/logger';
import { Request, Response } from 'express';

const router = express.Router();

// Environment variables
const JWT_SECRET = process.env.JWT_SECRET || 'your-secret-key';
const SALT_ROUNDS = 10;

// Register route
router.post(
  '/register',
  [
    body('username').isString().isLength({ min: 4 }).withMessage('Username must be at least 4 characters long'),
    body('email').isEmail().withMessage('Email is not valid'),
    body('password').isLength({ min: 6 }).withMessage('Password must be at least 6 characters long')
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      logger.warn('Validation errors during registration', errors.array());
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, email, password } = req.body;
    try {
      // Check if user already exists
      const existingUser = await User.findOne({ where: { email } });
      if (existingUser) {
        logger.warn(`User registration attempt with existing email: ${email}`);
        return res.status(400).json({ error: 'Email already in use' });
      }

      // Hash the password
      const passwordHash = await bcrypt.hash(password, SALT_ROUNDS);
      
      // Create a new user
      const newUser = await User.create({ username, email, passwordHash });

      // Generate JWT
      const token = jwt.sign({ userId: newUser.id }, JWT_SECRET, { expiresIn: '1h' });

      logger.info(`User registered successfully: ${email}`);
      res.status(201).json({ token });
    } catch (error) {
      logger.error('Error during user registration', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

// Login route
router.post(
  '/login',
  [
    body('email').isEmail().withMessage('Email is not valid'),
    body('password').exists().withMessage('Password is required')
  ],
  async (req: Request, res: Response) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      logger.warn('Validation errors during login', errors.array());
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;
    try {
      const user = await User.findOne({ where: { email } });
      if (!user) {
        logger.warn(`Login attempt with non-existent email: ${email}`);
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const isPasswordValid = await bcrypt.compare(password, user.passwordHash);
      if (!isPasswordValid) {
        logger.warn(`Invalid password attempt for email: ${email}`);
        return res.status(401).json({ error: 'Invalid credentials' });
      }

      const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1h' });

      logger.info(`User logged in successfully: ${email}`);
      res.status(200).json({ token });
    } catch (error) {
      logger.error('Error during user login', error);
      res.status(500).json({ error: 'Internal server error' });
    }
  }
);

export default router;
