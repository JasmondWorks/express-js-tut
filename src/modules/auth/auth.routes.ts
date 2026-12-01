import { NextFunction, Request, Response, Router } from 'express';
import { sendSuccessResponse } from '../../utils/response';
import { AuthService, JWT_SECRET } from './auth.service';
import { AuthRepository } from './auth.repository';
import { AuthPayload } from '../../types/user';
import jwt from 'jsonwebtoken';
import passport from 'passport';
import { AppError } from '../../utils/errorHandler';

const router = Router();

const authRepository = new AuthRepository();
const authService = new AuthService(authRepository);

router.post('/login/session', (req, res) => {
  const { username, password } = req.body;

  // Pass the request data into auth service and return the response if no error occurs (all errors are embedded in there)

  const user = authService.loginWithSession({ username, password });

  req.session.user = user;

  // Return the success response

  sendSuccessResponse(res, { message: 'Login successful', data: user, statusCode: 200 });
});
router.post('/login/jwt', (req, res) => {
  const { username, password } = req.body;

  const token = authService.loginWithJWT({ username, password });

  const user = jwt.verify(token, JWT_SECRET) as AuthPayload;

  const formattedExpDate = formatDate(new Date(user.exp! * 1000));
  const formattedIatDate = formatDate(new Date(user.iat! * 1000));

  console.log({
    ...user,
    iat: formattedIatDate,
    exp: formattedExpDate,
  });

  sendSuccessResponse(res, {
    message: 'Login successful',
    data: {
      token,
      user: {
        id: user.id,
        username: user.username,
      },
    },
    statusCode: 200,
  });
});

// Routes for Google OAuth (Initiate google auth)
router.get('/google', passport.authenticate('google', { scope: ['profile', 'email'] }));

// Not called manually (Google redirects users to this route)
router.get(
  '/google/callback',
  passport.authenticate('google', { failureRedirect: '/login' }),
  (_req, res) => {
    // Successful authentication
  res.redirect('/api/profile');
  }
);

// Logout route
router.get('/logout', (req, res, next) => {
  req.logout(err => {
    if (err) return next(err); // Let errorMiddleware handle it
    res.redirect('/');
  });
});

function formatDate(date: Date) {
  return new Intl.DateTimeFormat('en-US', {
    year: 'numeric',
    month: 'short',
    day: '2-digit',
    hour: '2-digit',
    minute: '2-digit',
    hour12: true,
  }).format(date);
}

export const authRouter = router;
