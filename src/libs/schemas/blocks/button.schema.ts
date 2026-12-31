import { z } from 'zod';
import { BaseBlockSchema } from './base.schema';

export const ButtonSchema = BaseBlockSchema.extend({
  text: z.string().min(1),
  url: z.string().url({ error: 'URL inválida' }),
  variant: z.enum(['primary', 'secondary']).default('primary'),
});

export type ButtonProps = z.infer<typeof ButtonSchema>;
