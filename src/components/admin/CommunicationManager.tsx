import { useState } from 'react';
import { ReactButton as Button } from '@rubenvillar/design-system-astro';
import { markMessageAsRead, markNotificationAsRead } from '@/libs/services/messages';

interface MessageItem {
  id: string;
  content: string;
  read: boolean;
}

interface NotificationItem {
  id: string;
  message: string;
  read: boolean;
}

interface Props {
  initialMessages: MessageItem[];
  initialNotifications: NotificationItem[];
}

export default function CommunicationManager({ initialMessages, initialNotifications }: Props) {
  const [messages, setMessages] = useState<MessageItem[]>(initialMessages);
  const [notifications, setNotifications] = useState<NotificationItem[]>(initialNotifications);
  const [loadingId, setLoadingId] = useState<string | null>(null);

  const handleMarkAsRead = async (id: string, isMessage: boolean) => {
    setLoadingId(id);
    try {
      if (isMessage) {
        await markMessageAsRead(id);
        setMessages((prev) => prev.map((m) => (m.id === id ? { ...m, read: true } : m)));
      } else {
        await markNotificationAsRead(id);
        setNotifications((prev) => prev.map((n) => (n.id === id ? { ...n, read: true } : n)));
      }
    } catch (error) {
      console.error('Error al marcar como leído:', error);
    } finally {
      setLoadingId(null);
    }
  };

  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
      <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm">
        <div className="p-6 border-b border-border">
          <h2 className="text-lg font-semibold leading-none tracking-tight">Mensajes</h2>
        </div>
        <div className="p-6">
          {messages.length === 0 ? (
            <p className="text-sm text-muted-foreground italic">No hay mensajes registrados.</p>
          ) : (
            <ul className="divide-y divide-border">
              {messages.map((m) => (
                <li key={m.id} className="py-3 flex items-center justify-between gap-4">
                  <span className={`text-sm ${m.read ? 'text-muted-foreground' : 'text-foreground font-medium'}`}>
                    {m.content}
                  </span>
                  {!m.read && (
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={loadingId === m.id}
                      onClick={() => handleMarkAsRead(m.id, true)}
                    >
                      {loadingId === m.id ? '...' : 'Leído'}
                    </Button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>

      <div className="rounded-xl border border-border bg-card text-card-foreground shadow-sm">
        <div className="p-6 border-b border-border">
          <h2 className="text-lg font-semibold leading-none tracking-tight">Notificaciones</h2>
        </div>
        <div className="p-6">
          {notifications.length === 0 ? (
            <p className="text-sm text-muted-foreground italic">No hay notificaciones pendientes.</p>
          ) : (
            <ul className="divide-y divide-border">
              {notifications.map((n) => (
                <li key={n.id} className="py-3 flex items-center justify-between gap-4">
                  <span className={`text-sm ${n.read ? 'text-muted-foreground' : 'text-foreground font-medium'}`}>
                    {n.message}
                  </span>
                  {!n.read && (
                    <Button
                      size="sm"
                      variant="outline"
                      disabled={loadingId === n.id}
                      onClick={() => handleMarkAsRead(n.id, false)}
                    >
                      {loadingId === n.id ? '...' : 'Leído'}
                    </Button>
                  )}
                </li>
              ))}
            </ul>
          )}
        </div>
      </div>
    </div>
  );
}
