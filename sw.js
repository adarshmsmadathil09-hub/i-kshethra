// Pages and code: newest copy first, saved copy when offline. Images: saved copy first, refreshed in the background.
const CACHE = "ikshethra-v9";
const START = ["index.html","about.html","services.html","contact.html","temple.html","site.css","fx.css","fx.js","site.js","logo.png","emblem.webp"];
self.addEventListener("install", e => { self.skipWaiting(); e.waitUntil(caches.open(CACHE).then(c => c.addAll(START))); });
self.addEventListener("activate", e => e.waitUntil(caches.keys()
  .then(keys => Promise.all(keys.filter(k => k.startsWith("ikshethra-") && k !== CACHE).map(k => caches.delete(k))))
  .then(() => clients.claim())));
self.addEventListener("fetch", e => {
  const url = new URL(e.request.url);
  // Booking pages and other sites always go straight to the network.
  if (e.request.method !== "GET" || url.origin !== location.origin || url.pathname.split("/").pop().startsWith("booking")) return;
  const fresh = fetch(e.request).then(async r => {
    if (r.status === 200) await (await caches.open(CACHE)).put(e.request, r.clone());
    return r;
  });
  const saved = () => caches.match(e.request, { ignoreSearch: e.request.mode === "navigate" });
  if (e.request.destination === "image") {
    e.waitUntil(fresh.catch(() => {}));
    e.respondWith(saved().then(r => r || fresh));
  } else {
    e.respondWith(fresh.catch(async () => (await saved()) || Response.error()));
  }
});
