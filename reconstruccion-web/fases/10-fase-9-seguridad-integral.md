# Fase 9 — Seguridad integral

## 11. FASE 9 — Seguridad integral

Esta fase se centra en blindar la aplicación frente a amenazas externas, asegurar la privacidad de los datos y garantizar un acceso controlado a la administración, aplicando el principio de "defensa en profundidad" tanto en el código como en la configuración de la infraestructura (Firebase/Cloudflare).

### 11.1 Gestión de Autenticación y Autorización (IAM)
Refuerzo de la seguridad en el acceso y los permisos de usuario.
- [ ] **Auditoría de Roles (RBAC):**
    - [ ] Revisión exhaustiva de los claims personalizados en Firebase Auth (`role: admin`, `role: client`, etc.).
    - [ ] Asegurar que el middleware de Astro (`src/middleware.ts`) valide correctamente estos claims antes de servir rutas protegidas.
- [ ] **Endurecimiento de Sesiones:**
    - [ ] Implementar la invalidación remota de sesiones (por ejemplo, al cambiar la contraseña o revocar acceso).
    - [ ] Configurar tiempos de expiración estrictos para cookies/tokens de sesión.
- [ ] **MFA (Multi-Factor Authentication):**
    - [ ] Evaluar y preparar la infraestructura para implementar MFA (TOTP/SMS) para roles de `admin`.

### 11.2 Endurecimiento de Firestore (Security Rules)
Blindaje del acceso a los datos.
- [ ] **Revisión de Seguridad (Auditoría):**
    - [ ] Aplicar una auditoría de impacto sobre `firestore.rules`.
    - [ ] Asegurar que no existan colecciones con acceso `allow read, write: if true`.
    - [ ] Optimizar las funciones auxiliares (`isSignedIn`, `isAdmin`, `isOwner`) para mejorar la legibilidad y rendimiento.
- [ ] **Validación Estricta de Datos:**
    - [ ] Reforzar la validación de esquemas en las reglas (tipo, formato, límites de tamaño) para cada colección (`comments`, `orders`, `projects`, etc.).
- [ ] **Protección contra Fugas:**
    - [ ] Verificar que ninguna consulta desde el cliente pueda exponer datos sensibles de otros usuarios o configuraciones internas del sistema.

### 11.3 Blindaje de la Capa Web y Backend (Cloudflare/Astro)
Protección contra ataques comunes en la web.
- [ ] **Cabeceras de Seguridad (CSP, HSTS, etc.):**
    - [ ] Configurar `Content-Security-Policy` estricto en el servidor para prevenir XSS, limitando las fuentes de scripts, estilos y media a dominios confiables (ej. Cloudinary, Firebase).
    - [ ] Implementar `Strict-Transport-Security` (HSTS) para forzar HTTPS.
    - [ ] Configurar `X-Content-Type-Options: nosniff`, `X-Frame-Options: DENY`, `Referrer-Policy: strict-origin-when-cross-origin`.
- [ ] **Protección contra Ataques (WAF/Edge):**
    - [ ] Configurar reglas de WAF en Cloudflare para bloquear tráfico malicioso conocido (SQLi, XSS, bots).
    - [ ] Implementar Rate Limiting avanzado para endpoints críticos (`/api/login`, `/api/comments`, etc.) para prevenir DoS y ataques de fuerza bruta.
- [ ] **Validación de Entradas (Backend):**
    - [ ] Implementar validación de Zod en todos los endpoints `/api/*` y en las acciones del servidor de Astro.
    - [ ] Sanitizar rigurosamente cualquier entrada de usuario antes de persistirla en Firestore.

### 11.4 Gestión de Secretos, Logs y Cumplimiento
Garantizar la integridad y privacidad.
- [ ] **Gestión de Secretos:**
    - [ ] Asegurar que ningún secreto (API Keys, Service Account JSONs) esté en el código, `.env` versionados o logs.
    - [ ] Utilizar exclusivamente *Cloudflare Secrets* para variables de entorno sensibles en producción.
- [ ] **Auditoría de Logs:**
    - [ ] Implementar un sistema de logging centralizado (que no exponga PII) para acciones críticas (ej. intentos de inicio de sesión fallidos, cambios de permisos).
    - [ ] Configurar alertas automáticas ante comportamientos anómalos detectados en los logs.
- [ ] **Privacidad (GDPR/Compliance):**
    - [ ] Asegurar que los componentes de consentimiento de cookies y gestión de datos del usuario sean accesibles y funcionales.
    - [ ] Implementar procedimientos de borrado de datos (derecho al olvido) siguiendo las políticas de seguridad.
