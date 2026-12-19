# Ejemplo: Refactor — Dashboard Projects

## Fase 1: Recepción

> Usuario: "El componente Dashboard de proyectos tiene demasiados props booleanos, hay que refactorizarlo"

## Fase 2: Descubrimiento

**feature-planner:**
1. ¿Cuántos props booleanos tiene actualmente? ¿Cuáles son?
   - *Ej: "`isLoading`, `isAdmin`, `isEditable`, `showFilters`, `showStats`, `compactView`..."*

2. ¿Cuál es el objetivo principal del refactor?
   - *Ej: "Reducir complejidad, mejorar mantenibilidad, preparar para nuevas features."*

3. ¿Hay **tests** que cubran el componente actual?
   - *Ej: "Los tests nos darían seguridad de que no rompemos nada."*

4. ¿Cuántos **variantes** diferentes existen de este dashboard?
   - *Ej: "Dashboard de admin, dashboard de usuario, vista pública, vista compacta."*

5. ¿Usa **contexto** global o recibe todo por props?
   - *Ej: "Dependencia de Firebase Auth, preferencias de usuario, etc."*

## Fase 3: Propuesta

```
Skills: feature-planner, vercel-composition-patterns, typescript-advanced-types

Archivos:
  src/components/dashboard/
    ProjectsDashboard.tsx        ← Componente actual (a refactorizar)
    variants/
      AdminDashboard.tsx         ← Variante admin
      UserDashboard.tsx          ← Variante usuario
      PublicDashboard.tsx        ← Variante público
    providers/
      DashboardProvider.tsx      ← Provider con estado
    shared/
      ProjectsList.tsx           ← Lista de proyectos
      ProjectStats.tsx           ← Estadísticas
      ProjectFilters.tsx         ← Filtros

Plan:
  1. Identificar variantes del dashboard (análisis de props)
  2. Definir interfaz genérica DashboardState + DashboardActions
  3. Crear DashboardProvider con la interfaz
  4. Extraer subcomponentes (ProjectsList, ProjectStats, ProjectFilters)
  5. Crear variantes explícitas (AdminDashboard, UserDashboard, etc.)
  6. Eliminar props booleanos del componente original
  7. Verificar que los tests pasan
```

**Ejemplo de refactor (compound components):**
```typescript
// Antes: props booleanos
interface Props {
  projects: Project[]
  isLoading: boolean
  isAdmin: boolean
  isEditable: boolean
  showFilters: boolean
  showStats: boolean
  compactView: boolean
}

// Después: composición con provider
function AdminDashboard() {
  return (
    <DashboardProvider role="admin">
      <Dashboard.Frame>
        <Dashboard.Header />
        <Dashboard.Stats />
        <Dashboard.Filters />
        <Dashboard.List editable />
        <Dashboard.ExportButton />
      </Dashboard.Frame>
    </DashboardProvider>
  )
}

function UserDashboard() {
  return (
    <DashboardProvider role="user">
      <Dashboard.Frame>
        <Dashboard.Header />
        <Dashboard.List />
      </Dashboard.Frame>
    </DashboardProvider>
  )
}
```
