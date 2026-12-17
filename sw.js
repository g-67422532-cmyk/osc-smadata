const CACHE_NAME = 'osc-smadata-cache-v3';
const ASSETS_TO_CACHE = [
'/',
'/index.html',
'/manifest.json',
'/icon-192.png',
'/icon-512.png'
];

self.addEventListener('fetch', (event) => {
if (event.request.method !== 'GET') {
return;
}

const reqUrl = new URL(event.request.url);
if (reqUrl.origin !== self.location.origin || reqUrl.hostname.includes('script.google.com')) {
return;
}

event.respondWith(
fetch(event.request)
.then((networkResponse) => {
if (networkResponse && networkResponse.ok) {
const cloned = networkResponse.clone();
caches.open(CACHE_NAME).then((cache) => cache.put(event.request, cloned));
}
return networkResponse;
})
.catch(() => caches.match(event.request))
);
});