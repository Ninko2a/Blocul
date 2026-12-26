// Service worker minimal : nécessaire pour que le navigateur propose d'installer le jeu comme une appli.
// Il ne met rien en cache, il laisse passer toutes les requêtes.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => { e.respondWith(fetch(e.request)); });
