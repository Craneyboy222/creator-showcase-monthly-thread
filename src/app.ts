import express from 'express';
import morgan from 'morgan';
import helmet from 'helmet';
import cors from 'cors';
import { json, urlencoded } from 'body-parser';
import apiRoutes from './routes/api';
import errorHandler from './middleware/errorHandler';

const app = express();

// Middleware
app.use(helmet());
app.use(cors());
app.use(morgan('dev'));
app.use(json());
app.use(urlencoded({ extended: true }));

// Routes
app.use('/api', apiRoutes);

// Error handling
app.use(errorHandler);

export default app;