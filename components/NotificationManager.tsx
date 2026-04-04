"use client";
import { useEffect, useState } from 'react';

export default function NotificationManager() {
  const [permission, setPermission] = useState<NotificationPermission>('default');

  useEffect(() => {
    if ('Notification' in window) {
      setPermission(Notification.permission);
      
      if (Notification.permission === 'default') {
        Notification.requestPermission().then(setPermission);
      }
    }

    // Register Service Worker for Push
    if ('serviceWorker' in navigator) {
      navigator.serviceWorker.register('/sw.js').then(
        (registration) => {
          console.log('SW registered:', registration);
        },
        (err) => {
          console.error('SW failed:', err);
        }
      );
    }

    // Local Notification Scheduler (Offline Reminders)
    const scheduleReminders = () => {
      const schedule = [
        { title: 'Study Session', body: 'Time to dive into your next module.', delay: 45 * 60 * 1000 },
        { title: 'Take a Break', body: 'Refresh your mind with a 5-minute walk.', delay: 90 * 60 * 1000 },
        { title: 'Daily Mission', body: 'Complete your tasks for today.', delay: 24 * 60 * 60 * 1000 }
      ];

      schedule.forEach(item => {
        setTimeout(() => {
          if (Notification.permission === 'granted') {
            new Notification(item.title, { body: item.body });
          }
        }, item.delay);
      });
    };

    scheduleReminders();
  }, []);

  return null; // Side-effect component
}
