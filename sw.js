const APP_CACHE = 'sheetup-app-v10';
const PDF_CACHE = 'sheetup-pdfs-v1';
const FONT_CACHE = 'sheetup-fonts-v1';

const APP_SHELL = [
    '/',
    '/index.html',
    '/styles.css',
    '/app.js',
    '/songs.js',
    '/manifest.json',
    '/public/icon.svg',
    '/public/pwa-192x192.png',
    '/public/pwa-512x512.png',
    '/public/apple-touch-icon.png'
];

self.addEventListener('install', (event) => {
    event.waitUntil(
        caches.open(APP_CACHE)
            .then((cache) => cache.addAll(APP_SHELL))
            .then(() => self.skipWaiting())
    );
});

self.addEventListener('activate', (event) => {
    const keep = new Set([APP_CACHE, PDF_CACHE, FONT_CACHE]);
    event.waitUntil(
        caches.keys().then((keys) =>
            Promise.all(
                keys.filter((k) => !keep.has(k)).map((k) => caches.delete(k))
            )
        ).then(() => self.clients.claim())
    );
});

self.addEventListener('fetch', (event) => {
    const req = event.request;
    if (req.method !== 'GET') return;

    const url = new URL(req.url);

    // Cache Google Fonts (CacheFirst)
    if (url.origin === 'https://fonts.googleapis.com' || url.origin === 'https://fonts.gstatic.com') {
        event.respondWith(
            caches.open(FONT_CACHE).then(async (cache) => {
                const cached = await cache.match(req);
                if (cached) return cached;
                const res = await fetch(req);
                if (res.ok || res.type === 'opaque') {
                    cache.put(req, res.clone());
                }
                return res;
            })
        );
        return;
    }

    // Only handle same-origin requests below
    if (url.origin !== self.location.origin) return;

    // PDFs: CacheFirst (strip hash fragment for matching)
    if (url.pathname.toLowerCase().endsWith('.pdf')) {
        const cleanUrl = url.origin + url.pathname;
        event.respondWith(
            caches.open(PDF_CACHE).then(async (cache) => {
                const cached = await cache.match(cleanUrl);
                if (cached) return cached;
                const res = await fetch(cleanUrl);
                if (res.ok) {
                    cache.put(cleanUrl, res.clone());
                }
                return res;
            })
        );
        return;
    }

    // Navigation requests: NetworkFirst with cached index.html fallback
    if (req.mode === 'navigate') {
        event.respondWith(
            fetch(req)
                .then((res) => {
                    if (res.ok) {
                        const clone = res.clone();
                        caches.open(APP_CACHE).then((cache) => cache.put('/index.html', clone));
                    }
                    return res;
                })
                .catch(async () => {
                    const cache = await caches.open(APP_CACHE);
                    return (await cache.match('/index.html')) || (await cache.match('/'));
                })
        );
        return;
    }

    // App shell static assets: StaleWhileRevalidate
    event.respondWith(
        caches.open(APP_CACHE).then(async (cache) => {
            const cached = await cache.match(req);
            const networkPromise = fetch(req)
                .then((res) => {
                    if (res.ok) cache.put(req, res.clone());
                    return res;
                })
                .catch(() => cached);
            return cached || networkPromise;
        })
    );
});
