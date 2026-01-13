'use client';

import React from 'react';
import { Place } from '@/types';
import { Badge } from '@/components/ui/Badge';
import { Card, CardContent } from '@/components/ui/Card';
import { getCategoryIcon } from '@/lib/utils';
import { motion } from 'framer-motion';
import { ExternalLink, MapPin, Star } from 'lucide-react';

interface PlaceCardProps {
  place: Place;
}

export const PlaceCard: React.FC<PlaceCardProps> = ({ place }) => {
  const mapsUrl = place.latitude && place.longitude
    ? `https://www.google.com/maps/search/?api=1&query=${place.latitude},${place.longitude}`
    : undefined;

  return (
    <motion.div whileHover={{ scale: 1.02 }}>
      <Card className="h-full overflow-hidden">
        <CardContent className="p-4 space-y-3">
          <div className="flex items-start justify-between">
            <div className="flex items-start gap-3 flex-1">
              <div className="text-2xl flex-shrink-0">{getCategoryIcon(place.category)}</div>
              <div className="flex-1">
                <h3 className="font-bold text-gray-900 line-clamp-2">{place.name}</h3>
                <Badge variant="secondary" className="mt-1 text-xs">
                  {place.category}
                </Badge>
              </div>
            </div>
          </div>

          <div className="flex items-center gap-1 text-sm text-gray-600">
            <MapPin className="w-4 h-4" />
            <span className="font-medium">{place.distance} km away</span>
          </div>

          {place.rating && (
            <div className="flex items-center gap-1 text-sm">
              <Star className="w-4 h-4 fill-yellow-400 text-yellow-400" />
              <span className="text-gray-900 font-medium">{place.rating.toFixed(1)}</span>
            </div>
          )}

          {place.description && (
            <p className="text-sm text-gray-600 line-clamp-2">{place.description}</p>
          )}

          {mapsUrl && (
            <a
              href={mapsUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex items-center gap-2 text-blue-600 hover:text-blue-800 font-medium text-sm mt-2"
            >
              <ExternalLink className="w-4 h-4" />
              View on Maps
            </a>
          )}
        </CardContent>
      </Card>
    </motion.div>
  );
};
