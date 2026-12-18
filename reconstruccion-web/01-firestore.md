# Mapa de Firestore

## 1. Alcance y grado de certeza

Cloud Firestore es un almacén documental sin esquema rígido impuesto por la base. Los campos que se listan abajo están inferidos de reglas, esquemas, formularios y consultas versionados en este repositorio. Hay rutas de escritura y datos históricos que pueden usar campos adicionales o nombres antiguos.

Las referencias a colecciones documentan uso local del código; no prueban que la colección exista en el proyecto desplegado ni que las reglas locales coincidan con las reglas publicadas. El inventario anterior de [firebase-data-structure.md](../../firebase-data-structure.md) menciona `services`, `projects`, `articles`, `users`, `site_config`, `appointments` y `discount_codes`, pero omite otras colecciones que sí aparecen en el código.

## 2. Proyecto, base y configuración

| Propiedad | Valor observado | Fuente / límite |
|---|---|---|
| Proyecto por alias `default` | `rubenvillar-3c8b5` | [.firebaserc](../../.firebaserc). El alias puede cambiar en otros entornos. |
| Base declarada | `(default)` | [firebase.json](../../firebase.json). |
| Ubicación declarada | `nam5` | [firebase.json](../../firebase.json). Es una ubicación multirregional; confirmar la ubicación real en el proyecto antes de migrar. |
| Edición | No confirmada en este inventario | Consultar la base activa con Firebase CLI o consola. No inferirla de la región. |
| Cliente web | Firebase Web SDK, configuración `PUBLIC_FIREBASE_*` | [src/firebase/client.ts](../../src/firebase/client.ts). Son parámetros de configuración pública; no son credenciales Admin. |
| Acceso de servidor | El código espera Firebase Admin; el stub local actual no lo inicializa | [src/firebase/server.ts](../../src/firebase/server.ts). |
| Emulador local | Auth `9099`, Functions `5001`, Firestore `8081`, UI habilitada | [firebase.json](../../firebase.json), [src/firebase/client.ts](../../src/firebase/client.ts). |

### Confirmación de instancia antes de operar

Desde una sesión autorizada de Firebase CLI, listar bases del proyecto y consultar los detalles de la base elegida antes de preparar reglas, índices, importaciones o scripts. No ejecutar comandos de creación, borrado o importación durante el inventario.

```powershell
npx -y firebase-tools@latest firestore:databases:list --project rubenvillar-3c8b5
npx -y firebase-tools@latest firestore:databases:get "(default)" --project rubenvillar-3c8b5
```

La autenticación debe pertenecer a una cuenta autorizada para **ese** proyecto. Si no se confirma la cuenta/instancia, detenerse: no apuntar scripts al alias por defecto de forma implícita.

## 3. Consultar colecciones sin modificar datos

### Consola Firebase

1. Abrir Firebase Console y seleccionar explícitamente el proyecto `rubenvillar-3c8b5` (o el proyecto destino confirmado).
2. Ir a **Firestore Database → Data** y comprobar el ID y ubicación de la instancia.
3. Abrir la colección exacta indicada abajo. Los documentos se identifican por ID; algunos modelos guardan además el mismo ID en un campo (`id`, `uid`, `licenseKey`).
4. Abrir el documento para revisar campos, tipos de Firestore y subcolecciones. Una subcolección no aparece como campo del documento padre.
5. Usar **Query Builder** con los mismos filtros y orden de la tabla. Para una lectura protegida, usar credenciales y acceso aprobados; no relajar reglas para “poder mirar”.

### Lectura de servidor (ejemplo de patrón)

El ejemplo es deliberadamente de solo lectura y no contiene inicialización ni claves. Ejecutarlo únicamente en un entorno backend autorizado con el proyecto fijado explícitamente. En el cliente web no se debe incluir una clave de servicio ni recorrer colecciones privadas.

```ts
const snapshot = await db
  .collection('articles')
  .where('status', '==', 'published')
  .orderBy('publishedAt', 'desc')
  .limit(50)
  .get();

const rows = snapshot.docs.map((document) => ({
  documentId: document.id,
  ...document.data(),
}));
```

Para paginar, guardar el último documento de la página y usar `startAfter(lastDocument)`; no incrementar offsets mediante lecturas repetidas. Para el inventario, contar documentos por colección y conservar solo conteos/metadatos. No imprimir cuerpos completos de `users`, `orders`, `budgets`, `licenses`, `messages`, `mail`, `chats`, `seo_security_vault` ni `security_audit`.

## 4. Colecciones y subcolecciones

Los campos “vistos” son ejemplos de campos usados por código o reglas, no una lista exhaustiva ni validación de los documentos productivos.

| Colección / ruta | Propósito y campos observados | Consulta de lectura representativa | Acceso según reglas locales |
|---|---|---|---|
| `users/{uid}` | Perfil Firebase: `uid`, `role` (`client`/`admin`), `name`, `email`, `photoURL`, `phone`, `billingData`, `pending`, preferencia de email. El `uid` es la clave de documento en el middleware. | Un usuario: `db.collection('users').doc(uid).get()`; recuento: `where('role','==','client').count().get()`. | Lectura propia o admin. La regla local de escritura permite escritura propia y tiene una rama `create` independiente de autenticación; revisar antes de reutilizar. |
| `articles/{articleId}` | Blog: `slug`, `title`, `excerpt`, `content`, `coverImage`, `coverImageAlt`, `techIds`, `tags`, `status`, `publishedAt`, `createdAt`, `updatedAt`, segmentos de audio y `audioReady`. | Publicados: `where('status','==','published').where('publishedAt','<=',now).orderBy('publishedAt','desc')`. Slug: `where('slug','==',slug)` más condición de publicación. | Lectura permitida si `status == published`; escritura admin. La fecha futura la filtra la consulta de aplicación, no la regla local. |
| `tags/{tagId}` | Taxonomía del blog; `name`, `slug`. | `orderBy('name').get()`. | Lectura pública, escritura admin. |
| `comments/{commentId}` | Comentario con `articleSlug`, `parentId`, `rootId`, `userId`, `userName`, `userPhoto`, `content`, timestamps. | `where('articleSlug','==',slug).orderBy('createdAt','asc')`. | Lectura pública; creación autenticada con `userId == uid`, `articleSlug` no vacío y `content` de 1–2000 caracteres; modificación/borrado admin. |
| `technologies/{techId}` | Catálogo de tecnologías; proyectos y settings guardan IDs o nombres/slug de tecnología. | Colección completa en la carga de bloques de sistema; filtrar documentos por los IDs destacados en aplicación. | Lectura pública, escritura admin. |
| `projects/{projectId}` | Portafolio y trabajo de cliente: `slug`, `type`, `clientId`, `name`, descripciones, `serviceId`, `orderId`, `planId`, imágenes, `technologies`, `status`, `timeline`, `isPublic`, `isFeatured`, `clientAgreedToPublish`, respuestas y `clientUpdates`. | Destacados: `where('isFeatured','==',true).where('isPublic','==',true).limit(n)`; terminados: `where('status','==','completed')`; cliente: `where('clientId','==',uid)`. | Admin; cliente asignado (`clientId == uid`); o documento con `isPublic == true` **y** `clientAgreedToPublish == true`. |
| `threads/{threadId}` | Actualizaciones de un proyecto: `projectId`, `title`, `content`, `images`, `createdAt`. | `where('projectId','==',projectId)`; ordenar por fecha en aplicación actualmente. | Lectura según el proyecto referenciado: admin, cliente asignado o proyecto publicable. Escritura admin en reglas locales. |
| `milestones/{milestoneId}` | Hitos de proyecto/cobro: `projectId`, título, descripción, monto, vencimiento, `status`, `isPaid`, descuentos, orden y recurrencia (`isRecurring`, `billingPeriod`, `recurringPaymentId`). | `where('projectId','==',projectId)`; mantenimiento recurrente combina `projectId`, `recurringPaymentId`, `isRecurring` y `billingPeriod`. | Lectura admin o cliente dueño del proyecto; nunca pública según comentario/regla local. Escritura admin. |
| `services/{serviceId}` | Catálogo de servicios/planes. Ver campos detallados en [02-contenido-y-landings.md](./02-contenido-y-landings.md). | Públicos: `where('isPublished','==',true)`; slug: `where('slug','==',slug).where('isPublished','==',true)`. | Lectura pública sin filtro en reglas locales; escritura admin. |
| `service_categories/{categoryId}` | Taxonomía de servicios: ID estable, nombre, slug, `parentId`, `isActive`, timestamps; hay referencia a categoría primaria y subcategorías en servicios. | Pública: `where('isActive','==',true)`; servicios relacionados: `where('categoryId','==',id)` o `where('subcategoryIds','array-contains',id)`. | Admin o documentos activos en lectura; escritura admin. |
| `orders/{orderId}` | Contratación de servicio: `userId`, `serviceId`, `planId`, estado, selecciones, importes USD/ARS, cambio, pasarela, respuestas, IDs de proyecto/descuento y timestamps. | Cliente: `where('userId','==',uid).orderBy('createdAt','desc')`; estado por documento. | Admin o dueño (`userId`); creación autenticada solo cuando `userId == request.auth.uid`; cambios/borrado admin. |
| `budgets/{budgetId}` | Presupuesto/propuesta: título, descripción, precio, hitos, preguntas/respuestas, estado, `validUntil`, `projectId`, `clientId`, recurrencias y timestamps. | `db.collection('budgets').doc(id).get()`; filtrar por `clientId`/estado en entorno autorizado. | No hay regla dedicada; catch-all admin. |
| `appointments/{appointmentId}` | Reserva: `userId`, nombre/email, fecha y hora, duración, estado, enlace de reunión, notas y timestamps. | Día: `where('date','==',day).where('status','in',['pending','confirmed'])`; usuario: `where('userId','==',uid).orderBy('createdAt','desc')`. | Admin o dueño; crear autenticado con `userId` propio y `status == pending`; cambios admin. |
| `discount_codes/{discountId}` | Código, tipo/valor, activo, usos, validez, usuario asignado, alcance e IDs afectados. El código se normaliza a mayúsculas en consultas. | `where('code','==',code.toUpperCase()).limit(1)`. | Lectura pública en reglas locales para validar desde cliente; escritura admin. No copiar a una nueva base sin definir qué información de campañas puede ser pública. |
| `site_config/{docId}` | Configuración global en documentos nombrados; índice de documentos abajo. | Acceso directo: `db.collection('site_config').doc('homepage').get()`. | Lectura pública para cualquier documento; escritura admin. No guardar secretos en esta colección pública. |
| `landings/{id}` | Referencia aislada en `orders.server.ts` a `landingPageId`; no se encontró un esquema/CRUD vigente que confirme que sea el mismo contenido que `landing_pages`. | Solo si se verifica que existe: `db.collection('landings').doc(id).get()`. | Sin regla dedicada; catch-all admin. Tratar como legado/referencia sin verificar, no fusionar por nombre. |
| `landing_pages/{id}` | Constructor visual: `slug`, título, metadatos SEO/social, locale/fallback, tema, visibilidad de nav/footer, `rows`, `isActive`, timestamps. Ver detalle y discrepancias en [02-contenido-y-landings.md](./02-contenido-y-landings.md). | Slug: `where('slug','==',slug).limit(1)`; público añade `where('isActive','==',true)`. | Sin regla dedicada; catch-all admin. La lectura pública de landing se hace mediante servidor en el flujo previsto. |
| `product_categories/{categoryId}` | Categorías de productos: el manager observa al menos `name`, estado activo, orden y padre potencial. | `orderBy('order','asc')`; listado en formulario admin. | Sin regla dedicada; catch-all admin. |
| `products/{productId}` | Producto digital: título/slug, descripciones, precio, publicación, categoría/tags, imagen, enlace de descarga, versión, changelog, términos de licencia y SEO. Ver [02-contenido-y-landings.md](./02-contenido-y-landings.md). | Catálogo publicado: `where('isPublished','==',true)`; slug añade igualdad de `slug`; categoría añade `categoryId`. | Sin regla dedicada; catch-all admin. Las consultas de producto público usan Admin en servidor; el Admin SDK no evalúa reglas. |
| `license_types/{licenseTypeId}` | Tipos/condiciones de licencia; formulario usa orden y activo. | `where('isActive','==',true).orderBy('order','asc')`; o lectura por IDs. | Sin regla dedicada; catch-all admin. |
| `licenses/{licenseKey}` | Licencia emitida. El ID de documento es la clave generada; campos observados incluyen `productId`, `userId`, `orderId`, tipo, estado, contador/máximo de descargas, versión, vencimiento, activaciones y timestamps. | Propietario: `where('userId','==',uid).orderBy('createdAt','desc')`; producto: `where('productId','==',id)`; por clave, lectura de documento. | Sin regla dedicada; catch-all admin. No hacer lecturas públicas de claves ni exportaciones sin control de acceso. |
| `product_orders/{orderId}` | Compra de producto digital con usuario, producto, tipo de licencia, importe, estado y referencias de pago/licencia. | Por usuario: `where('userId','==',uid).orderBy('createdAt','desc')`; por ID: lectura de documento. | Sin regla dedicada; catch-all admin. |
| `product_versions/{versionId}` | Release asociado a `productId`: `version`, `downloadUrl`, `changelog`, `releaseDate`, tipo/precio de upgrade, mínimo gratuito, `isPublished`, timestamps. | Historial: `where('productId','==',id).orderBy('releaseDate','desc')`; última publicada añade `where('isPublished','==',true)` y `limit(1)`. | Sin regla dedicada; catch-all admin. |
| `notifications/{notificationId}` | Notificaciones admin/cliente: título, mensaje, tipo, enlace, `read`, `timestamp`, `userId` opcional. | Cliente: `where('userId','==',uid).limit(20)`; admin no leídas: `where('read','==',false).orderBy('timestamp','desc').limit(10)`. | Sin regla dedicada; catch-all admin. |
| `chats/{chatId}` | Conversación. Chat ID se compara con UID para lectura desde cliente; el documento tiene `lastTimestamp`. | `orderBy('lastTimestamp','desc')`; obtener documento por UID/ID de conversación. | Admin o usuario cuyo UID iguala el ID del chat. |
| `chats/{chatId}/messages/{messageId}` | Mensajes anidados con contenido/autor/fecha (campos completos no formalizados en un schema observado). | `db.collection('chats').doc(chatId).collection('messages').orderBy('timestamp','asc')`. | Leer/crear admin o dueño del chat; actualizar/borrar admin. |
| `messages/{messageId}` | Mensaje de contacto: `name` (3–50 caracteres), `email` con patrón de correo y `message` (20–2000 caracteres) validados por reglas. | Consultar solo en vista/admin autorizado; típicamente lectura con límite/paginación. | Creación pública validada; lectura/actualización/borrado admin. |
| `mail/{mailId}` | Cola para extensión de correo; usa `to` y `message.text`. | Consultar solo estado/errores mediante consola o admin; no copiar cuerpos ni direcciones a logs. | Crear si `to` es un email o el destino configurado y `message.text` es string de al menos 20 caracteres; lectura/cambios admin. |
| `quick_responses/{id}` | Respuestas rápidas de administración: título, texto, timestamps. | `orderBy('title','asc')`. | Admin solamente. |
| `emailTemplates/{templateId}` | Plantillas consumidas por Cloud Function; se observó el ID `newArticleNotification`. | `db.collection('emailTemplates').doc('newArticleNotification').get()`. | Sin regla dedicada; catch-all admin en reglas locales. |
| `metrics/totals` | Documento agregado con `totalClients`, `totalProjects`, `updatedAt`; se recalcula desde usuarios/proyectos. | Documento fijo: `db.collection('metrics').doc('totals').get()`. | Sin regla dedicada; catch-all admin. No usar agregados como registro de verdad. |
| `seo_configs/{configId}` | Configuración SEO indexada con slug normalizado (`/` se vuelve `home`; segmentos se unen con `-`). | `doc(getSEOConfigId(slug)).get()`. | Sin regla dedicada; catch-all admin. |
| `seo_routes/{routeId}` | Mapeo de ruta a configuración/target: `config_id`, `slug`, `route_target`, `updated_at`. | Documento por ruta normalizada; la inicialización de middleware carga la colección para resolver rutas. | Sin regla dedicada; catch-all admin. |
| `seo_redirects/{redirectId}` | Redirecciones: `old_path`, `new_path`, tipo, `active`, timestamps, `managed_config_id`. | Middleware: `where('active','==',true).get()`; administración puede buscar por `old_path` o config. | Sin regla dedicada; catch-all admin. |
| `seo_global/robots` | Configuración global de reglas `robots.txt` y fecha de actualización. | Documento fijo `doc('robots').get()`. | Sin regla dedicada; catch-all admin. |
| `seo_security_vault/ai_credentials` | Credenciales/configuración de proveedor IA referenciadas por funciones SEO. | Documento fijo; inspeccionar solo en sesión autorizada, sin mostrar contenido. | Sin regla dedicada; catch-all admin. Nunca exportar secretos a Markdown/CSV abierto. |
| `seo_ai_profiles/{id}` | Perfiles de IA SEO. Campos de negocio no completos en el schema revisado. | `get()` para administración; por ID para detalle. | Sin regla dedicada; catch-all admin. |
| `seo_ai_skills/{id}` | Skills/instrucciones de IA relacionadas con SEO. | Listado admin con `get()`. | Sin regla dedicada; catch-all admin. |
| `ai_usage_logs/{id}` | Registro de uso IA; estructura exacta depende del módulo AI. | Lectura por colección solo para auditoría admin. | Sin regla dedicada; catch-all admin. |
| `security_audit/{id}` | Auditoría de escaneo de archivos: estado, metadatos, hash y usuario según documentación del sistema. | Solo consulta admin, preferiblemente filtros por estado/usuario/fecha si están presentes. | Sin regla dedicada; catch-all admin. No publicar datos de usuario ni hashes asociados a incidentes. |

### Colecciones que no deben inventarse por referencias incompletas

- `/landings` y `/landing_pages` son rutas diferentes. La primera solo aparece como lectura por ID desde el flujo de pedidos; la segunda es la colección del editor/loader.
- El panel marketing llama a endpoints para newsletter/leads, pero en el árbol inspeccionado no se encontró un esquema que establezca sus nombres de colección. No asumir `subscribers`, `leads` u otra ruta Firestore basándose solo en el nombre del endpoint.
- La documentación vieja menciona colecciones RAG/perfiles como idea; eso no demuestra que haya un corpus RAG persistido.
- `profiles` y `skills` a secas no se observaron como colecciones actuales; los nombres literales usados por el módulo SEO son `seo_ai_profiles` y `seo_ai_skills`.

## 5. Documentos conocidos de `site_config`

Los IDs de documento son parte del contrato de lectura/escritura del código:

| ID | Contenido/propiedades observadas |
|---|---|
| `site` | Identidad: nombre del sitio, nombre corto, autor, URL, handle social, logo, iconos, colores, enlaces sociales y SEO por defecto. Se normaliza junto a campos antiguos de SEO/footer. |
| `hero` | Título, texto destacado, descripción y dos CTAs. Configuración anterior/alternativa al hero incluido en `homepage`. |
| `homepage` | `hero`, `trustBar` (clientes/proyectos/años; `null` significa derivar), `featuredServiceIds`, `processSteps`, `faqs`. |
| `about` | Título/subtítulo, contenido Markdown, imagen, skills, certificados, fecha de comienzo, experiencia laboral, testimonios, tecnologías destacadas y CV. |
| `navigation` | `mainNav`, elementos y anidación; el código añade IDs y valores por defecto para visibilidad/segmentación. |
| `footer` | Secciones/enlaces, redes, contacto, y campos de formulario fiscal opcional. |
| `seo` | título, descripción e imagen SEO heredados. `site.defaultSEO` también contiene datos SEO. |
| `services` | Textos hero/CTA/empty-state/SEO y estado de botones de Mercado Pago/PayPal. No confundir documento con la colección `services`. |
| `analytics` | Google Analytics y Microsoft Clarity, cada uno con `enabled` e identificador. |
| `booking` | Duración de reunión, buffer, horario y días laborales. |
| `discount` | Ajustes de presentación/feedback de descuentos (el detalle puede depender de la versión desplegada). |
| `exchangeRate` | `value` y `lastUpdated`; lo leen/escriben funciones de servicios. |

Los valores por defecto viven en [src/libs/firebase/settings.ts](../../src/libs/firebase/settings.ts); sirven como fallback de aplicación, **no** como prueba de documentos persistidos. El helper genérico actual usa una caché distinta descrita en [02-contenido-y-landings.md](./02-contenido-y-landings.md).

## 6. Reglas de seguridad declaradas

La fuente local es [firestore.rules](../../firestore.rules). Resumen por alcance:

- `isAdmin()` verifica autenticación y `users/{uid}.role == 'admin'`.
- Usuarios: lectura propia/admin; las escrituras tienen una rama de `create` que no exige explícitamente autenticación en la expresión local. Debe revisarse/rediseñarse antes del relanzamiento.
- Lectura pública explícita: `technologies`, `tags`, `services`, todos los documentos de `site_config`, `discount_codes`, comentarios y artículos con `status == published`.
- `service_categories`: públicos solo los documentos `isActive == true`.
- Proyectos: admin, propietario o combinación de `isPublic` con consentimiento registrado.
- Hilos: heredan el acceso del proyecto referenciado; hitos solo admin/cliente.
- Mensajes/contacto y mail: creación pública validada; lectura y administración restringidas.
- Pedidos y citas: lectura admin/propietario; la creación local valida usuario/estado.
- Chats: el ID del chat debe coincidir con UID; subcolección de mensajes tiene acciones separadas.
- Todo lo que no coincide con una regla específica cae en el `match /{document=**}` de admin.

### Implicación para lectura pública

Una consulta desde el SDK cliente debe poder demostrarse segura a partir de reglas; no alcanza con ocultar una URL o filtrar resultados en la interfaz. Por ejemplo, `products`, `product_versions`, `landing_pages`, `licenses` y `product_orders` no tienen reglas explícitas en el archivo local y, por tanto, quedan bajo el catch-all admin. Un endpoint servidor que usa Admin SDK elude reglas Firestore: debe aplicar autenticación, autorización, validación de entrada, límites de respuesta y selección explícita de campos por sí mismo.

No usar reglas de acceso público como herramienta de migración o depuración.

## 7. Índices declarados en el repositorio

La configuración local [firestore.indexes.json](../../firestore.indexes.json) define estos índices compuestos:

| Grupo de colección | Campos en orden |
|---|---|
| `comments` | `articleSlug ASC`, `createdAt ASC` |
| `notifications` | `read ASC`, `timestamp DESC` |
| `licenses` | `userId ASC`, `createdAt DESC` |
| `product_versions` | `productId ASC`, `releaseDate DESC` |
| `product_versions` | `productId ASC`, `isPublished ASC`, `releaseDate DESC` |

Firestore puede solicitar otros índices al combinar filtros y ordenamientos; el archivo local no enumera automáticamente todos los índices que existen en producción. Verificar índices desplegados y consultas reales. En particular, los filtros/orden en `appointments`, `orders`, `projects`, `articles`, `services`, `milestones` y landing routes deben probarse en el entorno destino.

## 8. Fechas, IDs y consultas

- El cliente suele escribir `serverTimestamp()`; varias rutas Admin escriben `Timestamp.now()`. Al leer, algunos módulos convierten a `Date`, otros devuelven directamente `Timestamp`.
- `createdAt`, `updatedAt`, `publishedAt`, `releaseDate`, `timestamp`, `validUntil`, `expiresAt`, `dueDate` y `timeline.*` no son intercambiables: mantener su semántica y tipo.
- No tomar el campo `id` como sustituto universal del ID de documento. Las licencias usan `licenseKey` como ID; usuarios usan UID; categorías/tags/productos suelen tener ID Firestore y también campo `id`.
- Las búsquedas por slug no están protegidas por una restricción de unicidad Firestore. Antes de migrar, comprobar duplicados para `articles.slug`, `services.slug`, `products.slug`, `projects.slug` y `landing_pages.slug`.
- Un resultado devuelto por el Admin SDK no está filtrado por reglas. Cada consulta servidor debe aplicar autorización y filtro de publicación de manera explícita.
