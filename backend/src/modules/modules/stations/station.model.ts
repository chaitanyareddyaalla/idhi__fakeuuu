import mongoose, { Schema, Document } from 'mongoose';
import { DEFAULT_CITY } from '../../constants/cities';

export interface IStation extends Document {
  stationCode: string;
  stationName: string;
  city: string;
  geo: {
    type: 'Point';
    coordinates: [number, number]; // [longitude, latitude]
  };
  tags: {
    junction: boolean;
    terminal: boolean;
    metroConnect: boolean;
  };
  createdAt: Date;
  updatedAt: Date;
}

const stationSchema = new Schema<IStation>(
  {
    stationCode: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
    },
    stationName: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      default: DEFAULT_CITY,
      index: true,
    },
    geo: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number], // [lng, lat]
        required: true,
      },
    },
    tags: {
      junction: {
        type: Boolean,
        default: false,
      },
      terminal: {
        type: Boolean,
        default: false,
      },
      metroConnect: {
        type: Boolean,
        default: false,
      },
    },
  },
  {
    timestamps: true,
  }
);

// Create geospatial index
stationSchema.index({ geo: '2dsphere' });
// Create text index for search
stationSchema.index({ stationName: 'text', stationCode: 'text' });
// Index for city queries
stationSchema.index({ city: 1, stationCode: 1 });

export const Station = mongoose.model<IStation>('Station', stationSchema);
