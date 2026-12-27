# Fase 6: Constructor Web Universal Avanzado (Visual Page Builder)

## 8. FASE 6 — Descripción General
Reconstrucción integral del constructor web para dotarlo de capacidades de edición visual en tiempo real, gestión de versiones, control de SEO y publicación. Este constructor servirá como eje central para administrar la estructura y contenido de todas las páginas del sitio.

### Objetivos Funcionales
- **Edición Visual en Tiempo Real:** Visualizar la web tal como se publicará.
- **Gestión de Versiones:** Historial completo para previsualizar, restaurar o eliminar versiones anteriores.
- **Control SEO Total:** Edición centralizada de metadatos (título, descripción, redes sociales) por página.
- **Toggle de Publicación:** Cambio de estado (Publicado/Borrador) instantáneo.
- **Edición Modal:** Interacción intuitiva mediante modales para propiedades de bloque y configuraciones SEO.

### Checklist Detallado (Fase 6)

#### 8.1 Arquitectura de Datos y Versionado
- [x] **Evolución del Schema:** Actualizar `LandingPageSchema` (Astro/Zod) para integrar estados, metadatos SEO y punteros a versiones.
- [x] **Estructura de Firestore:** Implementar sub-colección `versions` dentro de cada página (`pages/{pageId}/versions/{versionId}`).
- [x] **Servicio de Versionado:** Desarrollar funciones para guardar instantáneas, recuperar versiones y restaurar estados.

#### 8.2 Interfaz de Edición Visual (UX/UI)
- [x] **Layout Dividido:** Implementar layout con vista previa (renderizado real, resizable) y panel lateral de bloques.
- [x] **Toggle de Estado:** Implementar toggle (Publicado/Borrador) visible en la barra superior del constructor.
- [x] **Barra de Herramientas:** Botones para "Editar SEO", "Historial de Versiones" y "Guardar".

#### 8.3 Sistema de Edición y Modales
- [x] **Modal de Bloques:** Implementar disparador al hacer clic sobre un bloque en la vista previa para editar sus props.
- [x] **Modal de SEO:** Implementar modal dedicado para edición de metadatos, opengraph y esquemas de datos estructurados.
- [x] **Modal de Historial:** Interfaz para listar, previsualizar y restaurar versiones anteriores.

#### 8.4 Persistencia, Flujo y Verificación
- [x] **Flujo de Confirmación:** Implementar validación "en memoria" que solo persiste en Firestore tras la confirmación explícita del usuario.
- [x] **Consistencia de Estado:** Garantizar que la vista previa se sincronice automáticamente con el estado del editor sin recargar la página.
- [ ] **Pruebas de Integración:** Verificar el ciclo completo de creación, edición, guardado, versionado y publicación.
