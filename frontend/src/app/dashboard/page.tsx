'use client';

import React, { useEffect } from 'react';
import { useRouter } from 'next/navigation';
import { ProtectedRoute } from '@/components/layout/ProtectedRoute';
import { SearchBar } from '@/components/search/SearchBar';
import { useAuth } from '@/hooks/useAuth';
import { useRouteStore } from '@/store/route.store';
import { Card, CardContent } from '@/components/ui/Card';
import { motion } from 'framer-motion';
import { Clock, Heart, TrendingUp } from 'lucide-react';

export default function DashboardPage() {
  const router = useRouter();
  const { user } = useAuth();
  const { searchHistory, loadHistoryFromStorage } = useRouteStore();

  useEffect(() => {
    loadHistoryFromStorage();
  }, [loadHistoryFromStorage]);

  const handleSearch = () => {
    router.push('/search');
  };

  return (
    <ProtectedRoute>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Welcome */}
        <motion.div
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12"
        >
          <h1 className="text-3xl sm:text-4xl font-bold text-gray-900">
            Welcome, {user?.name}! 👋
          </h1>
          <p className="text-gray-600 mt-2">Find the best trains in Chennai</p>
        </motion.div>

        {/* Search Section */}
        <SearchBar onSearch={handleSearch} />

        {/* Quick Stats */}
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
          className="grid grid-cols-1 md:grid-cols-3 gap-4 mt-8"
        >
          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-blue-100 p-3 rounded-full">
                  <TrendingUp className="w-6 h-6 text-blue-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">City</p>
                  <p className="font-bold text-gray-900">{user?.city}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-green-100 p-3 rounded-full">
                  <Clock className="w-6 h-6 text-green-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Recent Searches</p>
                  <p className="font-bold text-gray-900">{searchHistory.length}</p>
                </div>
              </div>
            </CardContent>
          </Card>

          <Card>
            <CardContent className="p-6">
              <div className="flex items-center gap-4">
                <div className="bg-orange-100 p-3 rounded-full">
                  <Heart className="w-6 h-6 text-orange-600" />
                </div>
                <div>
                  <p className="text-sm text-gray-600">Status</p>
                  <p className="font-bold text-gray-900">Active</p>
                </div>
              </div>
            </CardContent>
          </Card>
        </motion.div>

        {/* Recent Searches */}
        {searchHistory.length > 0 && (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.3 }}
            className="mt-12"
          >
            <h2 className="text-2xl font-bold text-gray-900 mb-6">Recent Searches</h2>
            <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
              {searchHistory.slice(0, 4).map((search, index) => (
                <motion.div
                  key={search.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.1 }}
                  onClick={() => {
                    useRouteStore.setState({
                      fromStation: search.fromStation,
                      toStation: search.toStation
                    });
                    router.push('/search');
                  }}
                  className="cursor-pointer"
                >
                  <Card className="hover:shadow-lg transition-shadow h-full">
                    <CardContent className="p-6">
                      <div className="flex items-center justify-between">
                        <div>
                          <p className="text-sm text-gray-600">From</p>
                          <p className="font-bold text-gray-900">{search.fromStation.name}</p>
                        </div>
                        <span className="text-gray-400">→</span>
                        <div>
                          <p className="text-sm text-gray-600">To</p>
                          <p className="font-bold text-gray-900">{search.toStation.name}</p>
                        </div>
                      </div>
                      <p className="text-xs text-gray-500 mt-3">
                        {new Date(search.searchedAt).toLocaleDateString()}
                      </p>
                    </CardContent>
                  </Card>
                </motion.div>
              ))}
            </div>
          </motion.div>
        )}
      </div>
    </ProtectedRoute>
  );
}
