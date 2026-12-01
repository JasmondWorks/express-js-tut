import { NextFunction, Request, Response } from 'express';
import { AppError } from '../utils/errorHandler';
import jwt from 'jsonwebtoken';
import { JWT_SECRET } from '../modules/auth/auth.service';
import { AuthPayload } from '../types/user';

export const apiKeys = [
  { key: 'api-key-1', owner: 'client1', permissions: ['read'] },
  { key: 'api-key-2', owner: 'client2', permissions: ['read', 'write'] },
];

export const authenticate = (req: Request, _res: Response, next: NextFunction) => {
  const token = extractToken(req);

  if (token === 'secret-token') {
    req.user = { username: 'Femi', id: '123' };
    next();
  } else {
    throw new AppError('Invalid token');
  }
};

export const authenticateJWT = (req: Request, _res: Response, next: NextFunction) => {
  const token = extractToken(req);

  try {
    // Verify token
    const decoded = jwt.verify(token, JWT_SECRET) as AuthPayload;

    // Attach user to request
    req.user = decoded;

    next();
  } catch (error) {
    next(
      new AppError((error instanceof Error && error.message) || 'Invalid or expired token', 403)
    );
  }
};

// Middleware to check authentication
export const isAuthenticated = (req: Request, _res: Response, next: NextFunction) => {
  if (req.isAuthenticated()) {
    return next();
  }
  next(new AppError('You must be logged in to access this resource', 401));
};

// API key authentication middleware
export const authenticateApiKey = (req: Request, res: Response, next: NextFunction) => {
  const apiKey = req.headers['x-api-key'] || req.query.apiKey;

  if (!apiKey) {
    return res.status(401).json({
      error: 'API key is required',
      docs: 'https://your-api-docs.com/authentication',
    });
  }

  const keyData = apiKeys.find(k => k.key === apiKey);
  if (!keyData) {
    next(
      new AppError({
        message: 'Invalid API key',
        statusCode: 401,
        code: 'INVALID_API_KEY',
        details: {
          docs: 'https://your-api-docs.com/authentication',
          header: 'x-api-key',
        },
      })
    );
    return res.status(403).json({ error: 'Invalid API key' });
  }

  // Attach key data to request for use in route handlers
  req.apiKeys = keyData;
  next();
};

function extractToken(req: Request) {
  const authHeader = req.headers.authorization;

  if (!authHeader) throw new AppError('Authentication header missing');

  const token = authHeader.split(' ')[1];

  if (!token) throw new AppError('Token missing');

  return token;
}
