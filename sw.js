const CACHE = "mateus-chess-v36";
self.addEventListener("install", e => self.skipWaiting());
self.addEventListener("activate", e => e.waitUntil(caches.keys().then(ks => Promise.all(ks.filter(k => k !== CACHE).map(k => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", e => { if (e.request.method !== "GET") return; const u = e.request.url; if (u.includes("/engine/") || u.includes("/assets/")) { e.respondWith(caches.match(e.request).then(c => c || fetch(e.request).then(r => { if (r && r.status === 200) { const cp = r.clone(); caches.open(CACHE).then(ca => ca.put(e.request, cp)); } return r; }))); return; } e.respondWith(fetch(e.request).catch(() => caches.match(e.request))); });
