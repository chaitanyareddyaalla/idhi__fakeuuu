'use client';

import React, { useState } from 'react';
import { StationSelect } from './StationSelect';
import { Button } from '@/components/ui/Button';
import { Card } from '@/components/ui/Card';
import { useRouteStore } from '@/store/route.store';
import { routeAPI } from '@/lib/api';
import { Station } from '@/types';
import { motion } from 'framer-motion';
import { ArrowRightLeft, Search } from 'lucide-react';
import { toast } from 'sonner';

interface SearchBarProps {
  onSearch?: () => void;
}

export const SearchBar: React.FC<SearchBarProps> = ({ onSearch }) => {
  const {
    fromStation,
    toStation,
    setFromStation,
    setToStation,
    setSearchResults,
    setLoading,
    setError,
    swapStations,
    addToHistory
  } = useRouteStore();

  const [localLoading, setLocalLoading] = useState(false);

  const handleSearch = async () => {
    if (!fromStation || !toStation) {
      toast.error('Please select both stations');
      return;
    }

    if (fromStation.id === toStation.id) {
      toast.error('Please select different stations');
      return;
    }

    setLocalLoading(true);
    setLoading(true);
    setError(null);

    try {
      const response = await routeAPI.search(fromStation.id, toStation.id);
      setSearchResults(response.routes || []);
      addToHistory();
      onSearch?.();
      toast.success('Routes found!');
    } catch (error: any) {
      const message = error.response?.data?.message || 'Failed to search routes';
      setError(message);
      toast.error(message);
    } finally {
      setLocalLoading(false);
      setLoading(false);
    }
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      className="space-y-4"
    >
      <Card className="p-6 space-y-4">
        <h2 className="text-2xl font-bold text-gray-900">Find a Route</h2>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">From</label>
            <StationSelect
              placeholder="Select departure station"
              value={fromStation}
              onChange={setFromStation}
              excludeId={toStation?.id}
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">To</label>
            <StationSelect
              placeholder="Select destination"
              value={toStation}
              onChange={setToStation}
              excludeId={fromStation?.id}
            />
          </div>
        </div>

        <div className="flex gap-2">
          <Button
            variant="outline"
            size="sm"
            onClick={swapStations}
            className="flex items-center gap-2"
          >
            <ArrowRightLeft className="w-4 h-4" />
            <span className="hidden sm:inline">Swap</span>
          </Button>

          <Button
            variant="primary"
            className="flex-1 flex items-center justify-center gap-2"
            isLoading={localLoading}
            onClick={handleSearch}
          >
            <Search className="w-4 h-4" />
            <span>Search Routes</span>
          </Button>
        </div>
      </Card>
    </motion.div>
  );
};
