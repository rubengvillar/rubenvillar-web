import { z } from 'zod';

export const HeroSchema = z.object({
  title: z.string().min(1, "El título es obligatorio"),
  description: z.string().min(1, "La descripción es obligatoria"),
  alignment: z.enum(['left', 'center', 'right']).default('center'),
  badge: z.string().optional(),
  primaryCTA: z.object({
    label: z.string(),
    href: z.string(),
  }).optional(),
  secondaryCTA: z.object({
    label: z.string(),
    href: z.string(),
  }).optional(),
  image: z.string().optional(),
});

export type HeroProps = z.infer<typeof HeroSchema>;
