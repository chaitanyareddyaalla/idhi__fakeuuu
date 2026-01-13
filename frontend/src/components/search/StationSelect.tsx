'use client';

import React, { useState, useEffect } from 'react';
import { Input } from '@/components/ui/Input';
import { Station } from '@/types';
import { stationAPI } from '@/lib/api';
import { useDebounce } from '@/hooks/useDebounce';
import { motion, AnimatePresence } from 'framer-motion';
import { Search, MapPin } from 'lucide-react';

interface StationSelectProps {
  placeholder?: string;
  value?: Station | null;
  onChange: (station: Station | null) => void;
  excludeId?: string;
}

export const StationSelect: React.FC<StationSelectProps> = ({
  placeholder = 'Search station...',
  value,
  onChange,
  excludeId
}) => {
  const [query, setQuery] = useState('');
  const [stations, setStations] = useState<Station[]>([]);
  const [isOpen, setIsOpen] = useState(false);
  const [loading, setLoading] = useState(false);
  const debouncedQuery = useDebounce(query, 300);

  useEffect(() => {
    if (debouncedQuery.length < 2) {
      setStations([]);
      return;
    }

    const fetchStations = async () => {
      setLoading(true);
      try {
        const response = await stationAPI.search(debouncedQuery);
        const filtered = response.filter((s: Station) => s.id !== excludeId);
        setStations(filtered);
      } catch (error) {
        console.error('Failed to fetch stations:', error);
        setStations([]);
      } finally {
        setLoading(false);
      }
    };

    fetchStations();
  }, [debouncedQuery, excludeId]);

  const handleSelect = (station: Station) => {
    onChange(station);
    setQuery('');
    setIsOpen(false);
  };

  return (
    <div className="relative">
      <div className="relative">
        <MapPin className="absolute left-3 top-1/2 transform -translate-y-1/2 text-gray-400 w-5 h-5" />
        <Input
          type="text"
          placeholder={placeholder}
          value={value ? value.name : query}
          onChange={(e) => {
            setQuery(e.target.value);
            setIsOpen(true);
          }}
          onFocus={() => setIsOpen(true)}
          className="pl-10"
        />
      </div>

      <AnimatePresence>
        {isOpen && (query.length > 0 || stations.length > 0) && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -10 }}
            className="absolute top-full left-0 right-0 mt-2 bg-white border border-gray-200 rounded-lg shadow-lg z-50"
          >
            {loading ? (
              <div className="p-4 text-center text-gray-500">Searching...</div>
            ) : stations.length === 0 && query.length > 0 ? (
              <div className="p-4 text-center text-gray-500">No stations found</div>
            ) : (
              <ul className="max-h-60 overflow-y-auto">
                {stations.map((station) => (
                  <motion.li
                    key={station.id}
                    whileHover={{ backgroundColor: '#f3f4f6' }}
                    onClick={() => handleSelect(station)}
                    className="px-4 py-3 cursor-pointer flex items-center gap-3 border-b border-gray-100 last:border-b-0"
                  >
                    <MapPin className="w-4 h-4 text-blue-600" />
                    <div>
                      <p className="font-medium text-gray-900">{station.name}</p>
                      <p className="text-sm text-gray-500">{station.city}</p>
                    </div>
                  </motion.li>
                ))}
              </ul>
            )}
          </motion.div>
        )}
      </AnimatePresence>

      {value && (
        <button
          onClick={() => {
            onChange(null);
            setQuery('');
          }}
          className="absolute right-3 top-1/2 transform -translate-y-1/2 text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>
      )}
    </div>
  );
};
