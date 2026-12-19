import { z } from 'zod';

export interface NavItem {
  id: string;
  label: string;
  href: string;
  icon?: string;
  children?: NavItem[];
  isExternal?: boolean;
  requiredRole?: 'admin' | 'client';
}

export const NavItemSchema: z.ZodLazy<z.ZodType<NavItem>> = z.lazy(() => z.object({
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

export type Navigation = z.infer<typeof NavigationSchema>;
