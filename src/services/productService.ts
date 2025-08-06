import { Request, Response, NextFunction } from 'express';
import { Pool } from 'pg';
import jwt from 'jsonwebtoken';
import { validationResult } from 'express-validator';
import { v4 as uuidv4 } from 'uuid';

const pool = new Pool({
  connectionString: process.env.DATABASE_URL,
});

class ProductService {
  async registerUser(req: Request, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { username, email, password } = req.body;
      const passwordHash = await bcrypt.hash(password, 10);
      const userId = uuidv4();
      const createdAt = new Date();

      await pool.query(
        'INSERT INTO Users (id, username, email, passwordHash, createdAt) VALUES ($1, $2, $3, $4, $5)',
        [userId, username, email, passwordHash, createdAt]
      );

      const token = jwt.sign({ userId }, process.env.JWT_SECRET, { expiresIn: '1h' });

      res.status(201).json({ token });
    } catch (error) {
      console.error('Error registering user:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async loginUser(req: Request, res: Response, next: NextFunction) {
    try {
      const errors = validationResult(req);
      if (!errors.isEmpty()) {
        return res.status(400).json({ errors: errors.array() });
      }

      const { email, password } = req.body;
      const userResult = await pool.query('SELECT * FROM Users WHERE email = $1', [email]);
      const user = userResult.rows[0];

      if (!user || !(await bcrypt.compare(password, user.passwordhash))) {
        return res.status(401).json({ error: 'Invalid email or password' });
      }

      const token = jwt.sign({ userId: user.id }, process.env.JWT_SECRET, { expiresIn: '1h' });

      res.status(200).json({ token });
    } catch (error) {
      console.error('Error logging in user:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async createThread(req: Request, res: Response, next: NextFunction) {
    try {
      const { title } = req.body;
      const userId = req.user.id; // Assuming userId is added to req.user by the auth middleware
      const threadId = uuidv4();
      const createdAt = new Date();

      await pool.query(
        'INSERT INTO Threads (id, title, createdAt, isPinned) VALUES ($1, $2, $3, $4)',
        [threadId, title, createdAt, false]
      );

      res.status(201).json({ threadId });
    } catch (error) {
      console.error('Error creating thread:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  async createPost(req: Request, res: Response, next: NextFunction) {
    try {
      const { threadId } = req.params;
      const { title, description } = req.body;
      const userId = req.user.id;
      const postId = uuidv4();
      const createdAt = new Date();

      await pool.query(
        'INSERT INTO Posts (id, userId, threadId, title, description, createdAt) VALUES ($1, $2, $3, $4, $5, $6)',
        [postId, userId, threadId, title, description, createdAt]
      );

      res.status(201).json({ postId });
    } catch (error) {
      console.error('Error creating post:', error);
      res.status(500).json({ error: 'Internal Server Error' });
    }
  }

  // Additional methods for handling comments, voting, reporting, etc.
}

export default new ProductService();
