import { Request, Response, NextFunction } from 'express';
import { hash, compare } from 'bcrypt';
import jwt from 'jsonwebtoken';
import { pool } from '../db';
import { validationResult } from 'express-validator';
import { User } from '../types';
import { logger } from '../logger';

const SALT_ROUNDS = 10;
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// User Registration
export const registerUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, email, password } = req.body;

    const hashedPassword = await hash(password, SALT_ROUNDS);

    const result = await pool.query(
      'INSERT INTO Users (username, email, passwordHash, createdAt) VALUES ($1, $2, $3, NOW()) RETURNING id, username, email, createdAt',
      [username, email, hashedPassword]
    );

    const user: User = result.rows[0];

    return res.status(201).json(user);
  } catch (error) {
    logger.error('Error registering user: ', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// User Login
export const loginUser = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;

    const result = await pool.query('SELECT * FROM Users WHERE email = $1', [email]);
    const user = result.rows[0];

    if (!user) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const isPasswordValid = await compare(password, user.passwordhash);
    if (!isPasswordValid) {
      return res.status(401).json({ message: 'Invalid email or password' });
    }

    const token = jwt.sign({ userId: user.id }, JWT_SECRET, { expiresIn: '1h' });

    return res.status(200).json({ token, user: { id: user.id, username: user.username, email: user.email } });
  } catch (error) {
    logger.error('Error logging in user: ', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};

// Middleware for authenticating JWT tokens
export const authenticateJWT = (req: Request, res: Response, next: NextFunction) => {
  const authHeader = req.headers.authorization;

  if (!authHeader) {
    return res.status(403).json({ message: 'No token provided' });
  }

  const token = authHeader.split(' ')[1];

  jwt.verify(token, JWT_SECRET, (err, user) => {
    if (err) {
      return res.status(403).json({ message: 'Failed to authenticate token' });
    }

    req.user = user;
    next();
  });
};

// Fetch User Profile
export const getUserProfile = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const userId = req.params.id;

    const result = await pool.query('SELECT id, username, email, createdAt FROM Users WHERE id = $1', [userId]);
    const user = result.rows[0];

    if (!user) {
      return res.status(404).json({ message: 'User not found' });
    }

    return res.status(200).json(user);
  } catch (error) {
    logger.error('Error fetching user profile: ', error);
    return res.status(500).json({ message: 'Internal server error' });
  }
};
