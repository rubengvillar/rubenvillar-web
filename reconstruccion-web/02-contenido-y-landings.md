# Contenido, productos, proyectos y landings

Este documento describe los datos que componen la web y qué parte vive en Firestore, en ficheros del proyecto, en recursos externos o únicamente en memoria del proceso.

## 1. Mapa de contenido y sistemas

| Dominio visible | Fuente que usa el código | Documento/colección principal | Observaciones |
|---|---|---|---|
| Identidad, navegación y footer | Configuración global | `site_config/site`, `navigation`, `footer` | Valores predeterminados están en TypeScript; algunos campos se migran desde formatos antiguos. |
| Home | Constructor opcional o componentes estáticos | `landing_pages` con `slug == home`; también `site_config/homepage`, `hero`, `about` | El snapshot local de `/` fija `landing = null` y redirige a 404; no asumir que la Home editable está sirviéndose. |
| Sobre mí | Override landing o ajustes estructurados | `landing_pages` con `slug == sobre-mi`; `site_config/about` | Incluye trayectoria, certificados, testimonios, skills, imagen y CV. |
| Contacto | Override landing o formulario estático | `landing_pages` con `slug == contacto`; mensaje de contacto en `messages` | El código consultado registra mensajes con nombre/email/mensaje. |
| Blog | Contenido editorial | `articles`, `tags`, `comments`, `technologies` | Imágenes/audio apuntan a recursos externos; revisar metadatos de publicación. |
| Proyectos | Portafolio y gestión de clientes | `projects`, `threads`, `milestones`, `users` | El mismo conjunto contiene datos potencialmente privados de cliente y campos publicables. |
| Servicios | Catálogo comercial | `services`, `service_categories`, `site_config/services`, `site_config/exchangeRate` | Cada servicio puede incluir planes y opciones anidadas; los pedidos guardan referencias a IDs. |
| Productos digitales | Catálogo, releases y licencias | `products`, `product_categories`, `product_versions`, `license_types`, `product_orders`, `licenses` | El acceso de descarga/licencia es más sensible que los metadatos públicos del catálogo. |
| Campañas y captación | Landings, leads/newsletter por endpoint | `landing_pages`; destinos de leads/newsletter por confirmar | No se encontró contrato Firestore para esos endpoints; verificar implementación desplegada. |
| SEO y configuración IA | Configuración, rutas, redirecciones y bóveda | Colecciones `seo_*` | Separar configuración publicable de credenciales privadas. |

## 2. Landings: formato, ruta y publicación

### Identidad y acceso

- Colección principal observada: `landing_pages`.
- La ruta pública se resuelve por `slug`; ejemplos de páginas de sistema: `home` → `/`, `contacto` → `/contacto`, `sobre-mi` → `/sobre-mi`; el listado genérico construye `/l/{slug}`.
- El documento de una landing tiene un ID Firestore y un campo `slug`. El código busca por igualdad de `slug` con `limit(1)`. La unicidad del slug debe comprobarse durante la importación.
- En el flujo previsto, una landing pública requiere `isActive == true`; la previsualización administrativa puede cargar una landing inactiva.
- Además, el loader requiere contenido renderizable: al menos una fila con una columna que tenga un bloque.
- La configuración puede incluir `title`, `metaTitle`, `metaDescription`, `ogTitle`, `ogDescription`, `ogImage`, `twitterCard`, `locale`, `fallbackLocale`, `theme`, `showNavAndFooter`, `rows`, `isActive`, `createdAt` y `updatedAt`. Campos editoriales adicionales pueden existir en documentos reales.

### Estructura de composición

```text
landing_pages/{landingId}
  rows[]                         # orden de secciones
    id
    gap
    paddingX
    paddingY
    columns[]                    # orden y distribución dentro de una fila
      id
      blocks[]                   # bloques renderizables
        id
        type
        title / subtitle / content
        buttonLabel / buttonHref
        imageHref / imageAlt / backgroundImage / backgroundVideo
        items[]
        styles{}
        nestedRows[]             # composición recursiva de tipo nested-grid
```

Contrato Zod local: [src/libs/schemas/landing/landing.schema.ts](../../src/libs/schemas/landing/landing.schema.ts). Bloques declarados:

- **Contenido/layout:** `markdown`, `image`, `video`, `separator`, `tabs`, `steps`, `flex-container`, `grid-container`, `section-wrapper`, `nested-grid`, `divider`.
- **Hero/marketing y sistema:** `system-hero`, `system-trust-bar`, `system-services`, `system-process`, `system-faq`, `system-about`, `system-experience`, `system-certificates`, `system-testimonials`, `system-tech-stack`, `system-service-checkout`.
- **UI y formularios:** `card`, `badge`, `button`, `icon-link`, `input-field`, `text-area`, `select-field`, `checkbox-group`, `radio-button-group`, `form-contact`, `form-newsletter`, `form-lead`, `form-registration`.
- **Visual/social:** `hero-full-width`, `hero-with-image`, `hero-minimal`, `hero-with-video`, `feature-icon`, `feature-image`, `feature-video`, `testimonial-card`, `testimonial-carousel`, `logo-grid`, `review-badge`, `color-swatch`, `color-pantonera`.

Los bloques pueden contener elementos con `id`, título, descripción, valor, requerido, placeholder, tipo, imagen, opciones; `styles` admite colores, paddings, alineación, dimensiones, variantes de botón, transformaciones de imagen y opciones específicas de componentes. No convertir `rows` a una lista plana: hay jerarquía, orden y estructuras anidadas.

### Historial de versiones: contrato a resolver

Hay dos modelos incompatibles en el código:

1. `LandingVersionSchema` declara `id`, `pageId`, `version`, `rows` y `createdAt`.
2. `buildVersionSnapshot()` en [src/libs/landingOps.ts](../../src/libs/landingOps.ts) produce un snapshot `landing` completo, `createdAt`, `createdBy` y `comment`; el consumidor espera metadatos de versión `_versionId`, `_versionCreatedAt`, `_versionCreatedBy`, `_versionComment`.

El UI espera un endpoint separado de historial/restauración y usa `versionId`. No se encontró el endpoint Firestore que confirme colección, ID, orden, atomicidad o formato de versiones. Antes de migrar, obtener un ejemplo real y elegir un solo contrato canónico (página completa y metadatos de auditoría suelen ser necesarios para restaurar una versión exacta). No transformar ni descartar snapshots hasta resolverlo.

### Persistencia y disponibilidad en el snapshot local

- `LandingList` crea, duplica, activa/desactiva y borra llamando a `/api/admin/landings`.
- `LandingBuilderContainer` carga detalle y versiones por endpoint y guarda el documento completo con `PUT`.
- No se encontró implementación de esos endpoints en el árbol `src/pages` revisado.
- `loadLandingPage()` consulta `landing_pages`, pero [src/firebase/server.ts](../../src/firebase/server.ts) es actualmente un stub local.
- Las páginas de `contacto`/`sobre-mi` tienen su import de Admin comentado y la Home no ejecuta el loader en el snapshot actual.

Por tanto, el modelo de contenido puede documentarse, pero su CRUD y publicación efectiva requieren confirmar la versión desplegada y recuperar/crear una implementación compatible en el proyecto nuevo.

## 3. Configuración de contenido de la web

La configuración estructurada reside en documentos `site_config/{id}`. Los tipos y defaults locales están en [src/libs/firebase/settings.ts](../../src/libs/firebase/settings.ts).

### `site_config/homepage`

- `hero`: título/subtítulo con Markdown inline, tipo de fondo (`image`/`gradient`), imagen o valor CSS, CTA principal y secundario.
- `trustBar`: totales de clientes/proyectos y años. `null` significa derivar desde métricas o `about.careerStartDate`.
- `featuredServiceIds`: IDs de `services` para mostrar destacados, respetando orden.
- `processSteps`: título y descripción de cada etapa.
- `faqs`: ID, pregunta y respuesta Markdown limitada.

El bloque de sistema obtiene los servicios por ID; si no hay IDs o no hay coincidencias publicadas, el código usa los primeros servicios publicados como fallback. Los datos globales de este bloque consultan además `about`, `metrics`, tecnologías destacadas y recuento de proyectos terminados.

### `site_config/about`

- Presentación: `title`, `subtitle`, `content` (Markdown), `imageUrl`.
- Competencias: `skills`, `highlightedTechIds`.
- Trayectoria: `careerStartDate`, `workExperience[]` (`id`, rol, empresa, fecha inicial/final, actual, descripción).
- Pruebas sociales: `certificates[]` (emisor, fecha, tema, enlace, imagen) y `testimonials[]` (nombre, posición, contenido, avatar, valoración, enlace).
- CV opcional: `cvFilename`.

Hay compatibilidad antigua para `description` → `content`, arreglos indexados y URLs de imagen. El importador debe conservar el valor original y normalizar únicamente tras una comparación de salida.

### `site_config/navigation`, `footer`, `site`, `hero`, `seo`

- Navegación: enlaces principales con ID, label, href, estado/visibilidad, audiencia y children. El normalizador puede crear IDs nuevos para enlaces antiguos sin ID; para una migración repetible, asignar IDs estables una sola vez antes de importarlos.
- Footer: secciones y enlaces, redes sociales, contacto, y campos opcionales HTML/imagen/anchura del formulario ARCA.
- Identidad `site`: nombre completo/corto, autor, URL, handle social, logo, favicon, icono Apple, colores, descripción de manifest, links y SEO por defecto.
- `hero` y `seo` son configuraciones legacy/alternativas; no asumir que coinciden con `homepage.hero` o `site.defaultSEO`. Hay normalización de campos heredados.

### `site_config/services`, `booking`, `analytics`, `discount`, `exchangeRate`

- `services`: textos hero/CTA/estado vacío y SEO de la página de servicios; configuración de botones/medios de pago.
- `booking`: duración, margen, hora de inicio/fin y días laborales.
- `analytics`: flags `enabled` y IDs de Google Analytics/Clarity. Son IDs de integración, no deben confundirse con credenciales secretas.
- `discount`: opciones de feedback/marketing de descuentos; confirmar el esquema de la instancia ya que el detalle local puede evolucionar.
- `exchangeRate`: `value` y `lastUpdated`; puede afectar importes de pedidos y presupuestos históricos. No recalcular valores históricos con la tasa actual.

### Defaults no son datos productivos

Los objetos `DEFAULT_*` se aplican si no se encuentra documento o hay un fallback. Son útiles para renderizado/reconstrucción inicial, pero copiar un default sobre Firestore puede reemplazar contenido deliberadamente vacío o migrado. Exportar el documento original, comparar diff y distinguir:

1. Documento presente con contenido.
2. Documento presente pero incompleto/legacy.
3. Documento ausente y fallback de aplicación.
4. Error de lectura que el código presenta como fallback.

## 4. Artículos y blog

Contrato local: `ArticleSchema` en [src/libs/schemas/blog/blog.schema.ts](../../src/libs/schemas/blog/blog.schema.ts).

> **Decisión de Reconstrucción (Actualizada)**:  
> El sistema de audio grabado sincronizado frase a frase ha sido **descartado** debido a complejidad innecesaria y experiencia insatisfactoria. En el nuevo proyecto, el audio se maneja como un **recurso de audio simple adjunto al artículo** (podcast / lectura simple sin segmentación de subtítulos ni resaltado palabra por palabra).

| Campo | Función | Reconstrucción / Simplificación |
|---|---|---|
| `slug`, `title` | Ruta estable y título; el schema pide mínimo 3 caracteres para ambos. | Preservar intacto. |
| `excerpt`, `content` | Resumen y cuerpo del artículo (texto/Markdown según el editor y renderer). | Preservar intacto. |
| `coverImage`, `coverImageAlt` | Imagen principal y texto alternativo; el tipo de imagen acepta estructura de variantes/URL legacy. | Preservar intacto. |
| `techIds`, `tags` | Referencias a tecnologías y etiquetas. Los tags tienen colección aparte; también aparecen como strings en el artículo. | Preservar intacto. |
| `status` | `draft` o `published`, default de schema `draft`. | Preservar intacto. |
| `publishedAt`, `createdAt`, `updatedAt` | Fechas; la consulta pública requiere `publishedAt <= ahora`. | Preservar intacto. |
| `audioUrl` | URL directa al archivo de audio en Cloudinary / Storage. | **Nuevo campo simplificado** (string opcional). |
| `audioDuration` | Duración total en segundos (opcional). | **Nuevo campo simplificado** (number opcional). |
| `audioSegments`, `audioReady` | *Segmentos sincronizados y marcas de tiempo complejas.* | **OBSOLETO / ELIMINADO**. En la nueva base no se migran ni se generan estos segmentos. |

El reproductor en frontend se simplifica a un elemento HTML5 `<audio controls>` o un reproductor estilizado con Tailwind que reproduce `audioUrl` si existe, sin listeners de `timeupdate` para sincronización de texto.


## 5. Servicios, planes, presupuestos y órdenes

### Servicio

El `ServiceSchema` contiene:

- Identificación: `id`, `slug`, `name`, `description`.
- Presentación y asociación: tecnologías, `categoryId`, `subcategoryIds`.
- `plans[]`: ID/nombre/descripción, precio USD, recomendado, features, hitos, checklists y opciones recurrentes (según componentes/forms).
- Cuestionario `questions[]` y FAQs; tipos de pregunta evolucionaron e incluyen manejo de archivos en código/proyecto.
- `recurringPayments[]`, documentos técnicos, `paymentMethods` y timestamps.

Los servicios publicados se leen por `isPublished == true`. Los planes y preguntas se guardan anidados dentro del documento de servicio; los pedidos conservan IDs de plan/opciones. Mantener IDs internos de planes, hitos, checklists y recurrencias para preservar la interpretación de órdenes previas.

### Orden de servicio y provisión de proyecto

`orders/{id}` vincula usuario, servicio, plan, opciones contratadas, importes USD/ARS, tasa de cambio usada, pasarela, respuestas, descuento y proyecto resultante. `instantiateProjectFromOrderServer()` puede generar:

- Un documento de proyecto cliente con `clientId`, servicio/cliente, respuestas y estado inicial.
- Documentos `milestones` con fechas, importes, estado de pago y recurring IDs.
- `projectId` de vuelta en la orden para evitar crear repetidos.

No ejecutar de nuevo aprovisionamientos sobre órdenes importadas sin idempotencia. Auditar que toda `order.projectId`, `order.serviceId`, `order.planId`, `milestone.projectId`, `project.clientId` y referencia de descuento resuelva.

### Presupuestos

Los presupuestos son documentos separados de las órdenes; tienen estados `pending`, `accepted`, `expired`, `rejected`, vigencia y configuración de precio/preguntas/hitos/recurrencias. Una propuesta puede crear o enlazar un proyecto. La ruta de lectura usa ID de documento, y puede actualizar a `expired` si ya venció; lectura/importación debe permanecer sin escrituras.

## 6. Proyectos y vida del cliente

Contrato local: [src/libs/schemas/projects/project.schema.ts](../../src/libs/schemas/projects/project.schema.ts).

- `type`: `client` o `own`.
- Estado: `draft`, `in_progress`, `review`, `completed`.
- Datos: `slug`, `name`, `description`, `publicDescription`, `longDescription`, valor aportado, desafíos, métricas, rol.
- Vínculos: `clientId`, `orderId`, `serviceId`, `planId`.
- Activos: `coverImage`, `galleryImages[]`, URLs GitHub/live, testimonios e imágenes de avatar.
- Cronología: `timeline.startDate`, `estimatedEndDate`, `actualEndDate`.
- Publicación: `isPublic`, `isFeatured`, `clientAgreedToPublish`, `clientAccepted`, `clientAcceptedAt`.
- Stack y onboarding: tecnologías, `clientAnswers`, `serviceAnswers`, `clientUpdates[]` con attachments/timestamps.

Un proyecto cliente y un proyecto propio no comparten necesariamente la misma sensibilidad. `isFeatured` no es consentimiento de publicación: el permiso público de reglas requiere además `clientAgreedToPublish`. La consulta existente de proyectos destacados filtra `isPublic`/`isFeatured`, pero esa ruta de lectura debe auditarse para asegurar que la capa que sirve la web también respete consentimiento/reglas. No inferir consentimiento por que el documento ya tenga URL pública.

`threads` son entradas de avance separadas referenciadas por `projectId`; `milestones` son hitos/pagos separados. Conservar su relación, fechas y adjuntos. No transformar mensajes privados del cliente en texto del caso público al anonimizar un proyecto.

## 7. Productos digitales, releases y licencias

### Documento de producto

El formulario actual guarda en `products/{productId}`:

- `id`, `title`, `slug`, `shortDescription`, `content` (Markdown).
- `priceUsd`, `upgradePriceUsd`, `isUpdatePaid`.
- `isPublished`, `categoryId`, `tags[]`, `metaDescription`.
- `mainImage` (variantes de imagen), `downloadUrl`.
- `defaultMaxDownloads`, `latestVersion`, `latestChangelog`.
- `licenseTypeIds[]`, `defaultLicenseTypeId`, `createdAt`, `updatedAt`.

**Límite del contrato:** no se encontró un `ProductSchema`/`LicenseSchema` canónico exportado desde [src/libs/schemas/index.ts](../../src/libs/schemas/index.ts) en el árbol local revisado, aunque los consumidores importan esos tipos. ProductForm usa algunos datos de forma flexible y el modelo servidor está tipado fuera de los schemas visibles. En la reconstrucción, definir un schema único validado tanto en API como al importar; contrastarlo con documentos reales antes de aplicar defaults.

### Versiones

`product_versions/{versionId}` conserva `productId`, `version`, `downloadUrl`, changelog, fecha de release, `isPaidUpdate`, precio de upgrade, `minVersionForFreeUpdate`, publicación y timestamps. Mantener historial de releases; `products.latestVersion` es una copia/resumen actual y no reemplaza el registro histórico.

### Compra/licencia

- `product_orders`: orden de compra, identidad usuario/producto/tipo de licencia, cantidades/precio y datos de pago según el flujo.
- `licenses`: licencia emitida luego del pago, clave como ID, estado, versión, máximos de descarga/activación, vencimiento, contadores y order/user/product IDs.
- La finalización usa batch para guardar licencia y actualizar la orden; si la orden ya tiene `licenseId`, retorna esa licencia en vez de crear otra.
- Los IDs de licencia son sensibles operativamente: preservar para validar clientes existentes; no incluir claves en documentación, CSV abierto ni URLs públicas.
- No crear licencias de nuevo al importar ni volver a llamar a “completar compra”. Tratar las licencias como datos transaccionales que requieren comprobación de pago/ID externo antes de cualquier reconstrucción.

Los campos de almacenamiento de descargas/archivos pueden ser URLs de Firebase Storage o Cloudinary. Una exportación Firestore copia referencias, no el objeto binario. Verificar que cada recurso siga disponible y conservar URL/public ID/ruta antes de cambiar proveedor.

## 8. Qué significa “datos web en memoria”

Se observan tres tipos distintos de estado temporal; ninguno sustituye Firestore ni un backup:

| Componente | Dato en memoria | TTL/comportamiento | Consecuencia |
|---|---|---|---|
| `configCache` en `src/libs/firebase/settings.server.ts` | Configuración de cada `site_config/{docId}` | 5 minutos por instancia de servidor; `saveConfigServer()` invalida la clave guardada en esa instancia. | No es compartida entre réplicas, no es durable y puede haber respuestas distintas durante despliegues/instancias. |
| `systemDataCache` en `src/libs/landingDataServer.ts` | Conjunto de datos para bloques `system-*` (home/about/servicios/métricas/tecnologías/proyectos) | 60 segundos en el proceso. | Cachea un agregado de varias lecturas; no sobrevive a reinicios ni garantiza invalidación al guardar un documento relacionado. |
| `metricsCache` en `src/libs/firebase/metrics.server.ts` | `totalClients`, `totalProjects`, fecha | 5 minutos por instancia; si falla lectura, el helper puede usar métricas cero como fallback. | No usar como contabilidad ni como conteo autoritativo al migrar; recalcular desde fuentes y comparar. |
| Caché de redirects en `src/middleware.ts` | Rutas/redirecciones SEO activas | 5 minutos según constante local. | Cambios no necesariamente aparecen inmediatamente en todas las instancias. |
| Estado de formularios/UI React | Inputs, landing en edición, artículos/productos en draft | Mientras viva el componente/sesión; persistencia solo al guardar/enviar. | Una edición sin guardar no está en Firestore ni es recuperable desde esta caché. |
| `Map` temporales de helpers/componentes | Agrupaciones/transformaciones dentro de una función | Vida del proceso/operación. | No es dato de negocio persistido. |

En una plataforma serverless, las cachés globales de módulo son **best-effort y locales a cada instancia caliente**: pueden resetearse, coexistir varias versiones de caché y no garantizan consistencia. Al rediseñar, decidir explícitamente si se usa CDN/ISR/Cache API, cuál es la clave, invalidación, TTL y regla de no-cache para datos privados. No exportar estas cachés para reconstruir contenido; solo volver a leer su fuente persistida.
