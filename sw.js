// Verset School Junior : fonctionne hors connexion (en voiture, en avion…) et se met à jour dès qu'internet revient.
// Les voix du conteur (audio/) sont gardées au fur et à mesure qu'elles sont écoutées.
const CACHE = "vs-junior-v2";
const FILES = ["./", "./index.html", "./config.js", "./histoires.js", "./manifest.json", "./logo.svg", "./audio/bienvenue.mp3", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png", "./confidentialite.html", "./conditions.html"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("vs-junior") && x !== CACHE).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  e.respondWith(fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  }).catch(() => caches.match(req, { ignoreSearch: true }).then(m => m || (req.mode === "navigate" ? caches.match("./index.html") : Response.error()))));
});
