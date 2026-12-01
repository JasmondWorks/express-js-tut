// src/types/express.d.ts

import 'express-session';
import { OAuthUser, User } from './user';

declare global {
  namespace Express {
    // Passport uses Express.User for req.user — override it here
    // interface User extends OAuthUser {}
    interface User {}
    interface Request {
      apiKeys?: {
        key: string;
        owner: string;
        permissions: string[];
      };
    }
  }
}

declare module 'express-session' {
  interface SessionData {
    user?: {
      id: number;
      username: string;
    };
  }
}
