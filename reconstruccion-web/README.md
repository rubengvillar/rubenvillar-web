# Dossier de datos para reconstruir la web

Este dossier reúne la documentación operativa y de dominio para reconstruir el portafolio desde cero y decidir, con evidencia, si se conserva el Firestore actual o se migra a otra instancia. Describe lo que aparece en el repositorio; **no afirma que esos documentos existan actualmente en producción**.

## Documentos

1. [Mapa de Firestore](./01-firestore.md): proyecto y base configurados, inventario de colecciones, consultas de lectura, reglas visibles e índices declarados.
2. [Contenido, landings y memoria web](./02-contenido-y-landings.md): contenido editorial, proyectos, productos, servicios, configuración del sitio, constructor de landings y audio simplificado.
3. [Reconstrucción y decisión de migración](./03-reconstruccion-y-migracion.md): inventario previo, alternativas de continuidad, relaciones, mapeos y criterios de aceptación.
4. [Datos en memoria y caché](./04-datos-memoria-y-cache.md): estado volátil, cachés SSR (`site_config`, métricas, redirecciones, bloques de sistema) y manejo de sesión.
5. [Agentes y Skills](./05-agentes-y-skills.md): estructura `.agents/`, definición de skills, agentes especializados y flujo de trabajo sin deuda técnica.
6. [Guía de estilos](./06-guia-de-estilos.md): tipografía, paleta HSL, tokens de diseño, componentes UI y accesibilidad en Tailwind CSS v4.
7. [Arquitectura del sistema](./07-arquitectura.md): runtime Cloudflare Workers, arquitectura de islas (Astro + React), middleware CSP/SEO y estrategia de datos.
8. [Dependencias](./08-dependencias.md): inventario de dependencias core, UI, backend, pagos, testing y herramientas de desarrollo.

## Hechos comprobados en el repositorio

- [firebase.json](../../firebase.json) declara Firestore `(default)` en `nam5`; [.firebaserc](../../.firebaserc) asigna el alias `default` al proyecto `rubenvillar-3c8b5`.
- [firestore.rules](../../firestore.rules) contiene reglas para varias colecciones y una regla final que restringe lo no declarado a administradores.
- [firestore.indexes.json](../../firestore.indexes.json) declara cinco índices compuestos.
- [firebase-data-structure.md](../../firebase-data-structure.md) es un inventario previo y parcial; no representa por sí solo todos los modelos que usa el código.
- La edición de Firestore, cantidad de documentos, contenido vigente, usuarios, credenciales, reglas desplegadas e índices desplegados **no se pueden deducir de los archivos locales**. Hay que verificarlos en el proyecto activo antes de tomar una decisión de migración.
- No se encontró una exportación completa de Firestore entre los archivos revisados. La ausencia de una exportación en el repositorio no demuestra que no exista un backup en Google Cloud.

## Advertencia sobre el estado local

El árbol de trabajo inspeccionado contiene cambios previos no relacionados con este dossier. Además, el estado local de infraestructura/código no es una prueba de que el servicio esté operativo:

- [src/firebase/server.ts](../../src/firebase/server.ts) contiene un stub temporal de Cloudflare que devuelve `null` para referencias Admin, aunque varias rutas y módulos esperan utilizarlas.
- [src/pages/index.astro](../../src/pages/index.astro) deja la carga de Home comentada y fija `landing = null`; la página redirige a `/404` en este snapshot.
- El UI del constructor invoca `/api/admin/landings`, pero no se encontró una implementación de esas rutas bajo `src/pages` en el árbol inspeccionado.
- Las páginas de `contacto` y `sobre-mi` hacen referencia a `landing_pages`, pero el import de `adminDb` aparece comentado en ambos archivos.

Por eso, las descripciones de arquitectura son un **inventario forense del código local**, no instrucciones para desplegarlo tal cual. Antes de reusar los flujos actuales habrá que resolver esas discrepancias y contrastar el entorno productivo.

## Cómo usar este dossier

1. Empezar por el mapa de colecciones y separar contenido público de datos transaccionales/privados.
2. Obtener una exportación íntegra y verificable del origen antes de cambiar reglas, IDs, documentos o proyecto.
3. Comparar el esquema real exportado con los contratos declarados aquí; Firestore no impone un esquema global.
4. Elegir entre conservar el proyecto/instancia o copiar a otro destino solamente después de comprobar edición, región, integraciones y permisos.
5. Reconstruir la aplicación con contratos explícitos, consultas con límites/paginación e invariantes de autorización; no reutilizar automáticamente permisos amplios del estado actual.

Los ejemplos de consulta de [01-firestore.md](./01-firestore.md) son de lectura. Para datos de clientes, pagos, pedidos, licencias, mensajes o credenciales, ejecutarlos únicamente con una identidad autorizada y sin copiar sus resultados a documentación, issues o logs públicos.
