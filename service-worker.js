/* Paulista OS - offline cache (only active when served over http/https) */
const CACHE = "paulista-os-2026-12-12b";
const FILES = ["./", "index.html", "styles.css", "data.js", "i18n.js", "app.js", "data/debtProfit.json", "data/stoneDaily.json", "assets/logo.jpg", "assets/hero-pizza.jpg"];
self.addEventListener("install", (e) => e.waitUntil(caches.open(CACHE).then((c) => c.addAll(FILES)).then(() => self.skipWaiting())));
self.addEventListener("activate", (e) => e.waitUntil(caches.keys().then((ks) => Promise.all(ks.filter((k) => k !== CACHE).map((k) => caches.delete(k)))).then(() => self.clients.claim())));
self.addEventListener("fetch", (e) => {
  if (e.request.method !== "GET") return;
  e.respondWith(fetch(e.request).then((r) => { const copy = r.clone(); caches.open(CACHE).then((c) => c.put(e.request, copy)); return r; }).catch(() => caches.match(e.request)));
});
