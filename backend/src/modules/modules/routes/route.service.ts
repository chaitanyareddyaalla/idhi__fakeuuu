import { TrainSchedule, ITrainSchedule, ITrainStop } from '../trains/train.model';
import { Station, IStation } from '../stations/station.model';
import { DelayReport } from '../delays/delay.model';
import { DEFAULT_CITY } from '../../constants/cities';
import { calculateTimeDifference } from '../../utils/distance';
import { predictETA } from '../../utils/etaPredictor';
import { AppError } from '../../middlewares/error.middleware';
import { Types } from 'mongoose';

export interface RouteOption {
  routeId: string;
  trainNumber: string;
  trainName: string;
  direction: string;
  type: 'SLOW' | 'FAST';
  departureTime: string;
  arrivalTime: string;
  stops: {
    stationId: string;
    stationName: string;
    arrivalTime: string;
    departureTime: string;
  }[];
  totalStops: number;
  interchangeStation?: {
    stationId: string;
    stationName: string;
  };
  travelTimeEstimate: number; // in minutes
  nextAvailableTrain: boolean;
  delayMinutes: number;
}

export class RouteService {
  /**
   * Find all possible routes between two stations
   * Returns direct trains and 1-interchange options
   */
  async searchRoutes(
    fromStationId: string,
    toStationId: string,
    searchTime?: string
  ): Promise<RouteOption[]> {
    // Validate stations exist
    const [fromStation, toStation] = await Promise.all([
      Station.findById(fromStationId),
      Station.findById(toStationId),
    ]);

    if (!fromStation || !toStation) {
      throw new AppError('One or both stations not found', 404);
    }

    const routes: RouteOption[] = [];

    // Get all trains with both stations
    const directTrains = await this.findDirectTrains(fromStationId, toStationId);
    routes.push(...directTrains);

    // Get 1-interchange routes
    const interchangeRoutes = await this.findInterchangeRoutes(fromStationId, toStationId);
    routes.push(...interchangeRoutes);

    // Filter by time if provided
    if (searchTime) {
      return routes.filter((route) => {
        const searchMin = this.timeToMinutes(searchTime);
        const depMin = this.timeToMinutes(route.departureTime);
        return depMin >= searchMin;
      });
    }

    return routes.sort((a, b) => this.timeToMinutes(a.departureTime) - this.timeToMinutes(b.departureTime));
  }

  private async findDirectTrains(
    fromStationId: string,
    toStationId: string
  ): Promise<RouteOption[]> {
    const trains = await TrainSchedule.find({
      city: DEFAULT_CITY,
      'stops.stationId': { $in: [fromStationId, toStationId] },
    }).populate('stops.stationId');

    const routes: RouteOption[] = [];

    for (const train of trains) {
      const fromIndex = train.stops.findIndex((s) =>
        s.stationId && (s.stationId as any)._id.toString() === fromStationId
      );
      const toIndex = train.stops.findIndex((s) =>
        s.stationId && (s.stationId as any)._id.toString() === toStationId
      );

      if (fromIndex !== -1 && toIndex !== -1 && fromIndex < toIndex) {
        const stops = train.stops.slice(fromIndex, toIndex + 1).map((stop) => ({
          stationId: (stop.stationId as any)._id.toString(),
          stationName: (stop.stationId as any).stationName,
          arrivalTime: stop.arrivalTime,
          departureTime: stop.departureTime,
        }));

        const travelTime = calculateTimeDifference(
          train.stops[fromIndex].departureTime,
          train.stops[toIndex].arrivalTime
        );

        // Get recent delays for this train
        const recentDelay = await this.getAverageDelay(train.trainNumber);

        routes.push({
          routeId: train._id.toString(),
          trainNumber: train.trainNumber,
          trainName: train.trainName,
          direction: train.direction,
          type: train.type,
          departureTime: train.stops[fromIndex].departureTime,
          arrivalTime: train.stops[toIndex].arrivalTime,
          stops,
          totalStops: stops.length,
          travelTimeEstimate: travelTime,
          nextAvailableTrain: true,
          delayMinutes: recentDelay,
        });
      }
    }

    return routes;
  }

  private async findInterchangeRoutes(
    fromStationId: string,
    toStationId: string
  ): Promise<RouteOption[]> {
    const routes: RouteOption[] = [];

    // Get all trains from source
    const firstTrains = await TrainSchedule.find({
      city: DEFAULT_CITY,
      'stops.stationId': fromStationId,
    }).populate('stops.stationId');

    // For each first train, find connecting trains at intermediate stations
    for (const firstTrain of firstTrains) {
      const fromIndex = firstTrain.stops.findIndex((s) =>
        s.stationId && (s.stationId as any)._id.toString() === fromStationId
      );

      if (fromIndex === -1) continue;

      // Get potential interchange stations (all stops after departure)
      const interchangeStops = firstTrain.stops.slice(fromIndex + 1);

      for (const interchange of interchangeStops) {
        if (!interchange.stationId) continue;

        const interchangeStationId = (interchange.stationId as any)._id.toString();
        const arrivalAtInterchange = interchange.arrivalTime;

        // Find second trains that depart from interchange and go to destination
        const secondTrains = await TrainSchedule.find({
          city: DEFAULT_CITY,
          'stops.stationId': { $in: [interchangeStationId, toStationId] },
        }).populate('stops.stationId');

        for (const secondTrain of secondTrains) {
          const interchangeIdx = secondTrain.stops.findIndex((s) =>
            s.stationId && (s.stationId as any)._id.toString() === interchangeStationId
          );
          const destIdx = secondTrain.stops.findIndex((s) =>
            s.stationId && (s.stationId as any)._id.toString() === toStationId
          );

          if (
            interchangeIdx !== -1 &&
            destIdx !== -1 &&
            interchangeIdx < destIdx &&
            this.timeToMinutes(secondTrain.stops[interchangeIdx].departureTime) >
              this.timeToMinutes(arrivalAtInterchange) - 15 // 15 min buffer
          ) {
            const stops = [
              {
                stationId: (firstTrain.stops[fromIndex].stationId as any)._id.toString(),
                stationName: (firstTrain.stops[fromIndex].stationId as any).stationName,
                arrivalTime: 'START',
                departureTime: firstTrain.stops[fromIndex].departureTime,
              },
              ...firstTrain.stops.slice(fromIndex + 1, interchangeIdx + 1).map((stop) => ({
                stationId: (stop.stationId as any)._id.toString(),
                stationName: (stop.stationId as any).stationName,
                arrivalTime: stop.arrivalTime,
                departureTime: stop.departureTime,
              })),
              ...secondTrain.stops.slice(interchangeIdx + 1, destIdx + 1).map((stop) => ({
                stationId: (stop.stationId as any)._id.toString(),
                stationName: (stop.stationId as any).stationName,
                arrivalTime: stop.arrivalTime,
                departureTime: stop.departureTime,
              })),
            ];

            const travelTime = calculateTimeDifference(
              firstTrain.stops[fromIndex].departureTime,
              secondTrain.stops[destIdx].arrivalTime
            );

            routes.push({
              routeId: `${firstTrain._id}-${secondTrain._id}`,
              trainNumber: `${firstTrain.trainNumber}/${secondTrain.trainNumber}`,
              trainName: `${firstTrain.trainName} / ${secondTrain.trainName}`,
              direction: firstTrain.direction,
              type: firstTrain.type,
              departureTime: firstTrain.stops[fromIndex].departureTime,
              arrivalTime: secondTrain.stops[destIdx].arrivalTime,
              stops,
              totalStops: stops.length,
              interchangeStation: {
                stationId: interchangeStationId,
                stationName: (interchange.stationId as any).stationName,
              },
              travelTimeEstimate: travelTime,
              nextAvailableTrain: true,
              delayMinutes: 0,
            });
          }
        }
      }
    }

    return routes;
  }

  async getETA(
    trainNumber: string,
    fromStationId: string,
    toStationId: string
  ): Promise<any> {
    const train = await TrainSchedule.findOne({
      trainNumber: trainNumber.toUpperCase(),
      city: DEFAULT_CITY,
    }).populate('stops.stationId');

    if (!train) {
      throw new AppError('Train not found', 404);
    }

    const fromIndex = train.stops.findIndex((s) =>
      s.stationId && (s.stationId as any)._id.toString() === fromStationId
    );
    const toIndex = train.stops.findIndex((s) =>
      s.stationId && (s.stationId as any)._id.toString() === toStationId
    );

    if (fromIndex === -1 || toIndex === -1 || fromIndex >= toIndex) {
      throw new AppError('Invalid route for this train', 400);
    }

    // Get recent delays
    const recentDelays = await DelayReport.find({
      trainNumber: train.trainNumber,
      createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
    });

    const eta = predictETA(
      train.trainNumber,
      train.stops[fromIndex].departureTime,
      train.stops[toIndex].arrivalTime,
      recentDelays
    );

    return {
      ...eta,
      fromStationId,
      toStationId,
    };
  }

  private async getAverageDelay(trainNumber: string): Promise<number> {
    const delays = await DelayReport.find({
      trainNumber,
      createdAt: { $gte: new Date(Date.now() - 7 * 24 * 60 * 60 * 1000) },
    });

    if (delays.length === 0) return 0;
    return Math.round(delays.reduce((sum, d) => sum + d.delayMinutes, 0) / delays.length);
  }

  private timeToMinutes(timeStr: string): number {
    const hours = parseInt(timeStr.substring(0, 2), 10);
    const minutes = parseInt(timeStr.substring(2, 4), 10);
    return hours * 60 + minutes;
  }
}

export const routeService = new RouteService();
