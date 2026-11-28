
const PREFIX = 'glamora-' + new URL(self.registration.scope).pathname + '-';
const CACHE = PREFIX + '11d0493d3e9ab7';
const urls = ["./","./assets/avatar.webp","./assets/body-0.webp","./assets/body-1.webp","./assets/body-2.webp","./assets/body-3.webp","./assets/body-4.webp","./assets/collection-pink.webp","./assets/doll-0.webp","./assets/doll-1.webp","./assets/doll-2.webp","./assets/doll-3.webp","./assets/doll-4.webp","./assets/dress-midnight.webp","./assets/dress-pink.webp","./assets/dress-violet.webp","./assets/event-0.webp","./assets/event-1.webp","./assets/event-10.webp","./assets/event-11.webp","./assets/event-12.webp","./assets/event-13.webp","./assets/event-14.webp","./assets/event-2.webp","./assets/event-3.webp","./assets/event-4.webp","./assets/event-5.webp","./assets/event-6.webp","./assets/event-7.webp","./assets/event-8.webp","./assets/event-9.webp","./assets/hair-0.webp","./assets/hair-1.webp","./assets/hair-2.webp","./assets/hair-3.webp","./assets/hair-4.webp","./assets/hair-5.webp","./assets/hair-6.webp","./assets/hair-7.webp","./assets/icon-180.png","./assets/icon-192.png","./assets/icon-512.png","./assets/index-BIsF3WC9.js","./assets/index-DvK2bweX.css","./assets/launch-iphone11.png","./assets/manrope-cyrillic.woff2","./assets/manrope-latin.woff2","./assets/photo-garden.webp","./assets/playfair-cyrillic.woff2","./assets/playfair-latin.woff2","./assets/room-cream.webp","./assets/room-lavender.webp","./assets/room-palace.webp","./assets/room-penthouse.webp","./assets/room.webp","./assets/salon.webp","./index.html","./manifest.webmanifest"].map(path => new URL(path, self.registration.scope).href);
const index = new URL('index.html', self.registration.scope).href;
self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache => cache.addAll(urls.map(url => new Request(url,{cache:'reload'})))).then(() => self.skipWaiting()));
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
self.addEventListener('message', event => {
  if(event.data?.type !== 'GLAMORA_CACHE_STATUS') return;
  event.waitUntil(caches.open(CACHE).then(cache => Promise.all(urls.map(url => cache.match(url)))).then(entries => {
    event.source?.postMessage({type:'GLAMORA_CACHE_STATUS',ready:entries.every(Boolean)});
  }));
});
self.addEventListener('fetch', event => {
  const request = event.request;
  if(request.method !== 'GET' || !request.url.startsWith(self.registration.scope)) return;
  if(request.mode === 'navigate'){
    event.respondWith(caches.open(CACHE).then(cache => cache.match(index)).then(response => response || fetch(request)));
    return;
  }
  event.respondWith(caches.open(CACHE).then(cache => cache.match(request.url,{ignoreVary:true})).then(response => response || fetch(request)));
});
