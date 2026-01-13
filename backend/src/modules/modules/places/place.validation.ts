import { z } from 'zod';

export const placesByStationSchema = z.object({
  query: z.object({
    stationId: z.string().min(1, 'Station ID is required'),
    category: z.enum(['beach', 'temple', 'mall', 'park', 'museum', 'monument']).optional(),
  }),
});

export const nearbyPlacesSchema = z.object({
  query: z.object({
    lat: z.string().transform(Number).refine((n) => !isNaN(n), 'Invalid latitude'),
    lng: z.string().transform(Number).refine((n) => !isNaN(n), 'Invalid longitude'),
    radiusKm: z.string().transform(Number).optional().default('2'),
    category: z.enum(['beach', 'temple', 'mall', 'park', 'museum', 'monument']).optional(),
  }),
});

export type PlacesByStationInput = z.infer<typeof placesByStationSchema>;
export type NearbyPlacesInput = z.infer<typeof nearbyPlacesSchema>;
