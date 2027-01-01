# AGENTS.md — rubenvillar.online

## 1. Propósito y alcance

Este documento establece las reglas obligatorias de ingeniería, arquitectura, seguridad, calidad y coordinación para todos los agentes que trabajen en **rubenvillar.online**.

**Nota importante sobre comandos en PowerShell en Windows:**
- Usar siempre `;` como separador de comandos, nunca `&&`.
- Ejemplo correcto: `cd /path ; git status ; npm run build`
- Para cadenas con éxito, usar: `git add .; if ($?) { git commit -m "msg" }`

El objetivo es mantener, reconstruir, mejorar y ampliar el sitio web existente sin perder funcionalidades, información, integraciones ni comportamientos existentes.

Los agentes deben trabajar sobre el proyecto real, comprender su estado actual y fundamentar sus decisiones en el código, la documentación y la evidencia disponible.

### Objetivos principales

- Mejorar la arquitectura y modularidad del proyecto.
- Mejorar la interfaz y experiencia de usuario de todas las páginas.
- Mantener y mejorar el rendimiento.
- Garantizar seguridad en todas las capas.
- Mejorar el posicionamiento SEO y la calidad del contenido.
- Mantener las integraciones existentes y documentar sus responsabilidades.
- Automatizar validaciones, pruebas y despliegues mediante CI/CD.
- Reducir consultas, operaciones innecesarias y consumo de recursos.
- Evitar deuda técnica nueva.
- Mantener una documentación clara, verificable y actualizada.

Estas reglas se aplican a todo el repositorio y a cualquier agente, desarrollador o herramienta automatizada que lo modifique.

---

## 2. Filosofía de ingeniería

### 2.1. Simplicidad antes que complejidad

Se debe preferir la solución más sencilla que cumpla correctamente los requisitos.

- Evitar sobreingeniería.
- No crear abstracciones sin una necesidad demostrable.
- No introducir capas arquitectónicas innecesarias.
- No duplicar funcionalidades.
- No incorporar servicios externos por conveniencia.
- No convertir problemas pequeños en sistemas complejos.
- Reutilizar componentes y mecanismos existentes cuando sean adecuados.

La arquitectura debe facilitar el mantenimiento y la evolución del proyecto.

### 2.2. Modularidad

Se debe organizar el código por responsabilidades y dominios funcionales.

Preferir un monolito modular antes que microservicios, salvo que exista evidencia concreta que justifique otra arquitectura.

Cada módulo debe tener:

- Una responsabilidad claramente definida.
- Interfaces y dependencias comprensibles.
- Límites de acceso explícitos.
- Pruebas apropiadas.
- Documentación cuando su funcionamiento no resulte evidente.

Evitar dependencias circulares y acoplamiento innecesario.

### 2.3. Zero Known Technical Debt

El objetivo es no introducir deuda técnica conocida, evitable, injustificada o encubierta.

Esto significa:

- No dejar soluciones temporales sin documentar.
- No agregar código duplicado cuando existe una solución reutilizable.
- No ignorar errores o advertencias para conseguir un CI exitoso.
- No desactivar pruebas para permitir una integración.
- No introducir dependencias sin justificación.
- No ocultar problemas de seguridad, rendimiento o arquitectura.
- No dejar implementaciones incompletas presentadas como terminadas.

La deuda técnica heredada debe registrarse, priorizarse y gestionarse.

No se promete ausencia de defectos desconocidos; se exige transparencia sobre los problemas identificados.

---

## 3. Política de no invención

Esta es una de las reglas más importantes del proyecto.

Los agentes no deben inventar funcionalidades, reglas de negocio, datos, comportamientos, integraciones ni requisitos.

Antes de modificar una funcionalidad existente:

1. Inspeccionar su implementación actual.
2. Revisar los componentes relacionados.
3. Identificar sus dependencias.
4. Consultar la documentación disponible.
5. Comprobar si existen comportamientos implícitos.
6. Documentar lo que se ha podido