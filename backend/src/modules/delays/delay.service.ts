import { DelayReport, IDelayReport } from './delay.model';
import { Station } from '../stations/station.model';
import { AppError } from '../../middlewares/error.middleware';

export class DelayService {
  async reportDelay(
    trainNumber: string,
    stationId: string,
    delayMinutes: number,
    reason: string,
    userId?: string
  ): Promise<IDelayReport> {
    // Validate station exists
    const station = await Station.findById(stationId);
    if (!station) {
      throw new AppError('Station not found', 404);
    }

    const delay = new DelayReport({
      trainNumber: trainNumber.toUpperCase(),
      stationId,
      delayMinutes,
      reason,
      ...(userId && { reportedBy: userId }),
    });

    await delay.save();
    return delay;
  }

  async getRecentDelays(trainNumber?: string, limit: number = 10): Promise<IDelayReport[]> {
    let query: any = {
      createdAt: { $gte: new Date(Date.now() - 24 * 60 * 60 * 1000) }, // Last 24 hours
    };

    if (trainNumber) {
      query.trainNumber = trainNumber.toUpperCase();
    }

    return DelayReport.find(query)
      .sort({ createdAt: -1 })
      .limit(limit)
      .populate('stationId', 'stationName stationCode')
      .populate('reportedBy', 'name email');
  }

  async getDelaysByTrain(trainNumber: string): Promise<IDelayReport[]> {
    return DelayReport.find({ trainNumber: trainNumber.toUpperCase() })
      .sort({ createdAt: -1 })
      .limit(30)
      .populate('stationId');
  }
}

export const delayService = new DelayService();
