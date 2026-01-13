import { TrainSchedule, ITrainSchedule } from './train.model';
import { DEFAULT_CITY } from '../../constants/cities';
import { AppError } from '../../middlewares/error.middleware';

export class TrainService {
  async searchTrains(
    stationId?: string,
    direction?: 'UP' | 'DOWN',
    type?: 'SLOW' | 'FAST'
  ): Promise<ITrainSchedule[]> {
    let query: any = { city: DEFAULT_CITY };

    if (stationId) {
      query['stops.stationId'] = stationId;
    }

    if (direction) {
      query.direction = direction;
    }

    if (type) {
      query.type = type;
    }

    return TrainSchedule.find(query).populate('stops.stationId');
  }

  async getTrainByNumber(trainNumber: string): Promise<ITrainSchedule> {
    const train = await TrainSchedule.findOne({
      trainNumber: trainNumber.toUpperCase(),
      city: DEFAULT_CITY,
    }).populate('stops.stationId');

    if (!train) {
      throw new AppError('Train not found', 404);
    }

    return train;
  }

  async getTrainSchedule(trainNumber: string): Promise<ITrainSchedule> {
    return this.getTrainByNumber(trainNumber);
  }

  async getAllTrains(): Promise<ITrainSchedule[]> {
    return TrainSchedule.find({ city: DEFAULT_CITY }).populate('stops.stationId');
  }
}

export const trainService = new TrainService();
