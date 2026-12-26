import { z } from 'zod';
import { COMPONENT_REGISTRY, type BlockType } from '@/components/blocks/registry';

export const BlockSchema = z.object({
  id: z.string(),
  type: z.enum(Object.keys(COMPONENT_REGISTRY) as [BlockType, ...BlockType[]]),
  props: z.record(z.string(), z.any()),
});

export const LandingPageSchema = z.object({
  id: z.string(),
  slug: z.string(),
  title: z.string(),
  isActive: z.boolean().default(false),
  requiredRole: z.enum(['public', 'client', 'admin']).optional(),
  blocks: z.array(BlockSchema),
  meta: z.object({
    title: z.string().optional(),
    description: z.string().optional(),
    socialTitle: z.string().optional(),
    socialDescription: z.string().optional(),
    socialImage: z.string().optional(),
  }).optional(),
  updatedAt: z.date().optional(),
});

export type LandingPage = z.infer<typeof LandingPageSchema>;
