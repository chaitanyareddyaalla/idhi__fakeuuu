'use client';

import React from 'react';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { SearchBar } from '@/components/search/SearchBar';
import { RouteResults } from '@/components/search/RouteResults';
import { useRouteStore } from '@/store/route.store';
import { motion } from 'framer-motion';

export default function SearchPage() {
  const { fromStation, toStation, searchResults, loading, error } = useRouteStore();

  return (
    <ProtectedRoute>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          className="space-y-8"
        >
          {/* Search Bar */}
          <SearchBar />

          {/* Results */}
          {(fromStation || toStation) && (
            <RouteResults
              fromStation={fromStation}
              toStation={toStation}
              trains={searchResults.flatMap(route => route.trains)}
              loading={loading}
              error={error}
              distance={searchResults[0]?.distance}
              estimatedTravelTime={searchResults[0]?.estimatedTravelTime}
              stops={searchResults[0]?.stops}
            />
          )}
        </motion.div>
      </div>
    </ProtectedRoute>
  );
}
