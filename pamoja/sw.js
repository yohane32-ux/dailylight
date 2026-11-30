// Pamoja has moved to https://pamoja247.github.io/ — this old helper says so once, then switches itself off.
self.addEventListener('install', function () { self.skipWaiting(); });
self.addEventListener('activate', function (e) { e.waitUntil(self.clients.claim()); });
self.addEventListener('push', function (e) {
  e.waitUntil(
    self.registration.pushManager.getSubscription()
      .then(function (s) { return s && s.unsubscribe(); }).catch(function () { })
      .then(function () {
        return self.registration.showNotification('Pamoja has moved 🏡', {
          body: 'Tap to open Pamoja at its new home and turn notifications on again. · Pamoja imehamia — gusa kufungua.',
          icon: 'icon-192.png', tag: 'pamoja-moved', data: { url: self.registration.scope }
        });
      })
  );
});
// the old page knows the person's link and forwards them to the new address
self.addEventListener('notificationclick', function (e) {
  e.notification.close();
  e.waitUntil(self.clients.openWindow(self.registration.scope));
});
