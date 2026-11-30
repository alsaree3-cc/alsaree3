// Service Worker لنظام السريع — v2026.11.30
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(
    caches.keys().then(keys => Promise.all(keys.map(k => caches.delete(k)))).catch(() => {}).then(() => self.clients.claim())
));
self.addEventListener('fetch', e => {
    const req = e.request;
    if (req.mode !== 'navigate' || req.method !== 'GET') return;
    e.respondWith(fetch(req, { cache: 'no-store' }).catch(() => fetch(req)));
});
self.addEventListener('notificationclick', e => {
    e.notification.close();
    e.waitUntil(self.clients.matchAll({ type: 'window', includeUncontrolled: true }).then(list => {
        for (const c of list) { if ('focus' in c) return c.focus(); }
        return self.clients.openWindow('./');
    }));
});
