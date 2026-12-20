# Fases esenciales — Firebase Authentication y Google

**Proyecto:** Reconstrucción de rubenvillar.online  
**Estado:** Aprobado para incorporación al plan de desarrollo  
**Prioridad:** Crítica  
**Dependencia:** Panel administrativo, APIs protegidas y operaciones de escritura.

---

## 1. Objetivo

Incorporar Firebase Authentication como sistema oficial de autenticación de la aplicación, utilizando Google como proveedor de inicio de sesión.

La autenticación y autorización deben formar parte de los cimientos técnicos del proyecto, no ser funcionalidades añadidas posteriormente.

La implementación debe aprovechar los recursos existentes de Firebase siempre que sean adecuados, evitando duplicaciones, proveedores innecesarios y complejidad arquitectónica.

### Decisiones confirmadas

- Firebase Authentication será el sistema de autenticación oficial.
- Google será el proveedor de inicio de sesión.
- El acceso administrativo estará limitado inicialmente a un único administrador autorizado.
- No se implementará registro público.
- No se implementarán equipos, invitaciones, múltiples roles ni administración multiusuario.
- La autorización se verificará en el servidor.
- Los servicios Firebase existentes deberán inspeccionarse antes de modificarse.
- No se creará otro proyecto Firebase si el existente es adecuado.
- La arquitectura deberá permitir una ampliación futura sin implementar anticipadamente funcionalidades innecesarias.

## 2. Principios de implementación

1. **Identidad y autorización separadas:** Firebase Authentication verifica quién es el usuario; la aplicación determina qué puede hacer.
2. **Seguridad server-side:** ninguna operación administrativa dependerá exclusivamente de verificaciones realizadas en el navegador.
3. **Default deny:** todo acceso no autorizado será denegado por defecto.
4. **Reutilización:** aprovechar la configuración, SDK y servicios Firebase existentes cuando sea técnicamente correcto.
5. **Mínima complejidad:** implementar únicamente lo necesario para el escenario de administrador único.
6. **Protección de secretos:** nunca exponer credenciales administrativas, claves privadas o tokens sensibles.
7. **Compatibilidad:** respetar la arquitectura real de Astro y el entorno de despliegue en Cloudflare.
8. **Verificación:** no considerar terminada ninguna fase sin pruebas funcionales y de seguridad.

---

# 3. Fases adicionales y obligatorias

## Fase A — Reconocimiento y preparación de Firebase Authentication

**Prioridad:** Crítica  
**Objetivo:** determinar el estado actual de Firebase y preparar la integración sin alterar innecesariamente la infraestructura.

### Actividades

- Inspeccionar el proyecto Firebase actualmente conectado.
- Verificar si Firebase Authentication está habilitado.
- Revisar la configuración de proveedores de autenticación.
- Comprobar si Google está habilitado como proveedor.
- Inspeccionar los SDK y dependencias existentes.
- Revisar la inicialización de Firebase en el frontend y backend.
- Identificar las variables de entorno utilizadas.
- Verificar los dominios autorizados.
- Inspeccionar la configuración de sesiones y persistencia existente.
- Determinar cómo se validará la identidad en el servidor.
- Identificar las particularidades de Astro y Cloudflare que afecten a la autenticación.

### Restricciones

- No crear otro proyecto Firebase.
- No reemplazar configuraciones existentes sin justificación.
- No eliminar usuarios.
- No modificar datos de producción.
- No instalar dependencias nuevas sin aprobación.
- No habilitar servicios de pago o infraestructura adicional sin autorización.

### Entregables

- Diagnóstico de Firebase Authentication.
- Inventario de configuración existente.
- Identificación de modificaciones necesarias.
- Documento de arquitectura de autenticación.

### Criterios de aceptación

- Se conoce el estado real de Firebase Authentication.
- Se conoce el estado del proveedor Google.
- Se identifica el mecanismo de validación server-side.
- Se documentan las configuraciones necesarias.
- No se han producido cambios destructivos.

---

## Fase B — Integración de Firebase Authentication con Google

**Prioridad:** Crítica  
**Objetivo:** implementar el inicio y cierre de sesión mediante Google.

### Actividades

#### B.1. Inicialización

- Reutilizar la instancia Firebase existente.
- Evitar inicializaciones duplicadas.
- Separar la configuración del cliente y del servidor.
- Gestionar correctamente las variables de entorno.
- Verificar la compatibilidad con el runtime de Cloudflare.

#### B.2. Inicio de sesión

- Implementar autenticación mediante Google.
- Utilizar los mecanismos oficiales de Firebase Authentication.
- Gestionar correctamente el resultado de autenticación.
- Controlar cancelaciones y errores.
- Mostrar estados de carga.
- Evitar solicitudes duplicadas.
- No almacenar credenciales sensibles en almacenamiento accesible desde JavaScript.

#### B.3. Cierre de sesión

- Implementar logout.
- Invalidar la sesión de aplicación.
- Limpiar los estados de autenticación locales.
- Impedir que una sesión cerrada continúe accediendo a recursos protegidos.
- Gestionar correctamente los errores del proceso.

#### B.4. Estado de autenticación

- Detectar usuarios autenticados.
- Detectar usuarios no autenticados.
- Gestionar sesiones expiradas.
- Gestionar cambios en el estado de autenticación.
- Evitar mostrar contenido administrativo mientras se verifica la sesión.
- Mantener coherencia entre el estado del cliente y el servidor.

#### B.5. Persistencia y sesión

Evaluar el mecanismo adecuado según el entorno de despliegue.

Si se utiliza autenticación basada en cookies de sesión:

- Cookies `HttpOnly`.
- Cookies `Secure` en producción.
- Política `SameSite` adecuada.
- Protección CSRF cuando corresponda.
- Expiración y revocación de sesiones.
- Validación server-side en cada operación protegida.

Si se utiliza otro mecanismo, deberá documentarse y justificarse su seguridad.

### Entregables

- Inicio de sesión con Google funcional.
- Cierre de sesión funcional.
- Gestión de estados de autenticación.
- Manejo de errores.
- Integración con la arquitectura existente.

### Criterios de aceptación

- El usuario puede autenticarse mediante Google.
- El usuario puede cerrar su sesión.
- Los estados de autenticación son coherentes.
- No se exponen credenciales sensibles.
- La autenticación funciona en el entorno real de despliegue.

---

## Fase C — Autorización administrativa

**Prioridad:** Crítica  
**Objetivo:** garantizar que solamente el administrador autorizado pueda acceder al panel y ejecutar operaciones administrativas.

### C.1. Administrador autorizado

- Definir el administrador autorizado mediante configuración segura.
- Utilizar un identificador estable de Firebase, preferentemente UID.
- No depender exclusivamente del correo electrónico enviado por el cliente.
- Verificar la identidad y autorización en el servidor.
- Evitar que usuarios autenticados puedan adquirir permisos por modificar datos del navegador.

### C.2. Control de acceso

Proteger:

- Panel administrativo.
- Rutas privadas.
- APIs administrativas.
- Operaciones de escritura.
- Gestión de contenido.
- Constructor web.
- Gestión SEO.
- Configuración del sitio.
- Operaciones sobre datos y archivos.

### C.3. Política de autorización

Implementar una política simple:

- Administrador autorizado: acceso permitido según la operación.
- Usuario autenticado no autorizado: acceso denegado.
- Usuario sin sesión: acceso denegado a recursos privados.
- Sesión expirada o inválida: acceso denegado.

No implementar roles múltiples ni sistemas de permisos complejos en esta etapa.

### C.4. Firebase Custom Claims

Evaluar el uso de Custom Claims solamente si aporta una ventaja real.

Si se utilizan:

- Asignarlas exclusivamente mediante un entorno confiable de servidor.
- No permitir que el cliente las modifique.
- Verificar los tokens en el servidor.
- Gestionar la actualización de tokens después de modificar claims.
- Evitar depender exclusivamente de claims obsoletas para operaciones sensibles.

La autorización deberá tener una fuente de verdad claramente definida.

### Entregables

- Política de autorización administrativa.
- Middleware o mecanismo equivalente de protección server-side.
- Protección de APIs y rutas.
- Configuración segura del administrador autorizado.

### Criterios de aceptación

- Solo el administrador autorizado accede al panel.
- Un usuario autenticado sin autorización no puede acceder.
- Las APIs rechazan solicitudes no autorizadas.
- La manipulación del cliente no permite elevar privilegios.
- No existen endpoints administrativos públicos sin protección.

---

## Fase D — Seguridad de Firebase

**Prioridad:** Crítica  
**Objetivo:** proteger los datos y servicios utilizados por la aplicación.

### D.1. Firestore Security Rules

- Inspeccionar las reglas actuales.
- Aplicar acceso denegado por defecto.
- Restringir lectura y escritura según las necesidades reales.
- Evitar permisos generales innecesarios.
- Validar tipos y estructura de los datos.
- Evitar confiar en identificadores o permisos enviados por el cliente.
- Restringir operaciones administrativas.

### D.2. Firebase Storage

Si el proyecto utiliza Firebase Storage:

- Inspeccionar las reglas actuales.
- Proteger archivos privados.
- Restringir escrituras.
- Validar rutas, tipos y tamaños de archivos.
- Evitar sobrescrituras no autorizadas.
- Comprobar los permisos de lectura y descarga.

### D.3. SDK administrativos

Si se utiliza Firebase Admin SDK:

- Mantenerlo exclusivamente en el servidor.
- Proteger sus credenciales.
- Implementar autorización explícita en cada operación.
- No asumir que Firestore Security Rules protegen las operaciones realizadas mediante SDK administrativo.
- Proteger las credenciales mediante mecanismos seguros del entorno de ejecución.
- No incluir claves privadas en el frontend ni en el repositorio.

### D.4. Firebase App Check

Evaluar App Check según los servicios utilizados y su compatibilidad.

No incorporarlo automáticamente si no existe una necesidad demostrada.

Si se incorpora:

- Configurar el proveedor adecuado.
- Verificar los tokens en los servicios compatibles.
- Evaluar primero el impacto en desarrollo y producción.
- Evitar bloquear usuarios legítimos por una configuración incorrecta.

### D.5. Separación de entornos

Mantener separados:

- Desarrollo.
- Pruebas.
- Producción.

Evitar utilizar datos reales de producción en pruebas automatizadas.

### Entregables

- Reglas de Firestore revisadas.
- Reglas de Storage revisadas, si corresponde.
- Configuración segura del acceso administrativo.
- Política de protección de credenciales.
- Documentación de seguridad Firebase.

### Criterios de aceptación

- Los datos privados no son accesibles públicamente.
- Las operaciones de escritura están protegidas.
- Las reglas se validan mediante pruebas.
- No se exponen credenciales administrativas.
- Las operaciones del SDK administrativo incluyen autorización server-side.

---

## Fase E — Integración con Astro y Cloudflare

**Prioridad:** Crítica  
**Objetivo:** garantizar que la autenticación funcione correctamente con la arquitectura y el despliegue reales.

### Actividades

- Inspeccionar si Astro utiliza generación estática, SSR o una combinación.
- Verificar el adaptador y runtime de Cloudflare.
- Determinar cómo se validan las sesiones en las rutas del servidor.
- Implementar protección de endpoints.
- Verificar el comportamiento de cookies y cabeceras.
- Configurar los dominios autorizados en Firebase.
- Verificar URLs de callback y flujos de autenticación cuando correspondan.
- Comprobar las políticas CORS necesarias.
- Evitar exponer endpoints administrativos mediante rutas estáticas.
- Verificar que los previews de `developer` no comprometan la producción.
- Separar las configuraciones de Firebase para desarrollo y producción.

### Restricciones

No asumir que una solución diseñada para Node.js funciona automáticamente en Cloudflare Workers.

No agregar servicios adicionales para resolver problemas que puedan solucionarse con la infraestructura existente.

### Entregables

- Integración funcional con Astro.
- Integración compatible con Cloudflare.
- Configuración de entornos.
- Documentación de despliegue y autenticación.

### Criterios de aceptación

- La autenticación funciona en desarrollo.
- La autenticación funciona en el entorno de preview.
- La autenticación funciona en producción.
- Las rutas administrativas están protegidas en el servidor.
- No existen diferencias inseguras entre los entornos.

---

## Fase F — Testing y validación integral

**Prioridad:** Crítica  
**Objetivo:** verificar la seguridad y fiabilidad del sistema de autenticación y autorización.

### F.1. Pruebas funcionales

- Inicio de sesión con Google.
- Cierre de sesión.
- Persistencia de sesión.
- Expiración de sesión.
- Renovación de credenciales cuando corresponda.
- Gestión de errores.
- Usuario autenticado.
- Usuario no autenticado.
- Usuario autenticado sin permisos administrativos.

### F.2. Pruebas de seguridad

- Acceso directo a rutas administrativas sin sesión.
- Acceso directo con sesión expirada.
- Acceso con usuario no autorizado.
- Solicitudes directas a APIs administrativas.
- Manipulación de datos del cliente.
- Manipulación de identificadores.
- Intentos de modificar permisos.
- Acceso a documentos privados.
- Escrituras no autorizadas en Firestore.
- Acceso no autorizado a Storage.
- Revocación de sesiones cuando corresponda.

### F.3. Pruebas de integración

- Firebase Authentication.
- Google.
- Astro.
- Cloudflare.
- Firestore.
- Storage, si corresponde.
- Middleware de autorización.
- APIs administrativas.

### F.4. Automatización

Incorporar las pruebas al sistema CI existente.

No instalar un nuevo test runner sin aprobación.

No utilizar datos de producción en pruebas.

Los controles obligatorios no podrán considerarse aprobados si están pendientes, omitidos, cancelados o no ejecutados.

### Entregables

- Suite de pruebas.
- Evidencias de ejecución.
- Informe de seguridad.
- Registro de problemas encontrados y corregidos.

### Criterios de aceptación

- Todas las pruebas obligatorias pasan.
- No existen accesos administrativos no autorizados.
- Las reglas Firebase están verificadas.
- Los flujos críticos funcionan en los entornos requeridos.
- CI valida las modificaciones de autenticación.

---

# 4. Arquitectura objetivo

```text
                    USUARIO
                       |
                       v
                 APLICACIÓN WEB
                       |
                       v
            FIREBASE AUTHENTICATION
                       |
                       v
                  GOOGLE LOGIN
                       |
                       v
              IDENTIDAD VERIFICADA
                       |
                       v
             VALIDACIÓN SERVER-SIDE
                       |
                       v
             AUTORIZACIÓN ADMINISTRATIVA
                       |
                 +-----+-----+
                 |           |
                 v           v
           AUTORIZADO    NO AUTORIZADO
                 |           |
                 v           v
          PANEL ADMIN    ACCESO DENEGADO
                 |
                 v
           APIs PROTEGIDAS
                 |
                 v
          SERVICIOS FIREBASE
            /          \
           v            v
       FIRESTORE     STORAGE
```

### Responsabilidades

| Componente | Responsabilidad |
|---|---|
| Google | Proveedor de identidad. |
| Firebase Authentication | Autenticación y gestión de identidad. |
| Servidor | Verificación de identidad y autorización. |
| Política administrativa | Determinar quién puede administrar. |
| Firestore Rules | Proteger las operaciones realizadas desde clientes compatibles. |
| Storage Rules | Proteger archivos. |
| Cloudflare | Ejecutar y desplegar la aplicación según la arquitectura elegida. |

**Regla fundamental:** estar autenticado no significa estar autorizado.

---

# 5. Documentación técnica obligatoria

Crear los siguientes documentos, adaptando sus ubicaciones a la estructura real del repositorio:

```text
docs/
├── architecture/
│   └── firebase-authentication.md
│
├── security/
│   ├── authentication-security.md
│   ├── authorization-policy.md
│   └── firebase-security-rules.md
│
└── testing/
    └── authentication-tests.md
```

### Contenido esperado

**`docs/architecture/firebase-authentication.md`**
- Arquitectura de autenticación.
- Integración con Google.
- Inicialización Firebase.
- Gestión de sesiones.
- Integración con Astro y Cloudflare.
- Variables de entorno.
- Flujos de autenticación.

**`docs/security/authentication-security.md`**
- Protección de sesiones.
- Validación de tokens.
- Cookies.
- CSRF cuando corresponda.
- Expiración y revocación.
- Protección de credenciales.

**`docs/security/authorization-policy.md`**
- Identidad del administrador.
- Política de acceso.
- Autorización server-side.
- Rutas y APIs protegidas.
- Comportamiento ante accesos no autorizados.

**`docs/security/firebase-security-rules.md`**
- Firestore Security Rules.
- Storage Rules.
- SDK administrativo.
- Protección de datos.
- Validación de permisos.

**`docs/testing/authentication-tests.md`**
- Pruebas funcionales.
- Pruebas de seguridad.
- Pruebas de integración.
- Casos negativos.
- Validación en CI.

---

# 6. Integración con el plan maestro

Estas fases se incorporan como etapas obligatorias y previas al desarrollo de funcionalidades administrativas.

El orden actualizado será:

| Orden | Fase | Prioridad |
|---|---|---|
| 0 | Preparación y reconocimiento | Crítica |
| 1 | Diagnóstico técnico | Crítica |
| 2 | Diseño de arquitectura | Crítica |
| 3 | Base técnica y calidad | Alta |
| 4 | Firebase Authentication con Google | Crítica |
| 5 | Autorización administrativa | Crítica |
| 6 | Seguridad de Firebase | Crítica |
| 7 | Integración Astro y Cloudflare | Crítica |
| 8 | Testing de autenticación y seguridad | Crítica |
| 9 | Administración y constructor web | Alta |
| 10 | Sistema centralizado de SEO | Alta |
| 11 | Reconstrucción visual y funcional | Alta |
| 12 | Integraciones restantes | Alta |
| 13 | SEO integral | Alta |
| 14 | Seguridad y rendimiento global | Crítica |
| 15 | Testing integral | Crítica |
| 16 | CI/CD y publicación | Crítica |
| 17 | Entrega y mantenimiento | Alta |

Las fases 4 a 8 son dependencias obligatorias del panel administrativo y de cualquier operación que modifique datos.

Las fases pueden ejecutarse parcialmente en paralelo cuando no exista una dependencia técnica, pero no se podrá habilitar funcionalidad administrativa sin superar los controles de autenticación, autorización y seguridad.

---

# 7. Reglas para los agentes de desarrollo

Todos los agentes deberán cumplir las siguientes reglas:

1. Utilizar Firebase Authentication con Google como sistema oficial.
2. No implementar autenticación paralela.
3. No implementar registro público.
4. No crear roles múltiples ni permisos complejos innecesarios.
5. No confiar en verificaciones realizadas exclusivamente en el cliente.
6. No permitir que un usuario se convierta en administrador modificando datos del navegador.
7. No exponer credenciales privadas.
8. No modificar usuarios ni datos de producción sin aprobación.
9. No instalar dependencias nuevas sin aprobación.
10. No reemplazar servicios Firebase existentes sin justificarlo.
11. Documentar las decisiones técnicas relevantes.
12. Incorporar pruebas de seguridad y regresión.
13. No desactivar controles para conseguir que CI pase.
14. Mantener el flujo Git establecido: desarrollo e integración en `developer`; producción en `main`.
15. No habilitar cambios en producción sin los controles CI requeridos.

---

# 8. Definición de terminado

La integración se considerará terminada únicamente cuando:

- Firebase Authentication esté integrado.
- Google funcione como proveedor de inicio de sesión.
- El inicio y cierre de sesión funcionen.
- La sesión se gestione de forma segura.
- El administrador autorizado pueda acceder.
- Los usuarios no autorizados sean rechazados.
- Las rutas y APIs administrativas estén protegidas server-side.
- Firestore y Storage tengan reglas verificadas cuando se utilicen.
- Las credenciales estén protegidas.
- La integración sea compatible con Astro y Cloudflare.
- Las pruebas funcionales y de seguridad pasen.
- CI ejecute los controles correspondientes.
- Toda la implementación esté documentada.

**No se considerará terminada la autenticación por el simple hecho de que el botón de Google Login funcione. La autorización, la protección de datos y la validación server-side son partes inseparables de esta implementación.**

---

# 9. Principio final

Firebase Authentication con Google será una parte fundamental de la arquitectura del proyecto.

La prioridad es construir una autenticación sencilla, segura, mantenible y compatible con la infraestructura existente, sin sobreingeniería ni duplicación de servicios.

La aplicación tendrá inicialmente un único administrador autorizado. Cualquier ampliación futura del modelo de usuarios deberá responder a una necesidad real y requerirá una decisión explícita antes de implementarse.