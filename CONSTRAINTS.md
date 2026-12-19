# CONSTRAINTS.md — Contrato de Calidad de `rubenvillar-web`

> Este documento define la barra de calidad obligatoria para **todo cambio de código** en este proyecto. Cualquier agente (IA o humano) debe verificar que su diff cumple estas restricciones **antes** de marcar una tarea como completada.

---

## 1. Reglas de Oro

1. **`astro check` en verde** — Todo PR/commit debe pasar `pnpm check` sin errores.
2. **`vitest` en verde** — Todo PR/commit debe pasar `pnpm test`.
3. **Build exitoso** — `pnpm build` no debe fallar.
4. **Sin supresión de errores** — Prohibido `@ts-ignore`, `@ts-expect-error` sin justificación documentada en comentario, `eslint-disable` sin explicación, o borrado/saltado de tests para "quedar en verde".
5. **Commits atómicos** — Un commit = un propósito lógico único. Mensajes descriptivos y en imperativo.

---

## 2. Arquitectura (fuente: `reconstruccion-web/07-arquitectura.md`)

- **Stack fijo**: Astro 6 + React 19 + Tailwind CSS v4 + Cloudflare Workers (`@astrojs/cloudflare`).
- **Estructura por dominios** (`src/components/{admin,cliente,landing,ui}`, `src/libs/{firebase,schemas,services}`, `src/pages/{api,admin,cliente}`, etc.).
- **Islands Architecture**: JavaScript al cliente solo donde hay estado/eventos complejos (`client:load`, `client:visible`, `client:only="react"`).
- **Presentación vs Negocio**: Nunca poner lógica de negocio en componentes de presentación ni consultas Firestore directas en componentes UI.

## 3. Firebase (Directiva del usuario)

- **Client-First**: Priorizar **siempre** el Firebase Web SDK (cliente) para todas las operaciones posibles.
- **Autorización en `firestore.rules`**: Toda validación de roles, *ownership* y campos se hace con **Firestore Security Rules claras, granulares y estrictas** (prohibición por defecto, `allow read: if false` para lo no declarado).
- **Servidor mínimo**: Los endpoints `/api/*` solo se usan cuando hay secrets, webhooks, pagos o integraciones de terceros. Verificación JWT con `jose`, nunca `firebase-admin` en el runtime de Workers.

## 4. Seguridad y Calidad de Código

- **TypeScript strict** — Sin `any` sin justificar; preferir `unknown` + validación con **Zod** en todo límite de datos (API, Firestore, formularios).
- **Sin secretos en el código** — `.env` jamás en Git; ninguna credencial en variables `PUBLIC_*` (solo config pública de Firebase).
- **Datos PII/Pagos** — No loguear cuerpos de `users`, `orders`, `licenses`, `messages` ni credenciales en consola/docs.
- **Accesibilidad** — WCAG 2.2 AA: HTML semántico, labels, focus visible, `prefers-reduced-motion`, contraste.
- **Modo oscuro** — Todos los componentes deben funcionar con la clase `.dark` y tokens HSL definidos en `src/styles/global.css`.

## 5. Rendimiento

- Imágenes optimizadas (Cloudinary o `astro:assets`); nunca imágenes sin dimensions.
- Caché en memoria con TTL corto (60s - 5min) y **fallback estático** para `site_config` y landings.
- No enviar JS innecesario al cliente; usar directivas de hidratación estrictas.
- Consultas Firestore con `limit()` y paginación obligatoria; nunca leer colecciones enteras.

## 6. Testing

- Toda lógica de negocio (schemas Zod, utils, services) debe tener tests con Vitest.
- Un bug fix requiere un test que falle sin el fix (TDD en correcciones).
- Cobertura mínima objetivo para `src/libs/**` y `src/utils/**`: 80%.

## 7. Proceso (fuente: `reconstruccion-web/05-agentes-y-skills.md`)

1. **Plan** (feature-planner) → **Implementación incremental** → **Verificación** (check + test + build) → **Revisión** → **Commit atómico**.
2. Toda decisión arquitectónica importante se registra en un ADR (`docs/adr/`).
3. No duplicar documentación existente en `reconstruccion-web/`.

---

## Chequeo pre-merge (obligatorio)

- [ ] `pnpm check` pasa
- [ ] `pnpm test` pasa
- [ ] `pnpm build` pasa
- [ ] No hay `@ts-ignore`/`eslint-disable` sin justificar en el diff
- [ ] No se eliminaron tests/assertions
- [ ] No hay secrets/PII en el diff
- [ ] Reglas de Firestore actualizadas si se añadieron colecciones/consultas
