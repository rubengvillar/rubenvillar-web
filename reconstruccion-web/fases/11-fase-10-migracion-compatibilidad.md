# Fase 10 — Migración y compatibilidad

## 12. FASE 10 — Migración y compatibilidad

### Estado actual del sitio

La web se encuentra caída (`500 Internal Server Error`) debido a **variables de entorno de Firebase no configuradas en Cloudflare Workers**. Este es el punto de partida para la migración.

---

### Checklist (FASE 10)

- [ ] **12.1 Restauración de servicio (Emergencia)**
    - [ ] Configurar variables de entorno `PUBLIC_FIREBASE_*` en Cloudflare Secrets.
    - [ ] Verificar funcionamiento básico del middleware y loaders.
    - [ ] Confirmar respuesta `200 OK` en rutas públicas clave.

- [ ] **12.2 Estrategia de migración: Preparación y respaldo**
    - [ ] Realizar exportación completa de Firestore (backup).
    - [ ] Documentar mapeo de dependencias y acuerdos entre colecciones.
    - [ ] Validar diferencias entre esquema actual y `LandingPageSchema` (blocks → rows).
    - [ ] Crear script de transformación idempotente para landings.

- [ ] **12.3 Migración de datos**
    - [ ] Migrar colecciones de configuración (`site_config/*`, `navigation`).
    - [ ] Migrar landings (`landing_pages`) con transformación de `rows`.
    - [ ] Migrar datos transaccionales (`orders`, `licenses`, `projects`, `milestones`).
    - [ ] Verificar integridad de referencias (orderId ↔ projectId ↔ clientId).

- [ ] **12.4 Compatibilidad de URLs y SEO**
    - [ ] Configurar **Cloudflare Redirect Rules** para `/l/*` → `/*` (301 permanente).
    - [ ] Preservar metadatos SEO (title, description, OG tags) en cada landing migrada.
    - [ ] Validar que no existan enlaces rotos tras la migración.

- [ ] **12.5 Ejecución en caliente y validación**
    - [ ] Probar migración en entorno de staging antes de producción.
    - [ ] Verificar carga de landings desde raíz (`/{slug}`).
    - [ ] Probar acceso a proyectos de clientes y su historial.
    - [ ] Confirmar licencias de productos digitales accesibles.

- [ ] **12.6 Plan de rollback**
    - [ ] Documentar procedimiento de restauración (`firebase firestore:import`).
    - [ ] Definir puntos críticos donde rollback es viable (por colección).
    - [ ] Establecer criterio de decisión (fallos > X%, tiempo de inactividad).

---

## Detalles Técnicos

### 1. Colecciones a migrar y dependencias

| Colección | Descripción | Dependencias | Estrategia |
|---|---|---|---|
| `landing_pages` | Landings editables (`/l/{slug}` → `/{slug}`) | `slug` único requerido | Migrar con transformación `blocks` → `rows` |
| `site_config/homepage`, `about`, `services` | Configuración estructurada | `navigation`, `services` | Copiar íntegramente, validar esquemas |
| `navigation` | Menú principal del sitio | `site_config/*` | Migrar con IDs estables |
| `services` | Catálogo de servicios con planes | `site_config/services` | Preservar IDs y referencias internas |
| `orders` | Órdenes de servicio/cliente | `users`, `services`, `plans` | Verificar IDs previos migración |
| `projects` | Portafolio/proyectos | `orders`, `clientId` | Conserva datos sensibles del cliente |
| `licenses` | Licencias de productos digitales | `product_orders`, `productVersions` | IDs sensibles, no regenerar |
| `products` | Productos digitales | `productVersions`, `licenses` | Preservar precios históricos |
| `articles` | Blog posts | `tags`, `technologies`, `comments` | Mantener SEO intacto |
| `users` | Usuarios autenticados | `orders`, `projects` | Datos sensibles, migrar sin cambios |

### 2. Estrategia de URLs Legacy (`/l/` → raíz)

**Problema identificado:**
- Landings actualmente accesibles en `/l/{slug}` (ej: `/l/sobre-mi`)
- Nueva estructura: `/{slug}` (ej: `/sobre-mi`)
- URLs críticas por SEO: todas deben permanecer indexables

**Solución propuesta:**

1. **Cloudflare Redirect Rules (recomendado):**
   - Crear regla de redirección a nivel de edge:
   ```
   Match: URL Path starts with /l/
   Action: Redirect to https://rubenvillar.online/$1
   Status: 301 (Permanent Redirect)
   ```

2. **Alternativa en código (si no se usa Cloudflare Rules):**
   - Modificar `[...slug].astro` para detectar prefijo `/l/` y redirigir:
   ```typescript
   // En el middleware o en el page
   if (pathname.startsWith('/l/')) {
     return Astro.redirect(pathname.replace('/l/', '/'), 301);
   }
   ```

### 3. Scripts de migración

**Script de transformación de landings:**
```bash
# 1. Backup
firebase firestore:export gs://rubenvillar-backups/migration-$(date +%Y%m%d-%H%M%S)

# 2. Listar landings con blocks legacy
firebase firestore:indexes --show

# 3. Script de transformación (TypeScript)
npm run migrate-landings --dry-run  # Modo test
npm run migrate-landings              # Ejecución real
```

**Transformación blocks → rows (ejemplo):**
```typescript
// Para cada landing con data.blocks pero sin data.rows
const migration = {
  rows: [{
    id: 'row-1',
    gap: 0,
    paddingX: 0,
    paddingY: 0,
    columns: [{
      id: 'col-1',
      colSpan: 12,
      blocks: data.blocks.map((b: any, i: number) => ({ ...b, order: i }))
    }]
  }],
  blocks: undefined // Eliminar campo legacy
}
```

### 4. Procedimiento de backup y rollback

**Backup (ejecución):**
```bash
# Crear bucket si no existe
gsutil mb gs://rubenvillar-backups

# Exportar Firestore
firebase firestore:export gs://rubenvillar-backups/migration-$(date +%Y%m%d-%H%M%S) --project rubenvillar-3c8b5

# Verificar exportación
gsutil ls gs://rubenvillar-backups/
```

**Rollback (ejecución):**
```bash
# 1. Parar el servicio temporalmente
# 2. Importar backup específico
firebase firestore:import gs://rubenvillar-backups/migration-YYYYMMDD-HHMMSS --project rubenvillar-3c8b5

# 3. Verificar integridad
firebase firestore:documents:list landing_pages
```

### 5. Variables de entorno críticas (Cloudflare)

Para restaurar el servicio actual, configurar estos secrets:

| Variable | Descripción | Fuente |
|---|---|---|
| `PUBLIC_FIREBASE_API_KEY` | API Key publica | Firebase Console |
| `PUBLIC_FIREBASE_AUTH_DOMAIN` | Dominio Auth | Firebase Console |
| `PUBLIC_FIREBASE_PROJECT_ID` | ID del proyecto | Firebase Console |
| `PUBLIC_FIREBASE_STORAGE_BUCKET` | Bucket Storage | Firebase Console |
| `PUBLIC_FIREBASE_MESSAGING_SENDER_ID` | Sender ID FCM | Firebase Console |
| `PUBLIC_FIREBASE_APP_ID` | App ID Web | Firebase Console |

**Comando para configurar:**
```bash
wrangler secret put PUBLIC_FIREBASE_API_KEY
wrangler secret put PUBLIC_FIREBASE_AUTH_DOMAIN
# ... repetir para cada variable
```