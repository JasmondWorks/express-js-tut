import express, { Request, Response, Router } from 'express';
import speakeasy from 'speakeasy';
import QRCode from 'qrcode';
import jwt from 'jsonwebtoken';
import { AppError } from '../../utils/errorHandler';

const router = Router();

// In-memory database (use a real database in production)
interface User {
  id: number;
  username: string;
  password: string;
  mfaSecret: string;
  mfaEnabled: boolean;
}

const users: User[] = [];

const JWT_SECRET = process.env.JWT_SECRET || 'your-jwt-secret-key';

// Step 1: Register a user and set up MFA
router.post('/register', async (req: Request, res: Response) => {
  const { username, password } = req.body;

  // Check if user already exists
  if (users.find(user => user.username === username)) {
    throw new AppError('Username already exists', 404);
  }

  // Generate secret for TOTP
  const secret = speakeasy.generateSecret({
    name: `MyApp:${username}`,
  });

  // Create user
  const newUser: User = {
    id: users.length + 1,
    username,
    password, // Hash passwords in production!
    mfaSecret: secret.base32,
    mfaEnabled: false,
  };

  users.push(newUser);

  // Generate QR code for TOTP setup
  try {
    const qrCode = await QRCode.toDataURL(secret.otpauth_url!);

    return res.json({
      message: 'User registered. Please set up MFA.',
      user: {
        id: newUser.id,
        username: newUser.username,
      },
      mfaSecret: secret.base32,
      qrCode,
    });
  } catch (error) {
    return res.status(500).json({
      message: 'Error generating QR code',
    });
  }
});

export const mfaAuthRouter = router;
