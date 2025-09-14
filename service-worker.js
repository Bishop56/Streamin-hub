self.addEventListener('install', function(e) {
  e.waitUntil(
    caches.open('streaming-hub').then(function(cache) {
      return cache.addAll([
        'index.html',
        'manifest.json',
        'service-worker.js',
        'icons/icon-192.png',
        'icons/icon-512.png',
        'icons/netflix.png',
        'icons/bbc.png',
        'icons/prime.png',
        'icons/youtube.png',
        'icons/default.png'
      ]);
    })
  );
});

self.addEventListener('fetch', function(e) {
  e.respondWith(
    caches.match(e.request).then(function(response) {
      return response || fetch(e.request);
    })
  );
});
