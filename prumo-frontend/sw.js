/* Service worker do Prumo — app shell offline.
   Dados da API NUNCA são cacheados (só requisições do mesmo domínio). */
const VERSION = 'prumo-v2';
const SHELL = [
  '/', '/index.html', '/login.html', '/cadastro.html', '/publicar.html', '/minhas-publicacoes.html',
  '/conversas.html', '/contratos.html', '/notificacoes.html', '/perfil.html', '/offline.html',
  '/assets/css/styles.css', '/assets/js/config.js', '/assets/js/app.js',
  '/assets/icons/icon-192.png', '/assets/icons/icon-512.png', '/assets/icons/icon-maskable-512.png',
  '/assets/icons/apple-touch-icon.png', '/assets/icons/favicon.png',
  '/manifest.webmanifest'
];

self.addEventListener('install', (event) => {
  event.waitUntil(caches.open(VERSION).then((c) => c.addAll(SHELL)).then(() => self.skipWaiting()));
});

self.addEventListener('activate', (event) => {
  event.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k !== VERSION).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

self.addEventListener('fetch', (event) => {
  const req = event.request;
  const url = new URL(req.url);
  if (req.method !== 'GET' || url.origin !== self.location.origin) return; // API e fontes: direto na rede

  // Páginas: rede primeiro, cache e tela offline como reserva.
  if (req.mode === 'navigate') {
    event.respondWith(
      fetch(req)
        .then((res) => { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); return res; })
        .catch(() => caches.match(req).then((r) => r || caches.match('/offline.html')))
    );
    return;
  }

  // Arquivos estáticos: cache imediato e atualização em segundo plano.
  event.respondWith(
    caches.match(req).then((cached) => {
      const network = fetch(req).then((res) => {
        if (res.ok) { const copy = res.clone(); caches.open(VERSION).then((c) => c.put(req, copy)); }
        return res;
      }).catch(() => cached);
      return cached || network;
    })
  );
});
