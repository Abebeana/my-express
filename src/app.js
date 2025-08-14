import express from 'express';
import cors from 'cors';
import userRoutes from './routes/userRoutes.js';
import userProfileRoutes from './routes/userProfileRoutes.js';
import authenticate from './middlewares/auth.js';
import errorHandler from './middlewares/errorHandler.js';

const app = express();

// Middleware
app.use(cors());
app.use(express.json());

// Routes
app.use('/api/users', authenticate, userRoutes);
app.use('/api/userprofiles', authenticate, userProfileRoutes);

// Error handling
app.use(errorHandler);

export default app;