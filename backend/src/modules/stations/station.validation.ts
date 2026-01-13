import { z } from 'zod';

export const stationParamsSchema = z.object({
  params: z.object({
    id: z.string().min(1, 'Station ID is required'),
  }),
});

export const nearbyStationSchema = z.object({
  query: z.object({
    lat: z.string().transform(Number).refine((n) => !isNaN(n), 'Invalid latitude'),
    lng: z.string().transform(Number).refine((n) => !isNaN(n), 'Invalid longitude'),
    radiusKm: z.string().transform(Number).optional().default('5'),
  }),
});

export const searchStationSchema = z.object({
  query: z.object({
    search: z.string().optional(),
    page: z.string().transform(Number).optional().default('1'),
    limit: z.string().transform(Number).optional().default('20'),
  }),
});

export type StationParamsInput = z.infer<typeof stationParamsSchema>;
export type NearbyStationInput = z.infer<typeof nearbyStationSchema>;
export type SearchStationInput = z.infer<typeof searchStationSchema>;
