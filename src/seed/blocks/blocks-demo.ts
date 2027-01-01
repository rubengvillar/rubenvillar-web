/**
 * Demos de bloques predefinidos para el Constructor Web
 * Cada demo incluye un bloque con valores por defecto y una descripción
 */

import type { BlockInstance } from '../components/admin/BlockComposer';

// Demo: Hero Banner
export const HERO_DEMO: BlockInstance = {
  id: 'demo-hero-1',
  type: 'hero',
  props: {
    badge: 'Bienvenido',
    title: 'Título principal del hero',
    description: 'Una descripción atractiva que convierte visitantes en clientes.',
    alignment: 'center',
    primaryCTA: {
      label: 'Comenzar ahora',
      url: '/servicios'
    },
    secondaryCTA: {
      label: 'Ver más',
      url: '/blog'
    }
  }
};

// Demo: Título
export const TITLE_DEMO: BlockInstance = {
  id: 'demo-title-1',
  type: 'title',
  props: {
    text: 'Título seccionario',
    level: 'h2',
    tailwindClasses: 'mb-6 text-3xl font-bold'
  }
};

// Demo: Texto
export const TEXT_DEMO: BlockInstance = {
  id: 'demo-text-1',
  type: 'text',
  props: {
    content: 'Este es un párrafo de ejemplo que puedes personalizar. Incluye información clave sobre tu producto o servicio.',
    tailwindClasses: 'mb-4 text-base text-muted-foreground leading-relaxed'
  }
};

// Demo: Imagen
export const IMAGE_DEMO: BlockInstance = {
  id: 'demo-image-1',
  type: 'image',
  props: {
    src: 'https://placehold.co/800x400',
    alt: 'Imagen de ejemplo',
    tailwindClasses: 'rounded-lg shadow-md w-full h-auto'
  }
};

// Demo: Botón
export const BUTTON_DEMO: BlockInstance = {
  id: 'demo-button-1',
  type: 'button',
  props: {
    text: 'Contactar',
    url: '/contacto',
    variant: 'primary',
    tailwindClasses: ''
  }
};

// Demo: Lista ordenada
export const ORDERED_LIST_DEMO: BlockInstance = {
  id: 'demo-list-1',
  type: 'list',
  props: {
    items: [
      'Primer paso para tu proyecto',
      'Segundo paso esencial',
      'Tercer paso para completar'
    ],
    ordered: true,
    tailwindClasses: 'mb-6'
  }
};

// Demo: Lista sin ordenar
export const UNNEDERED_LIST_DEMO: BlockInstance = {
  id: 'demo-list-unordered-1',
  type: 'list',
  props: {
    items: [
      'Beneficio uno',
      'Beneficio dos',
      'Beneficio tres'
    ],
    ordered: false,
    tailwindClasses: 'mb-6'
  }
};

// Demo: Stats
export const STATS_DEMO: BlockInstance = {
  id: 'demo-stats-1',
  type: 'stats',
  props: {
    title: 'Clientes satisfechos',
    value: '150+',
    description: 'Proyectos entregados con éxito'
  }
};

// Demo: Contenedor fluid
export const CONTAINER_FLUID_DEMO: BlockInstance = {
  id: 'demo-container-fluid-1',
  type: 'container',
  props: {
    fluid: true,
    tailwindClasses: 'bg-gray-50 py-12'
  }
};

// Colección de demos organizados por tipo
export const BLOCK_DEMOS: Record<string, BlockInstance[]> = {
  layout: [
    CONTAINER_FLUID_DEMO,
  ],
  typography: [
    TITLE_DEMO,
    TEXT_DEMO,
  ],
  media: [
    IMAGE_DEMO,
  ],
  interactive: [
    BUTTON_DEMO,
  ],
  data: [
    STATS_DEMO,
    ORDERED_LIST_DEMO,
    UNNEDERED_LIST_DEMO,
  ],
  hero: [
    HERO_DEMO,
  ]
};

// Todas las demos en un array plano
export const ALL_BLOCK_DEMOS = Object.values(BLOCK_DEMOS).flat();

// Función para crear una nueva demo con ID único
export function createDemoCopy(demo: BlockInstance, id: string): BlockInstance {
  return {
    ...demo,
    id,
    props: { ...demo.props }
  };
}