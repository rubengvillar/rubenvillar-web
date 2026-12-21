import { z } from 'zod';

export const HeroSchema = z.object({
  title: z.string().min(1, "Title is required"),
  description: z.string().min(1, "Description is required"),
  alignment: z.enum(['left', 'center', 'right']).default('left'),
});

export type HeroProps = z.infer<typeof HeroSchema>;
