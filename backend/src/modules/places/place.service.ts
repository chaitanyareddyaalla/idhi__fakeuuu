import { FamousPlace, IFamousPlace } from './place.model';
import { DEFAULT_CITY } from '../../constants/cities';
import { AppError } from '../../middlewares/error.middleware';

export class PlaceService {
  async getPlacesByStation(
    stationId: string,
    category?: string
  ): Promise<IFamousPlace[]> {
    let query: any = {
      city: DEFAULT_CITY,
      nearStationId: stationId,
    };

    if (category) {
      query.category = category;
    }

    return FamousPlace.find(query).populate('nearStationId', 'stationName stationCode');
  }

  async getNearbyPlaces(
    latitude: number,
    longitude: number,
    radiusKm: number = 2,
    category?: string
  ): Promise<IFamousPlace[]> {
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

    if (category) {
      query.category = category;
    }

    return FamousPlace.find(query)
      .populate('nearStationId', 'stationName stationCode')
      .limit(20);
  }
}

export const placeService = new PlaceService();
