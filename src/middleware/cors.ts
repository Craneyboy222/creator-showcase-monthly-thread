import { Request, Response, NextFunction } from 'express';
import cors from 'cors';

export const corsOptions = {
  origin: 'https://your-allowed-origin.com',
  methods: ['GET', 'POST', 'PUT', 'DELETE'],
  allowedHeaders: ['Content-Type', 'Authorization']
};

export const corsMiddleware = cors(corsOptions);