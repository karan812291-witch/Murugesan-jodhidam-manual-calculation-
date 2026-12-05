importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-app-compat.js');
importScripts('https://www.gstatic.com/firebasejs/10.12.2/firebase-messaging-compat.js');

firebase.initializeApp({
  apiKey: "AIzaSyD3ji1XGteLmN5wTQB7ufVMBjzusbbVpSk",
  authDomain: "murugesan-jodhidam-app.firebaseapp.com",
  projectId: "murugesan-jodhidam-app",
  storageBucket: "murugesan-jodhidam-app.firebasestorage.app",
  messagingSenderId: "7767368752",
  appId: "1:7767368752:android:3263c0b8b3f7499fb7f9f5"
});

const messaging = firebase.messaging();

messaging.onBackgroundMessage(function (payload) {
  const n = (payload && payload.notification) || {};
  const d = (payload && payload.data) || {};
  const title = n.title || d.title || 'முருகேசன் ஜோதிடம்';
  const body = n.body || d.body || '';
  const targetUrl = d.url || './index.html';
  return self.registration.showNotification(title, {
    body: body,
    icon: n.icon || './icon-192.png',
    badge: './icon-192.png',
    vibrate: [180, 70, 180],
    data: { url: targetUrl }
  });
});

self.addEventListener('notificationclick', function (event) {
  event.notification.close();
  const targetUrl = (event.notification && event.notification.data && event.notification.data.url) || './index.html';
  event.waitUntil(
    self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(function (clients) {
      for (var i = 0; i < clients.length; i++) {
        if ('focus' in clients[i]) return clients[i].focus();
      }
      if (self.clients.openWindow) return self.clients.openWindow(targetUrl);
    })
  );
});
