'use client';

import React from 'react';
import { Station } from '@/types';
import { motion } from 'framer-motion';
import { MapPin, Phone } from 'lucide-react';

interface StationHeaderProps {
  station: Station | null;
  loading?: boolean;
}

export const StationHeader: React.FC<StationHeaderProps> = ({ station, loading }) => {
  if (loading) {
    return <div className="h-32 bg-gray-200 rounded-lg animate-pulse" />;
  }

  if (!station) {
    return null;
  }

  return (
    <motion.div
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className="bg-gradient-to-r from-blue-600 to-blue-800 text-white rounded-lg p-8 mb-8"
    >
      <div className="flex items-start gap-4">
        <div className="bg-white bg-opacity-20 p-3 rounded-full">
          <MapPin className="w-8 h-8" />
        </div>
        <div className="flex-1">
          <h1 className="text-3xl sm:text-4xl font-bold">{station.name}</h1>
          <p className="text-blue-100 mt-1">{station.city}</p>
          {station.code && <p className="text-blue-100 text-sm">Station Code: {station.code}</p>}
          {(station.latitude && station.longitude) && (
            <p className="text-blue-100 text-sm mt-1">
              {station.latitude.toFixed(4)}°, {station.longitude.toFixed(4)}°
            </p>
          )}
        </div>
      </div>
    </motion.div>
  );
};
