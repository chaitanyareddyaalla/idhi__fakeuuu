'use client';

import React from 'react';
import Link from 'next/link';
import { useRouter } from 'next/navigation';
import { motion } from 'framer-motion';
import { Button } from '@/components/ui/Button';
import { ROUTES } from '@/constants/app';
import { useAuth } from '@/hooks/useAuth';
import { Train, MapPin, Zap, Shield } from 'lucide-react';

export default function Home() {
  const router = useRouter();
  const { isAuthenticated } = useAuth();

  const handleGetStarted = () => {
    if (isAuthenticated) {
      router.push(ROUTES.DASHBOARD);
    } else {
      router.push(ROUTES.LOGIN);
    }
  };

  return (
    <div className="bg-gradient-to-b from-blue-50 to-white">
      {/* Hero Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          className="text-center"
        >
          <div className="flex justify-center mb-6">
            <div className="bg-blue-100 p-4 rounded-full">
              <Train className="w-12 h-12 text-blue-600" />
            </div>
          </div>
          <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-gray-900 mb-4">
            Navigate Chennai's Local Trains
          </h1>
          <p className="text-lg sm:text-xl text-gray-600 mb-8 max-w-2xl mx-auto">
            Find the perfect train route, check real-time delays, and explore stations with nearby attractions.
          </p>
          <Button
            variant="primary"
            size="lg"
            onClick={handleGetStarted}
            className="text-lg px-8 py-4"
          >
            {isAuthenticated ? 'Go to Dashboard' : 'Get Started'}
          </Button>
        </motion.div>
      </section>

      {/* Features Section */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 sm:py-24">
        <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 text-center mb-12">
          Why Choose Us?
        </h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
          {[
            {
              icon: <MapPin className="w-8 h-8" />,
              title: 'Smart Route Finder',
              description: 'Search and find the best trains between any two stations in seconds'
            },
            {
              icon: <Zap className="w-8 h-8" />,
              title: 'Real-time Updates',
              description: 'Stay informed with live train delays and status updates'
            },
            {
              icon: <Shield className="w-8 h-8" />,
              title: 'Explore Attractions',
              description: 'Discover places to visit near your destination station'
            }
          ].map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 20 }}
              whileInView={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
              viewport={{ once: true }}
              className="bg-white rounded-lg p-6 border border-gray-200 hover:shadow-lg transition-shadow"
            >
              <div className="text-blue-600 mb-4">{feature.icon}</div>
              <h3 className="text-xl font-semibold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-gray-600">{feature.description}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* CTA Section */}
      <section className="bg-blue-600 text-white py-16 sm:py-24">
        <motion.div
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          viewport={{ once: true }}
          className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center"
        >
          <h2 className="text-3xl sm:text-4xl font-bold mb-6">
            Ready to find your train?
          </h2>
          <p className="text-lg text-blue-100 mb-8">
            Join thousands of Chennai commuters using Local Train Routes daily
          </p>
          <Button
            variant="secondary"
            size="lg"
            onClick={handleGetStarted}
            className="text-lg px-8 py-4"
          >
            {isAuthenticated ? 'Go to Dashboard' : 'Sign Up Free'}
          </Button>
        </motion.div>
      </section>
    </div>
  );
}
