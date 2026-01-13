'use client';

import React from 'react';
import { Station, Train } from '@/types';
import { TrainCard } from './TrainCard';
import { motion } from 'framer-motion';
import { MapPin, ArrowRight, AlertCircle } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/Card';
import { RouteSkeleton } from '@/components/ui/Skeleton';

interface RouteResultsProps {
  fromStation: Station | null;
  toStation: Station | null;
  trains: Train[];
  loading?: boolean;
  error?: string | null;
  distance?: number;
  estimatedTravelTime?: string;
  stops?: Station[];
}

export const RouteResults: React.FC<RouteResultsProps> = ({
  fromStation,
  toStation,
  trains,
  loading = false,
  error = null,
  distance,
  estimatedTravelTime,
  stops = []
}) => {
  if (error) {
    return (
      <Card className="border-red-200 bg-red-50">
        <CardContent className="pt-6">
          <div className="flex items-center gap-3">
            <AlertCircle className="w-6 h-6 text-red-600" />
            <div>
              <h3 className="font-semibold text-red-900">Search Error</h3>
              <p className="text-sm text-red-800">{error}</p>
            </div>
          </div>
        </CardContent>
      </Card>
    );
  }

  if (loading) {
    return <RouteSkeleton />;
  }

  if (!fromStation || !toStation) {
    return null;
  }

  if (trains.length === 0) {
    return (
      <Card>
        <CardContent className="pt-12 pb-12 text-center">
          <div className="text-gray-400 text-4xl mb-4">🚂</div>
          <h3 className="font-semibold text-gray-900 text-lg mb-2">No trains found</h3>
          <p className="text-gray-600">Try adjusting your search criteria</p>
        </CardContent>
      </Card>
    );
  }

  return (
    <motion.div className="space-y-6">
      {/* Route Header */}
      <Card>
        <CardContent className="pt-6">
          <div className="flex items-center gap-4 mb-4">
            <div>
              <p className="text-xs text-gray-500 uppercase">From</p>
              <p className="font-bold text-gray-900">{fromStation.name}</p>
            </div>
            <ArrowRight className="w-5 h-5 text-blue-600 flex-shrink-0" />
            <div>
              <p className="text-xs text-gray-500 uppercase">To</p>
              <p className="font-bold text-gray-900">{toStation.name}</p>
            </div>
          </div>

          {(distance || estimatedTravelTime) && (
            <div className="grid grid-cols-2 gap-4 pt-4 border-t border-gray-200">
              {distance && (
                <div>
                  <p className="text-xs text-gray-500 mb-1">Distance</p>
                  <p className="font-semibold text-gray-900">{distance} km</p>
                </div>
              )}
              {estimatedTravelTime && (
                <div>
                  <p className="text-xs text-gray-500 mb-1">Est. Travel Time</p>
                  <p className="font-semibold text-gray-900">{estimatedTravelTime}</p>
                </div>
              )}
            </div>
          )}
        </CardContent>
      </Card>

      {/* Trains */}
      <div className="space-y-4">
        <h3 className="font-bold text-gray-900 text-lg">Available Trains</h3>
        {trains.map((train, index) => (
          <motion.div
            key={train.number}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <TrainCard
              trainNumber={train.number}
              trainName={train.name}
              departureTime={train.departureTime}
              arrivalTime={train.arrivalTime}
              status={train.status}
              delayMinutes={train.delayMinutes}
              stopsCount={train.stopsCount}
            />
          </motion.div>
        ))}
      </div>

      {/* Stops */}
      {stops.length > 0 && (
        <Card>
          <CardHeader>
            <CardTitle>Stations on this route</CardTitle>
          </CardHeader>
          <CardContent>
            <div className="space-y-2">
              {stops.map((station, index) => (
                <motion.div
                  key={station.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className="flex items-center gap-3 py-2 border-b border-gray-100 last:border-b-0"
                >
                  <div className="w-2 h-2 rounded-full bg-blue-600" />
                  <span className="text-gray-900">{station.name}</span>
                  {index === 0 && <span className="text-xs bg-blue-100 text-blue-800 px-2 py-1 rounded">Start</span>}
                  {index === stops.length - 1 && (
                    <span className="text-xs bg-green-100 text-green-800 px-2 py-1 rounded">End</span>
                  )}
                </motion.div>
              ))}
            </div>
          </CardContent>
        </Card>
      )}
    </motion.div>
  );
};
