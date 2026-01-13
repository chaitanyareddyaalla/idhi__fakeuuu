import mongoose, { Schema, Document, Types } from 'mongoose';
import { DEFAULT_CITY } from '../../constants/cities';

export interface ITrainStop {
  stationId: Types.ObjectId;
  arrivalTime: string; // HHMM format
  departureTime: string; // HHMM format
  stopNumber: number;
  distanceKm: number;
}

export interface ITrainSchedule extends Document {
  trainNumber: string;
  trainName: string;
  city: string;
  direction: 'UP' | 'DOWN';
  type: 'SLOW' | 'FAST';
  runsOn: string[]; // ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN']
  stops: ITrainStop[];
  createdAt: Date;
  updatedAt: Date;
}

const trainStopSchema = new Schema<ITrainStop>(
  {
    stationId: {
      type: Schema.Types.ObjectId,
      ref: 'Station',
      required: true,
    },
    arrivalTime: {
      type: String,
      required: true,
    },
    departureTime: {
      type: String,
      required: true,
    },
    stopNumber: {
      type: Number,
      required: true,
    },
    distanceKm: {
      type: Number,
      default: 0,
    },
  },
  { _id: false }
);

const trainScheduleSchema = new Schema<ITrainSchedule>(
  {
    trainNumber: {
      type: String,
      required: true,
      unique: true,
      uppercase: true,
    },
    trainName: {
      type: String,
      required: true,
      trim: true,
    },
    city: {
      type: String,
      default: DEFAULT_CITY,
      index: true,
    },
    direction: {
      type: String,
      enum: ['UP', 'DOWN'],
      required: true,
    },
    type: {
      type: String,
      enum: ['SLOW', 'FAST'],
      default: 'SLOW',
    },
    runsOn: [
      {
        type: String,
        enum: ['MON', 'TUE', 'WED', 'THU', 'FRI', 'SAT', 'SUN'],
      },
    ],
    stops: [trainStopSchema],
  },
  {
    timestamps: true,
  }
);

// Create indexes
trainScheduleSchema.index({ trainNumber: 1, city: 1 });
trainScheduleSchema.index({ 'stops.stationId': 1 });
trainScheduleSchema.index({ city: 1, direction: 1, type: 1 });

export const TrainSchedule = mongoose.model<ITrainSchedule>('TrainSchedule', trainScheduleSchema);
