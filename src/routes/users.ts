import express, { Request, Response, NextFunction } from 'express';
import bcrypt from 'bcryptjs';
import jwt from 'jsonwebtoken';
import { body, validationResult } from 'express-validator';
import { Pool } from 'pg';
import { authenticateToken } from '../middleware/auth';

const router = express.Router();
const pool = new Pool();
const JWT_SECRET = process.env.JWT_SECRET || 'your_jwt_secret';

// Register a new user
router.post(
  '/register',
  [
    body('username').isString().trim().isLength({ min: 3 }),
    body('email').isEmail().normalizeEmail(),
    body('password').isString().isLength({ min: 6 })
  ],
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { username, email, password } = req.body;
    try {
      const client = await pool.connect();
      const hashedPassword = await bcrypt.hash(password, 10);

      const result = await client.query(
        'INSERT INTO Users (username, email, passwordHash, createdAt) VALUES ($1, $2, $3, NOW()) RETURNING id',
        [username, email, hashedPassword]
      );
      client.release();

      const userId = result.rows[0].id;
      const token = jwt.sign({ id: userId }, JWT_SECRET, { expiresIn: '1h' });

      res.status(201).json({ message: 'User registered successfully.', token });
    } catch (error) {
      console.error('Error registering user:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// Login a user
router.post(
  '/login',
  [
    body('email').isEmail().normalizeEmail(),
    body('password').isString().isLength({ min: 6 })
  ],
  async (req: Request, res: Response, next: NextFunction) => {
    const errors = validationResult(req);
    if (!errors.isEmpty()) {
      return res.status(400).json({ errors: errors.array() });
    }

    const { email, password } = req.body;
    try {
      const client = await pool.connect();
      const result = await client.query('SELECT id, passwordHash FROM Users WHERE email = $1', [email]);
      client.release();

      if (result.rows.length === 0) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const { id, passwordHash } = result.rows[0];
      const isMatch = await bcrypt.compare(password, passwordHash);

      if (!isMatch) {
        return res.status(401).json({ message: 'Invalid credentials' });
      }

      const token = jwt.sign({ id }, JWT_SECRET, { expiresIn: '1h' });
      res.status(200).json({ message: 'Login successful', token });
    } catch (error) {
      console.error('Error logging in:', error);
      res.status(500).json({ message: 'Internal server error' });
    }
  }
);

// Middleware for validating JWT token and getting user
router.get('/profile', authenticateToken, async (req: Request, res: Response) => {
  try {
    const userId = req.user.id;
    const client = await pool.connect();
    const result = await client.query('SELECT id, username, email, createdAt FROM Users WHERE id = $1', [userId]);
    client.release();

    if (result.rows.length === 0) {
      return res.status(404).json({ message: 'User not found' });
    }
    res.status(200).json(result.rows[0]);
  } catch (error) {
    console.error('Error fetching profile:', error);
    res.status(500).json({ message: 'Internal server error' });
  }
});

export default router;
