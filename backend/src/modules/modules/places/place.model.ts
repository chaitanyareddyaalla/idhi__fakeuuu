import mongoose, { Schema, Document, Types } from 'mongoose';
import { DEFAULT_CITY } from '../../constants/cities';

export interface IFamousPlace extends Document {
  name: string;
  category: 'beach' | 'temple' | 'mall' | 'park' | 'museum' | 'monument';
  city: string;
  nearStationId: Types.ObjectId;
  description: string;
  geo: {
    type: 'Point';
    coordinates: [number, number];
  };
  createdAt: Date;
}

const famousPlaceSchema = new Schema<IFamousPlace>(
  {
    name: {
      type: String,
      required: true,
      trim: true,
    },
    category: {
      type: String,
      enum: ['beach', 'temple', 'mall', 'park', 'museum', 'monument'],
      required: true,
      index: true,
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
    description: {
      type: String,
      trim: true,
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
  },
  {
    timestamps: true,
  }
);

famousPlaceSchema.index({ geo: '2dsphere' });
famousPlaceSchema.index({ city: 1, category: 1 });

export const FamousPlace = mongoose.model<IFamousPlace>('FamousPlace', famousPlaceSchema);
