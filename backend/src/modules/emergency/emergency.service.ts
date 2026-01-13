import { EmergencyService, IEmergencyService } from './emergency.model';
import { DEFAULT_CITY } from '../../constants/cities';

export class EmergencyServiceService {
  async getEmergencyByStation(
    stationId: string,
    type?: string
  ): Promise<IEmergencyService[]> {
    let query: any = {
      city: DEFAULT_CITY,
      nearStationId: stationId,
    };

    if (type) {
      query.type = type;
    }

    return EmergencyService.find(query).populate('nearStationId', 'stationName stationCode');
  }

  async getNearbyEmergency(
    latitude: number,
    longitude: number,
    radiusKm: number = 2,
    type?: string
  ): Promise<IEmergencyService[]> {
    const radiusInMeters = radiusKm * 1000;

    let query: any = {
      city: DEFAULT_CITY,
      geo: {
        $near: {
          $geometry: {
            type: 'Point',
            coordinates: [longitude, latitude],
          },
          $maxDistance: radiusInMeters,
        },
      },
    };

    if (type) {
      query.type = type;
    }

    return EmergencyService.find(query)
      .populate('nearStationId', 'stationName stationCode')
      .limit(20);
  }
}

export const emergencyServiceService = new EmergencyServiceService();
