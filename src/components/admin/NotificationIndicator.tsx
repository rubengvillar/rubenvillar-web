import React, { useState, useEffect } from 'react';
import { getNotifications } from '@/libs/services/messages';

export default function NotificationIndicator() {
  const [count, setCount] = useState(0);

  useEffect(() => {
    const checkNotifications = async () => {
      const notes = await getNotifications({ read: false });
      setCount(notes.length);
    };
    checkNotifications();
    const interval = setInterval(checkNotifications, 60000); // Polling cada minuto
    return () => clearInterval(interval);
  }, []);

  return (
    <div className="relative">
      <span className="text-sm">🔔</span>
      {count > 0 && (
        <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full h-4 w-4 flex items-center justify-center">
          {count}
        </span>
      )}
    </div>
  );
}
