import { z } from 'zod';

export const BlockSchema = z.object({
  id: z.string(),
  type: z.string(),
  props: z.record(z.string(), z.any()),
});

export const RowSchema = z.object({
  id: z.string(),
  columns: z.array(z.object({
    id: z.string(),
    blocks: z.array(BlockSchema),
  })),
});

export const LandingPageSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  isActive: z.boolean().default(false),
  rows: z.array(RowSchema),
  meta: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
  }).optional(),
});

export type LandingPage = z.infer<typeof LandingPageSchema>;
