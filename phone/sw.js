// The game without internet: everything from the store on the phone first. A new version is fetched beside it and is there at the next start.
const CACHE = 'deathphone-b002d6e131b2', PREFIX = CACHE.slice(0, CACHE.lastIndexOf('-') + 1), CORE = ['./', 'manifest.webmanifest', 'icon-180.png', 'icon-192.png', 'icon-512.png', 'icon-maskable-512.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, { cache: 'reload' })))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith(PREFIX) && n !== CACHE).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => { const q = e.request; if (q.method !== 'GET' || !q.url.startsWith(self.registration.scope)) return;
  e.respondWith(caches.open(CACHE).then(c => c.match(q.mode === 'navigate' ? './' : q, { ignoreSearch: true })).then(hit => hit || fetch(q))); });
