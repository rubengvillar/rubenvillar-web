import { z } from 'zod';

export const MessageSchema = z.object({
  id: z.string(),
  content: z.string(),
  authorId: z.string(),
  recipientId: z.string().optional(),
  relatedEntity: z.enum(['project', 'appointment', 'comment']).nullable().optional(),
  relatedId: z.string().optional(),
  read: z.boolean().default(false),
  createdAt: z.date(),
  type: z.enum(['system', 'direct', 'notification']),
});

export type Message = z.infer<typeof MessageSchema>;

export const NotificationSchema = z.object({
  id: z.string(),
  title: z.string(),
  message: z.string(),
  type: z.enum(['info', 'success', 'warning', 'error']),
  relatedEntity: z.enum(['project', 'appointment']).nullable().optional(),
  relatedId: z.string().optional(),
  read: z.boolean().default(false),
  createdAt: z.date(),
});

export type Notification = z.infer<typeof NotificationSchema>;
