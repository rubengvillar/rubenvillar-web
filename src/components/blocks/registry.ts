import Hero from './Hero.astro';
import Stats from './Stats.astro';
import { HeroSchema } from '@/libs/schemas/blocks/hero.schema';
import { StatsSchema } from '@/libs/schemas/blocks/stats.schema';

export const COMPONENT_REGISTRY = {
  'hero': { component: Hero, client: 'none', schema: HeroSchema },
  'stats': { component: Stats, client: 'none', schema: StatsSchema },
} as const; // Añadimos 'as const' para mejor inferencia de tipos

export type BlockType = keyof typeof COMPONENT_REGISTRY;
