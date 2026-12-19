# Ejemplo: Nueva Página — Sobre Mí

## Fase 1: Recepción

> Usuario: "Quiero añadir una página 'Sobre Mí'"

## Fase 2: Descubrimiento

**feature-planner:**
1. ¿Los datos son **estáticos** (escribes tú el contenido) o **dinámicos** (desde Firebase)?
   - *Ej: "Si es estático, podemos ponerlo en una página Astro directamente. Si es dinámico, necesitamos modelo en Firestore."*

2. ¿Quieres que tenga **layout** propio o usas el layout global?
   - *Ej: "Podemos reutilizar `BaseLayout` o crear uno específico con más personalización."*

3. ¿Necesitas **SEO** avanzado? (JSON-LD, Open Graph, meta tags específicos)
   - *Ej: "Para una página 'Sobre Mí', JSON-LD de tipo `Person` o `ProfilePage` mejora el SEO."*

4. ¿Incluirá **imágenes** (foto personal, galería)? ¿Optimizadas?
   - *Ej: "Usar `<Image />` de Astro con formatos modernos (webp/avif)."*

5. ¿Quieres **animaciones** sutiles? (scroll reveal, transiciones)
   - *Ej: "Podemos usar View Transitions API de Astro + CSS animations."*

## Fase 3: Propuesta

```
Skills: feature-planner, astro, frontend-design, tailwind-css-patterns, seo, accessibility

Archivos:
  src/pages/about.astro            ← Página principal
  src/layouts/AboutLayout.astro    ← Layout específico (opcional)
  src/components/about/            ← Componentes específicos
  src/styles/about.css             ← (si es necesario, preferir Tailwind)

Plan:
  1. Crear layout de la página
  2. Añadir SEO (title, description, Open Graph, JSON-LD Person)
  3. Maquetar secciones con Tailwind + design system
  4. Optimizar imágenes con <Image />
  5. Añadir View Transitions
  6. Verificar accesibilidad y responsive
```

**Ejemplo de estructura de página:**
```astro
---
import BaseLayout from '@/layouts/BaseLayout.astro'
import { Image } from 'astro:assets'
import profileImage from '@/assets/profile.jpg'
---

<BaseLayout
  title="About Me | Rubén G. Villar"
  description="Full-stack developer passionate about building great web experiences"
>
  <script type="application/ld+json" set:html={JSON.stringify({
    "@context": "https://schema.org",
    "@type": "Person",
    "name": "Rubén G. Villar",
    "url": "https://rubenvillar.online",
    "jobTitle": "Full-stack Developer",
    // ...
  })} />

  <section class="max-w-4xl mx-auto px-4 py-12">
    <div class="flex flex-col md:flex-row gap-8 items-center">
      <Image
        src={profileImage}
        alt="Rubén G. Villar"
        class="rounded-full"
        widths={[200, 400]}
      />
      <div>
        <h1>About Me</h1>
        <p>...</p>
      </div>
    </div>
  </section>
</BaseLayout>
```
