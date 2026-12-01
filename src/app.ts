import express from 'express';
import './config/passport'; // registers Google strategy + serialize/deserialize
import passport from './config/passport';
import session from 'express-session';

import { basicsRouter } from './basics';
import { apiRouter } from './api';
import { errorMiddleware } from './middlewares/errors.middleware';
import { errorRouter } from './middlewares/errors';
import { logTimePerRequest } from './middlewares/timeLog.middleware';
import { middleware1, middleware2 } from './middlewares/chain.middleware';
import { AppError } from './utils/errorHandler';
import { authRouter } from './modules/auth/auth.routes';
import { mfaAuthRouter } from './modules/auth/auth.mfa';

const app = express();

// Middleware to parse JSON req bodies
app.use(express.json());

// Middleware to parse URL-encoded request bodies
app.use(express.urlencoded({ extended: true }));

// 1. Configure express-session globally
app.use(
  session({
    secret: process.env.SESSION_SECRET || 'super-secret-key', // Sign the session ID cookie
    resave: false, // Don't save session if unmodified
    saveUninitialized: false, // Don't create session until something is stored
    cookie: {
      httpOnly: true, // Prevent client-side JS from reading the cookie
      secure: process.env.NODE_ENV === 'production', // Require HTTPS in production
      // maxAge: 1000 * 60 * 60 * 24, // 24 hours
      maxAge: 1000, // 24 hours
    },
  })
);

// Initialize Passport
app.use(passport.initialize());
app.use(passport.session());

// Time logging (app level)
app.use(logTimePerRequest);

// Middleware chain
app.use(middleware1);
app.use(middleware2);

app.get('/', (_req, res) => res.json({ message: 'GET request to home route' }));

// Routers
app.use('/basics', basicsRouter);
app.use('/api', apiRouter);
app.use('/error', errorRouter);
app.use('/auth', authRouter);
app.use('/mfaAuth', mfaAuthRouter);

// Catch-all 404
app.use((req, _res, next) => {
  next(new AppError(`404 - Cannot ${req.method} ${req.originalUrl}`, 404));
});

// Catches all errors from anywhere in the app
app.use(errorMiddleware);

export default app;
