import { AppError } from '../../utils/errorHandler';
import { LoginDTO } from './auth.dtos';
import { AuthRepository } from './auth.repository';

import jwt from 'jsonwebtoken';

const users = [{ id: 1, username: 'jasmond', password: 'olaola03' }];
export const JWT_SECRET = 'your-jwt-secret-key';

export class AuthService {
  constructor(private readonly authRepository: AuthRepository) {}

  loginWithSession(data: LoginDTO) {
    const user = this.findUser(data);

    const isPasswordCorrect = data.password === user.password;

    if (!isPasswordCorrect) throw new AppError('Invalid credentials');

    return {
      id: user.id,
      username: user.username,
    };
  }
  loginWithJWT(data: LoginDTO) {
    const user = this.findUser(data);

    const payload = {
      id: crypto.randomUUID(),
      username: user.username,
    };

    const token = jwt.sign(payload, JWT_SECRET, { expiresIn: '1m' });

    return token;
  }

  findUser(data: LoginDTO) {
    const user = users.find(u => u.username === data.username);
    if (!user) throw new AppError('User not found');

    return user;
  }
}
