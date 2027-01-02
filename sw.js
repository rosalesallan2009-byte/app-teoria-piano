var CACHE="acordes-v125";
var FILES=["./","./index.html","./style.css","./teoria.js","./manifest.json","./icon.png"];
self.addEventListener("install",function(e){
e.waitUntil(caches.open(CACHE).then(function(c){return c.addAll(FILES);}));
});
self.addEventListener("fetch",function(e){
e.respondWith(caches.match(e.request).then(function(r){return r||fetch(e.request);}));
});
