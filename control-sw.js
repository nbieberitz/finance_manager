// Shows a notification when the Cloud Function reports a new edit.
self.addEventListener('push', e => {
  const data = e.data?.json().data || {};
  e.waitUntil(self.registration.showNotification(data.title || 'Finance Manager', { body: data.body, tag: 'changes', renotify: true, icon: 'icon-192.png' }));
});
self.addEventListener('notificationclick', e => {
  e.notification.close();
  e.waitUntil(clients.openWindow(new URL('control.html', self.location).href));
});
