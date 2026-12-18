# Reconstrucción desde cero y decisión de migración

## 1. Decisión recomendada: preservar primero, mover solo con motivo

**No se ha tomado una decisión de migrar.** La recomendación inicial es congelar el cambio destructivo, verificar qué proyecto/base contienen los datos vigentes y crear un backup verificable. Si el proyecto y la instancia actuales son accesibles, la ubicación/edición son compatibles con la nueva aplicación y se pueden corregir reglas/índices sin romper clientes, conservar la instancia suele evitar cambiar IDs, Auth, enlaces, historial y referencias de pagos.

Crear una nueva instancia/proyecto y migrar solo si el proyecto actual no puede mantenerse, la ubicación/edición no sirve para el destino, hay requisitos de aislamiento/seguridad/cumplimiento, o el estado productivo está dañado y el backup ofrece una restauración controlada. No borrar la base de origen al completar una importación.

La configuración local apunta a proyecto `rubenvillar-3c8b5`, base `(default)`, ubicación `nam5`; confirmar los datos reales y la edición con una cuenta autorizada. El plan de estabilización existente contempla Cloudflare y evitar Firebase Admin en runtime de Workers; esto afecta la forma de servir/escribir datos, **no obliga por sí mismo a mover Firestore**.

## 2. Matriz para decidir conservar o migrar

| Pregunta que se debe responder | Conservar la instancia si… | Migrar si… |
|---|---|---|
| ¿Es el proyecto que usa el sitio y los clientes? | Proyecto, Auth y credenciales están controlados por el propietario y corresponden al sitio vigente. | Es proyecto heredado, ajeno, inaccesible o no se puede recuperar propiedad/operación. |
| ¿Se puede exportar y restaurar? | Exportación completa e importación de prueba son posibles y verificadas. | No hay vía segura de recuperación o se necesita separar cargas/datos por un requerimiento concreto. |
| ¿Región/edición encaja? | Se ajustan a latencia, residencia de datos y servicios elegidos. | Hay un requisito documentado de región/edición incompatible. No elegir ubicación sin confirmar Auth, Functions/Workers, Storage y usuarios. |
| ¿El destino conservará identidad? | Firebase Auth actual, UIDs, dominio OAuth y claims pueden seguir usándose. | Hay que cambiar proyecto/tenant; planificar explícitamente reautenticación/mapeo de UIDs. |
| ¿Qué hacen Storage y URLs? | URLs actuales siguen resolviendo y los objetos continúan accesibles. | Se han elegido destino/retención y existe manifiesto para copiar/verificar objetos externos. |
| ¿Hay pagos o licencias activas? | Se pueden mantener datos/IDs y webhooks sin reemitir transacciones. | El movimiento tiene plan de continuidad y se puede validar idempotencia con pasarelas. |
| ¿El runtime de destino accede seguro? | Existe endpoint/backend confiable para operaciones Admin y políticas consistentes. | Se necesita separar el backend de la app o crear un proyecto con reglas/identidades nuevas. |

Antes de concluir, entrevistar al responsable sobre dominio final, identidad/Google sign-in, Cloudflare vs Vercel, base destino, región, cumplimiento/retención, pagos vigentes y tolerancia de corte. El repositorio no puede decidir esos requisitos.

## 3. Fases seguras de trabajo

### Fase 0 — Congelar y delimitar

1. Registrar proyecto Firebase, base ID, edición, ubicación, cuentas dueñas y entornos (prod/staging/local).
2. Identificar endpoint/domino que escribe en cada colección: app, Admin SDK, cliente SDK, Functions, extensiones de Firestore, pasarelas y tareas programadas.
3. Desactivar migraciones automáticas, scripts de seed, webhooks de prueba y procesos que creen órdenes/licencias.
4. No usar `firebase.json` como garantía de selección de proyecto en producción: revisar alias, `.firebaserc`, variables de despliegue y cuenta activa de CLI.

### Fase 1 — Backup y manifiesto de origen

1. Crear exportación de Firestore mediante mecanismo oficial compatible con la edición del origen y con una cuenta autorizada; guardar en bucket privado controlado, con fecha, proyecto/base y logs de finalización.
2. Crear además un manifiesto de inventario que no contenga valores personales: ruta, conteo, tamaños aproximados, IDs preservados, campos/tipos observados, fechas mínima/máxima, referencias y hash/versión del artefacto.
3. Descargar de forma separada reglas, índices, configuración de Auth (sin contraseñas/secrets) y manifestar objetos de Storage/Cloudinary. Un export de documentos no incluye archivos binarios ni por sí solo usuarios de Firebase Auth.
4. Restaurar/importar el backup en un entorno aislado de prueba cuando sea posible; comprobar conteos y lectura. Un archivo generado sin restauración comprobada no es un backup probado.
5. Restringir acceso al backup; los contenidos pueden incluir correos, direcciones de facturación, conversaciones, importes, credenciales IA y licencias.

No ejecutar import/export sobre producción desde este dossier. La ubicación del bucket, comandos finales, permisos IAM y edición deben validarse contra el estado real antes de operación.

### Fase 2 — Perfilado y decisiones de modelo

Para cada colección del [inventario](./01-firestore.md):

- Contar documentos, subcolecciones y tamaños extremos.
- Medir campos presentes/ausentes, tipo Firestore real (`timestamp`, `string`, `map`, `array`, etc.), valores nulos y enums no reconocidos.
- Detectar slugs repetidos, IDs internos diferentes del ID de documento, referencias rotas y fechas incoherentes.
- Revisar objetos grandes/arrays anidados y límite de tamaño de documento de Firestore; identificar archivos que solo están enlazados.
- Marcar datos de PII, pagos, Auth, licencias y secretos. Usar resúmenes; no volcar documentos completos a CSV/Markdown.
- Separar documentos de prueba, históricos, borradores y datos productivos; no borrarlos automáticamente.

Mantener un manifiesto por lote con `sourcePath`, `sourceDocumentId`, `targetPath`, `targetDocumentId`, versión de transformación y estado (`pending`, `validated`, `imported`, `failed`). Esto permite reanudar y comparar sin duplicar escrituras.

### Fase 3 — Elegir destino y modo de convivencia

- **Misma instancia/proyecto:** no hay copia de documentos. Se conserva identidad/IDs y se realizan cambios aditivos de aplicación, índices y reglas con despliegue controlado. Las escrituras de app nueva no deben introducir campos que la vieja no entienda si habrá rollback.
- **Nueva base en el mismo proyecto:** Auth puede permanecer, pero comprobar acceso entre proyectos/base, reglas, Functions, triggers, enlaces y cualquier configuración que asuma `(default)`. Las bases múltiples no son un cambio transparente para SDKs existentes.
- **Nuevo proyecto Firebase:** export/import de Firestore no migra automáticamente Auth, dominio OAuth, Storage, hosting, extensiones, Functions, secrets ni webhooks. Mapear UID solo mediante exportación autorizada de Auth y diseñar el flujo de reingreso/recuperación del cliente.
- **Nuevo proveedor de base:** diseñar equivalencias de IDs, transacciones, queries, seguridad, fechas, arrays/maps, subcolecciones y rollback. No tratarlo como import de JSON sin transformación.

No mantener doble escritura entre origen/destino sin diseño de consistencia, idempotency keys, reparación de fallos y reconciliación. Para el alcance actual, preferir una ventana de corte corta con backup y verificación antes de reabrir escrituras.

### Fase 4 — Importar por dependencias

Orden sugerido de carga (verificar relaciones reales antes de ejecutar):

1. Configuración pública base y taxonomías: `site_config`, `technologies`, `tags`, `service_categories`, `product_categories`, `license_types`.
2. Contenido de catálogo: `services`, `products`, `product_versions`, `articles`, `projects` con datos públicos/privados segregados o reglas estrictas.
3. Landings y referencias editoriales/SEO: `landing_pages`, `seo_configs`, `seo_routes`, `seo_redirects`, `seo_global`.
4. Identidades/permisos: `users` junto a Auth/UIDs; establecer rol admin por vía controlada antes de abrir administración.
5. Actividad transaccional privada: `budgets`, `orders`, `product_orders`, `licenses`, `milestones`, `appointments`, `threads`, chats y notificaciones.
6. Logs/auditoría/ métricas: importar solo según retención y propósito; preferir recalcular métricas y mantener logs sujetos a política definida.

El orden es un mapa de dependencias, no habilitación de escritura. Si se usa Admin SDK, las reglas no validan ni bloquean importaciones. El importador debe validar schemas, autorización, límites, referencias, registros inválidos y modo de reintento.

## 4. Mapa de relaciones a reconciliar

```text
Firebase Auth UID ── users/{uid}
                   ├─ orders.userId ── services/{serviceId}.plans[].id
                   │                  └─ projects/{projectId}
                   ├─ product_orders.userId ── products/{productId}
                   │                         ├─ product_versions.productId
                   │                         ├─ license_types/{licenseTypeId}
                   │                         └─ licenses/{licenseKey}
                   └─ appointments.userId

projects/{projectId}
  ├─ threads.projectId
  ├─ milestones.projectId
  └─ clientId ── users/{uid}

articles.slug ── comments.articleSlug
site_config.homepage.featuredServiceIds ── services/{serviceId}
site_config.about.highlightedTechIds ── technologies/{techId}
services.categoryId / subcategoryIds ── service_categories
products.categoryId ── product_categories
landing_pages.slug ── public route; blocks may refer to services/media
seo_routes.config_id ── seo_configs; seo_redirects managed_config_id ── seo_configs
```

El diagrama es una guía de auditoría de las relaciones vistas en código, no una declaración de integridad referencial aplicada por Firestore. Revisar cada relación rota y conservar la semántica antes de transformar.

## 5. Mapeos y reglas de compatibilidad

| Área | Regla de reconstrucción/importación |
|---|---|
| IDs Firestore | Preservar los IDs documentales, especialmente UID, IDs referenciados por documentos, licencia, pedido y landing. No regenerar UUIDs de elementos anidados que ya aparezcan en órdenes/respuestas. |
| Slugs/URLs | Mantener slugs publicados como claves de ruta; normalizar solo con informe de cambios y mapa 301. Resolver duplicados manualmente. |
| Timestamps | Convertir con zona horaria explícita y respetar `Timestamp` vs strings (p. ej. `YYYY-MM`) usados por experiencia/fechas civiles. No reinterpretar importes/fechas locales como UTC sin comparación. |
| Imágenes | Mantener URL, public ID, alt text, variantes y proveedor. Crear manifiesto de recursos y validar HTTP/permiso; export de Firestore no mueve Cloudinary/Firebase Storage. |
| Artículos | Preservar `status`, `publishedAt`, slug, audio y segmentos; no publicar drafts por aplicar defaults. |
| Proyectos | Preservar consentimiento separado de `isPublic`/`isFeatured`; segregar datos de cliente de la ficha pública. |
| Productos y licencias | Preservar historial/versiones, estados, claves/IDs, conteos y fechas; comprobar órdenes/pagos con pasarela. Nunca generar una segunda licencia al reejecutar import. |
| Landings | Conservar orden de filas/columnas/bloques, IDs y `nestedRows`; no aplanar ni reescribir bloques desconocidos. Validar los `type` contra la versión de builder que se despliegue. |
| Configuración | Diferenciar datos persistidos, defaults de aplicación y valores heredados (`hero` vs `homepage.hero`, `seo` vs `site.defaultSEO`). Mantener original en backup. |
| Cachés/métricas | No migrar contenido efímero. Invalidar/cold-start después del corte y recalcular agregados desde colecciones fuente. |
| Colecciones desconocidas | Conservar en el backup y el manifiesto; no borrar por no tener modelo en código. Identificar dueño y política antes de incluir/excluir de la nueva aplicación. |

## 6. Reglas, índices y runtime al reconstruir

1. Crear el modelo de amenazas y matriz de lectura/escritura por rol antes de publicar reglas.
2. Mantener contenido anónimo/publicable separado de datos de cliente, identidad, pago, licencia y credenciales. No depender de CSS/JS para ocultar documentos.
3. Preferir lecturas públicas de catálogo mediante una vista/consulta que filtre estado y campos permitidos. El Admin SDK bypassa reglas; validar sesión/rol/propietario en el endpoint.
4. Añadir reglas para todas las colecciones/subcolecciones usadas; prohibir lectura por defecto. Agregar validación de campos, ownership e invariantes para `create/update/delete`.
5. Desplegar índices requeridos antes de activar nuevas queries y verificar los que ya existen. El índice local actual cubre solo cinco combinaciones (documentadas en [01-firestore.md](./01-firestore.md)).
6. Si se mantiene Cloudflare Workers, no importar Firebase Admin en el runtime Worker según la [planificación Cloudflare](../PLAN_ESTABILIZACION_CLOUDFLARE.md). Separar operaciones privilegiadas en backend compatible y protegido, o diseñar consultas cliente bajo reglas mínimas; no exponer credenciales Admin en variables `PUBLIC_*`.
7. El setup/emulador local está configurado en [firebase.json](../../firebase.json). Usar emulador/proyecto de staging para pruebas destructivas e importaciones de ensayo.

## 7. Corte, rollback y Definition of Done

### Antes del corte

- [ ] Proyecto, base, edición, ubicación, región de servicios y responsable confirmados.
- [ ] Export completo, hash/manifiesto y restauración probada en entorno aislado.
- [ ] Auth/UID, Storage/Cloudinary, dominios OAuth, webhooks, funciones/extensiones inventariados.
- [ ] Colecciones nuevas, legacy y desconocidas clasificadas; conteos/perfil y duplicados documentados.
- [ ] Rules/indexes de destino desplegados en staging y evaluados con usuarios anon, cliente A, cliente B y admin.
- [ ] Carga repetible/idempotente comprobada y errores guardados por documento; no hay escrituras secundarias de pagos/licencias.
- [ ] Rutas públicas/SEO, assets, enlaces históricos y consentimientos probados.

### Validación posterior

- [ ] Conteos por colección coinciden o tienen diferencia explicada/documentada.
- [ ] Relaciones y slugs no quedan rotos; muestra aleatoria y registros de extremo comprobados.
- [ ] Usuario autenticado solo ve sus pedidos, citas, chats, proyectos, licencias y notificaciones.
- [ ] Anónimo solo ve contenido publicado que está autorizado y no ve datos del cliente.
- [ ] Admin puede leer/editar sin elevar al público.
- [ ] Una compra de prueba aislada produce una única orden/licencia y no envía correos/pagos reales.
- [ ] Landing activa y landing borrador renderizan como se espera; vista previa no se filtra al público.
- [ ] Imágenes/audio/descargas abren; assets antiguos no se borran hasta expirar ventana de rollback.
- [ ] Cachés se reinician o invalidan; métricas se recalculan y no se usan como sistema de auditoría.

### Rollback

Mantener el origen en modo solo lectura o sin cambios de esquema durante la ventana acordada. Ante diferencia crítica, redirigir el tráfico a la aplicación anterior sin invertir/corromper la base. Si ya hubo escrituras en destino, primero reconciliarlas de forma documentada; no reimportar un backup sobre datos nuevos ni ejecutar borrado de origen como rollback.

## 8. Conclusión provisional

Con la evidencia local no se puede certificar que la base esté vacía, respaldada, sea Standard/Enterprise ni que la ubicación productiva coincida con `nam5`. Tampoco hay datos del estado productivo en memoria que puedan reconstruirse: las cachés documentadas solo contienen lecturas temporales de fuentes persistidas.

La ruta más segura es **reconstruir primero la aplicación y sus contratos en staging, sin alterar la base vigente; completar inventario/export/restore; luego decidir si se conserva el proyecto/base o se copia a un destino**. La decisión final depende del acceso real a la consola, del backup y de los requisitos de hosting/identidad/retención.
