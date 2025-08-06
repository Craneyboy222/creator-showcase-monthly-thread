import helmet from 'helmet';
import rateLimit from 'express-rate-limit';
import { Express } from 'express';

export const securityConfig = (app: Express) => {
  app.use(helmet());

  const limiter = rateLimit({
    windowMs: 15 * 60 * 1000, // 15 minutes
    max: 100 // limit each IP to 100 requests per windowMs
  });

  app.use(limiter);
};