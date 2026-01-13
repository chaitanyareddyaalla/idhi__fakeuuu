import jwt, { SignOptions } from 'jsonwebtoken';
import { getEnv } from '../../config/env';
import { User, IUser } from '../users/user.model';
import { AppError } from '../../middlewares/error.middleware';

const env = getEnv();

export class AuthService {
  async register(name: string, email: string, password: string): Promise<IUser> {
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      throw new AppError('Email already registered', 400);
    }

    const user = new User({
      name,
      email,
      password,
      preferences: {
        frequentStations: [],
      },
    });

    await user.save();
    return user;
  }

  async login(email: string, password: string): Promise<{ user: IUser; token: string }> {
    const user = await User.findOne({ email }).select('+password');
    if (!user) {
      throw new AppError('Invalid email or password', 401);
    }

    const isPasswordValid = await user.comparePassword(password);
    if (!isPasswordValid) {
      throw new AppError('Invalid email or password', 401);
    }

    const token = jwt.sign(
      {
        id: user._id.toString(),
        email: user.email,
      },
      env.JWT_SECRET as any,
      { expiresIn: '7d' } as any
    );

    return { user, token };
  }

  async getProfile(userId: string): Promise<IUser> {
    const user = await User.findById(userId);
    if (!user) {
      throw new AppError('User not found', 404);
    }
    return user;
  }
}

export const authService = new AuthService();
