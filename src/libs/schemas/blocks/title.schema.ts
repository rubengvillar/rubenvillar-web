import { z } from 'zod';
import { BaseBlockSchema } from './base.schema';

export const TitleSchema = BaseBlockSchema.extend({
  text: z.string().min(1),
  level: z.enum(['h1', 'h2', 'h3', 'h4', 'h5', 'h6']).default('h2'),
});

export type TitleProps = z.infer<typeof TitleSchema>;
