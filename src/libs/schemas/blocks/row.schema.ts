import { z } from 'zod';
import { BaseBlockSchema } from './base.schema';

export const RowSchema = BaseBlockSchema.extend({});

export type RowProps = z.infer<typeof RowSchema>;
