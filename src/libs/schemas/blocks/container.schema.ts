import { z } from 'zod';
import { BaseBlockSchema } from './base.schema';

export const ContainerSchema = BaseBlockSchema.extend({
  fluid: z.boolean().default(false),
});

export type ContainerProps = z.infer<typeof ContainerSchema>;
