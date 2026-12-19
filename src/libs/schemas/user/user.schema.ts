import { z } from 'zod';

export const UserRoleSchema = z.enum(['admin', 'client']);

export const UserSchema = z.object({
  uid: z.string(),
  email: z.string().email(),
  role: UserRoleSchema,
  name: z.string().optional(),
  photoURL: z.string().url().optional(),
  billingData: z.record(z.string(), z.any()).optional(),
  createdAt: z.date().optional(),
});

export type User = z.infer<typeof UserSchema>;
