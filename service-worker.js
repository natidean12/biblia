const CACHE_NAME = 'biblia-mamae-v5'; // Mudei para v5 para garantir que limpe o anterior

const FILES_TO_CACHE = [
  './',             // Salva a página inicial
  'index.html',
  'manifest.json',
  'capa.png'        // A capa que acabamos de criar
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => {
      console.log('Arquivos da mamãe salvos com sucesso!');
      return cache.addAll(FILES_TO_CACHE);
    })
  );
  self.skipWaiting();
});

self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys.filter(key => key !== CACHE_NAME)
            .map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => {
      // Retorna do cache, se não tiver, busca na internet
      return response || fetch(event.request);
    })
  );
});