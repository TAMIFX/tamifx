/* Minimal service worker: makes the site installable. It caches nothing and clears any old caches, so you always get the newest logo, icons and prices. */
self.addEventListener("install",function(){self.skipWaiting();});
self.addEventListener("activate",function(e){e.waitUntil(caches.keys().then(function(k){return Promise.all(k.map(function(n){return caches.delete(n);}));}).then(function(){return self.clients.claim();}));});
self.addEventListener("fetch",function(){});
