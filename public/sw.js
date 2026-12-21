const CACHE = "wil-offline-v1";
self.addEventListener("install", event => event.waitUntil(caches.open(CACHE).then(cache=>cache.add("/offline.html"))));
self.addEventListener("activate", event=>event.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(key=>key.startsWith("wil-offline-")&&key!==CACHE).map(key=>caches.delete(key))))));
self.addEventListener("fetch", event=>{
 const url=new URL(event.request.url);
 if(event.request.method!=="GET"||event.request.mode!=="navigate"||url.origin!==self.location.origin||/^\/(admin|api|auth)(\/|$)/.test(url.pathname))return;
 event.respondWith(fetch(event.request).catch(async()=>await caches.match("/offline.html")||new Response("You are offline",{status:503})));
});
