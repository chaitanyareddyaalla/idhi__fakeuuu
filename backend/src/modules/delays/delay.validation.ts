import { z } from 'zod';

export const reportDelaySchema = z.object({
  body: z.object({
    trainNumber: z.string().min(1, 'Train number is required'),
    stationId: z.string().min(1, 'Station ID is required'),
    delayMinutes: z.number().min(1, 'Delay minutes must be at least 1'),
    reason: z.string().min(1, 'Reason is required'),
  }),
});

export const recentDelaysSchema = z.object({
  query: z.object({
    trainNumber: z.string().optional(),
    limit: z.string().transform(Number).optional().default('10'),
  }),
});

export type ReportDelayInput = z.infer<typeof reportDelaySchema>;
export type RecentDelaysInput = z.infer<typeof recentDelaysSchema>;
