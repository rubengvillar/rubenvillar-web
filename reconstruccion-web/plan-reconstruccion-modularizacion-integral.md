# PROYECTO: RECONSTRUCCIÓN Y MODULARIZACIÓN INTEGRAL DE LA PLATAFORMA WEB

## 1. Objetivo general

Realizar una auditoría integral del proyecto existente, utilizando el código fuente, documentación, análisis y recursos que ya se encuentran disponibles localmente, para diseñar e implementar una arquitectura más modular, rápida, segura y escalable.

El objetivo es evolucionar la aplicación actual hacia una plataforma completamente administrable, donde las áreas pública, cliente y administración compartan una arquitectura coherente, componentes reutilizables y sistemas centralizados.

No se trata de desarrollar una web nueva ignorando el trabajo existente. Se debe comprender, preservar, mejorar y reorganizar lo que ya está construido.

La implementación debe priorizar:

1. Rendimiento y velocidad.
2. Seguridad.
3. Modularidad y mantenibilidad.
4. Experiencia de usuario.
5. Reutilización de componentes.
6. Facilidad de administración.
7. Bajo consumo de recursos.
8. SEO y preservación del posicionamiento.
9. Capacidad de ampliación futura.

## 2. FASE 0 — Descubrimiento y auditoría del proyecto existente (COMPLETADA)

La Fase 0 se ha dado por finalizada tras la inicialización del repositorio, configuración del stack (Astro 6, React 19, Tailwind v4, Cloudflare Workers) y la verificación del build inicial.

### 2.1 Inspección de documentación existente (FINALIZADO)
Se han revisado los 8 documentos del dossier `reconstruccion-web/` y se ha establecido el plan de acción basado en la arquitectura modular y la estrategia "Firebase Client-First".

### 2.2 Auditoría del código fuente (FINALIZADO)
Se ha analizado la estructura del proyecto original para extraer los modelos de datos, estilos y dependencias críticas necesarias para la reconstrucción.

### 2.3 Inventario funcional (FINALIZADO)
Se ha definido el alcance de las tres áreas (Público, Cliente, Administración) y la necesidad de un sistema de navegación centralizado y un constructor universal de bloques.

## 3. FASE 1 — Nueva arquitectura modular (EN CURSO)

Diseñar una arquitectura organizada por dominios funcionales y responsabilidades.

### 3.1 Infraestructura de Datos y Firebase (Checklist)
- [ ] **Configuración Firebase SDK**: Inicializar `src/firebase/client.ts` con configuración pública y emuladores.
- [ ] **Servicios de Servidor**: Configurar `src/firebase/server.ts` con el stub de `jose` para validación de JWT en Workers.
- [ ] **Esquemas Zod**: Migrar/definir los esquemas de validación en `src/libs/schemas/` (Landings, Menús, Usuarios).
- [ ] **Seguridad de Firestore**: Crear `firestore.rules` con las reglas granulares para acceso cliente/admin según el nuevo mapa de colecciones.

### 3.2 Sistema de Navegación Editable (Checklist)
- [ ] **Modelo de Datos de Menú**: Definir estructura en Firestore para `site_config/navigation`.
- [ ] **Componentes de UI de Navegación**: Implementar `Header` y `Footer` dinámicos que lean de Firestore con caché en memoria.
- [ ] **Capa de Servicio de Menús**: Crear utilidades en `src/libs/navigation.ts` para obtener y procesar los enlaces jerárquicos.

### 3.3 Layouts y Componentes Base (Checklist)
- [ ] **Refinamiento de Layouts**: Completar `Root.astro`, `Dashboard.astro` y `Admin.astro` con soporte para temas y SEO.
- [ ] **Integración de Design System**: Vincular `@rubenvillar/design-system-astro` y exportar componentes base adaptados a Tailwind v4.
- [ ] **Middleware de Sesión**: Implementar `src/middleware.ts` para poblar `Astro.locals.user` verificando el token de sesión.

Separar claramente:

- Presentación.
- Lógica de negocio.
- Servicios.
- Persistencia.
- Autenticación y autorización.
- Configuración.
- Integraciones.
- Gestión de contenido.
- Administración.
- Funcionalidades de clientes.

Cada módulo debe tener responsabilidades delimitadas y contratos de comunicación claros.

### 3.1 Modularidad

Implementar:
- Componentes reutilizables.
- Servicios independientes por dominio.
- Tipos y esquemas compartidos.
- Validaciones centralizadas.
- Gestión de errores uniforme.
- Interfaces claras entre módulos.
- Configuración centralizada.
- Dependencias controladas.

Evitar abstracciones innecesarias y microservicios sin justificación.

Preferir una arquitectura modular dentro de una aplicación coherente antes que distribuir prematuramente el sistema.

### 3.2 Separación de áreas

Establecer tres áreas principales:

**Público**
- Páginas públicas.
- Navegación pública.
- Contenido.
- Formularios.
- Servicios y funcionalidades públicas.

**Cliente**
- Dashboard.
- Perfil.
- Servicios contratados o disponibles.
- Gestión de solicitudes.
- Mensajes.
- Notificaciones.
- Configuración.
- Funcionalidades específicas según permisos.

**Administración**
- Dashboard general.
- Gestión de clientes.
- Contenido y páginas.
- Constructor web.
- Menús.
- Mensajes y notificaciones.
- Estadísticas.
- Configuración.
- Usuarios y permisos.
- Integraciones.
- Herramientas de mantenimiento.

Las tres áreas deben compartir componentes, estilos y servicios cuando corresponda, sin mezclar responsabilidades ni permisos.

## 4. FASE 2 — Sistema de navegación completamente editable

Implementar un sistema centralizado para gestionar todos los menús.

Debe existir administración independiente para:

1. Menú público.
2. Menú de clientes.
3. Menú administrativo.

### 4.1 Características

Cada menú debe permitir:

- Crear elementos.
- Editar elementos.
- Eliminar elementos.
- Reordenar mediante drag and drop.
- Crear submenús.
- Definir jerarquías.
- Configurar iconos.
- Configurar etiquetas.
- Definir enlaces internos y externos.
- Configurar apertura en nueva pestaña.
- Activar o desactivar elementos.
- Configurar visibilidad por rol o permiso.
- Definir condiciones de visualización.
- Crear enlaces personalizados.

### 4.2 Enlaces predeterminados

Todos los menús deben incluir una configuración inicial con los enlaces y secciones que ya existen en el proyecto.

Estos enlaces deben estar registrados como valores iniciales editables, no como elementos rígidamente codificados en los componentes de navegación.

La modificación de un menú no debe requerir modificar código fuente.

Implementar:
- Configuración inicial.
- Persistencia en base de datos.
- Validación de destinos.
- Protección contra enlaces inseguros.
- Caché e invalidación eficiente.
- Mecanismo de recuperación de configuración predeterminada.

Si un menú no tiene configuración personalizada, debe utilizar automáticamente sus valores predeterminados.

## 5. FASE 3 — Administración unificada por áreas

Rediseñar la administración para organizar todas las funcionalidades por dominios y áreas de trabajo.

Evitar una administración con demasiadas secciones independientes y herramientas dispersas.

Agrupar funcionalidades relacionadas en módulos coherentes.

Ejemplo de organización:

### Dashboard
- Resumen general.
- Estadísticas.
- Actividad reciente.
- Notificaciones.
- Alertas.
- Accesos rápidos.

### Gestión de clientes
- Clientes.
- Perfiles.
- Solicitudes.
- Actividad.
- Historial.
- Permisos.

### Contenido y sitio web
- Páginas.
- Constructor visual.
- Entradas y publicaciones.
- Categorías.
- Recursos multimedia.
- Menús.
- SEO.

### Comunicación
- Bandeja de mensajes.
- Conversaciones.
- Notificaciones.
- Comunicaciones enviadas.
- Configuración de canales.

### Sistema
- Usuarios administrativos.
- Roles y permisos.
- Configuración general.
- Integraciones.
- Auditoría.
- Rendimiento.
- Seguridad.

La organización definitiva debe basarse en las funcionalidades reales encontradas durante la auditoría.

No crear secciones vacías sin funcionalidades reales.

## 6. FASE 4 — Dashboard administrativo y estadísticas

La página principal de administración debe convertirse en un centro de control.

Mostrar información relevante del estado general de la plataforma.

### 6.1 Estadísticas

Identificar qué datos están disponibles y cuáles pueden calcularse de manera confiable.

Posibles indicadores:
- Usuarios registrados.
- Clientes activos.
- Nuevos registros.
- Sesiones y actividad.
- Solicitudes recibidas.
- Solicitudes pendientes.
- Mensajes sin leer.
- Notificaciones pendientes.
- Contenido publicado.
- Páginas existentes.
- Actividad reciente.
- Errores del sistema.
- Estado de integraciones.

### 6.2 Visualizaciones

Implementar:
- Tarjetas de indicadores.
- Gráficos temporales.
- Comparaciones de períodos.
- Distribuciones.
- Actividad reciente.
- Alertas relevantes.

Permitir filtrar por período cuando tenga sentido.

No inventar estadísticas ni generar métricas basadas en datos inexistentes.

### 6.3 Rendimiento

Las estadísticas no deben ralentizar el dashboard.

Utilizar:
- Consultas optimizadas.
- Agregaciones cuando sean necesarias.
- Caché.
- Actualización controlada.
- Paginación.
- Carga diferida.

Evitar ejecutar múltiples consultas redundantes cada vez que se abre la administración.

## 7. FASE 5 — Sistema centralizado de mensajes y notificaciones

Crear un sistema común de comunicación para toda la plataforma.

### 7.1 Mensajes

Centralizar los mensajes provenientes de los diferentes módulos y canales existentes.

Implementar:
- Bandeja de entrada.
- Conversaciones.
- Historial.
- Estados de lectura.
- Remitentes y destinatarios.
- Categorías.
- Búsqueda.
- Filtros.
- Priorización.
- Contexto de origen.
- Enrutamiento al módulo correspondiente.

Los mensajes deben mantener su relación con el usuario, cliente, solicitud o entidad de origen.

### 7.2 Notificaciones

Crear un servicio centralizado de notificaciones.

Características:
- Notificaciones internas.
- Contador de pendientes.
- Marcar como leídas.
- Marcar todas como leídas.
- Historial.
- Categorías.
- Prioridades.
- Preferencias del usuario.
- Enlaces a la funcionalidad correspondiente.
- Control de duplicados.
- Persistencia.

Definir eventos comunes para que cualquier módulo pueda generar notificaciones sin implementar su propia infraestructura.

### 7.3 Integración con las áreas

El sistema debe funcionar tanto en administración como en el área de clientes.

Cada usuario debe recibir únicamente los mensajes y notificaciones que tenga autorización para consultar.

La administración debe poder gestionar las comunicaciones según sus permisos.

Evitar duplicar mensajes y notificaciones cuando varios módulos reaccionen al mismo evento.

## 8. FASE 6 — Constructor web universal basado en bloques

Esta es una de las funcionalidades principales de la reconstrucción.

El proyecto ya dispone de un constructor web, pero su alcance es limitado y no permite administrar toda la web.

Se debe auditar y reutilizar su implementación, ampliándola hasta convertirla en un constructor universal para todas las páginas.

No crear un segundo constructor independiente si el existente puede evolucionar correctamente.

### 8.1 Objetivo

Todas las páginas públicas y las páginas administrables de clientes y administración deben poder editarse mediante el sistema de bloques, respetando las restricciones de seguridad y los permisos correspondientes.

El constructor debe permitir crear, modificar, reorganizar y reutilizar bloques sin tener que modificar manualmente el código de cada página.

### 8.2 Sistema de bloques

Implementar un catálogo extensible de bloques.

Ejemplos:

**Estructura**
- Sección.
- Contenedor.
- Columnas.
- Filas.
- Espaciadores.
- Divisores.

**Contenido**
- Texto.
- Títulos.
- Imágenes.
- Galerías.
- Vídeos.
- Iconos.
- Listas.
- Citas.
- Código.

**Interfaz**
- Botones.
- Tarjetas.
- Acordeones.
- Tabs.
- Carruseles.
- Banners.
- Alertas.

**Componentes avanzados**
- Formularios.
- Testimonios.
- Servicios.
- Artículos.
- Listados dinámicos.
- Datos estadísticos.
- Componentes de navegación.

**Bloques dinámicos**
- Datos procedentes de módulos internos.
- Contenido filtrado.
- Información del usuario autenticado.
- Información contextual según permisos.

Los bloques dinámicos deben utilizar servicios autorizados. Nunca deben permitir ejecutar consultas arbitrarias o código proporcionado por usuarios.

### 8.3 Editor visual

Implementar una interfaz de edición que permita:

- Añadir bloques.
- Eliminar bloques.
- Duplicar bloques.
- Reordenar bloques.
- Anidar bloques cuando esté permitido.
- Editar propiedades.
- Modificar estilos.
- Configurar tamaños.
- Configurar márgenes y espaciados.
- Configurar fondos.
- Configurar bordes.
- Configurar tipografías.
- Configurar visibilidad.
- Configurar comportamiento responsive.

Incorporar:
- Drag and drop.
- Vista previa.
- Guardado de borradores.
- Publicación.
- Historial de versiones.
- Restauración de versiones.
- Confirmación de cambios.
- Indicadores de cambios sin guardar.

### 8.4 Responsive

Permitir configurar propiedades adaptadas a:
- Desktop.
- Tablet.
- Móvil.

Evitar duplicar bloques innecesariamente para cada dispositivo.

Priorizar diseños adaptables mediante propiedades responsive.

### 8.5 Plantillas

Permitir:
- Guardar secciones como plantillas.
- Reutilizar bloques.
- Crear plantillas de página.
- Duplicar páginas.
- Importar y exportar estructuras.
- Crear diseños iniciales reutilizables.

### 8.6 Gestión de todas las páginas

El constructor debe administrar:
- Páginas públicas existentes.
- Nuevas páginas públicas.
- Páginas informativas.
- Landing pages.
- Páginas de servicios.
- Páginas de contenido.
- Páginas administrables de clientes.
- Páginas configurables de administración, cuando corresponda.

No todas las pantallas internas deben convertirse en páginas libres de diseño.

Las interfaces operativas, formularios sensibles, dashboards y herramientas administrativas deben conservar sus componentes funcionales y controles de seguridad. El constructor debe permitir personalizar sus zonas de presentación sin permitir alterar arbitrariamente su lógica interna.

### 8.7 SEO integrado

Cada página debe permitir administrar:
- Título SEO.
- Meta description.
- URL.
- Slug.
- Canonical.
- Open Graph.
- Imagen social.
- Indexación.
- Datos estructurados cuando corresponda.
- Encabezados.
- Atributos ALT.

Preservar las URLs actuales y establecer redirecciones cuando sea necesario.

### 8.8 Seguridad del constructor

- Validar las estructuras de bloques en servidor.
- Validar propiedades y tipos.
- Sanitizar contenido HTML.
- Restringir bloques según permisos.
- No permitir JavaScript arbitrario.
- No permitir scripts ejecutables proporcionados por usuarios.
- Validar recursos externos.
- Controlar el acceso a borradores.
- Registrar publicaciones y modificaciones.
- Mantener versiones recuperables.

## 9. FASE 7 — Rediseño integral de UI/UX

Realizar una mejora visual de toda la plataforma.

No limitar el rediseño al dashboard.

Revisar:
- Sitio público.
- Navegación.
- Área de clientes.
- Administración.
- Formularios.
- Tablas.
- Listados.
- Tarjetas.
- Modales.
- Notificaciones.
- Constructor web.
- Estados vacíos.
- Mensajes de error.
- Estados de carga.

### 9.1 Sistema de diseño

Crear un sistema visual compartido.

Definir:
- Colores.
- Tipografías.
- Espaciado.
- Escalas.
- Componentes.
- Botones.
- Formularios.
- Tarjetas.
- Tablas.
- Navegación.
- Iconografía.
- Estados interactivos.

### 9.2 Experiencia de usuario

Priorizar:
- Navegación clara.
- Jerarquía visual.
- Menos pasos para realizar acciones.
- Consistencia entre áreas.
- Interfaces intuitivas.
- Accesibilidad.
- Diseño responsive.
- Feedback inmediato.
- Reducción de elementos innecesarios.

El área administrativa y el área de clientes deben compartir una identidad visual coherente, pero mantener sus necesidades funcionales diferenciadas.

## 10. FASE 8 — Rendimiento y optimización

La velocidad es un requisito fundamental de la arquitectura.

No introducir librerías pesadas ni abstracciones innecesarias.

### 10.1 Frontend

- Reducir JavaScript enviado al navegador.
- Priorizar renderizado estático o en servidor cuando corresponda.
- Aplicar carga diferida.
- Optimizar imágenes.
- Optimizar fuentes.
- Reducir dependencias.
- Evitar renders innecesarios.
- Dividir código por funcionalidades.
- Evitar solicitudes redundantes.
- Utilizar componentes ligeros.

### 10.2 Backend

- Optimizar consultas.
- Evitar N+1.
- Utilizar índices adecuados.
- Implementar paginación.
- Centralizar caché.
- Evitar cálculos repetitivos.
- Procesar tareas pesadas de forma asíncrona cuando corresponda.

### 10.3 Recursos

Medir:
- Tiempo de carga.
- LCP.
- INP.
- CLS.
- Peso de JavaScript.
- Peso de CSS.
- Solicitudes.
- Tiempo de respuesta de APIs.
- Consultas a base de datos.

No introducir complejidad adicional para optimizaciones que no aporten beneficios medibles.

## 11. FASE 9 — Seguridad integral

Auditar y fortalecer toda la plataforma.

Implementar o verificar:

- Autenticación segura.
- Autorización basada en roles y permisos.
- Validación en servidor.
- Sanitización de entradas.
- Protección contra XSS.
- Protección contra CSRF cuando corresponda.
- Protección contra SQL injection.
- Rate limiting.
- Gestión segura de sesiones.
- Protección de endpoints.
- Control de acceso a archivos.
- Gestión segura de secretos.
- Validación de redirecciones.
- Protección de operaciones administrativas.
- Registro de eventos sensibles.
- Auditoría de cambios.

Los permisos deben verificarse en el backend, nunca depender exclusivamente de ocultar botones o enlaces en el frontend.

El constructor web, los menús y la gestión de contenido deben respetar estas reglas.

## 12. FASE 10 — Migración y compatibilidad

Realizar una migración progresiva.

Antes de modificar estructuras importantes:

1. Identificar dependencias.
2. Crear un respaldo.
3. Documentar el estado inicial.
4. Definir una estrategia de migración.
5. Implementar los cambios.
6. Validar los datos.
7. Ejecutar pruebas.
8. Mantener mecanismos de rollback.

Preservar:
- Contenido.
- Usuarios.
- Clientes.
- Relaciones.
- URLs.
- Metadatos SEO.
- Recursos multimedia.
- Configuraciones.
- Funcionalidades existentes.

No eliminar ni sobrescribir datos sin una estrategia comprobada.

## 13. FASE 11 — Testing y validación

Implementar pruebas para verificar:

- Componentes.
- Servicios.
- APIs.
- Autenticación.
- Permisos.
- Menús.
- Constructor.
- Publicación de páginas.
- Mensajes.
- Notificaciones.
- Estadísticas.
- Formularios.
- Responsive.
- SEO.
- Rendimiento.
- Seguridad.

Realizar pruebas de regresión sobre las funcionalidades existentes.

Crear un checklist de validación para cada área.

## 14. DOCUMENTACIÓN OBLIGATORIA

Toda la documentación del proyecto debe estar en formato Markdown (.md).

No generar documentación técnica principal en PDF, DOCX, HTML u otros formatos.

Mantener una estructura organizada:

- `docs/architecture/`
- `docs/modules/`
- `docs/database/`
- `docs/api/`
- `docs/design-system/`
- `docs/web-builder/`
- `docs/navigation/`
- `docs/messaging/`
- `docs/seo/`
- `docs/security/`
- `docs/performance/`
- `docs/infrastructure/`
- `docs/migrations/`
- `docs/testing/`
- `docs/decisions/`

Documento maestro:

`docs/RECONSTRUCTION_MASTER.md`

Debe contener:
- Estado inicial del proyecto.
- Arquitectura existente.
- Arquitectura propuesta.
- Arquitectura implementada.
- Inventario funcional.
- Módulos.
- Relaciones y dependencias.
- Decisiones técnicas.
- Fases.
- Estado de implementación.
- Problemas pendientes.
- Riesgos.
- Próximos pasos.

Actualizar la documentación a medida que se implementan cambios.

No documentar como terminado algo que no haya sido implementado y validado.

## 15. METODOLOGÍA DE TRABAJO

Trabajar en fases progresivas.

### Etapa A: Descubrimiento
Auditar y documentar todo lo existente.

### Etapa B: Diseño
Diseñar la arquitectura objetivo y definir los módulos.

### Etapa C: Validación del diseño
Presentar las decisiones importantes, dependencias, riesgos y plan de migración.

### Etapa D: Implementación
Realizar los cambios progresivamente, preservando el funcionamiento.

### Etapa E: Verificación
Ejecutar pruebas y comparar el estado anterior con el nuevo.

### Etapa F: Documentación
Actualizar toda la documentación Markdown.

No comenzar una reescritura completa antes de comprender la aplicación existente.

No detenerse ante tareas rutinarias que puedan resolverse de forma segura. Solicitar aprobación para decisiones que impliquen pérdida de datos, cambios irreversibles, exposición de información, modificación de permisos o cambios arquitectónicos de alto impacto.

## 16. CRITERIOS DE ACEPTACIÓN

La reconstrucción se considerará satisfactoria cuando:

1. Se haya aprovechado y actualizado toda la documentación existente.
2. Se haya documentado la arquitectura real.
3. La aplicación tenga una arquitectura modular y coherente.
4. Se conserven las funcionalidades existentes.
5. Los menús público, cliente y administrativo sean editables.
6. Los menús tengan enlaces predeterminados configurables.
7. La administración esté organizada por áreas funcionales.
8. El dashboard administrativo muestre estadísticas reales.
9. Los mensajes estén centralizados.
10. Las notificaciones estén centralizadas.
11. El constructor web permita administrar todas las páginas compatibles.
12. El constructor reutilice y amplíe el sistema de bloques existente.
13. Todas las áreas tengan una UI/UX coherente y mejorada.
14. Las páginas conserven sus propiedades SEO.
15. La aplicación sea responsive.
16. Se hayan aplicado controles de seguridad.
17. Se haya optimizado el rendimiento.
18. Existan pruebas de regresión.
19. La documentación técnica esté completamente en Markdown.
20. Exista un procedimiento de recuperación y rollback.

## 17. REGLAS FUNDAMENTALES

- No reinventar funcionalidades que ya existen.
- No duplicar sistemas existentes sin justificación.
- No eliminar código funcional por comodidad.
- No introducir dependencias innecesarias.
- No sobreingenierizar.
- No crear microservicios sin una necesidad real.
- No sacrificar rendimiento por abstracciones.
- No sacrificar seguridad por facilidad de edición.
- No introducir datos ficticios.
- No romper URLs existentes sin redirecciones.
- No realizar migraciones destructivas sin aprobación.
- No generar documentación redundante.
- No marcar tareas como terminadas sin pruebas.
- Mantener trazabilidad entre requisitos, código, pruebas y documentación.

## RESULTADO FINAL

Entregar una plataforma reconstruida y mejorada, con arquitectura modular, administración centralizada, constructor web universal basado en bloques, menús configurables, estadísticas, mensajería y notificaciones centralizadas.

El resultado debe ser rápido, seguro, responsive, mantenible y preparado para incorporar nuevos módulos y funcionalidades sin tener que reconstruir nuevamente toda la aplicación.

La prioridad no es añadir complejidad, sino conseguir que el sistema sea más sencillo de desarrollar, mantener, administrar y ampliar.

Comenzar por la FASE 0: inspeccionar el proyecto local y toda la documentación existente. No modificar código hasta completar el inventario inicial y presentar la arquitectura propuesta.

# 18. FASE 12 — CI/CD, Git y control de calidad obligatorio

## 18.1 Estrategia de ramas

Establecer `developer` como única rama de trabajo e integración del proyecto.

Reglas obligatorias:

- Todo el desarrollo se realiza exclusivamente en `developer`.
- No crear ramas adicionales para funcionalidades, correcciones o experimentos.
- No trabajar directamente sobre ramas de producción.
- Todos los agentes deben utilizar `developer`.
- Los commits deben ser descriptivos y mantener trazabilidad.
- Evitar sobrescribir cambios de otros agentes.
- Sincronizar los cambios antes de realizar modificaciones importantes.

La rama `developer` será la fuente de validación para cualquier futura publicación.

## 18.2 CI/CD mediante GitHub Actions

Implementar pipelines automatizados utilizando GitHub Actions.

Ejecutar las verificaciones correspondientes ante:

- Cada push a `developer`.
- Cada actualización de código en `developer`.
- Solicitudes de Pull Request cuyo origen sea `developer`.
- Ejecuciones manuales cuando sea necesario.

## 18.3 Pipeline de validación

Establecer las siguientes etapas:

### Etapa 1 — Integridad
- Verificar estructura del proyecto.
- Instalar dependencias de forma reproducible.
- Comprobar archivos de configuración.
- Detectar dependencias faltantes.

### Etapa 2 — Calidad del código
- Lint.
- Formateo.
- Type checking.
- Detección de errores estáticos.

### Etapa 3 — Testing
- Tests unitarios.
- Tests de integración.
- Tests de APIs.
- Tests de autenticación y autorización.
- Tests de permisos.
- Tests del constructor web.
- Tests de navegación.
- Tests de mensajería y notificaciones.

### Etapa 4 — Build
- Compilación completa.
- Verificación de rutas.
- Validación de recursos.
- Detección de errores de compilación.

### Etapa 5 — Seguridad
- Auditoría de dependencias.
- Detección de secretos.
- Análisis de vulnerabilidades.
- Validaciones de seguridad configuradas para el proyecto.

### Etapa 6 — Validación final
- Verificar que todos los trabajos obligatorios hayan finalizado correctamente.
- Publicar un resumen de resultados.
- Generar un estado final inequívoco: SUCCESS o FAILURE.

## 18.4 Reglas obligatorias para Pull Requests

Un Pull Request solamente podrá crearse o habilitarse cuando:

1. Los cambios estén incorporados en `developer`.
2. El pipeline de CI de `developer` haya finalizado.
3. Todos los tests obligatorios hayan pasado.
4. La compilación haya finalizado correctamente.
5. Las verificaciones de seguridad obligatorias hayan pasado.
6. No existan verificaciones obligatorias pendientes o fallidas.

Si alguna comprobación falla:

- Bloquear la creación del PR.
- Identificar el trabajo fallido.
- Generar un informe de errores.
- Permitir corregir los problemas.
- Volver a ejecutar el pipeline.
- Habilitar el PR únicamente después de una validación exitosa.

No considerar una ejecución cancelada, pendiente o parcialmente ejecutada como exitosa.

## 18.5 Protección de ramas

Configurar GitHub Branch Protection Rules y, cuando corresponda, Rulesets.

La rama `developer` debe contar con:

- Validaciones CI obligatorias.
- Prohibición de force push.
- Protección contra eliminación accidental.
- Restricción de bypass de controles.
- Validación de los últimos cambios antes de integrar modificaciones.

Configurar las protecciones de la rama de destino para impedir que un PR se integre si sus verificaciones obligatorias fallan.

No permitir que los agentes puedan saltarse estas protecciones.

## 18.6 Coordinación entre agentes

Todos los agentes deben compartir `developer` como rama de integración.

Antes de modificar archivos:

- Comprobar el estado de Git.
- Identificar cambios pendientes de otros agentes.
- Evitar modificar simultáneamente los mismos archivos.
- Sincronizar el estado del repositorio.
- Ejecutar pruebas relacionadas con los cambios.

No sobrescribir ni descartar cambios de otros agentes.

Si existen conflictos, resolverlos explícitamente y volver a validar el proyecto.

## 18.7 Automatización y optimización

El sistema debe evitar ejecuciones innecesarias.

Implementar:

- Caché de dependencias.
- Ejecución paralela de pruebas independientes.
- Cancelación controlada de ejecuciones obsoletas.
- Validaciones específicas según los archivos modificados, sin omitir controles globales obligatorios.
- Informes resumidos.
- Reutilización de workflows.

La optimización nunca debe permitir que un PR avance sin superar todos los controles obligatorios.

## 18.8 Despliegue

Separar validación y despliegue.

El CI valida el código integrado en `developer`.

El CD debe quedar preparado para publicar únicamente versiones aprobadas, utilizando un entorno de destino y credenciales independientes.

No desplegar automáticamente a producción desde cada commit de `developer`.

La estrategia de publicación debe permitir una futura rama o entorno de producción sin modificar el flujo de desarrollo establecido.

## 18.9 Documentación obligatoria

Documentar todo en Markdown:

- `docs/infrastructure/git-workflow.md`
- `docs/infrastructure/ci-cd.md`
- `docs/infrastructure/github-actions.md`
- `docs/testing/ci-requirements.md`

Incluir diagramas, workflows, reglas de protección, dependencias y procedimientos de recuperación.

## 18.10 Criterios de aceptación

- Todo el desarrollo se realiza en `developer`.
- Los workflows se ejecutan automáticamente.
- Todos los tests obligatorios están integrados.
- Los errores bloquean la aprobación.
- No se puede crear un PR antes de superar CI.
- Los PR no pueden integrarse con verificaciones fallidas.
- Las protecciones no pueden ser omitidas por los agentes.
- Los resultados quedan registrados.
- El procedimiento está documentado en Markdown.