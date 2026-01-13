import { z } from 'zod';

export const updatePreferencesSchema = z.object({
  body: z.object({
    defaultStation: z.string().optional(),
    frequentStations: z.array(z.string()).optional(),
  }),
});

export const saveRouteSchema = z.object({
  body: z.object({
    trainScheduleId: z.string().min(1, 'Train schedule ID is required'),
  }),
});

export type UpdatePreferencesInput = z.infer<typeof updatePreferencesSchema>;
export type SaveRouteInput = z.infer<typeof saveRouteSchema>;
