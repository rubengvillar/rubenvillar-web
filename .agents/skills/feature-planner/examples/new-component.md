# Ejemplo: Nuevo Componente React — Galería de Imágenes

## Fase 1: Recepción

> Usuario: "Necesito una galería de imágenes interactiva para la sección de proyectos"

## Fase 2: Descubrimiento

**feature-planner:**
1. ¿Este componente necesita ser **interactivo** (React) o es **estático** (Astro)?
   - *Ej: "Si tiene lightbox, zoom, navegación → React. Si es solo mostrar imágenes → Astro."*

2. ¿Existe algún componente similar en `@rubengvillar/design-system-astro`?
   - *Ej: "Revisar si hay un `Gallery`, `Carousel`, `ImageGrid` en el design system."*

3. ¿Las imágenes vienen de **Firebase Storage**, **CMS**, o son **locales**?
   - *Ej: "Si son locales, `<Image />` de Astro. Si son remotas, `<Image />` con `format='async'`."*

4. ¿Qué funcionalidades necesita?
   - Lightbox al hacer click?
   - Navegación con teclado (flechas)?
   - Zoom? Swipe en móvil?
   - Lazy loading?

5. ¿**Responsive**? ¿Cuántas columnas en cada breakpoint?

## Fase 3: Propuesta

```
Skills: feature-planner, vercel-react-best-practices, vercel-composition-patterns, accessibility, tailwind-css-patterns

Archivos:
  src/components/projects/ImageGallery.tsx    ← Componente principal
  src/components/projects/Lightbox.tsx        ← Lightbox overlay
  src/components/projects/GalleryThumbnail.tsx ← Thumbnail individual
  src/types/gallery.ts                        ← Tipos

Plan:
  1. Definir tipos (ImageGallery, LightboxState)
  2. Crear GalleryThumbnail (thumbnail click → abre lightbox)
  3. Crear Lightbox (overlay, navegación, teclado, cierre)
  4. Crear ImageGallery (grid responsive, compone thumbnails + lightbox)
  5. Verificar accesibilidad (aria-label, keyboard navigation, focus trap)
```

**Ejemplo de composición:**
```typescript
// ImageGallery.tsx
interface GalleryImage {
  src: string
  alt: string
  width: number
  height: number
}

function ImageGallery({ images }: { images: GalleryImage[] }) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null)

  const handleKeyDown = useCallback((e: KeyboardEvent) => {
    if (selectedIndex === null) return
    if (e.key === 'ArrowRight') setSelectedIndex(i => Math.min(i! + 1, images.length - 1))
    if (e.key === 'ArrowLeft') setSelectedIndex(i => Math.max(i! - 1, 0))
    if (e.key === 'Escape') setSelectedIndex(null)
  }, [selectedIndex, images.length])

  useEffect(() => {
    window.addEventListener('keydown', handleKeyDown)
    return () => window.removeEventListener('keydown', handleKeyDown)
  }, [handleKeyDown])

  return (
    <div class="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4">
      {images.map((img, i) => (
        <button key={i} onClick={() => setSelectedIndex(i)}>
          <Image src={img.src} alt={img.alt} />
        </button>
      ))}
    </div>
  )
}
```
