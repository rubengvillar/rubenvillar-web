import Hero from './Hero.astro';
import Stats from './Stats.astro';
import Container from './Container.astro';
import Row from './Row.astro';
import Column from './Column.astro';
import Title from './Title.astro';
import Text from './Text.astro';
import Button from './Button.astro';
import { HeroSchema } from '@/libs/schemas/blocks/hero.schema';
import { StatsSchema } from '@/libs/schemas/blocks/stats.schema';
import { ContainerSchema } from '@/libs/schemas/blocks/container.schema';
import { RowSchema } from '@/libs/schemas/blocks/row.schema';
import { ColumnSchema } from '@/libs/schemas/blocks/column.schema';
import { TitleSchema } from '@/libs/schemas/blocks/title.schema';
import { TextSchema } from '@/libs/schemas/blocks/text.schema';
import { ButtonSchema } from '@/libs/schemas/blocks/button.schema';

export const COMPONENT_REGISTRY = {
  'hero': { component: Hero, client: 'none', schema: HeroSchema },
  'stats': { component: Stats, client: 'none', schema: StatsSchema },
  'container': { component: Container, client: 'none', schema: ContainerSchema },
  'row': { component: Row, client: 'none', schema: RowSchema },
  'column': { component: Column, client: 'none', schema: ColumnSchema },
  'title': { component: Title, client: 'none', schema: TitleSchema },
  'text': { component: Text, client: 'none', schema: TextSchema },
  'button': { component: Button, client: 'none', schema: ButtonSchema },
} as const;

export type BlockType = keyof typeof COMPONENT_REGISTRY;
