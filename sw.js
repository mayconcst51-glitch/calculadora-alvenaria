/* Guarda a calculadora inteira no aparelho: depois da primeira abertura, funciona sem internet. */
const V = 'alvenaria-262c46ba14', F = ["./","index.html","jspdf.umd.min.js","jspdf.plugin.autotable.min.js","manifest.webmanifest","icon.svg","icon-192.png","icon-512.png"];
self.addEventListener('install', e => e.waitUntil(caches.open(V).then(c => c.addAll(F.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(k => Promise.all(k.filter(n => n.startsWith('alvenaria-') && n !== V).map(n => caches.delete(n)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method === 'GET' && new URL(e.request.url).origin === location.origin) e.respondWith(caches.open(V).then(c => c.match(e.request, {ignoreSearch: true})).then(r => r || fetch(e.request)));
});
