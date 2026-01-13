import { z } from 'zod';

export const routeSearchSchema = z.object({
  query: z.object({
    fromStationId: z.string().min(1, 'Source station ID is required'),
    toStationId: z.string().min(1, 'Destination station ID is required'),
    time: z.string().regex(/^\d{4}$/, 'Time must be in HHMM format').optional(),
  }),
});

export const etaSchema = z.object({
  query: z.object({
    trainNumber: z.string().min(1, 'Train number is required'),
    fromStationId: z.string().min(1, 'Source station ID is required'),
    toStationId: z.string().min(1, 'Destination station ID is required'),
  }),
});

export type RouteSearchInput = z.infer<typeof routeSearchSchema>;
export type ETAInput = z.infer<typeof etaSchema>;
