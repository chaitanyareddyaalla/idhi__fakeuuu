import mongoose from 'mongoose';
import { Station } from '../modules/stations/station.model';
import { TrainSchedule } from '../modules/trains/train.model';
import { FamousPlace } from '../modules/places/place.model';
import { EmergencyService } from '../modules/emergency/emergency.model';
import { connectDB, disconnectDB } from '../config/db';
import { logger } from '../utils/logger';
import stations from './chennaiStations.json';
import trains from './chennaiTrainSchedules.json';

const seedDatabase = async (): Promise<void> => {
  try {
    logger.info('Starting database seeding...');
    await connectDB();

    // Clear existing data
    await Promise.all([
      Station.deleteMany({}),
      TrainSchedule.deleteMany({}),
      FamousPlace.deleteMany({}),
      EmergencyService.deleteMany({}),
    ]);

    logger.info('Cleared existing data');

    // Seed stations
    const stationDocs = stations.map((station) => ({
      stationCode: station.stationCode,
      stationName: station.stationName,
      city: 'Chennai',
      geo: {
        type: 'Point',
        coordinates: station.coordinates,
      },
      tags: {
        junction: station.junction,
        terminal: station.terminal,
        metroConnect: station.metroConnect,
      },
    }));

    const savedStations = await Station.insertMany(stationDocs);
    logger.info(`Seeded ${savedStations.length} stations`);

    // Create station lookup
    const stationLookup = new Map(
      stations.map((s, idx) => [s.stationCode, savedStations[idx]._id.toString()])
    );

    // Seed trains
    const trainDocs = trains.map((train) => ({
      trainNumber: train.trainNumber,
      trainName: train.trainName,
      city: 'Chennai',
      direction: train.direction,
      type: train.type,
      runsOn: train.runsOn,
      stops: train.stops.map((stop) => ({
        stationId: new mongoose.Types.ObjectId(stationLookup.get(stop.stationCode)),
        arrivalTime: stop.arrivalTime,
        departureTime: stop.departureTime,
        stopNumber: stop.stopNumber,
        distanceKm: stop.distanceKm,
      })),
    }));

    const savedTrains = await TrainSchedule.insertMany(trainDocs);
    logger.info(`Seeded ${savedTrains.length} trains`);

    // Seed famous places
    const places = [
      {
        name: 'Marina Beach',
        category: 'beach',
        nearStationId: stationLookup.get('CBE'),
        description: 'Second longest beach in India with scenic beauty',
        geo: { type: 'Point', coordinates: [80.2811, 13.1447] },
      },
      {
        name: 'Kapaleeshwarar Temple',
        category: 'temple',
        nearStationId: stationLookup.get('EGMORE'),
        description: 'Ancient Hindu temple dedicated to Lord Shiva',
        geo: { type: 'Point', coordinates: [80.2631, 13.1825] },
      },
      {
        name: 'Express Avenue Mall',
        category: 'mall',
        nearStationId: stationLookup.get('NUNGAMBAKKAM'),
        description: 'Shopping mall with international and local brands',
        geo: { type: 'Point', coordinates: [80.2299, 13.0607] },
      },
      {
        name: 'Guindy National Park',
        category: 'park',
        nearStationId: stationLookup.get('ALANDUR'),
        description: 'Wildlife sanctuary in urban Chennai',
        geo: { type: 'Point', coordinates: [80.1579, 13.0009] },
      },
      {
        name: 'Government Museum',
        category: 'museum',
        nearStationId: stationLookup.get('EGMORE'),
        description: 'Museum with art, sculpture and bronze collections',
        geo: { type: 'Point', coordinates: [80.2481, 13.1625] },
      },
    ];

    const placeDocs = places.map((place) => ({
      ...place,
      city: 'Chennai',
      nearStationId: new mongoose.Types.ObjectId(place.nearStationId),
    }));

    const savedPlaces = await FamousPlace.insertMany(placeDocs);
    logger.info(`Seeded ${savedPlaces.length} famous places`);

    // Seed emergency services
    const emergencies = [
      {
        type: 'hospital',
        name: 'Apollo Hospitals',
        contact: '044-28293333',
        address: 'No. 21, Greams Road, New Delhi, 110001',
        nearStationId: stationLookup.get('EGMORE'),
        geo: { type: 'Point', coordinates: [80.2431, 13.1725] },
        is24x7: true,
      },
      {
        type: 'police',
        name: 'Chennai Central Police Station',
        contact: '044-28441555',
        address: 'Central Police Station, Egmore, Chennai',
        nearStationId: stationLookup.get('EGMORE'),
        geo: { type: 'Point', coordinates: [80.2481, 13.1675] },
        is24x7: true,
      },
      {
        type: 'helpdesk',
        name: 'Railway Helpdesk',
        contact: '139',
        address: 'Railway Station, Chennai Beach',
        nearStationId: stationLookup.get('CBE'),
        geo: { type: 'Point', coordinates: [80.2811, 13.1547] },
        is24x7: true,
      },
      {
        type: 'hospital',
        name: 'Fortis Hospitals',
        contact: '044-67050000',
        address: 'No. 1, Cathedral Road, Nungambakkam, Chennai',
        nearStationId: stationLookup.get('NUNGAMBAKKAM'),
        geo: { type: 'Point', coordinates: [80.2299, 13.0707] },
        is24x7: true,
      },
      {
        type: 'police',
        name: 'Tambaram Police Station',
        contact: '044-22220000',
        address: 'Tambaram, Chennai',
        nearStationId: stationLookup.get('TAMBARAM'),
        geo: { type: 'Point', coordinates: [80.1261, 13.9337] },
        is24x7: true,
      },
    ];

    const emergencyDocs = emergencies.map((emergency) => ({
      ...emergency,
      city: 'Chennai',
      nearStationId: new mongoose.Types.ObjectId(emergency.nearStationId),
    }));

    const savedEmergencies = await EmergencyService.insertMany(emergencyDocs);
    logger.info(`Seeded ${savedEmergencies.length} emergency services`);

    logger.info('Database seeding completed successfully!');
    process.exit(0);
  } catch (error) {
    logger.error('Seeding error:', error);
    process.exit(1);
  } finally {
    await disconnectDB();
  }
};

seedDatabase();
