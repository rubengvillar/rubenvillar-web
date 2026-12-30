# Fase 8 — Rendimiento y optimización

## 10. FASE 8 — Rendimiento y optimización

Esta fase se centra en transformar la infraestructura actual en un sistema resiliente, escalable y medible, aprovechando al máximo las capacidades nativas de Cloudflare y Cloudinary.

### 10.1 Auditoría, Monitoreo y Telemetría (RUM)
Establecimiento de una línea base de rendimiento y herramientas de medición continua.
- [ ] **Implementación de web-vitals:** Integrar la librería para capturar LCP, FID, CLS e INP de usuarios reales.
- [ ] **Google Analytics 4:** Configuración global usando el ID persistido en Firestore.
- [ ] **Dashboard de Administración Propio:**
    - [ ] **Métricas de Performance:** Visualización de Core Web Vitals.
    - [ ] **Monitoreo de Errores:** Registro en tiempo real de errores 404 y fallos de API.
    - [ ] **Geolocalización:** Mapa de calor de visitas basado en datos anónimos de Cloudflare (`cf-ipcountry`, `cf-city`).
    - [ ] **Control de Cuotas:** Contador estimado de lecturas/escrituras de Firestore integrado en la capa de servicios.

### 10.2 Infraestructura de Caché y Edge (Cloudflare Native)
Migración de lógica volátil a almacenamiento persistente en el borde.
- [ ] **Cloudflare KV Service:** Implementar un servicio centralizado en `src/libs/cloudflare/kv.ts`.
    - [ ] **Caché de Configuración:** `site_config/*` (TTL: 5 min).
    - [ ] **Caché de Contenido:** `landing_pages/*` (TTL: 1 min).
    - [ ] **Caché de Sesiones:** Perfiles y roles de usuario para el middleware.
- [ ] **Invalidación Activa:**
    - [ ] Configurar el Admin para purgar claves de KV explícitamente al guardar cambios.
    - [ ] **Logs de Purga:** Registro histórico de invalidaciones para auditoría y depuración.
- [ ] **Cloudflare Redirect Rules:** Migrar redirecciones SEO desde el middleware a reglas nativas a nivel de red.

### 10.3 Optimización de Activos (Imágenes y Bundles)
Reducción drástica del peso de la página y mejora de la percepción de carga.
- [ ] **Optimización Dinámica con Cloudinary:**
    - [ ] Generación automática de formatos WebP/AVIF según el navegador/dispositivo.
    - [ ] Implementación de `srcset` dinámico para diferentes resoluciones.
- [ ] **Estrategia Global de Lazy Loading:**
    - [ ] Implementación de LQIP (Low Quality Image Placeholders) de 10px con efecto "blur-up" vía Cloudinary.
- [ ] **Bundle Splitting:**
    - [ ] Atomización de bloques del Constructor Web para descargar solo el JS necesario por página.
    - [ ] Reducción de librerías de terceros pesadas.

### 10.4 Optimización del Constructor Web
Mejora de la experiencia de edición y persistencia.
- [ ] **Sistema de Auto-guardado:**
    - [ ] Implementar persistencia en `localStorage`.
    - [ ] Sincronización asíncrona hacia Firestore con debouncing para evitar bloqueos y reducir cuota.
- [ ] **Optimización de Consultas:**
    - [ ] Implementar paginación y agregación de bloques para cargas parciales del canvas.
- [ ] **Procesos Asíncronos (Cloudflare Tasks/Queues):**
    - [ ] Regeneración de sitemaps post-edición.
    - [ ] Limpieza automática de versiones antiguas de páginas.
    - [ ] Procesamiento pesado de metadatos de imágenes.

### 10.5 Media Library Centralizada
Centralización de activos visuales (imágenes, iconos SVG) para evitar duplicidad y optimizar recursos.
- [ ] **Esquema de Datos (Firestore `media_assets`):** Implementar registro centralizado con `usedBy` (Array<string>).
- [ ] **Servicio de Gestión (`src/libs/services/media.ts`):**
    - [ ] `registerAsset`, `linkAsset`, `unlinkAsset`.
    - [ ] `deleteAsset` (Protegido: verifica `usedBy.length === 0`).
- [ ] **Seguridad (Security Rules):** Actualizar `firestore.rules` para impedir borrado si `usedBy` no está vacío.
- [ ] **Componente de Optimización (`CloudinaryImage`):**
    - [ ] Integración con URLs de Cloudinary (WebP/AVIF).
    - [ ] Implementación de LQIP (blur-up).
- [ ] **UI de Gestión:** Crear galería en el panel admin para listar, buscar y borrar activos.