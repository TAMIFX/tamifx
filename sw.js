/* Minimal service worker: makes the site installable. It does not cache anything, so prices and balances are always live. */
self.addEventListener("install",function(){self.skipWaiting();});
self.addEventListener("activate",function(e){e.waitUntil(self.clients.claim());});
self.addEventListener("fetch",function(){});
