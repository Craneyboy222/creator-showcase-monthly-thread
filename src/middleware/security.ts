import { Request, Response, NextFunction } from 'express';
import rateLimit from 'express-rate-limit';
import helmet from 'helmet';
import cors from 'cors';
import bcrypt from 'bcrypt';
import express from 'express';
import { body, validationResult } from 'express-validator';
import morgan from 'morgan';

// Rate limiting middleware
const apiLimiter = rateLimit({
  windowMs: 15 * 60 * 1000, // 15 minutes
  max: 100, // limit each IP to 100 requests per windowMs
  message: 'Too many requests from this IP, please try again later.'
});

// CORS configuration
const corsOptions = {
  origin: 'https://yourdomain.com', // Change to your domain
  optionsSuccessStatus: 200
};

// Password hashing
const hashPassword = async (password: string): Promise<string> => {
  const saltRounds = 10;
  return await bcrypt.hash(password, saltRounds);
};

// Input validation and sanitization
const validateRegistration = [
  body('username').isString().isLength({ min: 3 }).trim().escape(),
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({ min: 8 })
];

// Validate inputs middleware
const validateInputs = (req: Request, res: Response, next: NextFunction) => {
  const errors = validationResult(req);
  if (!errors.isEmpty()) {
    return res.status(400).json({ errors: errors.array() });
  }
  next();
};

// Session management
const sessionMiddleware = (req: Request, res: Response, next: NextFunction) => {
  if (!req.session) {
    return res.status(401).json({ error: 'Session expired, please log in again.' });
  }
  req.session.cookie.maxAge = 30 * 60 * 1000; // 30 minutes
  next();
};

// Audit logging
const auditLogger = morgan('combined');

// Security headers
const securityHeaders = helmet();

// Express app setup
const app = express();
app.use(cors(corsOptions));
app.use(apiLimiter);
app.use(securityHeaders);
app.use(auditLogger);
app.use(express.json());

// Example usage
app.post('/api/register', validateRegistration, validateInputs, async (req: Request, res: Response) => {
  const { username, email, password } = req.body;
  const hash = await hashPassword(password);
  // Save user to the database
  res.status(201).json({ message: 'User registered successfully' });
});

export {
  validateRegistration,
  validateInputs,
  hashPassword,
  sessionMiddleware
};