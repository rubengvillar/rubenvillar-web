# Fase 1 — Nueva arquitectura modular (COMPLETADA)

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