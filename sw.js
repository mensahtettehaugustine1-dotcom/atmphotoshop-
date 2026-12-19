var CACHE = "atm-v3";
self.addEventListener("install", function(e) {
  e.waitUntil(caches.open(CACHE).then(function(c) {
    return c.addAll(["index.html", "admin.html", "manifest.json"]);
  }));
});
self.addEventListener("fetch", function(e) {
  e.respondWith(fetch(e.request).catch(function() {
    return caches.match(e.request);
  }));
});