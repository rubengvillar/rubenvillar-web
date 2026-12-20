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

- [x] 2.1 Inspección de documentación existente.
- [x] 2.2 Auditoría del código fuente.
- [x] 2.3 Inventario funcional.

## 3. FASE 1 — Nueva arquitectura modular (COMPLETADA)

- [x] 3.1 Infraestructura de Datos y Firebase (SDK, Servidor, Esquemas, Reglas).
- [x] 3.2 Sistema de Navegación Editable (Modelo, Componentes UI, Capa de servicio).
- [x] 3.3 Layouts y Componentes Base (Layouts, Design System, Middleware).

### Detalle de la arquitectura (FASE 1)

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

Implementar un sistema centralizado para gestionar todos los menús de manera administrativa.

### Checklist (FASE 2)
- [ ] **4.1 Gestión administrativa de menús**
    - [ ] Crear interfaz de administración para menús (Público, Cliente, Admin).
    - [ ] Implementar acciones CRUD para ítems de menú.
    - [ ] Implementar lógica de reordenamiento (drag and drop).
    - [ ] Definir lógica de visibilidad por roles y permisos.
- [ ] **4.2 Persistencia y Validación**
    - [ ] Crear esquema Firestore para la configuración de menús.
    - [ ] Implementar validación de destinos (enlaces internos/externos, seguridad).
- [ ] **4.3 Optimización y Valores Predeterminados**
    - [ ] Configurar caché de navegación e invalidación eficiente.
    - [ ] Implementar mecanismo de carga de valores predeterminados.

## 5. FASE 3 — Administración unificada por áreas

Rediseñar la administración para organizar todas las funcionalidades por dominios y áreas de trabajo.

### Checklist (FASE 3)
- [ ] **5.1 Diseño estructural**
    - [ ] Definir esquema de organización (Dashboard, Gestión de clientes, Contenido, Comunicación, Sistema).
    - [ ] Diseñar layout unificado para el área administrativa.
- [ ] **5.2 Implementación**
    - [ ] Migrar funcionalidades existentes a la nueva estructura de carpetas.
    - [ ] Implementar navegación administrativa centralizada.

## 6. FASE 4 — Dashboard administrativo y estadísticas

La página principal de administración debe convertirse en un centro de control.

### Checklist (FASE 4)
- [ ] **6.1 Identificación de métricas**
    - [ ] Auditar indicadores disponibles en Firestore.
    - [ ] Definir lógica de cálculo para métricas clave.
- [ ] **6.2 Implementación visual**
    - [ ] Desarrollar componentes de visualización (Tarjetas, Gráficos).
    - [ ] Implementar filtros temporales y gestión de rendimiento (caché/carga diferida).

## 7. FASE 5 — Sistema centralizado de mensajes y notificaciones

### Checklist (FASE 5)
- [ ] **7.1 Mensajería**
    - [ ] Diseñar modelo de datos (Bandeja, Conversaciones, Estados).
    - [ ] Implementar servicios backend (CRUD, Enrutamiento).
- [ ] **7.2 Notificaciones**
    - [ ] Implementar servicio de notificaciones (Eventos, Persistencia).
    - [ ] Integrar UI (Contador, Dropdown, Vistas).

## 8. FASE 6 — Constructor web universal basado en bloques

### Checklist (FASE 6)
- [ ] **8.1 Auditoría y diseño**
    - [ ] Auditar constructor existente y definir evolución universal.
    - [ ] Definir catálogo extensible de bloques (Estructura, Contenido, Interfaz, Dinámicos).
- [ ] **8.2 Implementación**
    - [ ] Desarrollar servicio de persistencia (Firestore).
    - [ ] Implementar motor de renderizado (Astro).
    - [ ] Implementar editor visual (Drag & Drop, Propiedades).
- [ ] **8.3 Seguridad y optimización**
    - [ ] Implementar validación en servidor (Estructuras, Sanitización).
    - [ ] Garantizar SEO (Meta tags, URL, Slug, Datos estructurados) y comportamiento responsive.

## 9. FASE 7 — Rediseño integral de UI/UX

### Checklist (FASE 7)
- [ ] **9.1 Sistema de diseño**
    - [ ] Definir tokens y componentes del sistema visual compartido (Colores, Tipografía, Espaciado, etc.).
- [ ] **9.2 Implementación UI/UX**
    - [ ] Aplicar rediseño consistente en todas las áreas (Público, Cliente, Admin).
    - [ ] Verificar consistencia, usabilidad y accesibilidad.

## 10. FASE 8 — Rendimiento y optimización

### Checklist (FASE 8)
- [ ] **10.1 Frontend**
    - [ ] Optimizar bundle (JS/CSS), renderizado, imágenes y fuentes.
- [ ] **10.2 Backend y Recursos**
    - [ ] Optimizar consultas a BD y servicios.
    - [ ] Implementar caché centralizado y procesos asíncronos.
    - [ ] Establecer métricas de referencia (LCP, INP, CLS).

## 11. FASE 9 — Seguridad integral

### Checklist (FASE 9)
- [ ] **11.1 Auditoría y fortalecimiento**
    - [ ] Fortalecer autenticación, autorización (backend) y gestión de sesiones.
    - [ ] Implementar protecciones (XSS, CSRF, SQL Injection, Rate Limiting).
    - [ ] Auditar registro de eventos, sanitización de entradas y gestión de secretos.

## 12. FASE 10 — Migración y compatibilidad

### Checklist (FASE 10)
- [ ] **12.1 Estrategia de migración**
    - [ ] Identificar dependencias y crear respaldo de seguridad.
    - [ ] Documentar estado inicial y definir estrategia de ejecución.
- [ ] **12.2 Ejecución y validación**
    - [ ] Implementar migración de datos (Contenido, Usuarios, Relaciones).
    - [ ] Validar integridad de datos y URLs (SEO).
    - [ ] Asegurar mecanismos de rollback.

## 13. FASE 11 — Testing y validación

### Checklist (FASE 11)
- [ ] **13.1 Pruebas unitarias e integración**
    - [ ] Desarrollar tests para componentes y servicios críticos.
    - [ ] Verificar APIs, autenticación y permisos.
- [ ] **13.2 Pruebas de extremo a extremo (E2E)**
    - [ ] Validar flujos de navegación, constructor, mensajes y formularios.
    - [ ] Ejecutar pruebas de regresión.
- [ ] **13.3 Validación de calidad**
    - [ ] Crear checklist de validación por área (Público, Cliente, Admin).
    - [ ] Verificar responsive, SEO, accesibilidad y rendimiento.

## 14. FASE 12 — Documentación técnica

### Checklist (FASE 12)
- [ ] **14.1 Documentación base**
    - [ ] Estructurar docs (`architecture`, `modules`, `database`, etc.).
- [ ] **14.2 Documento maestro**
    - [ ] Crear y mantener `docs/RECONSTRUCTION_MASTER.md`.
    - [ ] Registrar decisiones técnicas y estado de implementación.

## 15. FASE 13 — Despliegue y CI/CD

### Checklist (FASE 13)
- [ ] **15.1 Configuración de CI/CD**
    - [ ] Implementar pipelines de validación automatizada.
    - [ ] Configurar entornos de despliegue (Staging/Prod).
- [ ] **15.2 Procedimientos**
    - [ ] Documentar workflow de git y despliegue.

## 16. FASE 14 — Lanzamiento

### Checklist (FASE 14)
- [ ] **16.1 Preparación**
    - [ ] Realizar pruebas de carga y estrés.
    - [ ] Verificar seguridad final y certificados.
- [ ] **16.2 Despliegue a producción**
    - [ ] Ejecutar plan de despliegue.
    - [ ] Monitorear estabilidad post-lanzamiento.

## 17. FASE 15 — Mantenimiento y monitorización

### Checklist (FASE 15)
- [ ] **17.1 Monitorización**
    - [ ] Configurar alertas de errores y rendimiento.
- [ ] **17.2 Mantenimiento**
    - [ ] Establecer rutinas de actualizaciones y auditoría.

## 18. FASE 16 — Automatización avanzada

### Checklist (FASE 16)
- [ ] **18.1 Automatización CI/CD**
    - [ ] Configurar caché de dependencias y ejecución paralela.
    - [ ] Implementar validaciones específicas por modificación.
- [ ] **18.2 Documentación de infraestructura**
    - [ ] Documentar workflows de automatización en `docs/infrastructure/`.

## 19. FASE 17 — Optimización continua

### Checklist (FASE 17)
- [ ] **19.1 Análisis**
    - [ ] Revisar métricas de rendimiento y feedback de usuario.
- [ ] **19.2 Refactorización**
    - [ ] Aplicar mejoras basadas en datos.

## 20. FASE 18 — Cierre del proyecto

### Checklist (FASE 18)
- [ ] **20.1 Auditoría final**
    - [ ] Verificar cumplimiento de requisitos.
- [ ] **20.2 Entrega**
    - [ ] Asegurar documentación actualizada y traspaso de gestión.
    - [ ] Documentar estado inicial y definir estrategia de migración paso a paso.
- [ ] **12.2 Ejecución**
    - [ ] Implementar cambios garantizando la preservación de datos (Usuarios, Contenido, Relaciones, Recursos).
    - [ ] Validar integridad de datos y ejecutar pruebas de regresión.
- [ ] **12.3 Rollback**
    - [ ] Mantener mecanismos de rollback comprobados antes de cada despliegue crítico.

## 13. FASE 11 — Testing y validación

### Checklist (FASE 11)
- [ ] **13.1 Plan de pruebas**
    - [ ] Definir suite de pruebas (Unitarias, Integración, End-to-End).
    - [ ] Desarrollar checklist de validación específico por área.
- [ ] **13.2 Ejecución y cobertura**
    - [ ] Implementar pruebas para funcionalidades críticas (Autenticación, Permisos, Constructor, Navegación).
    - [ ] Validar Responsive, SEO, Rendimiento y Seguridad mediante pruebas automáticas.
    - [ ] Verificar compatibilidad con funcionalidades existentes.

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