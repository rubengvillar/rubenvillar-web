import { z } from 'zod';

export interface Message {
  id: string;
  content: string;
  authorId: string;
  recipientId?: string; // null para notificaciones del sistema
  relatedEntity?: 'project' | 'appointment' | 'comment' | null;
  relatedId?: string;
  read: boolean;
  createdAt: Date;
  type: 'system' | 'direct' | 'notification';
}

export const MessageSchema = z.object({
  id: z.string(),
  content: z.string(),
  authorId: z.string(),
  recipientId: z.string().optional(),
  relatedEntity: z.enum(['project', 'appointment', 'comment', null]).optional(),
  relatedId: z.string().optional(),
  read: z.boolean().default(false),
  createdAt: z.date(),
  type: z.enum(['system', 'direct', 'notification']),
});

export type Message = z.infer<typeof MessageSchema>;

export interface Notification {
  id: string;
  title: string;
  message: string;
  type: 'info' | 'success' | 'warning' | 'error';
  relatedEntity?: 'project' | 'appointment' | null;
  relatedId?: string;
  read: boolean;
  createdAt: Date;
}

export const NotificationSchema = z.object({
  id: z.string(),
  title: z.string(),
  message: z.string(),
  type: z.enum(['info', 'success', 'warning', 'error']),
  relatedEntity: z.enum(['project', 'appointment', null]).optional(),
  relatedId: z.string().optional(),
  read: z.boolean().default(false),
  createdAt: z.date(),
});

export type Notification = z.infer<typeof NotificationSchema>;
