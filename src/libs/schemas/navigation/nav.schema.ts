import { z } from 'zod';

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon?: string;
  children?: NavItem[];
  isExternal?: boolean;
  requiredRole?: 'admin' | 'client';
  variant?: 'link' | 'primary' | 'secondary' | 'outline' | 'ghost';
}

export const NavItemSchema: z.ZodLazy<z.ZodType<NavItem>> = z.lazy(() => z.object({
  id: z.string(),
  label: z.string(),
  href: z.string(),
  icon: z.string().optional(),
  children: z.array(NavItemSchema).optional(),
  isExternal: z.boolean().default(false),
  requiredRole: z.enum(['admin', 'client']).optional(),
  variant: z.enum(['link', 'primary', 'secondary', 'outline', 'ghost']).default('link'),
}));

export const NavigationSchema = z.object({
  items: z.array(NavItemSchema),
});

export type Navigation = z.infer<typeof NavigationSchema>;

export const DEFAULT_NAVIGATION: Navigation = {
  items: [
    { id: '1', label: 'Servicios', href: '/servicios' },
    { id: '2', label: 'Proyectos', href: '/proyectos' },
    { id: '3', label: 'Blog', href: '/blog' },
    { id: '4', label: 'Sobre mí', href: '/sobre-mi' },
    { id: '5', label: 'Contacto', href: '/contacto' }
  ]
};
