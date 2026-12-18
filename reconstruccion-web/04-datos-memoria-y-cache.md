# Datos en memoria, cachés y estado volátil

Este documento detalla todas las estructuras de datos que la aplicación retiene o calcula en la **memoria volátil del servidor/runtime** (Node.js o Edge), sus tiempos de vida (TTL), mecanismos de invalidación y la estrategia requerida para la reconstrucción desde cero en una plataforma como Cloudflare Workers o Vercel.

---

## 1. Naturaleza del entorno y advertencia de arquitectura

En arquitecturas serverless o edge (Cloudflare Workers, Vercel Serverless Functions):
- **No existe memoria compartida persistente:** Cada worker o función serverless es un contenedor/aislado efímero.
- Un `Map` en memoria o una variable global existe únicamente durante la vida del proceso o instancia en un nodo geográfico determinado.
- **Múltiples instancias simultáneas:** Dos peticiones seguidas pueden aterrizar en dos instancias aisladas distintas, cada una con su propia memoria vacía.
- **Por ende, la memoria volátil solo debe usarse para:**
  1. Caché de lectura temporal corta (evitar saturación de Firestore).
  2. Deduplicación de peticiones redundantes idénticas en renderizado SSR.
  3. Almacenamiento efímero de tokens o datos de sesión en cookies, nunca estado crítico de base de datos.

---

## 2. Inventario exhaustivo de cachés en memoria en el código actual

### 2.1 Caché de configuración global (`site_config`)

- **Ubicación:** `src/libs/firebase/settings.server.ts`
- **Variable:** `const configCache = new Map<string, { data: any, timestamp: number }>();`
- **TTL (Time to Live):** 5 minutos (`1000 * 60 * 5` ms).
- **Documentos afectados:**
  - `site_config/footer`
  - `site_config/site`
  - `site_config/navigation`
  - `site_config/about`
  - `site_config/hero`
  - `site_config/seo`
  - `site_config/booking`
  - `site_config/homepage`
  - `site_config/services`
  - `site_config/analytics`
  - `site_config/discount`
- **Mecanismo de invalidación:**
  - `saveConfigServer(docId, data)` ejecuta `configCache.delete(docId)` tras escribir en Firestore.
  - *Problema en Edge multi-nodo:* La invalidación solo limpia la memoria de la instancia que ejecutó el guardado; otros nodos conservan la versión vieja hasta que expire el TTL de 5 minutos.
- **Estrategia en el nuevo proyecto:**
  - Usar KV Storage (Cloudflare KV) o Upstash Redis con tags de invalidación si se requiere sincronización inmediata entre regiones.
  - Para sitios de tráfico moderado, un `Map` local con TTL de 60 segundos es seguro y reduce un 90% las lecturas de Firestore.

---

### 2.2 Caché de bloques de sistema de Landings (`systemDataCache`)

- **Ubicación:** `src/libs/landingDataServer.ts`
- **Variable:** `const systemDataCache = new Map<string, CacheEntry<any>>();`
- **Clave:** `'global_system_landing_data'`
- **TTL:** 1 minuto (`60 * 1000` ms).
- **Propósito:**
  - Las landings con bloques `system-*` (`system-hero`, `system-testimonials`, `system-services`, etc.) necesitan:
    - `homepageSettings`
    - `aboutSettings`
    - `metrics` (totales agregados)
    - `featuredServices` (resueltos por ID)
    - Tecnologías destacadas (`technologies`)
    - Conteo de proyectos completados (`projects` count)
  - Esta caché combina todo lo anterior en una única respuesta resuelta para evitar que un render SSR de una landing consuma 5 o 6 peticiones Firestore independientes.
- **Estrategia en el nuevo proyecto:**
  - Mantener la consolidación en una sola función `getSystemLandingData()`, pero asegurar que si Firestore falla o está lento, devuelva un fallback estático sin bloquear la respuesta HTTP (timeout guard de 2 segundos).

---

### 2.3 Caché de métricas y contadores (`metricsCache`)

- **Ubicación:** `src/libs/firebase/metrics.server.ts`
- **Variable:** `let metricsCache: { data: SiteMetrics; timestamp: number } | null = null;`
- **TTL:** 5 minutos (`1000 * 60 * 5` ms).
- **Datos almacenados:**
  - `totalClients`: Conteo agregado de usuarios con rol `client`.
  - `totalProjects`: Conteo agregado de proyectos.
  - `updatedAt`: Timestamp ISO.
- **Mecanismo de cálculo:**
  - Consulta `adminDb.collection('users').where('role', '==', 'client').count().get()`
  - Consulta `adminDb.collection('projects').count().get()`
  - Escribe el resultado en `metrics/totals` en Firestore.
- **Estrategia en el nuevo proyecto:**
  - Las consultas `count()` de Firestore son económicas pero no deben ejecutarse en cada carga pública de página.
  - Mantener el patrón: leer `metrics/totals` en Firestore con fallback a recalcular, y cachear en memoria por 5 minutos.

---

### 2.4 Caché de redirecciones y rutas SEO en Middleware

- **Ubicación:** `src/middleware.ts`
- **Variables:**
  - `let cachedRedirects: Redirect[] | null = null;`
  - `let lastCacheUpdate: number = 0;`
- **TTL:** 5 minutos (`60 * 1000 * 5` ms).
- **Propósito:**
  - En cada petición entrante, el middleware comprueba si la URL solicitada coincide con un `old_path` en `seo_redirects`.
  - Consultar Firestore en cada petición HTTP bloquearía el sitio y causaría latencias enormes.
- **Estrategia en el nuevo proyecto:**
  - En Cloudflare, las redirecciones estáticas deben configurarse preferentemente en Cloudflare Rules / Redirect Rules o en Cloudflare KV para ejecutarse a nivel de red sin tocar el runtime del framework.
  - Si se manejan en código, esta caché en memoria es mandatoria.

---

## 3. Estado de autenticación y sesión en el navegador

### 3.1 Sesión cliente (Firebase Auth SDK)

- **Mecanismo:** Firebase Auth mantiene el usuario activo en `IndexedDB` y `localStorage` del navegador.
- **Tokens:**
  - `idToken` (JWT de corta duración: 1 hora, auto-renovado por el SDK).
  - `refreshToken` (larga duración, gestionado internamente por Google Identity Toolkit).
- **Problema de hidratación SSR / Cloudflare:**
  - En SSR puro, el servidor no puede leer `IndexedDB`.
  - Para que el servidor reconozca al usuario (ej. para saber si es `admin` o `client` antes de renderizar HTML), se utiliza una cookie de sesión (`session` o token JWT en cabecera `Cookie`).
- **Estrategia para el nuevo proyecto:**
  - Si el nuevo proyecto se despliega en Cloudflare Workers sin `firebase-admin`, la verificación del JWT en el servidor debe hacerse mediante `jose` o la Web Crypto API nativa contra los certificados públicos de Google (`https://www.googleapis.com/robot/v1/metadata/x509/securetoken@system.gserviceaccount.com`), **sin importar librerías pesadas de Node**.

---

## 4. Estado efímero de componentes UI (React Client Islands)

Al construir desde cero, estos estados interactivos no residen en Firestore sino en la memoria de la pestaña del navegador del usuario:

| Componente | Estado en memoria | Riesgo / Persistencia |
|---|---|---|
| `LandingBuilderContainer` | `pageData` (estructura entera del canvas), `selectedElement`, historial local de cambios | Se pierde si se recarga la página antes de pulsar "Guardar". Requiere advertencia `beforeunload`. |
| `ChatSystem` / `ChatWindow` | `messages` locales, streaming activo, input de texto | La subcolección `chats/{id}/messages` persiste, pero el scroll y estado de apertura son en memoria de UI. |
| `AudioRecorder` | Buffer de grabación en memoria (`MediaRecorder` chunks en `Blob`) | Hasta que finaliza la grabación y se envía al endpoint de subida, los bytes del audio viven solo en la RAM del navegador. |
| `ServiceConfigurator` / `ProductCheckout` | Opciones de plan seleccionadas, cupón aplicado, cálculo dinámico de cuotas | Se recalculan en memoria antes de crear la orden definitiva en `/api/orders`. |

---

## 5. Resumen de dependencias volátiles para la reconstrucción

1. **Ningún dato de negocio crítico debe depender exclusivamente de la memoria.** Si el servidor se reinicia o se despliega una nueva versión, la memoria se vacía sin previo aviso.
2. **Los contadores y métricas deben tener persistencia base en Firestore (`metrics/totals`).**
3. **Las configuraciones globales (`site_config/*`) deben cargarse con fallback:**
   `Memoria -> Firestore -> DEFAULT_SETTINGS (código estático)`.
4. **La invalidación de caché debe ser pasiva (por tiempo/TTL)** o activa si se dispone de un bus de eventos (ej. webhook o KV).
