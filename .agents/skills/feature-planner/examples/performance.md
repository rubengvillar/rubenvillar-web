# Ejemplo: Mejora de Rendimiento

## Fase 1: Recepción

> Usuario: "La página de proyectos carga lenta"

## Fase 2: Descubrimiento

**feature-planner:**
1. ¿Has medido el rendimiento actual? ¿Con qué herramienta?
   - *Ej: "Podemos identificar bottlenecks con Lighthouse, WebPageTest o las Chrome DevTools."*

2. ¿Los proyectos se cargan desde **Firebase** o son datos **estáticos**?
   - *Ej: "Si son estáticos, podemos usar SSG. Si son dinámicos, considerar ISR o caching."*

3. ¿Hay **imágenes pesadas** sin optimizar?
   - *Ej: "Podemos usar `<Image />` de Astro para optimización automática (webp, lazy loading, tamaños responsive)."*

4. ¿Hay muchos componentes **React** que podrían ser **Astro** estáticos?
   - *Ej: "Convertir componentes React a Astro reduce el JS enviado al cliente drásticamente."*

5. ¿El problema es en **mobile**, **desktop**, o ambos?

## Fase 3: Propuesta

```
Skills: feature-planner, vercel-react-best-practices, astro, vite

Archivos:
  src/pages/projects/         ← Páginas de proyectos
  src/components/projects/    ← Componentes a revisar

Plan:
  1. Auditoría Lighthouse → identificar métricas exactas
  2. Convertir componentes React sin interactividad a Astro
  3. Optimizar imágenes con <Image /> de Astro
  4. Implementar dynamic import para componentes pesados
  5. Revisar waterfall de datos en SSR
  6. Añadir content-visibility en listas largas
```

**Ejemplo de conversión React → Astro:**
```astro
---
// Antes: componente React que solo mostraba HTML
// Ahora: componente Astro estático, cero JS en cliente
import { Image } from 'astro:assets'
import type { Project } from '@/types'

interface Props {
  projects: Project[]
}

const { projects } = Astro.props
---

{projects.map(project => (
  <article class="project-card">
    <Image src={project.image} alt={project.title} widths={[400, 800]} />
    <h2>{project.title}</h2>
    <p>{project.description}</p>
  </article>
))}
```
