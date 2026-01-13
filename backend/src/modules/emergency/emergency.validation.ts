import { z } from 'zod';

export const emergencyByStationSchema = z.object({
  query: z.object({
    stationId: z.string().min(1, 'Station ID is required'),
    type: z.enum(['hospital', 'police', 'helpdesk']).optional(),
  }),
});

export const nearbyEmergencySchema = z.object({
  query: z.object({
    lat: z.string().transform(Number).refine((n) => !isNaN(n), 'Invalid latitude'),
    lng: z.string().transform(Number).refine((n) => !isNaN(n), 'Invalid longitude'),
    radiusKm: z.string().transform(Number).optional().default('2'),
    type: z.enum(['hospital', 'police', 'helpdesk']).optional(),
  }),
});

export type EmergencyByStationInput = z.infer<typeof emergencyByStationSchema>;
export type NearbyEmergencyInput = z.infer<typeof nearbyEmergencySchema>;
