const cacheName = 'haining-guide-v3'
const pages = ['./', './index.html', './style.css', './app.js', './guide.js',
  './assets/hanger.svg', './assets/cover.webp', './assets/swatches.webp']

self.addEventListener('install', event => {
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(pages)).then(() => self.skipWaiting()))
})

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(names => Promise.all(names
    .filter(name => name.startsWith('haining-guide-') && name !== cacheName)
    .map(name => caches.delete(name)))).then(() => self.clients.claim()))
})

self.addEventListener('fetch', event => {
  const req = event.request
  if (req.method !== 'GET' || !req.url.startsWith(self.registration.scope)) return
  event.respondWith(caches.open(cacheName).then(async cache =>
    await cache.match(req, {ignoreSearch: true}) || fetch(req)))
})
