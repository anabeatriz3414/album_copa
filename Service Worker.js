// sw.js
const CACHE_NAME = 'album-copa-2026-v1';
const ASSETS = [
  './',
  './index.html',
  './index.css',
  './index.js',
  './manifest.json',
  './album_copa.png',
  './icons/icon-192x192.png',
  './jogador.png',
  './neymar.png',
  './vini.png',
  './mbappe.png',
  './Griezmann.png',
  './kante.png',
  './varane.png',
  './lloris.png',
  './rodri.png',
  './pedri.png',
  './gavi.png',
  './morata.png',
  './unai.png'
];

// Instalação do Service Worker e Armazenamento em Cache
self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE_NAME).then((cache) => {
      console.log('Armazenando arquivos no cache...');
      return cache.addAll(ASSETS);
    }).then(() => self.skipWaiting())
  );
});

// Ativação e limpeza de caches antigos
self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys().then((keys) => {
      return Promise.all(
        keys.map((key) => {
          if (key !== CACHE_NAME) {
            return caches.delete(key);
          }
        })
      );
    })
  );
  return self.clients.claim();
});

// Intercepta as requisições para funcionar Offline
self.addEventListener('fetch', (e) => {
  e.respondWith(
    caches.match(e.request).then((cachedResponse) => {
      return cachedResponse || fetch(e.request);
    })
  );
});