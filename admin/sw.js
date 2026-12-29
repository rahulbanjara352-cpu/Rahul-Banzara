// Lets the app open without internet. Always takes the newest files when online.
const CACHE = 'rb-studio-10';
const FILES = ['./', 'login.css', 'backend.js', 'manifest.webmanifest', '../config.js', '../site-data.js', '../assets/app.js', '../assets/play.js', '../assets/style.css', '../assets/vendor/firebase.js', '../assets/vendor/qrcode.js', '../assets/vendor/jspdf.umd.min.js', '../assets/img/logo.webp', '../assets/img/rahul-photo.webp', '../assets/img/rahul-illustration.webp', '../assets/img/rahul-camera.webp', '../assets/img/icon-192.png'];
self.addEventListener('install', e => e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener('activate', e => e.waitUntil(caches.keys().then(l => Promise.all(l.filter(k => k.startsWith('rb-studio-') && k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener('fetch', e => {
  if (e.request.method !== 'GET' || new URL(e.request.url).origin !== location.origin) return;
  e.respondWith(fetch(e.request).then(r => {
    if (r.ok) { const copy = r.clone(); e.waitUntil(caches.open(CACHE).then(c => c.put(e.request, copy))); }
    return r;
  }).catch(async () => (await caches.match(e.request, { ignoreSearch: true })) || Response.error()));
});
