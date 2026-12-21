// Service worker: deixa o portfólio abrir offline depois da primeira visita.
// O deploy (deploy.yml) troca 'dev' pelo SHA do commit, então cada publicação descarta o cache antigo.
const CACHE_VERSION = 'dev';
const CACHE_NAME = `portfolio-${CACHE_VERSION}`;

self.addEventListener('install', event => {
    // O cache é preenchido sob demanda; aqui só garantimos a página inicial.
    event.waitUntil(caches.open(CACHE_NAME).then(cache => cache.add('./')));
    self.skipWaiting();
});

self.addEventListener('activate', event => {
    event.waitUntil(
        caches
            .keys()
            .then(names => Promise.all(names.filter(name => name !== CACHE_NAME).map(name => caches.delete(name))))
            .then(() => self.clients.claim())
    );
});

// Rede primeiro (conteúdo sempre atualizado) com o cache como reserva offline; só trata GET do próprio site.
self.addEventListener('fetch', event => {
    const { request } = event;
    if (request.method !== 'GET' || new URL(request.url).origin !== self.location.origin) return;

    event.respondWith(
        fetch(request)
            .then(response => {
                if (response.ok) {
                    const copy = response.clone();
                    caches.open(CACHE_NAME).then(cache => cache.put(request, copy));
                }
                return response;
            })
            .catch(() => caches.match(request).then(cached => cached ?? caches.match('./')))
    );
});
