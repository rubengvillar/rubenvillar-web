import { z } from 'zod';

export const BaseBlockSchema = z.object({
  id: z.string().optional(),
  tailwindClasses: z.string().optional(),
});

export type BaseBlockProps = z.infer<typeof BaseBlockSchema>;
