import { z } from 'zod';

export const StatsSchema = z.object({
  title: z.string().min(1, "Title is required"),
  value: z.string().min(1, "Value is required"),
  icon: z.string().optional(),
});

export type StatsProps = z.infer<typeof StatsSchema>;
