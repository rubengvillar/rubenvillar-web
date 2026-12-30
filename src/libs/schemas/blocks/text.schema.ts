import { z } from 'zod';
import { BaseBlockSchema } from './base.schema';

export const TextSchema = BaseBlockSchema.extend({
  content: z.string().min(1),
});

export type TextProps = z.infer<typeof TextSchema>;
