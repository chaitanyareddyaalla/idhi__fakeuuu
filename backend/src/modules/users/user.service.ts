import { User, IUser } from './user.model';
import { AppError } from '../../middlewares/error.middleware';

export class UserService {
  async updatePreferences(
    userId: string,
    defaultStation?: string,
    frequentStations?: string[]
  ): Promise<IUser> {
    const user = await User.findById(userId);
    if (!user) {
      throw new AppError('User not found', 404);
    }

    if (defaultStation) {
      user.preferences.defaultStation = defaultStation;
    }

    if (frequentStations) {
      user.preferences.frequentStations = frequentStations;
    }

    await user.save();
    return user;
  }

  async saveRoute(userId: string, trainScheduleId: string): Promise<IUser> {
    const user = await User.findById(userId);
    if (!user) {
      throw new AppError('User not found', 404);
    }

    if (!user.savedRoutes.includes(trainScheduleId)) {
      user.savedRoutes.push(trainScheduleId);
      await user.save();
    }

    return user;
  }

  async getSavedRoutes(userId: string): Promise<IUser> {
    const user = await User.findById(userId).populate('savedRoutes');
    if (!user) {
      throw new AppError('User not found', 404);
    }
    return user;
  }

  async removeRoute(userId: string, trainScheduleId: string): Promise<IUser> {
    const user = await User.findById(userId);
    if (!user) {
      throw new AppError('User not found', 404);
    }

    user.savedRoutes = user.savedRoutes.filter((id) => id.toString() !== trainScheduleId);
    await user.save();
    return user;
  }
}

export const userService = new UserService();
