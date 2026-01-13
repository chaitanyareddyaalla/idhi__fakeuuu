import mongoose, { Schema, Document, Types } from 'mongoose';
import { DEFAULT_CITY } from '../../constants/cities';

export interface IDelayReport extends Document {
  trainNumber: string;
  stationId: Types.ObjectId;
  delayMinutes: number;
  reason: string;
  reportedBy?: Types.ObjectId;
  createdAt: Date;
  updatedAt: Date;
}

const delayReportSchema = new Schema<IDelayReport>(
  {
    trainNumber: {
      type: String,
      required: true,
      uppercase: true,
      index: true,
    },
    stationId: {
      type: Schema.Types.ObjectId,
      ref: 'Station',
      required: true,
      index: true,
    },
    delayMinutes: {
      type: Number,
      required: true,
      min: 0,
    },
    reason: {
      type: String,
      required: true,
      trim: true,
    },
    reportedBy: {
      type: Schema.Types.ObjectId,
      ref: 'User',
    },
  },
  {
    timestamps: true,
  }
);

// Create indexes for queries
delayReportSchema.index({ trainNumber: 1, createdAt: -1 });
delayReportSchema.index({ stationId: 1, createdAt: -1 });
delayReportSchema.index({ createdAt: -1 }); // For recent delays

export const DelayReport = mongoose.model<IDelayReport>('DelayReport', delayReportSchema);
