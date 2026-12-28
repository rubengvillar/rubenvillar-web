import { z } from 'zod';
import { COMPONENT_REGISTRY, type BlockType } from '@/components/blocks/registry';

export const BlockSchema = z.object({
  id: z.string(),
  type: z.enum(Object.keys(COMPONENT_REGISTRY) as [BlockType, ...BlockType[]]).catch('hero'), // Default to 'hero' if invalid
  props: z.record(z.string(), z.any()).default({}), // Default to empty object
});

export const ColumnSchema = z.object({
  id: z.string(),
  colSpan: z.number().min(1).max(12).default(12),
  colSpanTablet: z.number().min(1).max(12).optional(),
  colSpanMobile: z.number().min(1).max(12).optional(),
  blocks: z.array(BlockSchema),
});

export const RowSchema = z.object({
  id: z.string(),
  columns: z.array(ColumnSchema),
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
  }).optional(),
  updatedAt: z.date().optional(),
});

export type Column = z.infer<typeof ColumnSchema>;
export type Row = z.infer<typeof RowSchema>;
export type LandingPage = z.infer<typeof LandingPageSchema>;
