// Verset School Junior : fonctionne hors connexion (en voiture, en avion…) et se met à jour dès qu'internet revient.
// Les voix du conteur (audio/) sont gardées dans un cache à part, au fur et à mesure qu'elles sont écoutées
// (ou toutes d'un coup depuis l'espace parents). Ce cache n'est pas effacé à chaque nouvelle version.
const CACHE = "vs-junior-v15";
const AUDIO = "vs-junior-audio-1";
const FILES = ["./", "./index.html", "./config.js", "./histoires.js", "./manifest.json", "./logo.svg", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png", "./confidentialite.html", "./conditions.html"];
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("vs-junior") && x !== CACHE && x !== AUDIO).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  const url = new URL(req.url);
  if (url.pathname.includes("/audio/")) {
    // Le navigateur demande les mp3 par morceaux (Range) : on garde le fichier entier, demandé sans Range.
    const cle = url.origin + url.pathname;
    e.respondWith(caches.open(AUDIO).then(c => c.match(cle).then(m => m || fetch(cle).then(r => { if (r.status === 200) c.put(cle, r.clone()); return r; }))));
    return;
  }
  // Réseau d'abord (pour avoir la dernière version), mais si le réseau traîne plus de 3 secondes
  // (campagne, train…) on ouvre tout de suite la copie gardée ; la nouvelle version est quand même enregistrée.
  const reseau = fetch(req).then(res => {
    if (res.ok) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(req, copy)); }
    return res;
  });
  const copie = () => caches.match(req, { ignoreSearch: true }).then(m => m || (req.mode === "navigate" ? caches.match("./index.html") : undefined));
  e.respondWith(new Promise(ok => {
    let fini = false;
    const rend = r => { if (!fini && r) { fini = true; ok(r); } };
    const t = setTimeout(() => copie().then(rend), 3000);
    reseau.then(r => { clearTimeout(t); rend(r); }).catch(() => { clearTimeout(t); copie().then(m => rend(m || Response.error())); });
  }));
});
