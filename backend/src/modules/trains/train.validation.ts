import { z } from 'zod';

export const trainNumberParamsSchema = z.object({
  params: z.object({
    trainNumber: z.string().min(1, 'Train number is required'),
  }),
});

export const searchTrainSchema = z.object({
  query: z.object({
    stationId: z.string().optional(),
    direction: z.enum(['UP', 'DOWN']).optional(),
    type: z.enum(['SLOW', 'FAST']).optional(),
  }),
});

export type TrainNumberParamsInput = z.infer<typeof trainNumberParamsSchema>;
export type SearchTrainInput = z.infer<typeof searchTrainSchema>;
