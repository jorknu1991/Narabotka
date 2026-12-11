// Только онлайн: ничего не кэшируется. Без интернета показывается чёрный экран.
const V = 'naryad-v6-online';
self.addEventListener('install', e => { self.skipWaiting(); });
self.addEventListener('activate', e => { e.waitUntil(caches.keys().then(ks => Promise.all(ks.map(k => caches.delete(k)))).then(() => self.clients.claim())); });
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.mode !== 'navigate') return;
  e.respondWith(fetch(r, { cache: 'no-store' }).catch(() =>
    new Response('<!DOCTYPE html><meta name="viewport" content="width=device-width,initial-scale=1,viewport-fit=cover"><meta name="theme-color" content="#000"><title>Наработка</title><body style="margin:0;background:#000;min-height:100vh"></body>', { headers: { 'Content-Type': 'text/html; charset=utf-8' } })));
});
