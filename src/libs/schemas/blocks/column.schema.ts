import { z } from 'zod';
import { BaseBlockSchema } from './base.schema';

export const ColumnSchema = BaseBlockSchema.extend({});

export type ColumnProps = z.infer<typeof ColumnSchema>;
