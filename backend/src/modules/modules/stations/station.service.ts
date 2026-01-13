import { Station, IStation } from './station.model';
import { DEFAULT_CITY } from '../../constants/cities';
import { AppError } from '../../middlewares/error.middleware';

export class StationService {
  async searchStations(
    search?: string,
    page: number = 1,
    limit: number = 20
  ): Promise<{
    stations: IStation[];
    total: number;
    page: number;
    pages: number;
  }> {
    const skip = (page - 1) * limit;

    let query: any = { city: DEFAULT_CITY };

    if (search) {
      query.$text = { $search: search };
    }

    const [stations, total] = await Promise.all([
      Station.find(query).skip(skip).limit(limit),
      Station.countDocuments(query),
    ]);

    return {
      stations,
      total,
      page,
      pages: Math.ceil(total / limit),
    };
  }

  async getStationById(id: string): Promise<IStation> {
    const station = await Station.findOne({
      _id: id,
      city: DEFAULT_CITY,
    });

    if (!station) {
      throw new AppError('Station not found', 404);
    }

    return station;
  }

  async getNearbyStations(
    latitude: number,
    longitude: number,
    radiusKm: number = 5
  ): Promise<IStation[]> {
    const radiusInMeters = radiusKm * 1000;

    const stations = await Station.find({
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
    });

    return stations;
  }

  async getAllStations(): Promise<IStation[]> {
    return Station.find({ city: DEFAULT_CITY });
  }
}

export const stationService = new StationService();
