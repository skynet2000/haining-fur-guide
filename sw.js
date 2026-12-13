const cacheName = 'haining-guide-v5'
const pages = ['./?v=5', './index.html?v=5', './style.css?v=5', './app.js?v=5', './guide.js?v=5',
  './assets/hanger.svg', './assets/cover.webp', './assets/swatches.webp', './assets/cuts.svg']

self.addEventListener('install', event => {
  const requests = pages.map(path => new Request(new URL(path, self.registration.scope), {cache:'reload'}))
  event.waitUntil(caches.open(cacheName).then(cache => cache.addAll(requests)).then(() => self.skipWaiting()))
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
