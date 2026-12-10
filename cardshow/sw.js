// Offline cache for weak hotel signal: network-first so updates land,
// cache fallback when there's no signal. Bump CACHE on every deploy.
const CACHE = 'cardshow-v12';
const CORE = ['./', './index.html', './data.json', './manifest.webmanifest', './icon-192.png'];
self.addEventListener('install', e => {
  // pre-cache the card data so the app opens offline even if it was only visited once
  e.waitUntil(caches.open(CACHE).then(c => c.addAll(CORE.map(u => new Request(u, {cache: 'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', e => {
  e.waitUntil(
    caches.keys()
      .then(keys => Promise.all(keys.filter(k => k !== CACHE).map(k => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET') return;
  if (new URL(e.request.url).origin !== self.location.origin) return;   // Supabase and fonts go straight to the network
  e.respondWith(
    // {cache:'reload'} beats the max-age GitHub Pages puts on files, so a deploy shows up right away
    fetch(e.request.url, { cache: 'reload' })
      .then(res => {
        if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(e.request, copy)); }
        return res;
      })
      .catch(() =>
        caches.match(e.request, { ignoreSearch: true })
          .then(m => m || caches.match('./index.html'))
      )
  );
});
