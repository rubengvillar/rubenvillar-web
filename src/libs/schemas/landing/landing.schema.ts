import { z } from 'zod';
import { COMPONENT_REGISTRY, type BlockType } from '@/components/blocks/registry';

// Helper para convertir Timestamps de Firebase a Date
const TimestampSchema = z.preprocess((val: any) => {
  if (val && typeof val.toDate === 'function') return val.toDate();
  if (val instanceof Date) return val;
  if (typeof val === 'string' || typeof val === 'number') return new Date(val);
  return val;
}, z.date().optional());

export const BlockSchema = z.object({
  id: z.string().default(() => Math.random().toString(36).substring(2, 9)),
  type: z.string().default('hero'),
  props: z.record(z.string(), z.any()).default({}),
});

export const ColumnSchema = z.object({
  id: z.string().default(() => Math.random().toString(36).substring(2, 9)),
  colSpan: z.number().min(1).max(12).default(12),
  colSpanTablet: z.number().min(1).max(12).optional(),
  colSpanMobile: z.number().min(1).max(12).optional(),
  blocks: z.array(BlockSchema).default([]),
});

export const RowSchema = z.object({
  id: z.string().default(() => Math.random().toString(36).substring(2, 9)),
  columns: z.array(ColumnSchema).default([]),
});

export const LandingPageSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  isActive: z.boolean().default(false),
  requiredRole: z.enum(['public', 'client', 'admin']).optional(),
  rows: z.array(RowSchema).default([]),
  meta: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    socialTitle: z.string().optional(),
    socialDescription: z.string().optional(),
    socialImage: z.string().optional(),
  }).default({}),
  updatedAt: TimestampSchema,
});

export type Column = z.infer<typeof ColumnSchema>;
export type Row = z.infer<typeof RowSchema>;
export type LandingPage = z.infer<typeof LandingPageSchema>;
