// Verset School Junior : fonctionne hors connexion (en voiture, en avion…) et se met à jour dès qu'internet revient.
// Les voix du conteur (audio/) sont gardées dans un cache à part, au fur et à mesure qu'elles sont écoutées
// (ou toutes d'un coup depuis l'espace parents). Ce cache n'est pas effacé à chaque nouvelle version.
const CACHE = "vs-junior-v105";
// À la mise en ligne des voix réenregistrées (A_REENREGISTRER), passer à "vs-junior-audio-2" pour remplacer les anciennes.
const AUDIO = "vs-junior-audio-1";
const ILLUS = "vs-junior-illus-1";
const FILES = ["./", "./index.html", "./config.js", "./histoires.js", "./fiches.js", "./app.js", "./manifest.json", "./logo.svg", "./icon-192.png", "./icon-512.png", "./icon-maskable-512.png", "./apple-touch-icon.png", "./confidentialite.html", "./conditions.html", "./mentions-legales.html", "./credits.html", "./cgu.html", "./accessibilite.html", "./fonts/nunito-latin.woff2", "./fonts/literata-latin.woff2"];
// À l'installation d'une nouvelle version, les fichiers sont redemandés au site (cache: "reload") : jamais une copie
// gardée par le navigateur (jusqu'à 10 minutes sur GitHub Pages), qui mélangerait ancienne et nouvelle version.
self.addEventListener("install", e => { e.waitUntil(caches.open(CACHE).then(c => c.addAll(FILES.map(u => new Request(u, { cache: "reload" }))))); self.skipWaiting(); });
self.addEventListener("activate", e => {
  e.waitUntil(caches.keys().then(k => Promise.all(k.filter(x => x.startsWith("vs-junior") && x !== CACHE && x !== AUDIO && x !== ILLUS).map(x => caches.delete(x)))).then(() => self.clients.claim()));
});
// Seules les réponses complètes et venant du site lui-même sont gardées. Jamais une réponse obtenue après une
// redirection : Safari (iPhone, iPad) refuse d'afficher une page servie ainsi depuis la mémoire hors connexion.
const bonne = r => r && r.status === 200 && r.type === "basic" && !r.redirected;
// Safari (iPhone, iPad) demande les sons par morceaux et exige une réponse 206 : on découpe le fichier gardé.
async function morceau(r, plage) {
  const buf = await r.arrayBuffer(), len = buf.byteLength;
  const m = /bytes=(\d*)-(\d*)/.exec(plage) || [];
  let a = m[1] ? +m[1] : 0, b = m[2] ? +m[2] : len - 1;
  if (!m[1] && m[2]) { a = Math.max(0, len - +m[2]); b = len - 1; }
  b = Math.min(b, len - 1);
  if (a > b) return new Response(null, { status: 416, headers: { "Content-Range": `bytes */${len}` } });
  return new Response(buf.slice(a, b + 1), { status: 206, headers: { "Content-Range": `bytes ${a}-${b}/${len}`, "Content-Length": String(b - a + 1), "Accept-Ranges": "bytes", "Content-Type": "audio/mpeg" } });
}
self.addEventListener("fetch", e => {
  const req = e.request;
  if (req.method !== "GET" || new URL(req.url).origin !== location.origin) return;
  const url = new URL(req.url);
  if (url.pathname.includes("/audio/")) {
    // Le navigateur demande les mp3 par morceaux (Range) : on garde le fichier entier, demandé sans Range.
    const cle = url.origin + url.pathname;
    const plage = req.headers.get("range");
    e.respondWith(caches.open(AUDIO).then(c => c.match(cle).then(m => m || fetch(cle).then(r => { if (bonne(r) && /^audio\//.test(r.headers.get("content-type") || "")) c.put(cle, r.clone()); return r; })))
      .then(r => plage && r.status === 200 ? morceau(r, plage) : r));
    return;
  }
  if (url.pathname.includes("/illus/")) {
    // Les illustrations ne changent pas : gardées à la première lecture, puis servies sans réseau.
    const cle = url.origin + url.pathname;
    e.respondWith(caches.open(ILLUS).then(c => c.match(cle).then(m => m || fetch(cle).then(r => { if (bonne(r) && /^image\//.test(r.headers.get("content-type") || "")) c.put(cle, r.clone()); return r; }))));
    return;
  }
  // Réseau d'abord (pour avoir la dernière version), mais si le réseau traîne plus de 3 secondes
  // (campagne, train…) on ouvre tout de suite la copie gardée ; la nouvelle version est quand même enregistrée.
  const reseau = fetch(req).then(res => {
    // On ne garde que les vraies réponses du site, et jamais l'adresse complète : un lien d'activation
    // (?code=…) ne doit pas rester enregistré dans la mémoire hors connexion.
    if (bonne(res)) { const copy = res.clone(); caches.open(CACHE).then(c => c.put(url.origin + url.pathname, copy)); }
    return res;
  });
  const copie = () => caches.match(req, { ignoreSearch: true }).then(m => m || (req.mode === "navigate" ? caches.match("./index.html") : undefined));
  e.respondWith(new Promise(ok => {
    let fini = false;
    const rend = r => { if (!fini && r) { fini = true; ok(r); } };
    const t = setTimeout(() => copie().then(rend), 3000);
    reseau.then(r => { clearTimeout(t); r.ok ? rend(r) : copie().then(m => rend(m || r)); }).catch(() => { clearTimeout(t); copie().then(m => rend(m || Response.error())); });
  }));
});
