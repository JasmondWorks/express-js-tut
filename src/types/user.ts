import { JwtPayload } from 'jsonwebtoken';

export interface User {
  id: string;
  username: string;
}

// src/types/user.ts

export interface OAuthUser {
  id: string;
  displayName: string;
  email: string;
  provider: 'google';
}

export interface AuthPayload extends JwtPayload {
  id: string;
  username: string;
  // role: string;
}
