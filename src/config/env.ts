import dotenv from 'dotenv';
dotenv.config();

export const ENVIRONMENT = process.env.NODE_ENV || 'development';
export const PORT = process.env.PORT ? parseInt(process.env.PORT) : 3000;
export const DATABASE_URL = process.env.DATABASE_URL || 'postgresql://localhost:5432/forum';
export const JWT_SECRET = process.env.JWT_SECRET || 'supersecretkey';
export const AWS_ACCESS_KEY_ID = process.env.AWS_ACCESS_KEY_ID || '';
export const AWS_SECRET_ACCESS_KEY = process.env.AWS_SECRET_ACCESS_KEY || '';
export const S3_BUCKET_NAME = process.env.S3_BUCKET_NAME || 'forum-bucket';