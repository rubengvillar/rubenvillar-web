# Inventario de Dependencias

Este documento lista las dependencias críticas que deben instalarse en el nuevo proyecto para replicar la funcionalidad actual sin introducir deuda técnica o librerías obsoletas.

---

## 1. Dependencias Core

| Paquete | Versión Recomendada | Propósito |
|---|---|---|
| `astro` | `^6.x` | Framework principal. |
| `react` | `^19.x` | Framework de componentes interactivos. |
| `react-dom` | `^19.x` | Renderizado de React. |
| `tailwindcss` | `^4.x` | Framework de estilos (Motor v4 recomendado). |
| `zod` | `^4.x` | Validación de esquemas y tipos de datos. |
| `typescript` | `^6.x` | Tipado estático estricto. |

---

## 2. Integraciones Astro

| Paquete | Propósito |
|---|---|
| `@astrojs/react` | Soporte para islas de React en Astro. |
| `@astrojs/cloudflare` | Adaptador para despliegue en Cloudflare Workers/Pages. |
| `@tailwindcss/vite` | Plugin de Vite para el soporte de Tailwind v4. |
| `@astrojs/check` | Herramienta de diagnóstico de tipos para archivos `.astro`. |
| `@astrojs/sitemap` | Generación automática del mapa del sitio. |

---

## 3. Servicios y Backend

| Paquete | Propósito |
|---|---|
| `firebase` | SDK de cliente para Firestore, Auth y Storage. |
| `firebase-admin` | **Solo para scripts de migración fuera de Cloudflare**. No usar en el runtime del sitio. |
| `cloudinary` | SDK de Node.js para gestión de imágenes y subidas en servidor. |
| `nodemailer` | Envío de correos mediante SMTP (Gmail/Resend). |
| `mercadopago` | Integración con la pasarela de pagos. |
| `@google/generative-ai` | Integración con Gemini AI para funciones SEO. |

---

## 4. Utilidades de Interfaz (UI)

| Paquete | Propósito |
|---|---|
| `@rubenvillar/design-system-astro` | Librería propia de componentes UI. |
| `lucide-react` | Biblioteca de iconos vectoriales. |
| `framer-motion` | Animaciones fluidas en componentes React. |
| `@dnd-kit/core` | Soporte para drag and drop en el constructor de landings. |
| `react-big-calendar` | Gestión visual de citas y agenda. |
| `clsx` / `tailwind-merge` | Utilidades para gestión dinámica de clases CSS. |
| `marked` | Parser de Markdown para renderizar contenido editorial. |

---

## 5. Herramientas de Desarrollo y Calidad

| Paquete | Propósito |
|---|---|
| `vitest` | Entorno de pruebas unitarias y de integración. |
| `@playwright/test` | Pruebas de extremo a extremo (E2E). |
| `storybook` | Desarrollo y documentación de componentes de UI en aislamiento. |
| `cross-env` | Gestión de variables de entorno multiplataforma. |
| `sharp` | Procesamiento y optimización de imágenes local. |

---

## 6. Configuración Recomendada de Motores (package.json)

```json
{
  "engines": {
    "node": ">=22.0.0",
    "pnpm": ">=9.0.0"
  }
}
```

*Nota: Se recomienda el uso de **pnpm** como gestor de paquetes por su eficiencia en el manejo de dependencias y velocidad de instalación.*
