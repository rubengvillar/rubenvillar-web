import { z } from 'zod';

export const StatsSchema = z.object({
  title: z.string().min(1),
  value: z.string().min(1),
});

export type StatsProps = z.infer<typeof StatsSchema>;
