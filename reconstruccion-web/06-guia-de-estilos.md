# Guía de Estilos y Diseño Visual

Este documento define la identidad visual y los estándares de diseño para la reconstrucción de la web, asegurando la coherencia entre el sitio público, el área de clientes y la administración.

---

## 1. Fundamentos Visuales (Tokens)

La reconstrucción utiliza **Tailwind CSS v4** con una configuración basada en variables CSS (HSL) para soportar de forma nativa el modo oscuro y temas dinámicos.

### 1.1 Paleta de Colores

| Token | Modo Claro (HSL) | Modo Oscuro (HSL) | Uso |
|-------|-----------------|-------------------|-----|
| `--primary` | `271 76% 53%` | `271 80% 65%` | Marca, CTAs, enlaces activos. |
| `--primary-foreground` | `210 40% 98%` | `222 47% 11%` | Texto sobre fondos primarios. |
| `--background` | `0 0% 100%` | `222 47% 11%` | Fondo principal de página. |
| `--foreground` | `222 47% 11%` | `210 40% 98%` | Texto base. |
| `--muted-foreground` | `215 16% 32%` | `215 20% 65%` | Texto secundario, leyendas. |
| `--border` | `214.3 31.8% 91.4%` | `217.2 32.6% 17.5%` | Divisores y bordes de UI. |

### 1.2 Tipografía

- **Sans-serif (UI & Encabezados):** `Jost`
  - Uso: Navegación, botones, títulos (h1-h6), etiquetas de interfaz.
  - Atributos: Generalmente `font-bold` para títulos y navegación.
- **Serif (Lectura & Contenido):** `EB Garamond`
  - Uso: Cuerpo de artículos, párrafos de texto largo, citas, contenido editorial.
  - Clase CSS: `.prose` aplica esta tipografía y espaciados rítmicos.

### 1.3 Bordes y Sombras
- **Radio de borde base (`--radius`):** `0.75rem` (12px).
- **Escala de radios:**
  - `radius-lg`: 12px
  - `radius-md`: 8px
  - `radius-sm`: 6px

---

## 2. Componentes de Interfaz Estándar

### 2.1 Botones
Se deben utilizar las utilidades definidas para mantener la consistencia:
- **`btn-primary`**: Fondo primario, texto foreground, sombra suave.
- **`btn-outline`**: Borde de 2px, fondo transparente, hover con opacidad.

### 2.2 Resaltados y Feedback
- **`<mark>`**: Etiquetas de resaltado dentro de texto deben usar el color primario (`mark-primary`).
- **Estados de Carga**: Usar spinners circulares con el color `--primary`.
- **Revelado (Reveal)**: Las animaciones de entrada deben tener un fallback para cuando JavaScript no está disponible (clase `.js` en `html`).

---

## 3. Guía de Aplicación (Astro & Tailwind)

1. **Jerarquía de Encabezados**: Mantener un orden lógico (H1 -> H2 -> H3). Los estilos deben aplicarse mediante `@apply` en el layer base para evitar duplicidad de clases.
2. **Modo Oscuro**: Se activa mediante la clase `.dark` en el elemento raíz. Todos los componentes de la biblioteca `@rubenvillar/design-system-astro` deben responder a este estado.
3. **Reducción de Movimiento**: Respetar siempre la media query `(prefers-reduced-motion: reduce)` eliminando animaciones complejas y transiciones largas.
4. **Legibilidad Editorial**: Dentro de contenedores `.prose`, asegurar un `max-width` cómodo (aprox. 65-75 caracteres por línea).
