# Redesign Plan — rubenvillar-web

> Plan de UI/UX redesign 2026-12. Generado a partir de la inspección real del repositorio (Astro + Tailwind v4, paquete `@rubenvillar/design-system-astro`).

---

## 1. Análisis actual

### 1.1 Contexto y stack

- **Framework**: Astro (SSG/hybrid) + React Islands (`.tsx` con `client:load` / `client:react`).
- **Estilos**: Tailwind CSS v4 (`@import "tailwindcss"` en `src/styles/global.css`). Existe además `tailwind.config.cjs` (config legacy, probablemente no leída por Tailwind v4). El proyecto declara dependencia `@rubenvillar/design-system-astro` en `package.json`; el paquete expone componentes y tokens propios (ver §1.9).
- **Tema**: el proyecto define sus propios tokens en `src/styles/global.css` (`--color-*` vía `@theme`) con soporte `.dark`. El diseño del sistema define una capa de estilos completa con variables CSS (`:root`, `.dark`) y un script de detección de tema (`ThemeScript`).
- **Estado actual de `Root.astro`**: `<html lang="es">` sin `class="dark"`, sin `<ThemeScript />`. Por tanto el toggle del design system (si se usara) no se inicializaría ni persistiría.

### 1.2 Header (`src/components/ui/Header.astro`)

Problemas detectados:

- Uso incorrecto de ARIA: `role="menubar"` + `role="menuitem"` en un `ul`/`li`/`a` simple; los roles `menubar`/`menuitem` requieren patrones de menú con teclado complejo (arrow keys). Se debe usar navegación estándar: `nav > ul > li > a`, o `role="menubar"` solo si se implementa el patrón completo.
- Sin toggle de modo oscuro. No hay `<ThemeScript />` en el layout raíz, no hay componente de tema.
- Contraste insuficiente: `text-muted-foreground` sobre fondo puede estar por debajo de 4.5:1 en varios pares (tokens actuales).
- Foco visible ausente o inconsistente: los enlaces no tienen `focus-visible` rings; el botón de login en `HeaderState.client.tsx` usa `focus:outline-none focus:ring-2 ...` (ring sin `focus-visible` y con offset incorrecto).
- No hay "skip link"; el `main` no tiene `id="main-content"` (solo lo tiene `src/components/ui/Layout.astro`, no el `Root.astro`).
- Layout rígido: `px-4 py-4`, `gap-4`, sin breakpoints para el logo y la navegación; en móvil el logo y el toggle quedan apretados.

### 1.3 Footer (`src/components/ui/Footer.astro`)

Problemas:

- Enlaces "Privacidad"/"Términos" con solo `hover:text-foreground`; sin contraste de foco visible, sin `aria-current` (no aplica), sin estados focus.
- Sin landmark `contentinfo` (footer implícito) y sin roles `navigation` bien usado (`nav aria-label` ya existe, bien).
- Layout `flex-col md:flex-row` OK, pero el texto usa `text-muted-foreground` sin asegurar 4.5:1.

### 1.4 AdminNav (`src/components/admin/AdminNav.astro`)

Problemas:

- Navegación estática: no marca el enlace activo (`aria-current="page"` ausente).
- `hover:bg-muted` sin contraste definido; sin foco visible; sin breakpoints (oculta contenido en móvil sin menú alternativo).
- No hay landmark de navegación de administración con `aria-label` claro.
- No respeta el tema: usa clases con tokens, pero el layout admin no carga el `ThemeScript`.

### 1.5 Bloques (`src/components/blocks/Hero.astro`, `Stats.astro`, `BlockRenderer.astro`, `registry.ts`)

Problemas:

- `Hero`: `bg-muted` fijo, `h1` repetido con `index.astro` (duplicación de título "Rubén Villar"); sin soporte de dark tokens reales.
- `Stats`: `border rounded shadow` sin tokens semánticos; sin `aria-label` en el contenedor; jerarquía inconsistente (`h3` dentro de `div`).
- `BlockRenderer`: sin manejo de error para bloques desconocidos (solo `console.warn`), sin roles para agrupar.
- `registry.ts`: sin documentación de schemas en uso.

### 1.6 Páginas

- `src/pages/index.astro`: usa `btn-primary` + `btn-outline` (clase `.btn-outline` **no existe** en `global.css`; solo existe `.btn-primary`). Enlaces a rutas inexistentes (`/servicios`, `/contacto`) según inspección de servicios; se debe verificar y ajustar a rutas reales.
- `src/pages/login.astro`: delega en `LoginIsland.tsx`; el formulario de login tiene clases de color (`bg-red-500/10`, `text-red-600 dark:text-red-400`) en vez de tokens semánticos; falta `aria-live` en el estado de error/success.
- Páginas admin (`src/pages/admin/*`): usan `Card`/`Button` de `@rubenvillar/design-system-astro` (dashboard, comunicación) — inconsistencia: otras páginas admin usan CSS local. Mezcla de sistemas.
- `src/layouts/Root.astro`: falta `<ThemeScript />`, falta skip link, `main` sin `id="main-content"`, `<html>` sin clase de tema.

### 1.7 Componentes de UI / React Islands

- `src/components/ui/HeaderState.client.tsx`: botón "Iniciar sesión" con `focus:outline-none focus:ring-2` (no `focus-visible`, sin offset correcto); no tiene `aria-label` (texto visible OK, pero en móvil podría colapsar).
- `src/components/admin/AuthButtons.tsx`: sin `aria-live` para errores; `text-destructive` usado sin token definido en el proyecto actual.
- `src/components/admin/BlockComposer.tsx`: botones "Añadir {type}" sin variantes/tipos; `alert()` nativo para feedback (no accesible); `bg-card`/`bg-secondary`/`bg-muted` usados aunque el proyecto no define esos tokens en `@theme`.
- `src/components/admin/PropertyEditor.tsx`, `MenuManager.tsx`, `NotificationIndicator.tsx`: revisados para consistencia de formularios/inputs (ver Paso 5).

### 1.8 Sistema de diseño del proyecto (`src/styles/global.css`, `tailwind.config.cjs`)

- `global.css` define `@theme` con tokens literais (`--color-primary: hsl(271 76% 53%)`, etc.) y un bloque `.dark`. Tokens ausentes: `--color-card`, `--color-secondary`, `--color-destructive`, `--color-input`, `--color-ring`. Los componentes usan `bg-card`, `bg-secondary`, `bg-destructive`, `text-input`, `ring-ring` (vía design system) → clases sin efecto con el tema actual.
- `tailwind.config.cjs` está desactualizado para Tailwind v4: `darkMode: ["class", "selector"]` y content globs incompletos. Tailwind v4 ignora este archivo salvo que se invoque explícitamente.
- `.btn-primary` solo; `.btn-outline` referenciada en `index.astro` pero inexistente.
- Falta `@variant dark` para que las utilidades del design system funcionen con la clase `.dark` (el design system define `@variant dark (&:where(.dark, .dark *))`).

### 1.9 El design system `@rubenvillar/design-system-astro` (disponible en `node_modules`)

Exporta (ver `src/index.ts` del paquete):

- SEO/layout: `Container`, `Grid`, `GridItem`, `Separator`, `Spacer`, `Typography`, `SEO`, `ThemeScript`, `MetaTags`, `OpenGraph`, etc.
- UI: `Button` (variantes: primary, secondary, destructive, outline, ghost, link; sizes: sm, md, lg, icon), `Badge`, `ThemeToggle`, `Image`, `Avatar`, `Notification`, `Alert*` (+ AlertContent/Title/Description/CloseButton), `Navbar`, `NavbarBrand`, `NavbarContent`, `NavbarMenu`, `NavbarMenuToggle`, `NavbarLink`, `Footer*` (Footer, FooterColumn, FooterHeading, FooterLink, FooterBottom), `Card`, `CardHeader`, `CardTitle`, `CardDescription`, `CardContent`, `CardFooter`, `Skeleton`, `Modal*`, `DropdownMenu*`, `Tooltip`, `Collapse*`, `Stat*`, `Input`, `Label`, `Textarea`, `Checkbox`, `Switch`, `FormField`, `ErrorMessage`, utilidades `toast`, `toggleTheme`, `classMerge`.
- Estilos: importar sus tokens (`@rubenvillar/design-system-astro/styles/globals.css` o sus variables) que definen `--background`, `--foreground`, `--primary`, `--secondary`, `--muted`, `--destructive`, `--card`, `--border`, `--input`, `--ring`, `--radius`, tipografía.

### 1.10 Matriz de problemas (resumen)

| Área | Problema | Evidencia |
|---|---|---|
| Tema | No hay toggle ni inicialización | `Root.astro` sin `<ThemeScript />`; `global.css` solo define `.dark` manualmente |
| Contraste | Tokens con contraste insuficiente | `--color-muted-foreground: hsl(215 16% 32%)` (≈4.6:1 sobre blanco en algunos pares); primary-foreground en dark es oscuro sobre primary claro |
| ARIA | roles `menubar` incorrectos | `Header.astro` usa `role="menubar"`/`menuitem` sin patrón |
| Foco | sin `focus-visible` | botones con `focus:outline-none focus:ring-2` (HeaderState, LoginIsland) |
| Tokens faltantes | `bg-card`, `bg-secondary`, `bg-destructive`, `ring-ring`, `border-input` sin definir | componentes del design system usan tokens que el proyecto no define |
| Consistencia | mezcla de CSS local (`btn-primary`, `btn-outline`) y design system | `index.astro` usa `btn-outline`; admin usa `Card`/`Button` del paquete |
| Formularios | inputs sin Label/FormField/ErrorMessage | `LoginIsland.tsx`, `MenuManager.tsx`, `PropertyEditor.tsx` usan inputs nativos sin labels |
| Responsive | layouts fijos sin breakpoints | Header sin breakpoint para nav; AdminNav fijo `w-64` sin mobile menu |
| Accesibilidad | sin skip link, sin `main` landmark | `Root.astro` no tiene skip link ni `id="main-content"` |

---

## 2. Mejoras propuestas por área

### 2.1 Área pública (index.astro, login.astro, cliente/*)

Objetivo: consistencia con el design system, soporte de tema, accesibilidad y responsive.

Cambios:

- **`index.astro`**:
  - Sustituir `btn-primary` / `btn-outline` por componentes `Button` del design system (`variant="primary" size="lg"` y `variant="outline" size="lg"`).
  - Añadir "skip link" en `Root.astro` (ver Paso 3) y marcar `<main id="main-content">`.
  - Corregir enlaces a rutas existentes (verificar con `getNavigation()` / rutas reales; no inventar rutas).
  - Usar `Container` o clases `max-w-7xl mx-auto px-4` con tokens de spacing del design system.
  - Jerarquía: una sola `h1` por página; los bloques `Hero`/`Stats` deben respetar esa jerarquía.
- **`login.astro` / `LoginIsland.tsx`**:
  - Reemplazar inputs nativos por `Input` + `Label` + `FormField` + `ErrorMessage` del design system.
  - Añadir `aria-describedby` y `aria-live="polite"` para mensajes de error/success.
  - Usar tokens semánticos (`text-destructive`, `border-destructive`) en vez de `bg-red-500/10`, `text-red-600`.
  - El contenedor de login debe usar `bg-background`, `text-foreground` y soportar modo oscuro mediante la clase `.dark` del `<html>`.
- **`cliente/*`** (si existen páginas; en el repo actual no hay páginas `cliente/` estáticas, solo redirección al login):
  - Aplicar los mismos patrones (skip link, main landmark, tokens, responsive).

### 2.2 Área admin (admin/*, pages/admin/*)

Objetivo: navegación accesible, formularios con design system, dashboards consistentes.

Cambios:

- **`src/components/admin/AdminNav.astro`**:
  - Marcar el enlace activo con `aria-current="page"`.
  - Añadir `focus-visible` rings en enlaces.
  - Hacerlo responsivo (en móvil: menú colapsable o enlaces apilados; el diseño del sistema ofrece `Navbar` con `NavbarMenuToggle`).
  - Añadir `aria-label="Navegación de administración"`.
- **Páginas admin (`src/pages/admin/*`)**:
  - Usar componentes `Card`/`CardHeader`/`CardTitle`/`CardContent` del design system en lugar de CSS local.
  - Reemplazar inputs de `MenuManager`/`PropertyEditor` por `Input`, `Label`, `FormField`, `ErrorMessage`.
  - Mensajes de error con `role="alert"` / `aria-live`.
- **`BlockComposer.tsx`**:
  - Botones "Añadir {type}" y "Eliminar" con variantes del design system `Button` (variant outline/ghost).
  - Reemplazar `alert()` por un componente de toast del design system o un mensaje con `role="status"`.
- **Dashboard (`src/pages/admin/index.astro`)**: usar `Grid`/`GridItem` o clases `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6` (ya usado) con tokens; asegurar contraste en dark mode.

### 2.3 Componentes UI (Header, Footer, Nav, buttons, forms)

- **Header**:
  - Usar `ThemeToggle` del design system (o crear `ThemeToggle` local reutilizando `toggleTheme`) para el modo oscuro.
  - Navegación estándar sin roles menubar incorrectos.
  - Añadir foco visible: `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`.
  - Skip link en el layout raíz.
- **Footer**:
  - Añadir landmark `contentinfo` implícito (footer) y mejorar contraste de enlaces (`text-muted-foreground` → asegurar 4.5:1; usar `text-foreground/80` o tokens refinados).
  - Añadir foco visible en enlaces.
- **Nav** (público y admin):
  - Crear componente `Nav` reutilizable (o usar `Navbar` del design system) con `aria-current`, estado activo, foco visible, responsive.
- **Buttons**:
  - Usar `Button` del design system con variantes (`primary`, `secondary`, `destructive`, `outline`, `ghost`, `link`) y sizes (`sm`, `md`, `lg`, `icon`). Eliminar clases ad-hoc (`btn-primary`, `btn-outline`, clases Tailwind sueltas en JSX).
- **Forms**:
  - Crear/ usar componentes `FormField` + `Input` + `Label` + `ErrorMessage` del design system.
  - Cada input con `id`, `label htmlFor`, `aria-describedby` para errores/ayuda.

### 2.4 Sistema de diseño (tokens de Tailwind, clases CSS)

Estrategia: **preferir el design system** (ya instalado) y eliminar tokens duplicados.

Cambios concretos:

- **Eliminar** el `@theme` custom de `src/styles/global.css` y **importar** los estilos/tokens del design system: en `src/styles/global.css` reemplazar el bloque `@theme {...}` por `@import "@rubenvillar/design-system-astro/styles/globals.css";` (o añadir ese import en `src/layouts/Root.astro`).
- **Ajuste de tokens (sutil, para accesibilidad)**: conservar la identidad (púrpura 271) pero ajustar luminosidades/saturaciones para cumplir WCAG AA (≥ 4.5:1 texto sobre fondo; ≥ 3:1 UI). Propuesta de tokens refinados (formato HSL, mismo esquema H S L):

| Token | Actual | Propuesta | Motivo |
|---|---|---|---|
| `--color-primary` (light) | `hsl(271 76% 53%)` | `hsl(271 65% 47%)` | Contraste del primario sobre fondo claro ≥ 4.5:1 para texto blanco/negro según par |
| `--color-primary-foreground` | `hsl(210 40% 98%)` | sin cambio (blanco) | Contraste con primary refinado |
| `--color-background` | `hsl(0 0% 100%)` | sin cambio | Blanco puro |
| `--color-foreground` | `hsl(222 47% 11%)` | sin cambio | Contraste alto |
| `--color-muted-foreground` | `hsl(215 16% 32%)` | `hsl(215 14% 30%)` | Aumenta contraste sobre fondo (≈7:1) |
| `--color-border` | `hsl(214.3 31.8% 91.4%)` | `hsl(214.3 31.8% 88%)` | Borde más visible |
| dark `--color-primary` | `hsl(271 80% 65%)` | sin cambio | Sobre fondo oscuro da ~7:1 con texto oscuro |
| dark `--color-primary-foreground` | `hsl(222 47% 11%)` | sin cambio | Texto oscuro sobre primary claro |
| dark `--color-muted-foreground` | `hsl(215 20% 65%)` | `hsl(215 16% 68%)` | Mejor contraste sobre fondo oscuro |
| dark `--color-border` | `hsl(217.2 32.6% 17.5%)` | `hsl(217.2 32.6% 17.5%)` | sin cambio |

- **Clases CSS**:
  - Eliminar `.btn-primary` y reemplazar por variantes del design system `Button`.
  - Añadir utilidades de foco globales en `@layer base`: `a:focus-visible, button:focus-visible, [tabindex]:focus-visible { outline: 2px solid var(--color-primary); outline-offset: 2px; }` (o usar `focus-visible:ring-*` de Tailwind).
  - Añadir `@variant dark (&:where(.dark, .dark *));` en `global.css` para que las utilidades del design system respondan a la clase `.dark` (copiar del package).
  - Definir `color-scheme: light` / `.dark { color-scheme: dark; }`.
  - Skip link global: clase `.skip-link` con `sr-only focus:not-sr-only focus:absolute focus:z-50 ...`.
- **tailwind.config.cjs**: eliminar o dejar de usar (Tailwind v4); si se mantiene, actualizar `darkMode: "class"` y content globs.

---

## 3. Plan de implementación paso a paso

### Paso 1: Actualizar `global.css` con tokens refinados y soporte completo de modo oscuro

**Objetivo**: centralizar los tokens del design system y ajustarlos para accesibilidad.

Cambios:

- Editar `src/styles/global.css`:
  - Mantener `@import "tailwindcss";`
  - Reemplazar el bloque `@theme { --color-*: ... }` por import de los tokens del design system: `@import "@rubenvillar/design-system-astro/styles/globals.css";`
  - Añadir `@variant dark (&:where(.dark, .dark *));` (si se mantienen utilidades propias).
  - Ajustar tokens como tabla §2.4 (o confiar en los del design system si su contraste es ≥ AA).
  - En `@layer base`: añadir `color-scheme: light;` en `:root` y `.dark { color-scheme: dark; }`; añadir estilos globales de foco visible y skip link.
  - Eliminar `.btn-primary` y `.prose` duplicados si el design system provee equivalentes.
- Editar `tailwind.config.cjs`: eliminar archivo o reducir a comentario (Tailwind v4 no lo lee). **Archivos**: `src/styles/global.css`, `tailwind.config.cjs` (opcional).

### Paso 2: Implementar Toggle de modo oscuro en Header

**Objetivo**: toggle funcional con persistencia y respeto a `prefers-color-scheme`.

Cambios:

- En `src/layouts/Root.astro`:
  - Importar `<ThemeScript />` del design system y colocarlo en `<head>` (inicializa el tema antes del paint, persiste en `localStorage` con clave del paquete).
- En `src/components/ui/Header.astro`:
  - Importar `ThemeToggle` del design system: `import { ThemeToggle } from '@rubenvillar/design-system-astro';`
  - Renderizar `<ThemeToggle />` junto a `HeaderState`.
  - Mejorar la navegación (ver Paso 6) y añadir `aria-label` al toggle.
- Asegurar que el toggle usa `aria-label="Cambiar tema"` (el design system ya lo hace).
- **Archivos**: `src/layouts/Root.astro`, `src/components/ui/Header.astro`.

### Paso 3: Mejorar accesibilidad (contraste, enfoque, labels, ARIA)

**Objetivo**: cumplir WCAG 2.x (AA) en la información de estructura.

Cambios:

- `src/layouts/Root.astro`:
  - Añadir skip link: `<a href="#main-content" class="skip-link">Saltar al contenido</a>`.
  - `<main id="main-content" class="flex-1">` (o mantener slot con id).
- `src/components/ui/Header.astro`:
  - Reemplazar `role="menubar"`/`role="menuitem"` por navegación estándar (`nav > ul > li > a`), con `aria-current` en el enlace activo (calcularlo comparando `Astro.url.pathname`).
  - Enlaces: `focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`.
- `src/components/ui/Footer.astro`:
  - Enlaces con foco visible igual; asegurar contraste (tokens refinados).
- `src/components/admin/AdminNav.astro`:
  - `aria-current="page"` en enlace activo; foco visible.
  - Enlaces: clases de foco visibles.
- `src/components/LoginIsland.tsx`:
  - Inputs con `id` y `Label htmlFor`; `aria-describedby` para errores; contenedor de error con `role="alert"` y `aria-live="polite"`.
- `src/components/admin/AuthButtons.tsx`, `BlockComposer.tsx`, `MenuManager.tsx`, `PropertyEditor.tsx`:
  - Botones con foco visible; estados de error con `role="alert"`; `aria-live` para feedback de guardado.
- Verificar contraste con axe-core (ver §5).
- **Archivos**: `src/layouts/Root.astro`, `src/components/ui/Header.astro`, `src/components/ui/Footer.astro`, `src/components/admin/AdminNav.astro`, `src/components/LoginIsland.tsx`, `src/components/admin/AuthButtons.tsx`, `src/components/admin/BlockComposer.tsx`, `src/components/admin/MenuManager.tsx`, `src/components/admin/PropertyEditor.tsx`.

### Paso 4: Rediseño sutil de componentes manteniendo identidad visual

**Objetivo**: evolucionar los componentes sin romper la identidad (púrpura 271) y sin cambios de funcionalidad.

Cambios:

- Aplicar los componentes del design system en lugar de CSS ad-hoc:
  - Botones: `<Button variant="primary" size="md">`, `<Button variant="outline" size="md">`.
  - Cards: `<Card>`, `<CardHeader>`, `<CardTitle>`, `<CardContent>` (ver §2.2).
  - Formularios: `Input`, `Label`, `FormField`, `ErrorMessage`.
- Rediseño sutil (mantener identidad):
  - Mantener la paleta (púrpura primario), solo ajustar tokens según tabla §2.4.
  - Usar `rounded-lg`/`var(--radius)` del design system.
  - Sustituir clases sueltas por utilidades de diseño: `bg-background/80 backdrop-blur-sm border-b border-border` se conserva; añadir `shadow-sm` en lugar de `shadow` (más sutil).
  - Sustituir `hover:bg-muted` por tokens del design system (`hover:bg-accent` o `hover:bg-muted` con token definido).
  - Ajustar espaciados con la escala del design system (`--spacing-base: 1rem`).
- Bloques:
  - `Hero.astro`: usar `bg-muted` → `bg-accent/50` o token del design system; mantener jerarquía.
  - `Stats.astro`: usar `Card` del design system o clases con tokens (`bg-card border-border`).
- **Archivos**: todos los componentes UI/blocks/páginas listados en §4.

### Paso 5: Mejoras en Admin UI (nav, formularios, dashboards)

**Objetivo**: admin consistente con el design system y accesible.

Cambios:

- `src/components/admin/AdminNav.astro`:
  - Reemplazar por `Navbar`/`NavbarLink` del design system o mantener estructura propia con `aria-current`, foco visible y responsive.
  - En móvil, usar `NavbarMenuToggle`/`NavbarMenu` del design system para menú.
- Formularios (`MenuManager.tsx`, `PropertyEditor.tsx`, `BlockComposer.tsx`):
  - Usar `Input`, `Label`, `Checkbox`, `Switch` según el schema.
  - `FormField` con slot `label` y prop `error`.
  - `ErrorMessage` con `aria-live`.
- Dashboard (`src/pages/admin/index.astro`):
  - Usar `Card`/`Grid` del design system en vez de `grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6` (el diseño del sistema ofrece `Grid`/`GridItem`).
- Comunicación (`src/pages/admin/comunicacion/index.astro`):
  - Usar `Card` del design system, `Button` del design system para "Leído", y `aria-live` para cambios.
- **Archivos**: `src/components/admin/AdminNav.astro`, `src/components/admin/MenuManager.tsx`, `src/components/admin/PropertyEditor.tsx`, `src/components/admin/BlockComposer.tsx`, `src/pages/admin/index.astro`, `src/pages/admin/comunicacion/index.astro`, `src/pages/admin/contents/index.astro` (si aplica).

### Paso 6: Hacer todo responsive y componentizado

**Objetivo**: eliminar duplicación y garantizar breakpoints.

Cambios:

- Crear componentes reutilizables (Astro) bajo `src/components/ui/`:
  - `Button.astro`? No: usar `Button` del design system (no duplicar).
  - `Nav.astro` (navegación genérica con `active` prop).
  - `Footer.astro` ya existe; refactorizar con design system `Footer`/`FooterLink`.
  - `Card.astro`? Usar `Card` del design system.
  - `SkipLink` incluido en `Root.astro`.
- Convertir secciones repetitivas en componentes:
  - `src/components/blocks/Hero.astro`, `Stats.astro` ya son componentes; reutilizarlos en `index.astro` vía `BlockRenderer`.
- Uso de utilidades responsive en todos los componentes:
  - Header: `flex-col sm:flex-row`, `gap-2 sm:gap-4`, navegación `hidden sm:flex` + menú móvil.
  - Footer: `flex-col md:flex-row`.
  - AdminNav: drawer/responsive.
  - Grids: `grid-cols-1 sm:grid-cols-2 lg:grid-cols-4`.
- Refactorizar CSS a utility-first con tokens del design system; eliminar clases CSS ad-hoc (`.btn-primary`, `.prose` si no se usa).
- **Archivos**: todos los componentes listados en §4.

### Paso 7: Probar en todos los breakpoints

**Objetivo**: verificación manual y automatizada.

Breakpoints: 320px, 480px, 768px, 1024px, 1280px.

---

## 4. Archivos específicos a modificar/crear

### Archivos a modificar

| Archivo | Paso(s) | Cambio principal |
|---|---|---|
| `src/styles/global.css` | 1 | Tokens refinados, import design system, foco global, skip link, dark variant |
| `tailwind.config.cjs` | 1 | Eliminar o actualizar (Tailwind v4) |
| `src/layouts/Root.astro` | 2, 3 | `<ThemeScript />`, skip link, `<main id="main-content">`, tema |
| `src/layouts/AdminLayout.astro` | 3, 5 | Skip link, main landmark, tokens, foco |
| `src/components/ui/Header.astro` | 2, 3, 6 | ThemeToggle del design system, navegación ARIA correcta, foco visible, responsive |
| `src/components/ui/HeaderState.client.tsx` | 3 | Foco visible (`focus-visible`), aria en botón de login |
| `src/components/ui/Footer.astro` | 3, 6 | Contraste, foco visible, diseño del system Footer opcional |
| `src/components/admin/AdminNav.astro` | 3, 5, 6 | `aria-current`, foco, responsive, usar Navbar del design system opcional |
| `src/components/blocks/Hero.astro` | 4, 6 | Tokens, diseño sutil |
| `src/components/blocks/Stats.astro` | 4, 6 | Tokens, design system Card/Stat |
| `src/components/blocks/BlockRenderer.astro` | 6 | Manejo de bloques, roles |
| `src/pages/index.astro` | 4, 6 | Button del design system, enlaces correctos, skip link |
| `src/pages/login.astro` | 2, 3 | ThemeScript ya en Root; formulario accesible |
| `src/components/LoginIsland.tsx` | 2, 3 | Input/Label/FormField/ErrorMessage del design system, aria-live |
| `src/pages/admin/index.astro` | 5 | Card/Grid del design system |
| `src/pages/admin/comunicacion/index.astro` | 5 | Card/Button del design system, aria-live |
| `src/pages/admin/contents/index.astro` | 5 | Formularios accesibles |
| `src/pages/admin/sistema/index.astro` | 5 | Formularios accesibles |
| `src/components/admin/BlockComposer.tsx` | 4, 5 | Button del design system, toast accesible |
| `src/components/admin/MenuManager.tsx` | 5 | Input/Label/FormField/ErrorMessage |
| `src/components/admin/PropertyEditor.tsx` | 5 | Mapeo de schema a Input/Label/ErrorMessage |
| `src/components/admin/AuthButtons.tsx` | 3 | Foco visible, aria-live en errores |
| `src/components/admin/NotificationIndicator.tsx` | 3, 5 | aria-live, tokens |
| `src/components/ui/Layout.astro` | 3 | Skip link, main id, tokens |
| `tailwind.config.cjs` | 1 | Eliminar/actualizar |

### Archivos a crear

| Archivo | Paso | Contenido |
|---|---|---|
| `src/components/ui/Nav.astro` | 6 | Navegación genérica reutilizable (pública y admin) con estado activo y foco visible |
| `src/components/ui/SkipLink.astro` (opcional) | 3 | Skip link reutilizable |
| `src/components/ui/ThemeToggle.astro` (opcional) | 2 | Si no se usa el del design system; delega en `toggleTheme` del design system |
| `redesign-plan.md` | — | Este documento |
| Tests: `src/tests/a11y.spec.ts` (ejemplo con axe) | 7 | Pruebas automatizadas de accesibilidad |

---

## 5. Validación

### 5.1 Automática

- **Lint/build**: `npx astro check` (o `npm run build`) para verificar tipos y compilación.
- **Accesibilidad automatizada**:
  - Instalar/ejecutar `@axe-core/playwright` o `pa11y` contra el build (`npx astro build && npx pa11y http://localhost:4321`).
  - Verificar contraste con la herramienta de contraste del design system o axe "color-contrast".
- **Tests unitarios**: el proyecto tiene `vitest.config.ts`; ejecutar `npx vitest run`. (Si no hay tests, crear los mínimos para tokens/toggle.)
- **Comprobación de tema**: en el navegador, alternar el toggle y verificar que `document.documentElement.classList` contiene `dark` y que `localStorage.theme` persiste.

### 5.2 Manual

- **Toggle de tema** (Paso 2):
  1. Cargar la página con preferencia del sistema (claro/oscuro).
  2. Pulsar el botón del Header; verificar que los colores cambian, que persiste tras recargar (`localStorage`), y que el estado del icono refleja el modo.
- **Navegación**:
  1. Tab por página: skip link → header → nav → main → footer.
  2. Verificar `aria-current` en el enlace de la página activa.
  3. Verificar foco visible en todos los enlaces/buttons (anillo `focus-visible`).
- **Formularios** (login, admin):
  1. Tabular campos; verificar `Label` asociado (`for`/`id`).
  2. Enviar vacío; verificar mensaje de error con `role="alert"` / `aria-live` y contraste.
- **Modo oscuro**:
  1. Activar `.dark` en `<html>` (toggle y/o `prefers-color-scheme`).
  2. Verificar que todos los tokens (`bg-background`, `text-foreground`, `border-border`, `bg-card`, `text-muted-foreground`, `bg-primary`, `text-primary-foreground`) tienen contraste AA.
- **Responsive** (Paso 7): en Chrome DevTools (o Playwright) probar 320px, 480px, 768px, 1024px, 1280px. Verificar:
  - Header: logo, nav (visible en md+), ThemeToggle y auth buttons sin overflow ni solapamiento.
  - AdminNav: enlaces apilados en móvil o menú toggle.
  - Grids de dashboard: 1 columna en móvil, 2 en md, 4 en lg.
  - Formularios: inputs de ancho completo sin scroll horizontal.
- **Screen reader**: probar con NVDA/VoiceOver: headings en orden, landmarks (`banner`, `main`, `contentinfo`, `navigation`), roles correctos, skip link.

### 5.3 Checklist de verificación por área

| Área | Contraste | Foco | ARIA | Tema | Responsive |
|---|---|---|---|---|---|
| Header/nav | ≥ 4.5:1 | focus-visible en todos | navegación estándar, aria-current | ✅ toggle | ✅ |
| Footer | ≥ 4.5:1 | focus-visible | contentinfo, navigation | ✅ | ✅ |
| AdminNav | ≥ 4.5:1 | focus-visible | aria-current | ✅ | ✅ |
| Bloques | tokens del design system | — | roles de bloque | ✅ | ✅ |
| Formularios | tokens semánticos | labels asociados | FormField/ErrorMessage, aria-live | ✅ | ✅ |
| Dashboards | ≥ 4.5:1 | focus-visible en cards/buttons | — | ✅ | ✅ |

---

## Resumen de cambios por archivo (mapa rápido)

1. `src/styles/global.css` — tokens del design system + ajustes AA + foco global + skip link.
2. `src/layouts/Root.astro` — `<ThemeScript />`, skip link, `<main id="main-content">`.
3. `src/components/ui/Header.astro` — ThemeToggle, nav accesible, foco.
4. `src/components/ui/Footer.astro` — contraste, foco.
5. `src/components/admin/AdminNav.astro` — aria-current, foco, responsive.
6. Formularios (`LoginIsland.tsx`, `MenuManager.tsx`, `PropertyEditor.tsx`, `BlockComposer.tsx`) — Input/Label/FormField/ErrorMessage del design system.
7. Páginas/blocs — Button/Card/Grid del design system, clases responsive.
8. Nuevos componentes UI reutilizables (`Nav.astro`, etc.).
9. Validación: axe/pa11y, vitest, pruebas manuales en breakpoints 320/480/768/1024/1280.
