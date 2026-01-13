'use client';

import React from 'react';
import { motion } from 'framer-motion';

export const Skeleton = ({ className = '' }: { className?: string }) => (
  <motion.div
    className={`bg-gray-200 rounded ${className}`}
    animate={{ opacity: [0.6, 1, 0.6] }}
    transition={{ duration: 1.5, repeat: Infinity }}
  />
);

export const RouteSkeleton = () => (
  <div className="space-y-4">
    {[1, 2, 3].map((i) => (
      <div key={i} className="border border-gray-200 rounded-lg p-4 space-y-3">
        <Skeleton className="h-6 w-48" />
        <Skeleton className="h-4 w-32" />
        <Skeleton className="h-4 w-40" />
      </div>
    ))}
  </div>
);

export const StationDetailSkeleton = () => (
  <div className="space-y-4">
    <Skeleton className="h-10 w-64" />
    <Skeleton className="h-20 w-full" />
    <div className="space-y-2">
      {[1, 2, 3, 4].map((i) => (
        <Skeleton key={i} className="h-24 w-full" />
      ))}
    </div>
  </div>
);
