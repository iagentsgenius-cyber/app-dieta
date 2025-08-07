const CACHE_NAME = 'dieta-app-cache-v1';
const urlsToCache = [
    '/',
    '/index.html',
    '/style.css',
    '/script.js',
    '/manifest.json',
    '/images/icon-192.png',
    '/images/icon-512.png'
];

// Evento de instalación: guarda los archivos principales en la caché
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => {
                console.log('Cache abierta para guardar archivos principales');
                return cache.addAll(urlsToCache);
            })
    );
});

// Evento de fetch: intercepta las peticiones
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
            .then(response => {
                // Si la respuesta está en la caché, la devolvemos
                if (response) {
                    return response;
                }
                // Si no, intentamos obtenerla de la red
                return fetch(event.request);
            })
    );
});