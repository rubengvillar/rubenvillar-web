# Guía para crear nuevos bloques

Esta guía detalla los pasos necesarios para crear y registrar nuevos bloques para el Constructor Web.

## 1. Definir el Esquema del Bloque (Zod)
Crea o actualiza un archivo de esquema en `src/libs/schemas/blocks/`.
Ejemplo (`my-new-block.schema.ts`):
```typescript
import { z } from 'zod';

export const MyNewBlockSchema = z.object({
  title: z.string().min(1),
  // ... otras props
});

export type MyNewBlockProps = z.infer<typeof MyNewBlockSchema>;
```

## 2. Crear el Componente Astro
Crea el componente en `src/components/blocks/`.
Ejemplo (`MyNewBlock.astro`):
```astro
---
import { type MyNewBlockProps } from '@/libs/schemas/blocks/my-new-block.schema';
interface Props extends MyNewBlockProps {}
const { title } = Astro.props;
---
<section>
  <h2>{title}</h2>
</section>
```

## 3. Registrar el Bloque
Añade el bloque en `src/components/blocks/registry.ts`.
```typescript
import MyNewBlock from './MyNewBlock.astro';
import { MyNewBlockSchema } from '@/libs/schemas/blocks/my-new-block.schema';

export const COMPONENT_REGISTRY = {
  // ... existentes
  'my-new-block': { component: MyNewBlock, client: 'none', schema: MyNewBlockSchema },
} as const;
```

## 4. Actualizar VisualPreview (Opcional pero recomendado)
Para ver el bloque en el constructor, añade una vista previa en `src/components/admin/VisualPreview.tsx` dentro de `BlockPreview`.
```tsx
if (type === 'my-new-block') {
  return <div>{props.title}</div>;
}
```
