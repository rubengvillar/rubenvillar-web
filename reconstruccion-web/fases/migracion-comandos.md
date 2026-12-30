# Comandos Rápidos - Fase 10: Migración y compatibilidad

## Restauración de servicio (Emergencia)

```bash
# Verificar estado actual
wrangler tail

# Configurar variables de entorno (una por una)
wrangler secret put PUBLIC_FIREBASE_API_KEY
wrangler secret put PUBLIC_FIREBASE_AUTH_DOMAIN
wrangler secret put PUBLIC_FIREBASE_PROJECT_ID
wrangler secret put PUBLIC_FIREBASE_STORAGE_BUCKET
wrangler secret put PUBLIC_FIREBASE_MESSAGING_SENDER_ID
wrangler secret put PUBLIC_FIREBASE_APP_ID

# Verificar despliegue
wrangler deploy --dry-run
```

## Backup de Firestore

```bash
# Exportar todo el Firestore
firebase firestore:export gs://rubenvillar-backups/migration-$(date +%Y%m%d-%H%M%S) --project rubenvillar-3c8b5

# Listar backups existentes
gsutil ls gs://rubenvillar-backups/

# Verificar tamaño del backup
gsutil du -s gs://rubenvillar-backups/migration-$(date +%Y%m%d-%H%M%S)/
```

## Migración de datos

```bash
# Ejecutar script de migración de landings (modo test)
npm run migrate-landings --dry-run

# Ejecutar migración real
npm run migrate-landings --force

# Verificar migración
npm run verify-migration
```

## Configuración de redirecciones Cloudflare

```bash
# Ver reglas de redirección existentes
wrangler pageconfig list

# Agregar regla de redirección /l/* -> /*
# (Realizar desde el Dashboard de Cloudflare > Rules > Redirect Rules)
```

## Verificación post-migración

```bash
# Verificar carga de landings
curl -I https://rubenvillar.online/sobre-mi
curl -I https://rubenvillar.online/l/sobre-mi  # Debe retornar 301 a /sobre-mi

# Verificar integridad de datos
npm run verify-data-integrity

# Verificar enlaces rotos
npm run check-broken-links
```

## Rollback (si es necesario)

```bash
# Detener el servicio temporalmente
wrangler deploy --env maintenance

# Importar backup específico
firebase firestore:import gs://rubenvillar-backups/migration-YYYYMMDD-HHMMSS --project rubenvillar-3c8b5

# Re-deploy
wrangler deploy
```

## Monitoreo post-migración

```bash
# Ver logs en tiempo real
wrangler tail --format pretty

# Ver errores específicos
wrangler tail --level error

# Verificar errores 404 en últimas horas
wrangler logs --limit 100 | grep "404"
```