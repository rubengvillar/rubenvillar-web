# Plan de Construcción de Bloques - Constructor Web

Este documento define la estrategia para la creación, registro y despliegue de los bloques del constructor web para `rubenvillar.online`.

## 1. Requisitos Fundamentales
*   **Base Común:** Todos los bloques deben extender un `BaseBlockSchema` que incluya:
    *   `id`: `z.string().optional()`
    *   `tailwindClasses`: `z.string().optional()` (se aplicará al contenedor principal del bloque).
*   **Reutilización:** Los bloques deben ser independientes del contexto (Landings, Blog, Servicios, Productos).
*   **Restricción de Formularios:** Los bloques de inputs solo deben ser renderizados dentro de un bloque `FormContainer`.
*   **Integración:** Los mensajes deben persistirse en Firestore y enviarse al webhook de Discord configurado.

## 2. Fases de Implementación

| Fase | Título | Descripción |
| :--- | :--- | :--- |
| **0** | **Base y Esquema Común** | Definición del `BaseBlockSchema` y utilidades de renderizado. |
| **1** | **Bloques de Layout** | Implementación de `Container`, `Row`, `Column`. |
| **2** | **Bloques de Contenido** | Implementación de `Title`, `Text`, `Image`, `Button`, `List`. |
| **3** | **Bloques de Formulario** | Lógica de `FormContainer` y sus hijos (inputs restringidos). |
| **4** | **Backend y Comunicaciones** | Servicios para Firestore y Webhook de Discord. |
| **5** | **Admin y VisualPreview** | Integración en `VisualPreview.tsx` y administración. |
