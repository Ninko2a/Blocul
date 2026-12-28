/* Garde l'appli en mémoire pour jouer sans réseau. En ligne, la dernière version passe toujours en premier. */
const CACHE = 'au-triple-vingt-1';
const FILES = ['./', 'manifest.webmanifest', 'icone-192.png', 'icone-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('au-triple-vingt') && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  const r = e.request;
  if (r.method !== 'GET' || new URL(r.url).origin !== location.origin) return;
  e.respondWith((async () => {
    const c = await caches.open(CACHE), key = r.mode === 'navigate' ? './' : r;
    try {
      const n = await fetch(r, {signal:AbortSignal.timeout(4000)});
      if (n.ok) c.put(key, n.clone());
      return n;
    } catch (x) { return (await c.match(key)) || Response.error(); }
  })());
});
