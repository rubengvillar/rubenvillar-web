# Agentes y Skills: Arquitectura de Orquestación

Este documento define la estrategia de orquestación mediante IA para el nuevo proyecto, garantizando que el desarrollo sea modular, verificable y libre de deuda técnica mediante el uso de Agentes especializados y Skills reutilizables.

## 1. Filosofía de los Agentes en el Proyecto

El nuevo proyecto no se construye mediante "chat" puro, sino mediante **Agentes especializados** que gestionan partes específicas del ciclo de vida del software (desarrollo, revisión, pruebas, despliegue).

- **Principio de responsabilidad única**: Cada agente tiene un propósito claro (ej. "Revisor de código", "Planificador de funcionalidades", "Implementador incremental").
- **Grounded en fuentes**: Los agentes deben tomar decisiones basadas en la documentación del proyecto (`docs/`), no en conocimiento general del modelo.
- **Verificable**: Todo cambio realizado por un agente debe pasar por una etapa de verificación (linter, tests, compilación) antes de ser consolidado.

## 2. Estructura del directorio `.agents/`

El directorio `.agents/` es el corazón de la orquestación. Cada nuevo proyecto debe replicar esta estructura para mantener la consistencia:

```text
.agents/
├── skills/           # Catálogo de habilidades especializadas
│   └── <skill-name>/
│       ├── SKILL.md  # Definición y triggers de la skill
│       └── ...       # Recursos adicionales (scripts, ejemplos, referencias)
└── registry.json     # Registro centralizado de agentes y skills disponibles
```

## 3. Definición de una nueva Skill

Una Skill encapsula un flujo de trabajo (workflow) repetible. Para crear una nueva skill:

1. **Crear directorio**: `.agents/skills/<nombre-skill>/`
2. **Definir `SKILL.md`**: Debe seguir este formato:
    ```markdown
    # Skill: <Nombre>
    ## Propósito
    ¿Para qué sirve? ¿Qué problema resuelve?
    ## Triggers (Cuándo invocarla)
    - "Cuando el usuario pida X..."
    - "Cuando ocurra Y..."
    ## Procedimiento
    1. Paso a paso de las acciones que debe ejecutar el agente.
    ## Referencias / Contexto
    Enlaces a `docs/` relevantes.
    ```
3. **Validación**: Asegurar que la skill no duplique funcionalidades existentes.

## 4. Definición de un Agente Especializado

Para definir un agente (una instancia del modelo con una personalidad y herramientas específicas), utilizar el siguiente formato en un documento `.agents/agents.md` o en la especificación de la tarea:

```markdown
### Agente: <Nombre>
- **Rol**: <Definición corta>
- **Objetivo**: <Objetivo principal>
- **Herramientas**: <Herramientas CLI/Web autorizadas>
- **Proceso de pensamiento**:
  1. Analizar contexto.
  2. Planificar cambios incrementales.
  3. Ejecutar y verificar.
- **Restricciones**:
  - No refactorizar código existente a menos que sea estrictamente necesario.
  - Basar cada decisión en `docs/`.
```

## 5. Workflow de Desarrollo con Agentes

Para evitar la deuda técnica, todo desarrollo sigue este ciclo:

1. **Entrevista/Planificación (`feature-planner`)**:
   - Definir qué se va a hacer, por qué y cómo.
   - Generar el plan de trabajo (task breakdown).

2. **Implementación (`incremental-implementation`)**:
   - Ejecutar el plan en porciones pequeñas (slices).
   - Cada slice debe incluir implementación + test + verificación + commit.

3. **Garantía de Calidad (`constraint-driven-development`)**:
   - Definir el estándar de calidad al inicio del proyecto (`CONSTRAINTS.md`).
   - El agente debe comprobar los diffs contra `CONSTRAINTS.md`.

4. **Revisión (`code-review`)**:
   - Todo cambio pasa por una revisión automática antes de integrarse.

5. **Documentación (`documentation-and-adrs`)**:
   - Si la decisión es importante, registrar el ADR (Architecture Decision Record).

## 6. Integración en el nuevo proyecto

Para llevar esta arquitectura al nuevo proyecto:

1. **Copiar directorio**: Copiar la carpeta `.agents/` completa al nuevo proyecto.
2. **Registrar Skills**: Registrar las habilidades en el sistema de orquestación del nuevo entorno (si es necesario).
3. **Referencia de Documentación**: Incluir este documento en `docs/reconstruccion-web/05-agentes-y-skills.md` para que los futuros agentes sepan cómo comportarse.
4. **Bootstrapping**: Al iniciar sesión en el nuevo proyecto, ejecutar el comando que inicializa el sistema de agentes según las reglas definidas.
