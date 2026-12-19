# Ejemplo: Bugfix — Menú de navegación no funciona en móvil

## Fase 1: Recepción

> Usuario: "El menú de navegación no funciona en móvil"

## Fase 2: Descubrimiento

**feature-planner:**
1. ¿Qué **navegador/dispositivo** usas? ¿Chrome Android, Safari iOS?
   - *Ej: "Safari iOS tiene bugs conocidos con `position: fixed` y scroll."*

2. ¿Hay algún **error en consola**? ¿Puedes compartirlo?
   - *Ej: "Errores JS, problemas de touch events, o CSS que no aplica."*

3. ¿El menú es un componente **React** (interactivo) o **Astro** (estático con JS vanilla)?
   - *Ej: "Si es React, revisar estado del toggle. Si es Astro con directiva client, revisar `client:load`."*

4. ¿**Dejó de funcionar** después de algún cambio reciente? ¿Cuál?
   - *Ej: "Regresión: identificar el commit que lo rompió con `git bisect`."*

5. ¿El comportamiento esperado es un menú **hamburguesa** que despliega submenús al hacer tap?
   - *Ej: "Describir el flujo exacto: tap en hamburguesa → menú se abre → tap en subcategoría → se despliega."*

## Fase 3: Propuesta

```
Skills: feature-planner, vercel-react-best-practices, accessibility

Archivos:
  src/components/layout/Navbar.tsx    ← Componente del menú
  src/components/layout/MobileMenu.tsx ← Menú móvil
  src/styles/nav.css                   ← Estilos (si existe)

Plan:
  1. Reproducir el bug en Chrome DevTools modo móvil
  2. Revisar event listeners de touch/click
  3. Verificar z-index y overflow en contenedores padre
  4. Añadir aria-expanded y roles ARIA si faltan
  5. Testear en Safari iOS y Chrome Android
```

**Ejemplo de fix (event listener):**
```typescript
// Antes: posible problema con stopPropagation o touch events
function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false)

  // handleClick con posible bug de event propagation
  const handleToggle = (e: React.MouseEvent) => {
    e.stopPropagation()
    setIsOpen(!isOpen)
  }

  return (
    <>
      <button onClick={handleToggle} aria-label="Toggle menu">
        ☰
      </button>
      {isOpen && (
        <nav onClick={(e) => e.stopPropagation()}>
          {/* ... */}
        </nav>
      )}
    </>
  )
}

// Después: solución robusta
function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false)
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    const handleClickOutside = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) {
        setIsOpen(false)
      }
    }
    document.addEventListener('mousedown', handleClickOutside)
    return () => document.removeEventListener('mousedown', handleClickOutside)
  }, [])

  const handleToggle = () => setIsOpen((prev) => !prev)

  return (
    <div ref={menuRef}>
      <button
        onClick={handleToggle}
        aria-expanded={isOpen}
        aria-controls="mobile-nav"
      >
        ☰
      </button>
      <nav id="mobile-nav" hidden={!isOpen}>
        {/* ... */}
      </nav>
    </div>
  )
}
```
