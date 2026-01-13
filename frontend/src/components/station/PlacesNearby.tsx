'use client';

import React from 'react';
import { Place } from '@/types';
import { PlaceCard } from './PlaceCard';
import { motion } from 'framer-motion';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { MapPin } from 'lucide-react';

interface PlacesNearbyProps {
  places: Place[];
  loading?: boolean;
}

export const PlacesNearby: React.FC<PlacesNearbyProps> = ({ places, loading }) => {
  if (loading) {
    return (
      <Card>
        <CardContent className="pt-6">
          <div className="space-y-4">
            {[1, 2, 3, 4].map((i) => (
              <div key={i} className="h-24 bg-gray-200 rounded-lg animate-pulse" />
            ))}
          </div>
        </CardContent>
      </Card>
    );
  }

  if (places.length === 0) {
    return (
      <Card>
        <CardContent className="pt-12 pb-12 text-center">
          <MapPin className="w-12 h-12 text-gray-300 mx-auto mb-4" />
          <h3 className="font-semibold text-gray-900 mb-2">No places found nearby</h3>
          <p className="text-gray-600">Check back soon for more attractions</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <motion.div>
      <h2 className="text-2xl font-bold text-gray-900 mb-4">Places to Visit Nearby</h2>
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {places.map((place, index) => (
          <motion.div
            key={place.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <PlaceCard place={place} />
          </motion.div>
        ))}
      </div>
    </motion.div>
  );
};
