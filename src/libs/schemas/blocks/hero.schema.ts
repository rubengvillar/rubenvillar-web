import { z } from 'zod';

export const HeroSchema = z.object({
  title: z.string().min(1),
  description: z.string().min(1),
});

export type HeroProps = z.infer<typeof HeroSchema>;
