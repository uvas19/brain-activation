// Offline support. The page itself is fetched fresh when there is a connection,
// so a new deploy shows up on the next visit. Bump CACHE only when fonts or icons change.
const CACHE = 'brain-cards-v1';
const FILES = [
  './',
  'manifest.json',
  'fonts/baloo-2.woff2',
  'fonts/nunito.woff2',
  'icons/icon.svg',
  'icons/icon-48.png',
  'icons/icon-192.png',
  'icons/icon-512.png',
  'icons/apple-touch-icon.png',
];
const HOME = new URL('./', self.location).href;

self.addEventListener('install', (e) => {
  e.waitUntil(
    caches.open(CACHE)
      .then((c) => c.addAll(FILES.map((f) => new Request(f, { cache: 'reload' }))))
      .then(() => self.skipWaiting())
  );
});

self.addEventListener('activate', (e) => {
  e.waitUntil(
    caches.keys()
      .then((keys) => Promise.all(keys.filter((k) => k.startsWith('brain-cards-') && k !== CACHE).map((k) => caches.delete(k))))
      .then(() => self.clients.claim())
  );
});

// Network first; the saved copy is used when offline or when the network takes over 3 seconds.
async function page(e) {
  const fresh = fetch(e.request).then(async (res) => {
    if (res.ok) await (await caches.open(CACHE)).put(HOME, res.clone());
    return res;
  });
  e.waitUntil(fresh.catch(() => {}));
  const slow = new Promise((done) => setTimeout(done, 3000));
  const res = await Promise.race([fresh.catch(() => undefined), slow]);
  return res || (await caches.match(HOME)) || fresh;
}

self.addEventListener('fetch', (e) => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== self.location.origin) return;
  if (e.request.mode === 'navigate') {
    if (url.origin + url.pathname === HOME || url.pathname.endsWith('/index.html')) e.respondWith(page(e));
    return;
  }
  e.respondWith(caches.match(e.request).then((hit) => hit || fetch(e.request)));
});
