import { z } from 'zod';

export const StatsSchema = z.object({
  title: z.string().min(1, "El título es obligatorio"),
  value: z.string().min(1, "El valor es obligatorio"),
  description: z.string().optional(),
});

export type StatsProps = z.infer<typeof StatsSchema>;
