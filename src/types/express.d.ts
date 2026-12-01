// src/types/express.d.ts

import 'express-session';

declare global {
  namespace Express {
    // Passport already declares `interface User {}` in @types/passport;
    // extend it here if you want to enforce shared fields on req.user.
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
