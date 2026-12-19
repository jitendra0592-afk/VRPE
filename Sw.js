// VRPE v6 - purana cache saaf karo, hamesha nayi file lao
self.addEventListener('install', function(e){ self.skipWaiting(); });
self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(ks){
      return Promise.all(ks.map(function(k){ return caches.delete(k); }));
    }).then(function(){ return self.clients.claim(); })
  );
});
self.addEventListener('fetch', function(e){
  e.respondWith(fetch(e.request, {cache:'no-store'}).catch(function(){ return caches.match(e.request); }));
});
