/* Retired /manual/ Service Worker — purge caches, unregister, and redirect open windows. */
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.map((k) => caches.delete(k))))
      .then(() => self.registration.unregister())
      .then(() => self.clients.matchAll({ type: 'window' }))
      .then((clients) => Promise.all(clients.map((c) => {
        if (c.url.startsWith('https://onurkucuktunc.github.io/manual')) {
          const next = 'https://photographymanual.com' + c.url.slice('https://onurkucuktunc.github.io/manual'.length);
          return c.navigate(next).catch(() => {});
        }
        return Promise.resolve();
      })))
  );
});
