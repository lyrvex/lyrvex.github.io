// Lyrvex Games offline cache.
// Erhöhe VERSION, wenn sich Dateien geändert haben, damit alle Geräte die neue Version laden.
const VERSION = 'lyrvex-v3';
const CORE = [
  './',
  './index.html',
  './games.json',
  './manifest.webmanifest',
  './lib/three.min.js',
  './lib/peerjs.min.js',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/apple-touch-icon.png'
];

async function gameFiles() {
  try {
    const res = await fetch('./games.json', { cache: 'no-store' });
    const data = await res.json();
    return data.games.flatMap(g => g.files.map(f => `./games/${g.slug}/${f}`));
  } catch (e) {
    return [];
  }
}

self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(VERSION);
    await cache.addAll(CORE);
    const extra = await gameFiles();
    await Promise.all(extra.map(u => cache.add(u).catch(() => {})));
    await self.skipWaiting();
  })());
});

self.addEventListener('activate', event => {
  event.waitUntil((async () => {
    const keys = await caches.keys();
    await Promise.all(keys.filter(k => k !== VERSION).map(k => caches.delete(k)));
    await self.clients.claim();
  })());
});

self.addEventListener('message', event => {
  if (event.data === 'refresh-games') {
    event.waitUntil((async () => {
      const cache = await caches.open(VERSION);
      const extra = await gameFiles();
      await Promise.all(extra.map(u => cache.add(u).catch(() => {})));
    })());
  }
});

// Erst aus dem Cache liefern (funktioniert offline), im Hintergrund aktualisieren.
self.addEventListener('fetch', event => {
  const req = event.request;
  if (req.method !== 'GET') return;
  event.respondWith((async () => {
    const cache = await caches.open(VERSION);
    const cached = await cache.match(req, { ignoreSearch: true });
    const network = fetch(req).then(res => {
      if (res && (res.ok || res.type === 'opaque')) cache.put(req, res.clone()).catch(() => {});
      return res;
    }).catch(() => null);
    if (cached) {
      event.waitUntil(network);
      return cached;
    }
    const res = await network;
    if (res) return res;
    if (req.mode === 'navigate') {
      const home = await cache.match('./index.html');
      if (home) return home;
    }
    return new Response('Offline und noch nicht gespeichert.', { status: 503, headers: { 'Content-Type': 'text/plain; charset=utf-8' } });
  })());
});
