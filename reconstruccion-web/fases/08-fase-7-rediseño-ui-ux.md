# Fase 7 — Rediseño integral de UI/UX y Dinamización de Contenidos

## 1. Visión y Objetivos

Esta fase aborda la modernización visual, la experiencia de usuario (UX/UI) y la componetización dinámica de **rubenvillar.online** sin perder la identidad visual existente, elevando la accesibilidad a **WCAG 2.2 Nivel AA** como máxima prioridad.

### Decisiones Clave Acordadas
1. **Modo Claro / Oscuro**: Implementado de forma transversal en todas las páginas (Pública, Área de Cliente y Administración), con persistencia y sin parpadeo de carga (*anti-flash*).
2. **Estética y Recorrido Visual**:
   - Ajustes sutiles y elegantes manteniendo la esencia del sitio.
   - Jerarquía visual marcada (recorrido del visitante: *Above the fold* → Autoridad/Confianza → Muestra de Proyectos/Servicios → Conversión/Contacto).
   - Microinteracciones, transiciones de color suaves y efectos refinados (inspirados en *Crusoe.ai*, *Loudyak*, *AAAPulse* y *Blabb Studio*), respetando `prefers-reduced-motion`.
3. **Páginas Públicas 100% Dinámicas y Editables**:
   - Todas las páginas públicas se administran y componen desde el constructor web unificado en Firestore.
   - Enrutador universal `[...slug].astro` para detectar y servir automáticamente nuevas páginas creadas dinámicamente.
4. **Área de Cliente Especializada**:
   - Enrutador dedicado y protegido (`/cliente/[...slug].astro`) con verificación de sesión y roles (`client`/`admin`).
   - Secciones y bloques exclusivos que solo se muestran a clientes autenticados.
5. **Páginas Fijas Interactivas**:
   - Mantenimiento como páginas estáticas/funcionales fijas de `/login`, paneles principales de `/admin/*` y vistas de autenticación, preservando su robustez y seguridad.
6. **Administración Optimizada**:
   - Navegación lateral responsive (`AdminNav`) con marcado visual claro de página activa (`aria-current="page"`), selector de tema integrado y feedback interactivo sin alertas intrusivas nativas.

---

## 2. Checklist Detallado de Implementación

### Checklist (FASE 7)

- [x] **7.1 Sistema de Diseño, Tokens y Modo Claro/Oscuro**
  - [x] Completar tokens semánticos en `src/styles/global.css` (Tailwind v4: `--color-card`, `--color-card-foreground`, `--color-secondary`, `--color-destructive`, `--color-input`, `--color-ring`, `--color-muted`).
  - [ ] Garantizar ratios de contraste WCAG 2.2 AA (>4.5:1 texto general, >3:1 UI/bordes) en paleta clara y oscura.
  - [x] Incorporar script anti-flash de tema (`ThemeScript`) en `src/layouts/Root.astro`.
  - [ ] Integrar botón selector accesible (`ThemeToggle`) en la barra de navegación del `Header.astro` y en la cabecera de `AdminNav.astro`.

- [x] **7.2 Arquitectura Dinámica de Páginas y Enrutamiento**
  - [x] Crear el enrutador universal `src/pages/[...slug].astro` para capturar y renderizar dinámicamente cualquier página pública desde Firestore (`landing_pages`).
  - [x] Crear el enrutador protegido `src/pages/cliente/[...slug].astro` para vistas dinámicas exclusivas del cliente con validación de roles.
  - [x] Manejar estados de error / 404 para slugs no encontrados en la base de datos.
  - [x] Conectar `src/pages/index.astro` al flujo unificado de bloques de Firestore (`home`).

- [x] **7.3 Catálogo de Bloques y Constructor Web (`BlockComposer`)**
  - [x] Refactorizar `src/components/blocks/registry.ts` y schemas de Zod para soportar nuevos bloques:
    - [x] `Hero`: Con CTAs primario y secundario, badges y soporte de contraste estricto.
    - [x] `Stats`: Con semántica accesible y diseño de tarjeta adaptativo.
    - [x] `CardGrid` / `ProjectsShowcase`: Para mostrar proyectos o servicios destacados con enlaces interactivos.
    - [x] `ContactFormBlock`: Bloque de formulario para interacción directa.
  - [x] Actualizar `BlockComposer.tsx` para permitir seleccionar la página a editar (no solo fija `home`).
  - [x] Reemplazar llamadas a `alert()` en el editor por notificaciones in-line accesibles.

- [x] **7.4 Accesibilidad (WCAG 2.2 AA) y Navegación Universal**
  - [x] Añadir "Skip Link" accesible ("Saltar al contenido principal") en `Root.astro`.
  - [x] Delimitar landmark `<main id="main-content">` en todos los layouts.
  - [ ] Corregir ARIA en `Header.astro` (eliminar roles erróneos `menubar`/`menuitem`, usar estructura semántica `nav > ul > li > a`).
  - [ ] Implementar anillos de foco de alto contraste (`focus-visible:ring-2 focus-visible:ring-primary focus-visible:ring-offset-2`) en botones, enlaces e inputs.
  - [ ] Asegurar etiquetas explícitas (`<label>` o `aria-label`) en todos los formularios interactivos (`LoginIsland.tsx`, `PropertyEditor.tsx`, `MenuManager.tsx`).

- [ ] **7.5 Rediseño y Consistencia del Panel de Administración**
  - [ ] Renovar `AdminNav.astro` con soporte responsive (menú colapsable / drawer móvil).
  - [ ] Indicar visual y programáticamente el ítem activo mediante `aria-current="page"`.
  - [ ] Estandarizar inputs, selects y botones en los gestores administrativos.
  - [ ] Incorporar accesos directos al selector de tema y previsualización de la web pública.

- [ ] **7.6 Verificación, Pruebas y Validación**
  - [ ] Auditoría de contraste y accesibilidad con Axe / Lighthouse.
  - [ ] Pruebas en diferentes resoluciones (320px a 1440px) y dispositivos.
  - [ ] Comprobación del ciclo completo de creación, edición y visualización de una nueva página dinámica pública y de cliente.
  - [ ] Ejecución de linter, compilación (`pnpm build`) y tests de integración.
