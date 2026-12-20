# Fase 13 — Despliegue y CI/CD

## 15. FASE 13 — Despliegue y CI/CD

### Checklist (FASE 13)

- [ ] **15.1 Configuración de CI/CD**
    - [ ] Implementar pipelines de validación automatizada.
    - [ ] Configurar entornos de despliegue (Staging/Prod).
- [ ] **15.2 Procedimientos**
    - [ ] Documentar workflow de git y despliegue.

### 18.1 Estrategia de ramas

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

### 18.2 CI/CD mediante GitHub Actions

Implementar pipelines automatizados utilizando GitHub Actions.

Ejecutar las verificaciones correspondientes ante:

- Cada push a `developer`.
- Cada actualización de código en `developer`.
- Solicitudes de Pull Request cuyo origen sea `developer`.
- Ejecuciones manuales cuando sea necesario.

### 18.3 Pipeline de validación

Establecer las siguientes etapas:

#### Etapa 1 — Integridad

- Verificar estructura del proyecto.
- Instalar dependencias de forma reproducible.
- Comprobar archivos de configuración.
- Detectar dependencias faltantes.

#### Etapa 2 — Calidad del código

- Lint.
- Formateo.
- Type checking.
- Detección de errores estáticos.

#### Etapa 3 — Testing

- Tests unitarios.
- Tests de integración.
- Tests de APIs.
- Tests de autenticación y autorización.
- Tests de permisos.
- Tests del constructor web.
- Tests de navegación.
- Tests de mensajería y notificaciones.

#### Etapa 4 — Build

- Compilación completa.
- Verificación de rutas.
- Validación de recursos.
- Detección de errores de compilación.

#### Etapa 5 — Seguridad

- Auditoría de dependencias.
- Detección de secretos.
- Análisis de vulnerabilidades.
- Validaciones de seguridad configuradas para el proyecto.

#### Etapa 6 — Validación final

- Verificar que todos los trabajos obligatorios hayan finalizado correctamente.
- Publicar un resumen de resultados.
- Generar un estado final inequívoco: SUCCESS o FAILURE.

### 18.4 Reglas obligatorias para Pull Requests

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

### 18.5 Protección de ramas

Configurar GitHub Branch Protection Rules y, cuando corresponda, Rulesets.

La rama `developer` debe contar con:

- Validaciones CI obligatorias.
- Prohibición de force push.
- Protección contra eliminación accidental.
- Restricción de bypass de controles.
- Validación de los últimos cambios antes de integrar modificaciones.

Configurar las protecciones de la rama de destino para impedir que un PR se integre si sus verificaciones obligatorias fallan.

No permitir que los agentes puedan saltarse estas protecciones.

### 18.6 Coordinación entre agentes

Todos los agentes deben compartir `developer` como rama de integración.

Antes de modificar archivos:

- Comprobar el estado de Git.
- Identificar cambios pendientes de otros agentes.
- Evitar modificar simultáneamente los mismos archivos.
- Sincronizar el estado del repositorio.
- Ejecutar pruebas relacionadas con los cambios.

No sobrescribir ni descartar cambios de otros agentes.

Si existen conflictos, resolverlos explícitamente y volver a validar el proyecto.

### 18.7 Automatización y optimización

El sistema debe evitar ejecuciones innecesarias.

Implementar:

- Caché de dependencias.
- Ejecución paralela de pruebas independientes.
- Cancelación controlada de ejecuciones obsoletas.
- Validaciones específicas según los archivos modificados, sin omitir controles globales obligatorios.
- Informes resumidos.
- Reutilización de workflows.

La optimización nunca debe permitir que un PR avance sin superar todos los controles obligatorios.

### 18.8 Despliegue

Separar validación y despliegue.

El CI valida el código integrado en `developer`.

El CD debe quedar preparado para publicar únicamente versiones aprobadas, utilizando un entorno de destino y credenciales independientes.

No desplegar automáticamente a producción desde cada commit de `developer`.

La estrategia de publicación debe permitir una futura rama o entorno de producción sin modificar el flujo de desarrollo establecido.

### 18.9 Documentación obligatoria

Documentar todo en Markdown:

- `docs/infrastructure/git-workflow.md`
- `docs/infrastructure/ci-cd.md`
- `docs/infrastructure/github-actions.md`
- `docs/testing/ci-requirements.md`

Incluir diagramas, workflows, reglas de protección, dependencias y procedimientos de recuperación.

### 18.10 Criterios de aceptación

- Todo el desarrollo se realiza en `developer`.
- Los workflows se ejecutan automáticamente.
- Todos los tests obligatorios están integrados.
- Los errores bloquean la aprobación.
- No se puede crear un PR antes de superar CI.
- Los PR no pueden integrarse con verificaciones fallidas.
- Las protecciones no pueden ser omitidas por los agentes.
- Los resultados quedan registrados.
- El procedimiento está documentado en Markdown.