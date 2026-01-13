'use client';

import React, { useEffect, useState } from 'react';
import { useParams } from 'next/navigation';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { StationHeader } from '@/components/station/StationHeader';
import { PlacesNearby } from '@/components/station/PlacesNearby';
import { Station, Place } from '@/types';
import { stationAPI, placesAPI } from '@/lib/api';
import { motion } from 'framer-motion';
import { AlertCircle } from 'lucide-react';
import { toast } from 'sonner';

export default function StationPage() {
  const params = useParams();
  const stationId = params.id as string;

  const [station, setStation] = useState<Station | null>(null);
  const [places, setPlaces] = useState<Place[]>([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    const fetchData = async () => {
      setLoading(true);
      setError(null);
      try {
        const stationData = await stationAPI.getById(stationId);
        setStation(stationData);

        const placesData = await placesAPI.getNearby(stationId);
        setPlaces(placesData);
      } catch (err: any) {
        const message = err.response?.data?.message || 'Failed to load station details';
        setError(message);
        toast.error(message);
      } finally {
        setLoading(false);
      }
    };

    if (stationId) {
      fetchData();
    }
  }, [stationId]);

  return (
    <ProtectedRoute>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-8"
        >
          <StationHeader station={station} loading={loading} />

          {error && (
            <div className="bg-red-50 border border-red-200 rounded-lg p-4 flex items-center gap-3">
              <AlertCircle className="w-6 h-6 text-red-600" />
              <div>
                <h3 className="font-semibold text-red-900">Error</h3>
                <p className="text-sm text-red-800">{error}</p>
              </div>
            </div>
          )}

          <PlacesNearby places={places} loading={loading} />

          {/* Emergency Contacts Section */}
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2 }}
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-4">Emergency Contacts</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-2">Police</p>
                <p className="font-bold text-gray-900">100</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-2">Ambulance</p>
                <p className="font-bold text-gray-900">102</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-2">Fire</p>
                <p className="font-bold text-gray-900">101</p>
              </div>
              <div className="bg-white border border-gray-200 rounded-lg p-4">
                <p className="text-sm text-gray-600 mb-2">Railway Police</p>
                <p className="font-bold text-gray-900">1800-111-139</p>
              </div>
            </div>
          </motion.div>
        </motion.div>
      </div>
    </ProtectedRoute>
  );
}
