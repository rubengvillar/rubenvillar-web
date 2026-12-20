# Metodología, criterios y reglas fundamentales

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