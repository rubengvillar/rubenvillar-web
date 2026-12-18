# Arquitectura del Sistema

La web se reconstruye bajo una arquitectura modular basada en **Astro (Island Architecture)**, diseñada para ejecutarse de forma eficiente en entornos Edge (Cloudflare Workers) y optimizada para SEO y rendimiento.

---

## 1. Stack Tecnológico

| Capa | Tecnología | Razón |
|---|---|---|
| **Core Framework** | [Astro](https://astro.build/) | Renderizado estático (SSG) y bajo demanda (SSR) con hidratación selectiva. |
| **UI Library** | [React 19](https://react.dev/) | Interactividad compleja en el cliente (Constructor, Chat, Dashboard). |
| **Estilos** | [Tailwind CSS v4](https://tailwindcss.com/) | Estilizado utilitario de alto rendimiento y configuración basada en variables. |
| **Base de Datos** | [Cloud Firestore](https://firebase.google.com/docs/firestore) | Almacenamiento documental en tiempo real. |
| **Autenticación** | [Firebase Auth](https://firebase.google.com/docs/auth) | Gestión de identidades y proveedores sociales (Google). |
| **Imágenes / Audio** | [Cloudinary](https://cloudinary.com/) | Optimización dinámica de assets y streaming de medios. |
| **Runtime / Hosting** | [Cloudflare Workers](https://workers.cloudflare.com/) | Despliegue en el edge con baja latencia y alta seguridad. |

---

## 2. Organización de Capas (Directorios)

El proyecto sigue una estructura orientada a dominios y responsabilidades:

```text
src/
├── components/          # Componentes de presentación (Astro + React)
│   ├── admin/           # Lógica exclusiva de administración
│   ├── cliente/         # Lógica exclusiva del dashboard de cliente
│   ├── landing/         # Bloques y renderer del constructor visual
│   └── ui/              # Componentes base y compartidos
├── firebase/            # Configuración de SDKs (Client y Server stubs)
├── layouts/             # Estructuras base (Root, Dashboard, Admin)
├── libs/                # Lógica de negocio, servicios y utilidades
│   ├── firebase/        # Capas de servicio para Firestore/Auth
│   ├── schemas/         # Contratos de validación (Zod)
│   └── services/        # Integraciones externas (Stripe, Cloudinary)
├── pages/               # Enrutamiento basado en archivos (Astro)
│   ├── api/             # Endpoints de servidor (Backend proxy)
│   ├── admin/           # Rutas protegidas de gestión
│   └── cliente/         # Rutas protegidas de usuario
└── utils/               # Funciones puras y helpers genéricos
```

---

## 3. Estrategia de Renderizado e Hidratación

### 3.1 Astro-First (SSR/SSG)
- Todo el contenido público (Blog, Servicios, Proyectos) se renderiza en el servidor o se genera de forma estática.
- Se evita enviar JavaScript al navegador para contenido que no es interactivo.

### 3.2 Islas de React
- **Uso estricto:** Solo componentes que requieren estado complejo o eventos de cliente (ej: `LandingBuilder`, `ChatSystem`, `AuthButton`).
- **Directivas de hidratación:**
  - `client:load`: Para elementos críticos (Menú móvil).
  - `client:visible`: Para elementos secundarios o pesados (Testimonios, Formulario de contacto).
  - `client:only="react"`: Solo cuando el componente depende de APIs del navegador (LocalStorage, MediaRecorder).

---

## 4. Patrón de Comunicación con Datos

### 4.1 Público (Lectura)
- Uso del **SDK de Cliente** de Firebase bajo reglas de seguridad granulares.
- Implementación de **Caché en Memoria** en el servidor (5 min TTL) para evitar lecturas redundantes en Firestore durante el renderizado SSR.

### 4.2 Privado/Admin (Escritura)
- Las operaciones sensibles se realizan a través de **API Routes** (`/api/admin/*`).
- El backend valida el rol del usuario (`Astro.locals.user.role === 'admin'`) antes de ejecutar cualquier cambio.
- **Limitación Cloudflare:** No se utiliza `firebase-admin` directamente en el runtime del Worker debido a incompatibilidades de dependencias. Se utiliza un servicio proxy o el SDK de cliente con autenticación robusta.

---

## 5. Seguridad y Middleware

- **CSP (Content Security Policy)**: Estricta, gestionada en `src/middleware.ts`, autorizando solo orígenes conocidos (Cloudinary, Google, Firebase).
- **Validación de Sesión**: El middleware intercepta cookies de sesión y puebla `Astro.locals.user` para su uso en páginas y componentes.
- **Redirecciones SEO**: Gestionadas dinámicamente desde Firestore (`seo_redirects`) con caché en memoria para minimizar el impacto en el tiempo de respuesta.
