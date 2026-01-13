'use client';

import React from 'react';
import { Train, getDelayColor, getDelayLabel, formatTime } from '@/lib/utils';
import { Badge } from '@/components/ui/Badge';
import { motion } from 'framer-motion';
import { Clock, MapPin } from 'lucide-react';

interface TrainCardProps {
  trainNumber: string;
  trainName: string;
  departureTime: string;
  arrivalTime: string;
  status: 'on-time' | 'delayed' | 'cancelled';
  delayMinutes?: number;
  stopsCount?: number;
  estimatedTravelTime?: string;
}

export const TrainCard: React.FC<TrainCardProps> = ({
  trainNumber,
  trainName,
  departureTime,
  arrivalTime,
  status,
  delayMinutes,
  stopsCount,
  estimatedTravelTime
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      whileHover={{ scale: 1.02, boxShadow: '0 10px 25px rgba(0,0,0,0.1)' }}
      className="bg-white border border-gray-200 rounded-lg p-4 sm:p-6 space-y-4 cursor-pointer"
    >
      <div className="flex items-start justify-between">
        <div>
          <h3 className="font-bold text-gray-900">{trainName}</h3>
          <p className="text-sm text-gray-500">Train #{trainNumber}</p>
        </div>
        <Badge variant={status === 'on-time' ? 'success' : status === 'delayed' ? 'warning' : 'danger'}>
          {getDelayLabel(status, delayMinutes)}
        </Badge>
      </div>

      <div className="grid grid-cols-2 gap-4 sm:gap-6">
        <div>
          <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Departure</p>
          <p className="text-lg sm:text-xl font-bold text-gray-900">{formatTime(departureTime)}</p>
        </div>
        <div>
          <p className="text-xs text-gray-500 uppercase font-semibold mb-1">Arrival</p>
          <p className="text-lg sm:text-xl font-bold text-gray-900">{formatTime(arrivalTime)}</p>
        </div>
      </div>

      <div className="flex flex-wrap gap-4 text-sm">
        {estimatedTravelTime && (
          <div className="flex items-center gap-1 text-gray-600">
            <Clock className="w-4 h-4" />
            <span>{estimatedTravelTime}</span>
          </div>
        )}
        {stopsCount !== undefined && (
          <div className="flex items-center gap-1 text-gray-600">
            <MapPin className="w-4 h-4" />
            <span>{stopsCount} stops</span>
          </div>
        )}
      </div>
    </motion.div>
  );
};
