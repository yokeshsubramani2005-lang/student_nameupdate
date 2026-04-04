self.addEventListener('push', function(event) {
  const data = event.data?.json() || { title: 'Tactical Reminder', body: 'Sync your mission status now.' };
  
  const options = {
    body: data.body,
    icon: '/bolt.png', // Assuming a logo exists
    badge: '/bolt.png',
    data: data.url || '/dashboard',
    vibrate: [100, 50, 100],
    actions: [
      { action: 'open', title: 'Open Portal' }
    ]
  };

  event.waitUntil(
    self.registration.showNotification(data.title, options)
  );
});

self.addEventListener('notificationclick', function(event) {
  event.notification.close();
  event.waitUntil(
    clients.openWindow(event.notification.data)
  );
});

// Periodic Sync for Local Reminders (if supported)
self.addEventListener('periodicsync', (event) => {
  if (event.tag === 'stress-check') {
    event.waitUntil(showLocalReminder('Well-being Check', 'Time for your 30-minute stress assessment.'));
  }
});

function showLocalReminder(title, body) {
  return self.registration.showNotification(title, {
    body: body,
    icon: '/bolt.png',
    tag: 'periodic-reminder'
  });
}
