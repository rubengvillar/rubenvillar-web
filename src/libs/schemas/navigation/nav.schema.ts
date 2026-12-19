import { z } from 'zod';

export const NavItemSchema = z.lazy(() => z.object({
  id: z.string(),
  label: z.string(),
  href: z.string(),
  icon: z.string().optional(),
  children: z.array(NavItemSchema).optional(),
  isExternal: z.boolean().default(false),
  requiredRole: z.enum(['admin', 'client']).optional(),
}));

export const NavigationSchema = z.object({
  items: z.array(NavItemSchema),
});

export type NavItem = z.infer<typeof NavItemSchema>;
export type Navigation = z.infer<typeof NavigationSchema>;
