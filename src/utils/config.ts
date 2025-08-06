/* Configuration */
import * as dotenv from 'dotenv';
dotenv.config();

export const config = {
  database: {
    host: process.env.DB_HOST || 'localhost',
    port: parseInt(process.env.DB_PORT || '5432'),
    user: process.env.DB_USER || 'user',
    password: process.env.DB_PASSWORD || 'password',
    database: process.env.DB_NAME || 'enterprise_db'
  },
  jwt: {
    secret: process.env.JWT_SECRET || 'supersecret',
    expiresIn: '1d'
  },
  aws: {
    s3: {
      bucketName: process.env.AWS_S3_BUCKET || 'enterprise-bucket'
    }
  }
};
