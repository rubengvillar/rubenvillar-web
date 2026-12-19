# Ejemplo: Nueva Feature — Formulario de Contacto

## Fase 1: Recepción

> Usuario: "Quiero añadir un formulario de contacto a la web"

## Fase 2: Descubrimiento

**feature-planner:**
1. ¿Este formulario debe guardar los datos en **Firebase Firestore**, enviar un **email**, o ambas?
   - *Ej: "Si es Firebase, usaríamos firebase-admin en una API Route de Astro. Si es email, necesitaríamos un servicio como Resend o nodemailer."*

2. ¿Quieres validación con **Zod** antes de enviar los datos?
   - *Ej: "Podemos definir un schema con nombre, email y mensaje, y validar tanto en cliente como en servidor."*

3. ¿Prefieres un componente **React** (feedback en tiempo real) o un formulario **HTML estático de Astro** (más ligero, pero recarga)?
   - *Ej: "React permite mostrar errores sin recargar la página. Astro es más rápido en carga inicial."*

4. ¿Qué campos debería tener? ¿Nombre, email, asunto, mensaje?
   - *Ej: "Estructura típica: nombre (string), email (email), asunto (string opcional), mensaje (string)."*

5. ¿Quieres usar componentes del **design system** o construirlo desde cero con **Tailwind**?
   - *Ej: "El design system podría tener un `Input`, `Textarea` y `Button` ya preparados."*

6. ¿Necesitas protección contra **spam**? (CAPTCHA, rate limiting, honeypot)
   - *Ej: "Podemos añadir un campo oculto honeypot y rate limiting por IP en la API Route."*

## Fase 3: Propuesta

```
Skills: feature-planner, zod, typescript-advanced-types, vercel-react-best-practices, accessibility

Archivos:
  src/pages/contact.astro           ← Página del formulario
  src/components/contact/           ← Componentes React
    ContactForm.tsx                 ←   Formulario interactivo
    ContactFormSchema.ts            ←   Schema Zod
  src/pages/api/contact.ts          ← API Route para enviar
  src/types/contact.ts              ← Tipos compartidos

Plan:
  1. Definir schema Zod (ContactFormSchema.ts)
  2. Crear tipos inferidos (contact.ts)
  3. Crear API Route con validación Zod + rate limiting
  4. Crear componente ContactForm con React Hook Form
  5. Crear página contact.astro
  6. Añadir meta tags SEO
  7. Verificar accesibilidad del formulario
```

**Ejemplo de código (schema Zod):**
```typescript
import { z } from 'zod'

export const ContactFormSchema = z.object({
  name: z.string().min(2, 'Name must be at least 2 characters'),
  email: z.string().email('Invalid email address'),
  subject: z.string().optional(),
  message: z.string().min(10, 'Message must be at least 10 characters'),
  honeypot: z.string().max(0, 'Bot detected'), // campo oculto anti-spam
})

export type ContactFormData = z.infer<typeof ContactFormSchema>
```

## Fase 4: Consentimiento

> "¿Procedo con este plan? Constaría de 7 pasos, usando Astro + React + Zod + Firebase."

## Fase 5: Ejecución

(Carga skills: `skill("feature-planner")`, `skill("zod")`, `skill("typescript-advanced-types")`, etc. e implementa)
