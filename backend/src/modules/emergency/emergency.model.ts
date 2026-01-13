import mongoose, { Schema, Document, Types } from 'mongoose';
import { DEFAULT_CITY } from '../../constants/cities';

export interface IEmergencyService extends Document {
  type: 'hospital' | 'police' | 'helpdesk';
  name: string;
  contact: string;
  address: string;
  city: string;
  nearStationId: Types.ObjectId;
  geo: {
    type: 'Point';
    coordinates: [number, number];
  };
  is24x7: boolean;
  createdAt: Date;
}

const emergencyServiceSchema = new Schema<IEmergencyService>(
  {
    type: {
      type: String,
      enum: ['hospital', 'police', 'helpdesk'],
      required: true,
      index: true,
    },
    name: {
      type: String,
      required: true,
      trim: true,
    },
    contact: {
      type: String,
      required: true,
    },
    address: {
      type: String,
      required: true,
    },
    city: {
      type: String,
      default: DEFAULT_CITY,
      index: true,
    },
    nearStationId: {
      type: Schema.Types.ObjectId,
      ref: 'Station',
      required: true,
      index: true,
    },
    geo: {
      type: {
        type: String,
        enum: ['Point'],
        default: 'Point',
      },
      coordinates: {
        type: [Number],
        required: true,
      },
    },
    is24x7: {
      type: Boolean,
      default: true,
    },
  },
  {
    timestamps: true,
  }
);

emergencyServiceSchema.index({ geo: '2dsphere' });
emergencyServiceSchema.index({ city: 1, type: 1 });

export const EmergencyService = mongoose.model<IEmergencyService>(
  'EmergencyService',
  emergencyServiceSchema
);
