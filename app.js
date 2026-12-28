"use strict";
/* ============ Outils ============ */
const $ = (s, r = document) => r.querySelector(s);
function h(tag, attrs, ...kids) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs || {})) {
    // Les attributs aria-* attendent le texte "true"/"false" : un booléen n'y est jamais ignoré ni vidé.
    if (k.startsWith("aria-") && typeof v === "boolean") { el.setAttribute(k, String(v)); continue; }
    if (v == null || v === false) continue;
    if (k.startsWith("on")) el[k] = v; else if (k === "html") el.innerHTML = v; else el.setAttribute(k, v === true ? "" : v);
  }
  for (const k of kids.flat(9)) if (k != null && k !== false) el.append(k.nodeType ? k : typo(String(k))); // typo : espaces insécables à la française (voir plus bas)
  return el;
}
const shuffle = a => { a = a.slice(); for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const today = () => { const d = new Date(); return d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0"); };
const grad = c => `linear-gradient(160deg,${c[0]},${c[1]})`;
const CFG = window.CONFIG, HIST = window.HISTOIRES, PERSOS = window.PERSONNAGES;

/* ============ Données (restent sur l'appareil) ============ */
const CLE = "vsjunior";
const NOMS_AVATARS = ["Lion", "Mouton", "Éléphant", "Girafe", "Lapin", "Ours", "Renard", "Panda", "Tortue", "Hibou", "Dauphin", "Licorne"];
const AVATARS = ["🦁", "🐑", "🐘", "🦒", "🐰", "🐻", "🦊", "🐼", "🐢", "🦉", "🐬", "🦄"];
// Remet d'aplomb des données anciennes ou abîmées au lieu d'afficher un écran blanc.
function normalise(x) {
  if (!x || typeof x !== "object" || Array.isArray(x) || !Array.isArray(x.profils)) x = { profils: [], actif: null, premium: null, licences: [] };
  x.reglages = Object.assign({ son: true, voix: true, limite: 0 }, x.reglages && typeof x.reglages === "object" ? x.reglages : {});
  if (!Array.isArray(x.licences)) x.licences = [];
  x.profils = x.profils.filter(p => p && typeof p === "object").map(p => Object.assign({ id: Date.now().toString(36) + Math.random().toString(36).slice(2, 5), nom: "Petit lecteur", avatar: "🐑", etoiles: 0, totalMin: 0 }, p, {
    lus: p.lus || {}, quiz: p.quiz || {}, versets: p.versets || {}, jeux: p.jeux || {}, coloriages: p.coloriages || {}, temps: p.temps && p.temps.jour ? p.temps : { jour: "", min: 0 }, etoiles: Math.max(0, +p.etoiles || 0),
    nom: String(p.nom || "Petit lecteur").slice(0, 16), avatar: AVATARS.includes(p.avatar) ? p.avatar : "🐑" }));
  if (!x.temps || !x.temps.jour) x.temps = { jour: "", min: 0 };
  return x;
}
let S = normalise((() => { try { return JSON.parse(localStorage.getItem(CLE)); } catch { return null; } })());
// Si le téléphone refuse d'enregistrer (mémoire pleine, navigation privée), on prévient une fois au lieu de perdre les progrès sans rien dire.
let memoirePleine = false;
const save = () => {
  try { localStorage.setItem(CLE, JSON.stringify(S)); memoirePleine = false; }
  catch { if (!memoirePleine) { memoirePleine = true; setTimeout(() => toast("Attention : le téléphone n'a pas pu enregistrer les progrès (mémoire pleine ou navigation privée)."), 0); } }
};
const P = () => S.profils.find(p => p.id === S.actif) || S.profils[0];
// Histoires préférées (cœur dans le lecteur, filtre « ❤️ » dans la liste)
const estFav = id => !!(P() && P().fav && P().fav[id]);
function boutonCoeur(hist) {
  const b = h("button", { class: "rond coeur-fav", "aria-label": "Mettre dans mes histoires préférées", "aria-pressed": String(estFav(hist.id)) }, estFav(hist.id) ? "❤️" : "🤍");
  b.onclick = () => {
    const p = P(); p.fav = p.fav || {};
    if (p.fav[hist.id]) { delete p.fav[hist.id]; b.textContent = "🤍"; sfx.tap(); }
    else { p.fav[hist.id] = 1; b.textContent = "❤️"; sfx.bravo(); toast("❤️ Dans tes histoires préférées"); b.classList.add("pop"); setTimeout(() => b.classList.remove("pop"), 400); }
    b.setAttribute("aria-pressed", String(!!p.fav[hist.id])); save();
  };
  return b;
}
function nouveauProfil(nom, avatar) {
  const p = { id: Date.now().toString(36), nom: nom || "Petit lecteur", avatar, etoiles: 0, lus: {}, quiz: {}, versets: {}, jeux: {}, coloriages: {}, temps: { jour: today(), min: 0 }, totalMin: 0 };
  S.profils.push(p); if (S.profils.length === 1 || !S.actif) S.actif = p.id; save(); return p;
}
// Mode créateur (config.js) : tout est débloqué pour vérifier le contenu avant publication.
const createur = () => !!CFG.modeCreateur && S.createur !== false;
const licenceActive = () => !!(S.premium && S.premium.jusqua > Date.now());
const premium = () => createur() || licenceActive();
const ouvert = hist => hist.gratuit || premium();
function gagne(n) { const p = P(); p.etoiles += n; save(); }

/* ============ Sons (générés, aucun fichier) ============ */
let ac, bufBruit;
function ctxAudio() { ac = ac || new (window.AudioContext || window.webkitAudioContext)(); if (ac.state === "suspended") ac.resume(); return ac; }
function bip(notes, type = "sine", dur = .12, vol = .18) {
  if (!S.reglages.son || (ac && ac.state !== "running" && (ctxAudio(), ac.state !== "running"))) return;
  try {
    const c = ctxAudio();
    let t = c.currentTime;
    for (const f of notes) {
      const o = c.createOscillator(), g = c.createGain();
      o.type = type; o.frequency.value = f; g.gain.setValueAtTime(vol, t); g.gain.exponentialRampToValueAtTime(.001, t + dur * 1.6);
      o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur * 1.7); t += dur;
    }
  } catch {}
}
// Un son tenu (sifflet, cloche, rugissement…)
function ton(f, dur, { type = "sine", vol = .15, f2 = null, delai = 0, att = .005 } = {}) {
  if (!S.reglages.son || (ac && ac.state !== "running" && (ctxAudio(), ac.state !== "running"))) return;
  try {
    const c = ctxAudio(), t = c.currentTime + delai;
    const o = c.createOscillator(), g = c.createGain();
    o.type = type; o.frequency.setValueAtTime(f, t); if (f2) o.frequency.exponentialRampToValueAtTime(f2, t + dur);
    g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    o.connect(g).connect(c.destination); o.start(t); o.stop(t + dur + .05);
  } catch {}
}
// Un bruit filtré (pluie, vent, vagues, tonnerre, pas…)
function bruit(dur, { f = 1000, f2 = null, type = "lowpass", q = 1, vol = .3, att = .01, delai = 0 } = {}) {
  if (!S.reglages.son || (ac && ac.state !== "running" && (ctxAudio(), ac.state !== "running"))) return;
  try {
    const c = ctxAudio(), t = c.currentTime + delai;
    if (!bufBruit) { bufBruit = c.createBuffer(1, c.sampleRate * 2, c.sampleRate); const d = bufBruit.getChannelData(0); for (let i = 0; i < d.length; i++) d[i] = Math.random() * 2 - 1; }
    const s = c.createBufferSource(); s.buffer = bufBruit; s.loop = true;
    const fi = c.createBiquadFilter(); fi.type = type; fi.Q.value = q; fi.frequency.setValueAtTime(f, t); if (f2) fi.frequency.exponentialRampToValueAtTime(f2, t + dur);
    const g = c.createGain(); g.gain.setValueAtTime(.0001, t); g.gain.exponentialRampToValueAtTime(vol, t + att); g.gain.exponentialRampToValueAtTime(.0001, t + dur);
    s.connect(fi).connect(g).connect(c.destination); s.start(t); s.stop(t + dur + .05);
  } catch {}
}
const sfx = { tap: () => bip([660], "triangle", .05, .12), bon: () => bip([523, 659, 784], "triangle", .1), faux: () => bip([220, 196], "sine", .14, .15), bravo: () => bip([523, 659, 784, 1047, 784, 1047], "triangle", .11), page: () => bip([440, 554], "sine", .06, .1) };
// Bruitages des histoires (le nom vient de « son » dans histoires.js)
const SONS = {
  chut: () => bruit(1.2, { f: 3500, type: "highpass", vol: .06, att: .4 }),
  magie: () => [1568, 1976, 2349, 2637, 3136, 3951].forEach((f, k) => ton(f, .6, { type: "triangle", vol: .05, delai: k * .07 })),
  splash: () => { bruit(.7, { f: 3000, f2: 300, type: "bandpass", q: .6, vol: .45 }); bruit(.3, { f: 500, vol: .3, delai: .03 }); },
  coeur: () => [0, .7].forEach(d => { ton(75, .2, { vol: .5, f2: 45, delai: d }); ton(65, .2, { vol: .4, f2: 40, delai: d + .22 }); }),
  zzz: () => { ton(98, 1.4, { type: "sawtooth", vol: .035, f2: 80, att: .3 }); bruit(1.4, { f: 600, type: "bandpass", q: 2, vol: .05, att: .5 }); },
  toc: () => [0, .22, .44].forEach(d => { ton(190, .09, { type: "triangle", vol: .4, f2: 90, delai: d }); bruit(.05, { f: 1800, type: "bandpass", vol: .25, delai: d }); }),
  rugit: () => grogne(),
  tonnerre: () => { bruit(.15, { f: 5000, vol: .3 }); bruit(2.4, { f: 320, f2: 50, vol: .7, att: .04, delai: .08 }); bruit(1.6, { f: 200, f2: 40, vol: .4, att: .2, delai: .6 }); },
  vent: () => { bruit(2.2, { f: 400, f2: 1300, type: "bandpass", q: 5, vol: .2, att: .7 }); bruit(2.2, { f: 900, f2: 500, type: "bandpass", q: 6, vol: .1, att: .9, delai: .3 }); },
  hourra: () => { [523, 659, 784, 1047].forEach((f, k) => ton(f, .3, { type: "triangle", vol: .12, delai: k * .09 })); bruit(.9, { f: 1500, type: "bandpass", q: .5, vol: .12, att: .1, delai: .1 }); },
  boum: () => { ton(95, .6, { vol: .6, f2: 32 }); bruit(.4, { f: 900, f2: 90, vol: .35 }); },
  pas: () => [0, .32, .64, .96].forEach(d => bruit(.1, { f: 380, vol: .4, delai: d })),
  harpe: () => [392, 494, 587, 698, 784, 988, 1175, 1397].forEach((f, k) => ton(f, 1, { type: "triangle", vol: .07, delai: k * .06 })),
  cloche: () => [0, .9].forEach(d => [880, 2210, 3460].forEach((f, k) => ton(f, 1.8, { vol: [.14, .05, .025][k], delai: d }))),
  glou: () => [0, .16, .32].forEach((d, k) => ton(280 + k * 110, .13, { vol: .22, f2: 850 + k * 200, delai: d })),
  miam: () => { ton(330, .12, { type: "triangle", vol: .2, f2: 440 }); ton(392, .2, { type: "triangle", vol: .2, f2: 523, delai: .17 }); },
  feu: () => { bruit(1.6, { f: 700, vol: .12, att: .3 }); for (let k = 0; k < 12; k++) bruit(.03, { f: 3000, type: "highpass", vol: .25, delai: Math.random() * 1.5 }); },
  trompette: () => [[523, .14], [523, .14], [659, .14], [784, .6]].reduce((d, [f, l]) => { ton(f, l, { type: "sawtooth", vol: .09, delai: d, att: .02 }); ton(f * 2, l, { type: "square", vol: .025, delai: d, att: .02 }); return d + l; }, 0),
  pop: (k = 0) => ton(480 + k * 35, .13, { vol: .22, f2: 900 + k * 40 }),
  boing: () => ton(160, .5, { type: "triangle", vol: .25, f2: 560 }),
  roule: () => bruit(1.1, { f: 220, vol: .25, att: .1 })
};

// « Grrr » de dessin animé : voix grave qui roule (modulée), filtrée pour rester douce
function grogne() {
  if (!S.reglages.son || (ac && ac.state !== "running" && (ctxAudio(), ac.state !== "running"))) return;
  try {
    const c = ctxAudio(), t = c.currentTime;
    const o = c.createOscillator(), fi = c.createBiquadFilter(), g = c.createGain(), lfo = c.createOscillator(), lg = c.createGain();
    o.type = "sawtooth"; o.frequency.setValueAtTime(150, t); o.frequency.linearRampToValueAtTime(190, t + .25); o.frequency.linearRampToValueAtTime(120, t + .8);
    fi.type = "lowpass"; fi.frequency.value = 700; fi.Q.value = 4;
    lfo.frequency.value = 28; lg.gain.value = .09; lfo.connect(lg).connect(g.gain);
    g.gain.setValueAtTime(.0001, t); g.gain.linearRampToValueAtTime(.12, t + .08); g.gain.setValueAtTime(.12, t + .6); g.gain.linearRampToValueAtTime(.0001, t + .85);
    o.connect(fi).connect(g).connect(c.destination); o.start(t); lfo.start(t); o.stop(t + .9); lfo.stop(t + .9);
  } catch {}
}

/* ============ Voix : conteur enregistré quand il existe, sinon voix de l'appareil ============ */
// Histoires lues par le conteur (fichiers audio/<id>/<n>.mp3 : 0 = titre et page 1, puis une page par fichier, le dernier = verset).
const pluriel = (n, un, plusieurs) => n + " " + (n > 1 ? (plusieurs || un + "s") : un);
// Espaces insécables fines avant ! ? : ; » et après « (évite un « ! » seul en début de ligne)
const typo = t => t.replace(/ ([!?:;»])/g, "\u202F$1").replace(/« /g, "«\u202F");
// Verset à l'écran : texte Segond inchangé, seule l'espace fine française est ajoutée devant ! ? ; : (la source les colle au mot).
const vt = t => typo(t).replace(/([^\s\u202F])([!?;:])/g, "$1\u202F$2");
// Histoires enregistrées par le conteur (ElevenLabs). Les autres sont lues par la voix de l'appareil.
const SANS_VOIX = ["jericho", "peche", "marthe", "babel", "jacob", "pentecote", "prison", "fournaise", "temple", "naaman", "veuve", "nehemie", "josias", "ethiopien", "emmaus", "toit", "magdala"]; // à enregistrer à la recharge des crédits (14/01/2027)
const VOIX_CONTEUR = window.HISTOIRES.map(x => x.id).filter(id => !SANS_VOIX.includes(id)); // les 25 histoires ont leur voix de conteur
// Pages corrigées en attente d'un nouvel enregistrement (crédits ElevenLabs recharge le 14/01) : voix de l'appareil en attendant.
// Index : 0 = titre et page 1, n = numéro de page (le verset = nombre de pages).
const A_REENREGISTRER = {"creation":[1,2,4],"noe":[0,1,4,5],"abraham":[5],"joseph":[4],"david":[2],"daniel":[1],"esther":[3],"noel":[1,2],"enfants":[1],"tempete":[3],"pains":[0,2,4],"zachee":[4],"samaritain":[3,4],"paques":[3],"elie":[0,2,3,4],"gedeon":[1],"pierre":[5],"merci":[3,4]};
const fichierConteur = (id, k) => VOIX_CONTEUR.includes(id) && !(A_REENREGISTRER[id] || []).includes(k) ? `audio/${id}/${k}.mp3` : null;
let voixFr = null, audioEnCours = null;
function chargeVoix() { const v = speechSynthesis.getVoices(); voixFr = v.find(x => /fr[-_]FR/i.test(x.lang) && /google|amelie|thomas|audrey|marie/i.test(x.name)) || v.find(x => /^fr/i.test(x.lang)) || null; }
if ("speechSynthesis" in window) { chargeVoix(); speechSynthesis.onvoiceschanged = chargeVoix; }
// fin : appelée quand la phrase est entièrement dite (mode « Histoire du soir »), jamais si une autre parole l'a coupée.
let paroleId = 0;
function direSynthese(txt, fin) {
  if (!("speechSynthesis" in window)) { if (fin) setTimeout(fin, 1500 + txt.length * 55); return; }
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(txt.replace(/«|»/g, ""));
  u.lang = "fr-FR"; if (voixFr) u.voice = voixFr; u.rate = .9; u.pitch = 1.1;
  if (fin) { let fait = false; const une = () => { if (!fait) { fait = true; fin(); } }; u.onend = u.onerror = une; setTimeout(une, 3000 + txt.length * 110); }
  speechSynthesis.speak(u);
}
function dire(txt, fichier, force, fin) {
  tais();
  const id = paroleId, f = fin && (() => { if (id === paroleId) fin(); });
  if (S.reglages.voix === false && !force) return;
  if (!fichier) return direSynthese(txt, f);
  const a = new Audio(fichier); audioEnCours = a;
  const secours = () => { if (audioEnCours === a) { audioEnCours = null; direSynthese(txt, f); } };
  a.onerror = secours; if (f) a.onended = f;
  a.play().catch(e => { if (e && e.name === "NotAllowedError") { audioEnCours = null; if (f) setTimeout(f, 1500 + txt.length * 55); return; } secours(); });
}
function tais() { paroleId++; if (audioEnCours) { audioEnCours.pause(); audioEnCours = null; } if ("speechSynthesis" in window) speechSynthesis.cancel(); }

/* ============ Ambiances animées des pages ============ */
const alea = (a, b) => a + Math.random() * (b - a);
function particules(n, cls, style, contenu = "") { return [...Array(n)].map((_, k) => h("i", { class: cls, style: style(k) }, typeof contenu === "function" ? contenu(k) : contenu)); }
const VAGUE = c => `url("data:image/svg+xml,${encodeURIComponent(`<svg xmlns='http://www.w3.org/2000/svg' viewBox='0 0 200 40' preserveAspectRatio='none'><path d='M0 20 Q25 4 50 20 T100 20 T150 20 T200 20 V40 H0Z' fill='${c}'/></svg>`)}")`;
function ambiance(type) {
  const fx = h("div", { class: "fx", "aria-hidden": "true" });
  const ciel = (n) => particules(n, "etoile", () => `left:${alea(0, 100)}%;top:${alea(0, 75)}%;animation-delay:${alea(0, 3)}s;animation-duration:${alea(1.4, 3.2)}s;transform:scale(${alea(.5, 1.3)})`);
  const T = {
    nuit: () => [...ciel(40), h("i", { class: "filante" })],
    etoiles: () => [...ciel(60), ...particules(8, "brille", () => `left:${alea(5, 90)}%;top:${alea(5, 70)}%;font-size:${alea(1.2, 2.4)}rem;animation-delay:${alea(0, 2.4)}s;color:#FFE45C`, "✦"), h("i", { class: "filante" })],
    soleil: () => [h("i", { class: "rayons" }), h("i", { class: "halo" }), ...particules(2, "nuage", k => `top:${8 + k * 14}%;animation-duration:${40 + k * 18}s;animation-delay:-${alea(0, 30)}s`, "☁️")],
    vagues: () => [h("i", { class: "vague", style: `background-image:${VAGUE("rgba(255,255,255,.35)")};height:20vh;animation-duration:9s` }), h("i", { class: "vague", style: `background-image:${VAGUE("rgba(40,120,220,.45)")};height:14vh;animation-duration:6s` }), h("i", { class: "vague", style: `background-image:${VAGUE("rgba(20,80,180,.55)")};height:8vh;animation-duration:4s` })],
    eclat: () => particules(14, "brille", () => `left:${alea(3, 92)}%;top:${alea(5, 85)}%;font-size:${alea(1.2, 2.6)}rem;animation-delay:${alea(0, 2.4)}s`, "✨"),
    coeurs: () => particules(14, "coeur", () => `left:${alea(0, 95)}%;top:100%;font-size:${alea(1.2, 2.4)}rem;animation-duration:${alea(5, 9)}s;animation-delay:${alea(0, 6)}s`, () => ["💛", "💖", "❤️", "💕"][Math.floor(Math.random() * 4)]),
    vent: () => [...particules(12, "brin", () => `top:${alea(5, 90)}%;width:${alea(40, 140)}px;animation-duration:${alea(1, 2.2)}s;animation-delay:${alea(0, 2)}s`), ...particules(4, "feuille", () => `top:${alea(10, 80)}%;animation-duration:${alea(2.5, 4)}s;animation-delay:${alea(0, 3)}s`, "🍃")],
    orage: () => [h("i", { class: "sombre" }), ...particules(70, "goutte", () => `left:${alea(0, 130)}%;top:0;animation-duration:${alea(.45, .8)}s;animation-delay:${alea(0, 1)}s`), h("i", { class: "eclair" })],
    arcenciel: () => [h("i", { class: "arc" }), ...particules(6, "brille", () => `left:${alea(5, 90)}%;top:${alea(5, 60)}%;font-size:1.6rem;animation-delay:${alea(0, 2)}s`, "✨")],
    feu: () => [h("i", { class: "lueur" }), ...particules(26, "braise", () => `left:${alea(10, 90)}%;top:100%;animation-duration:${alea(2.5, 5)}s;animation-delay:${alea(0, 4)}s`)],
    fete: () => particules(40, "confetti2", k => `left:${alea(0, 100)}%;top:0;background:${["#FF5A5F", "#FFC93C", "#22B573", "#2FA8F5", "#7B5CFF", "#FF6FA8"][k % 6]};animation-duration:${alea(3, 6)}s;animation-delay:-${alea(0, 6)}s`),
    bulles: () => particules(18, "bulle2", () => { const t = alea(14, 46); return `left:${alea(0, 95)}%;top:100%;width:${t}px;height:${t}px;animation-duration:${alea(4, 8)}s;animation-delay:${alea(0, 5)}s`; })
  };
  if (T[type]) fx.append(...T[type]());
  return fx;
}
const MOUVEMENT = { vagues: "tangue", vent: "penche", orage: "tremble" };
/* ============ Effets ============ */
function toast(t) { document.querySelectorAll(".toast").forEach(e => e.remove()); const e = h("div", { class: "toast", role: "status" }, t); document.body.append(e); setTimeout(() => e.remove(), 2600); }
// Confettis : rubans aux couleurs de l'arc-en-ciel de l'ouverture, retirés dès qu'on change d'écran
function confettis() {
  const C = ["#FF5A5F", "#FFB020", "#FFE14D", "#22B573", "#2FA8F5", "#7B5CFF"];
  for (let i = 0; i < 36; i++) {
    const etoile = i % 12 === 0;
    const c = h("div", { class: "confetti" + (etoile ? " et" : ""), style: `left:${Math.random() * 100}vw;animation-duration:${1.6 + Math.random() * .9}s;animation-delay:${Math.random() * .5}s;${etoile ? "" : `background:${C[i % 6]};width:${8 + Math.random() * 5}px;height:${12 + Math.random() * 8}px;--r:${Math.random() < .5 ? -1 : 1}`}` }, etoile ? "⭐" : null);
    (couche || document.body).append(c); setTimeout(() => c.remove(), 3200);
  }
}
const sansConfettis = () => document.querySelectorAll(".confetti").forEach(e => e.remove());
// Chevrons dessinés (remplacent les flèches emoji « touche bleue »)
const CHEV = { d: "M9 5l7 7-7 7", g: "M15 5l-7 7 7 7", h: "M5 15l7-7 7 7", b: "M5 9l7 7 7-7", re: "M4 12a8 8 0 1 0 2.4-5.7M4 4v4h4" };
const chev = (k, taille = 26) => h("span", { class: "chev", "aria-hidden": "true", html: `<svg viewBox="0 0 24 24" width="${taille}" height="${taille}"><path d="${CHEV[k]}" fill="none" stroke="currentColor" stroke-width="3.2" stroke-linecap="round" stroke-linejoin="round"/></svg>` });
const MASCOTTE = `<svg class="mascotte" viewBox="0 0 200 200" aria-hidden="true"><ellipse cx="100" cy="185" rx="55" ry="8" fill="rgba(0,0,0,.08)"/><path d="M40 120 Q20 150 35 165 Q55 150 62 135Z" fill="#E9E4F7"/><ellipse cx="100" cy="125" rx="62" ry="48" fill="#fff" stroke="#E3DDF3" stroke-width="4"/><circle cx="140" cy="78" r="34" fill="#fff" stroke="#E3DDF3" stroke-width="4"/><path d="M168 78 L192 86 L168 94Z" fill="#FF9F43"/><circle cx="148" cy="72" r="6" fill="#2B2147"/><circle cx="150" cy="70" r="2" fill="#fff"/><circle cx="134" cy="90" r="7" fill="#FFB3C7" opacity=".7"/><path d="M70 110 Q95 70 135 112 Q110 140 70 110Z" fill="#EEE9FB" stroke="#E3DDF3" stroke-width="3"/><path d="M150 40 q6 -14 14 -4 q4 -12 12 2" fill="none" stroke="#22B573" stroke-width="5" stroke-linecap="round"/><ellipse cx="160" cy="34" rx="9" ry="5" fill="#22B573" transform="rotate(-30 160 34)"/></svg>`;

/* ============ Navigation ============ */
let onglet = "histoires", couche = null;
const app = $("#app");
function rendre() {
  tais(); sansConfettis();
  app.innerHTML = "";
  if (!S.profils.length) return app.append(ecranBienvenue());
  const page = h("main", { class: "page" });
  page.append(entete());
  if (createur()) page.append(h("p", { class: "bandeau-createur" }, "🛠️ Mode créateur : tout est débloqué pour vérifier. À couper avant la vente (config.js)."));
  if (onglet === "histoires") page.append(...vueHistoires());
  if (onglet === "jeux") page.append(...vueJeux());
  if (onglet === "tresors") page.append(...vueTresors());
  app.append(page, barre());
  window.scrollTo(0, 0);
}
function barre() {
  const t = [["histoires", "📖", "Histoires"], ["jeux", "🎮", "Jeux"], ["tresors", "🏆", "Trésors"]];
  return h("nav", { class: "onglets" }, t.map(([id, em, nom]) => h("button", { class: "onglet", "aria-current": onglet === id ? "page" : null, onclick: () => { sfx.tap(); onglet = id; rendre(); } }, h("b", {}, em), nom)),
    h("button", { class: "onglet", onclick: () => { sfx.tap(); porteParents(() => ouvrirParents()); } }, h("b", {}, "🔒"), "Parents"));
}
function entete() {
  const p = P();
  const e = h("header", { class: "entete" },
    h("button", { class: "avatar", "aria-label": "Changer d'enfant", onclick: choisirProfil }, p.avatar),
    h("div", { class: "salut" }, h("p", { class: "muted small" }, "Bonjour"), h("h1", {}, p.nom + " !")),
    h("div", { class: "etoiles", "aria-label": pluriel(p.etoiles, "étoile") }, "⭐ ", p.etoiles));
  requestAnimationFrame(() => ajusteNom(e));
  return e;
}
addEventListener("resize", () => { const e = document.querySelector(".entete"); if (e) ajusteNom(e); });
// Un prénom long rétrécit pour tenir sur une ligne (jusqu'à 15 px) ; s'il ne tient toujours pas, il passe à la ligne.
function ajusteNom(e) {
  const t = e.querySelector(".salut h1");
  if (!t || !t.isConnected) return;
  t.style.fontSize = ""; t.classList.remove("coupe");
  let px = Math.floor(parseFloat(getComputedStyle(t).fontSize));
  while (t.scrollWidth > t.clientWidth + 1 && px > 15) { px -= 1; t.style.fontSize = px + "px"; }
  if (t.scrollWidth > t.clientWidth + 1) t.classList.add("coupe");
}
// Couche plein écran (lecteur, jeux) : le bouton retour d'Android la ferme.
// Chaque écran a sa « génération » : un minuteur lancé dans un écran fermé ne fait plus rien.
let generation = 0;
const apres = (ms, f) => { const g = generation; return setTimeout(() => { if (g === generation) f(); }, ms); };
function ouvrirCouche(el) {
  const remplace = !!couche;
  fermerCouche(true); couche = el; document.body.append(el); document.body.style.overflow = "hidden";
  try { remplace && history.state && history.state.couche ? history.replaceState({ couche: 1 }, "") : history.pushState({ couche: 1 }, ""); } catch {}
}
function fermerCouche(silencieux) {
  tais(); generation++; sansConfettis();
  if (!couche) return;
  couche.remove(); couche = null; document.body.style.overflow = "";
  if (silencieux) return;
  try { if (history.state && history.state.couche) { retourInterne++; history.back(); } } catch {}
  rendre();
}
// Bouton retour d'Android : ferme d'abord la fenêtre ouverte, puis l'écran plein (jeu, histoire), puis revient à l'onglet Histoires.
// Une entrée « garde » dans l'historique évite de quitter l'appli au premier appui.
const garde = () => { try { if (!(history.state && history.state.garde)) history.pushState({ garde: 1 }, ""); } catch {} };
let retourInterne = 0; // nos propres history.back() : on ne referme rien quand ils arrivent
addEventListener("popstate", e => {
  if (retourInterne > 0) { retourInterne--; return; }
  if (document.querySelector(".voile:not(.pause)")) {
    fermerBoite();
    try { couche ? history.pushState({ couche: 1 }, "") : garde(); } catch {}
    return;
  }
  if (couche) { generation++; couche.remove(); couche = null; document.body.style.overflow = ""; tais(); rendre(); return; }
  if (!(e.state && e.state.garde) && onglet !== "histoires") { onglet = "histoires"; rendre(); garde(); }
});

/* ============ Bienvenue et profils ============ */
function ecranBienvenue() {
  let avatar = AVATARS[0];
  const nom = h("input", { class: "champ", placeholder: "Ton prénom", maxlength: 16, autocomplete: "off", style: "font-size:1.3rem;text-align:center" });
  const avs = h("div", { class: "row wrap", style: "justify-content:center" }, AVATARS.map((a, k) => h("button", { class: "avatar", "aria-label": NOMS_AVATARS[k], "aria-pressed": String(a === avatar), style: a === avatar ? "outline:4px solid var(--violet)" : "", onclick: e => { avatar = a; sfx.tap(); avs.querySelectorAll(".avatar").forEach(b => { b.style.outline = ""; b.setAttribute("aria-pressed", "false"); }); e.currentTarget.style.outline = "4px solid var(--violet)"; e.currentTarget.setAttribute("aria-pressed", "true"); } }, a)));
  return h("main", { class: "page full", style: "align-items:center;justify-content:center;text-align:center;max-width:560px" },
    h("div", { html: MASCOTTE, class: "saute" }),
    h("h1", {}, "Bienvenue dans Verset School Junior !"),
    h("p", { class: "muted" }, "Des histoires de la Bible, des jeux et des surprises. Comment tu t'appelles ?"),
    nom, h("p", { class: "muted small" }, "Choisis ton animal :"), avs,
    h("button", { class: "btn vert large", onclick: () => { sfx.bravo(); nouveauProfil(nom.value.trim(), avatar); rendre(); setTimeout(() => dire("Bonjour " + P().nom + " ! Choisis une histoire."), 300); } }, "C'est parti ! 🚀"),
    h("p", { class: "parent-info" }, "👨‍👩‍👧 Pour les parents : sans publicité, sans compte, aucune donnée envoyée. ", HIST.filter(x => x.gratuit).length + " histoires et plusieurs jeux gratuits ; le reste avec Premium."));
}
function choisirProfil() {
  sfx.tap();
  const b = boite(h("h2", { class: "center" }, "Qui joue ?"),
    h("div", { class: "col" }, S.profils.map(p => h("button", { class: "btn blanc large", style: "justify-content:flex-start", onclick: () => { S.actif = p.id; save(); fermerBoite(); rendre(); } }, h("span", { style: "font-size:2rem" }, p.avatar), p.nom, p.id === S.actif ? " ✅" : ""))),
    h("button", { class: "btn violet large", onclick: () => { fermerBoite(); porteParents(() => { ouvrirParents(); }); } }, "➕ Ajouter un enfant (parents)"));
  return b;
}

/* ============ Fenêtres ============ */
function boite(...kids) { const ae = document.activeElement, dedans = ae && ae.closest && ae.closest(".voile"); const avant = dedans ? dedans._avant : ae; fermerBoite(true); const v = h("div", { class: "voile", onclick: e => { if (e.target === v) fermerBoite(); } }, h("div", { class: "boite", role: "dialog", "aria-modal": "true" }, ...kids)); document.body.append(v); [...document.body.children].forEach(el => { if (el !== v && !el.inert && !el.classList.contains("voile") && !el.classList.contains("intro")) { el.inert = true; el.dataset.inerte = "1"; } }); v.onkeydown = e => { if (e.key === "Escape") fermerBoite(); }; v._avant = avant; requestAnimationFrame(() => v.querySelector("input,button")?.focus({ preventScroll: true })); return v; }
// Pendant qu'une fenêtre est ouverte, la page derrière est inerte (le lecteur d'écran et le clavier restent dans la fenêtre).
// Fenêtre en deux parties : en paysage sur téléphone, le titre à gauche et les boutons à droite (rien de caché en bas).
const deuxCol = (g, d) => [h("div", { class: "boite-g" }, ...g), h("div", { class: "boite-d" }, ...d)];
// À la fermeture, le clavier et le lecteur d'écran reviennent sur le bouton qui avait ouvert la fenêtre (s'il est encore là).
function fermerBoite(remplace) { remplace = remplace === true; let avant = null; document.querySelectorAll(".voile:not(.pause)").forEach(v => { avant = v._avant || avant; v.remove(); }); document.querySelectorAll("[data-inerte]").forEach(el => { el.inert = false; delete el.dataset.inerte; }); if (!remplace && avant && avant.isConnected && avant !== document.body && !avant.closest(".voile")) try { avant.focus({ preventScroll: true }); } catch {} }

/* Porte parentale : un code à 4 chiffres choisi par le parent.
   Pour le créer (ou le retrouver), une multiplication écrite en toutes lettres, trop difficile pour un enfant. */
const UNITES = ["zéro", "un", "deux", "trois", "quatre", "cinq", "six", "sept", "huit", "neuf", "dix", "onze", "douze", "treize", "quatorze", "quinze", "seize", "dix-sept", "dix-huit", "dix-neuf"];
const DIZAINES = ["", "", "vingt", "trente", "quarante", "cinquante", "soixante", "soixante", "quatre-vingt", "quatre-vingt"];
function enLettres(n) {
  if (n < 20) return UNITES[n];
  if (n < 100) {
    const d = Math.floor(n / 10), u = n % 10;
    if (d === 7 || d === 9) return DIZAINES[d] + (d === 7 && u === 1 ? "-et-" : "-") + UNITES[10 + u];
    if (u === 0) return DIZAINES[d] + (d === 8 ? "s" : "");
    return DIZAINES[d] + (u === 1 && d !== 8 ? "-et-" : "-") + UNITES[u];
  }
  const c = Math.floor(n / 100), r = n % 100;
  return (c > 1 ? UNITES[c] + "-cent" + (r ? "" : "s") : "cent") + (r ? "-" + enLettres(r) : "");
}
function clavier(touche) {
  const t = v => h("button", { class: "btn blanc", "aria-label": v === "⌫" ? "Effacer" : v === "✖" ? "Fermer" : String(v), onclick: () => { sfx.tap(); v === "✖" ? fermerBoite() : touche(v); } }, v);
  return h("div", { class: "pave" }, [1, 2, 3, 4, 5, 6, 7, 8, 9].map(t), t("⌫"), t(0), t("✖"));
}
function points() { return h("div", { class: "points", "aria-hidden": "true" }, [0, 1, 2, 3].map(() => h("i"))); }
const majPoints = (pts, n) => [...pts.children].forEach((e, k) => e.classList.toggle("on", k < n));
function secoue(el, puis) { sfx.faux(); el.classList.add("secoue"); setTimeout(() => { el.classList.remove("secoue"); puis && puis(); }, 450); }

// Le code parent n'est jamais gardé en clair : seule son empreinte (SHA-256) est enregistrée.
async function empreinte(code) {
  const t = "vsjunior-pin:" + code;
  if (window.crypto && crypto.subtle) return [...new Uint8Array(await crypto.subtle.digest("SHA-256", new TextEncoder().encode(t)))].map(x => x.toString(16).padStart(2, "0")).join("");
  let h1 = 2166136261; for (const c of t) h1 = Math.imul(h1 ^ c.charCodeAt(0), 16777619); return "f" + (h1 >>> 0).toString(16);
}
async function codeEstBon(saisie) {
  if (S.pin) { const bon = saisie === S.pin; if (bon) { S.pinH = await empreinte(saisie); delete S.pin; save(); } return bon; }
  return !!S.pinH && (await empreinte(saisie)) === S.pinH;
}
function porteParents(ok) {
  if (!S.pin && !S.pinH) return questionAdulte(() => nouveauCode(ok), "Première visite : créons votre code parent.");
  let saisie = "";
  const pts = points(), msg = h("p", { class: "center small", role: "status", style: "min-height:1.4em;color:var(--rouge)" });
  const bloque = () => { const r = (S.pinBloque || 0) - Date.now(); msg.textContent = r > 0 ? `Trop d'essais. Réessayez dans ${Math.ceil(r / 1000)} secondes.` : ""; return r > 0; };
  const pave = clavier(v => {
    if (bloque()) return;
    if (v === "⌫") { saisie = saisie.slice(0, -1); return majPoints(pts, saisie.length); }
    if (saisie.length >= 4) return;
    saisie += v; majPoints(pts, saisie.length);
    if (saisie.length < 4) return;
    setTimeout(async () => {
      if (!pts.isConnected) return;
      if (await codeEstBon(saisie)) { S.pinErreurs = 0; S.pinBlocages = 0; save(); fermerBoite(); ok(); return; }
      S.pinErreurs = (S.pinErreurs || 0) + 1;
      // 3 erreurs : blocage de 30 s, puis 1 min, 2 min… jusqu'à 4 min.
      if (S.pinErreurs >= 3) { S.pinErreurs = 0; S.pinBlocages = (S.pinBlocages || 0) + 1; S.pinBloque = Date.now() + 30000 * Math.min(8, 2 ** (S.pinBlocages - 1)); }
      save(); secoue(pts, () => { saisie = ""; majPoints(pts, 0); bloque(); });
    }, 150);
  });
  boite(...deuxCol([h("h2", { class: "center" }, "🔒 Espace parents"), h("p", { class: "center muted" }, "Entrez votre code parent."), pts, msg], [pave,
    h("button", { class: "small", style: "color:var(--violet-d);font-weight:800;padding:8px", onclick: () => questionAdulte(() => nouveauCode(() => { S.pinReinit = Date.now(); save(); ok(); }), "Code oublié : répondez à cette question pour en choisir un nouveau.", true) }, "Code oublié ?")]));
  bloque();
}
// Avertit le parent pendant 30 jours si le code a été remplacé par « Code oublié ? ».
const reinitRecente = () => Number.isFinite(S.pinReinit) && S.pinReinit <= Date.now() && Date.now() - S.pinReinit < 30 * 864e5;
// « difficile » (Code oublié) : deux nombres à deux chiffres — facile avec une calculatrice, hors de portée d'un enfant de 3 à 9 ans.
function questionAdulte(ok, intro, difficile = false) {
  const a = difficile ? 21 + Math.floor(Math.random() * 78) : 12 + Math.floor(Math.random() * 38), b = difficile ? 13 + Math.floor(Math.random() * 37) : 3 + Math.floor(Math.random() * 7);
  let saisie = "";
  const ecran = h("div", { class: "ecran-code" }, " ");
  const maj = () => { ecran.textContent = saisie || " "; };
  boite(...deuxCol([h("h2", { class: "center" }, "🔒 Question pour les grands"), h("p", { class: "center muted small" }, intro),
    h("p", { class: "center" }, "Combien font :"), h("p", { class: "center", style: "font-size:1.3rem;font-weight:900" }, `${enLettres(a)} fois ${enLettres(b)} ?`),
    difficile ? h("p", { class: "center muted small" }, "Vous pouvez utiliser une calculatrice.") : null,
    ecran], [clavier(v => { if (v === "⌫") saisie = saisie.slice(0, -1); else if (saisie.length < (difficile ? 4 : 3)) saisie += v; maj(); }),
    h("button", { class: "btn vert large", onclick: () => {
      const r = (S.pinBloque || 0) - Date.now();
      if (r > 0) return toast(`Trop d'essais. Réessayez dans ${Math.ceil(r / 1000)} secondes.`);
      if (+saisie === a * b) { S.qErreurs = 0; save(); return ok(); }
      S.qErreurs = (S.qErreurs || 0) + 1;
      if (S.qErreurs >= 3) { S.pinBloque = Date.now() + 30000 * Math.min(8, 2 ** ((S.qBlocages = (S.qBlocages || 0) + 1) - 1)); S.qErreurs = 0; }
      save(); secoue(ecran, () => ecran.isConnected && questionAdulte(ok, intro, difficile)); } }, "Valider")]));
}
function nouveauCode(ok, etape = 1, premier = "") {
  let saisie = "";
  const pts = points(), msg = h("p", { class: "center small", role: "status", style: "min-height:1.4em;color:var(--rouge)" });
  boite(...deuxCol([h("h2", { class: "center" }, etape === 1 ? "🔑 Choisissez votre code parent" : "🔑 Confirmez le code"),
    h("p", { class: "center muted small" }, etape === 1 ? "4 chiffres, à garder pour vous. Il protège l'espace parents, les achats et la limite de temps d'écran." : "Tapez le même code une deuxième fois."),
    pts, msg], [clavier(v => {
      if (v === "⌫") { saisie = saisie.slice(0, -1); return majPoints(pts, saisie.length); }
      if (saisie.length >= 4) return;
      saisie += v; majPoints(pts, saisie.length);
      if (saisie.length < 4) return;
      setTimeout(async () => {
        if (etape === 1) {
          if (/^(\d)\1{3}$/.test(saisie) || "0123456789".includes(saisie) || "9876543210".includes(saisie)) { msg.textContent = "Ce code est trop facile à deviner, choisissez-en un autre."; return secoue(pts, () => { saisie = ""; majPoints(pts, 0); }); }
          return nouveauCode(ok, 2, saisie);
        }
        if (saisie !== premier) { msg.textContent = "Les deux codes ne sont pas pareils. On recommence."; return secoue(pts, () => setTimeout(() => pts.isConnected && nouveauCode(ok), 900)); }
        S.pinH = await empreinte(saisie); delete S.pin; S.pinErreurs = 0; S.pinBloque = 0; S.pinBlocages = 0; save(); fermerBoite(); sfx.bravo(); toast("Code parent enregistré 🔑"); ok && ok();
      }, 150);
    })]));
}

/* Contenu verrouillé */
function verrouille() {
  sfx.tap(); dire("C'est une surprise ! Demande à un adulte de ta famille.");
  boite(h("div", { class: "medaillon-cadeau", "aria-hidden": "true" }, "🎁"),
    h("h2", { class: "center" }, "C'est une surprise Premium !"),
    h("p", { class: "center muted" }, "Demande à un adulte de ta famille de débloquer toutes les histoires et tous les jeux."),
    h("button", { class: "btn violet large", onclick: () => { fermerBoite(); porteParents(() => ouvrirParents("abonnement")); } }, "Je suis un parent"),
    h("button", { class: "btn blanc large", onclick: fermerBoite }, "Plus tard"));
}

/* ============ Histoires ============ */
let filtreH = "tout";
const testament = x => /^(Matthieu|Marc|Luc|Jean|Actes)/.test(x.ref) ? "nt" : "at";
function vueHistoires() {
  const p = P();
  const lus = HIST.filter(x => p.lus[x.id]).length;
  return [
    carteDuJour(p),
    cartesCroissance(p),
    h("div", { class: "duo" },
      h("button", { class: "btn blanc large", onclick: () => { sfx.tap(); ecranPrieres(); } }, "🙏 Prières"),
      h("button", { class: "btn large soir-btn", onclick: () => { sfx.tap(); choisirSoir(); } }, "🌙 Histoire du soir")),
    h("div", { class: "row between wrap" }, h("h2", {}, "📖 Choisis une histoire"), h("span", { class: "muted small" }, `${lus} / ${HIST.length} lues`)),
    h("div", { class: "seg filtre", role: "group", "aria-label": "Trier les histoires" }, [["tout", "Toutes"], ["at", "📜 Ancien"], ["nt", "✝️ Nouveau"]].concat(Object.keys(P().fav || {}).length || filtreH === "fav" ? [["fav", "❤️ Mes préférées"]] : []).map(([k, t]) =>
      h("button", { "aria-pressed": String(filtreH === k), "aria-label": { at: "Ancien Testament", nt: "Nouveau Testament", fav: "Mes histoires préférées" }[k] || t, onclick: () => { filtreH = k; sfx.tap(); const y = scrollY; rendre(); scrollTo(0, y); } }, t))),
    h("button", { class: "btn blanc hasard", onclick: () => { sfx.tap(); const P0 = P(), dispo = HIST.filter(x => ouvert(x) && (filtreH === "tout" || (filtreH === "fav" ? estFav(x.id) : testament(x) === filtreH))), pasLues = dispo.filter(x => !P0.lus[x.id]); const pool = pasLues.length ? pasLues : dispo; if (!pool.length) return toast("Aucune histoire ici pour l'instant"); lireHistoire(pool[Math.floor(Math.random() * pool.length)]); } }, "🎲 Une histoire au hasard"),
    h("div", { class: "grille" }, [...HIST].filter(x => filtreH === "tout" || (filtreH === "fav" ? estFav(x.id) : testament(x) === filtreH)).sort((a, b) => ouvert(b) - ouvert(a)).map(x => {
      const ok = ouvert(x);
      return h("button", { class: "tuile" + (ok ? "" : " verrou"), style: `background:${grad(x.ciel)}`, "aria-label": x.titre + (ok ? "" : ", verrouillée"), onclick: () => ok ? lireHistoire(x) : verrouille() },
        h("span", { class: "em" }, x.emoji), h("span", { class: "t" }, x.titre),
        !ok ? h("span", { class: "badge" }, "🔒") : p.lus[x.id] ? h("span", { class: "badge" }, p.quiz[x.id] === 3 ? "🌟" : "✅") : null);
    })),
    filtreH === "fav" && !HIST.some(x => estFav(x.id)) ? h("p", { class: "muted center" }, "Touche le cœur 🤍 en haut d'une histoire pour la garder ici !") : null
  ];
}

// Accueil : « Mon chemin avec Dieu » et « Les versets de mon cœur ».
function cartesCroissance(p) {
  const ici = etapeActuelle(p), dus = versetsDus(p).length, nbV = Object.keys(coeurs(p)).length;
  return h("div", { class: "croissance" },
    h("button", { class: "carte-cr chemin-cr", onclick: ecranChemin, "aria-label": "Mon chemin avec Dieu" + (ici ? ", prochaine étape : " + ici.titre : "") },
      h("span", { class: "em", "aria-hidden": "true" }, "👣"), h("span", { class: "t" }, "Mon chemin"),
      h("span", { class: "s" }, ici ? ici.emoji + " " + ici.titre : "Chemin terminé ! 🏆"),
      ici ? pastilles(p, ici.id) : null),
    h("button", { class: "carte-cr coeur-cr", onclick: ecranVersets, "aria-label": "Les versets de mon cœur" + (dus ? ", " + pluriel(dus, "verset à revoir", "versets à revoir") : "") },
      h("span", { class: "em", "aria-hidden": "true" }, "💖"), h("span", { class: "t" }, "Mes versets"),
      h("span", { class: "s" }, dus ? pluriel(dus, "à revoir", "à revoir") : nbV ? pluriel(nbV, "verset gardé", "versets gardés") : "Bientôt ici !"),
      dus ? h("span", { class: "pastille-du", "aria-hidden": "true" }, dus > 9 ? "9+" : String(dus)) : null));
}
// « L'histoire du jour » : une histoire ouverte, la même toute la journée. La lire jusqu'au verset donne 2 étoiles bonus une fois par jour.
function histoireDuJour() {
  const dispo = HIST.filter(ouvert), d = today();
  let n = 0; for (const c of d) n = (n * 31 + c.charCodeAt(0)) % 9973;
  return dispo[n % dispo.length];
}
function carteDuJour(p) {
  const x = histoireDuJour(), fait = p.jour && p.jour.date === today();
  return h("button", { class: "du-jour", style: `background:${grad(x.ciel)}`, "aria-label": "L'histoire du jour : " + x.titre + (fait ? ", déjà lue aujourd'hui" : ""), onclick: () => lireHistoire(x) },
    h("span", { class: "em" }, x.emoji),
    h("span", { class: "col" }, h("span", { class: "s" }, fait ? "Bravo, c'est fait pour aujourd'hui ! ✅" : "☀️ L'histoire du jour · +2 ⭐"), h("span", { class: "t" }, x.titre),
      serieActive(p) > 1 ? h("span", { class: "s" }, `🔥 ${p.jour.serie} jours de suite`) : null));
}
function serieActive(p) {
  if (!p.jour) return 0;
  const hier = new Date(); hier.setDate(hier.getDate() - 1);
  return p.jour.date === today() || p.jour.date === dateLocale(hier) ? p.jour.serie : 0;
}
function bonusDuJour(hist) {
  const p = P(), d = today();
  if (hist.id !== histoireDuJour().id || (p.jour && p.jour.date === d)) return;
  const hier = new Date(); hier.setDate(hier.getDate() - 1);
  const h2 = hier.getFullYear() + "-" + String(hier.getMonth() + 1).padStart(2, "0") + "-" + String(hier.getDate()).padStart(2, "0");
  const serie = p.jour && p.jour.date === h2 ? p.jour.serie + 1 : 1;
  p.jour = { date: d, serie, max: Math.max(serie, (p.jour && p.jour.max) || 0) };
  gagne(2); save();
  setTimeout(() => toast(p.jour.serie > 1 ? `Histoire du jour : +2 ⭐ · 🔥 ${p.jour.serie} jours de suite !` : "Histoire du jour : +2 ⭐"), 600);
}

// Petites prières à dire avec l'enfant (texte original, pas un verset biblique : relu par le pasteur, voir PASTEUR.md).
const PRIERES = [
  { id: "matin", em: "🌅", titre: "Le matin", c: ["#C2410C", "#FBBF24"], texte: "Merci Seigneur pour cette nouvelle journée. Garde-moi aujourd'hui, et aide-moi à être gentil avec tout le monde. Amen." },
  { id: "repas", em: "🍽️", titre: "Avant de manger", c: ["#15803D", "#4ADE80"], texte: "Merci Seigneur pour ce bon repas, et pour ceux qui l'ont préparé. Pense à ceux qui n'ont pas assez à manger. Amen." },
  { id: "merci", em: "💛", titre: "Merci", c: ["#BE185D", "#F472B6"], texte: "Merci Seigneur pour ma famille, pour mes amis, et pour tout ce que tu me donnes. Tu es si bon ! Amen." },
  { id: "pardon", em: "🤗", titre: "Pardon", c: ["#6D28D9", "#A78BFA"], texte: "Seigneur, aujourd'hui je n'ai pas toujours été sage. Pardonne-moi, et aide-moi à faire mieux demain. Amen." },
  { id: "soir", em: "🌙", titre: "Le soir", c: ["#1E3A8A", "#818CF8"], texte: "Merci Seigneur pour cette journée. Garde ceux que j'aime, et veille sur moi pendant que je dors. Amen." }
];
// « Histoire du soir » : lumière douce, pas de bruitages, pages qui tournent seules, prière du soir à la fin.
function choisirSoir() {
  const dispo = shuffle(HIST.filter(ouvert)).slice(0, 3);
  boite(...deuxCol([h("div", { class: "center", style: "font-size:3rem" }, "🌙"), h("h2", { class: "center" }, "Quelle histoire ce soir ?"),
    h("p", { class: "center muted small" }, "Le conteur lit doucement et tourne les pages tout seul. Installe-toi bien !")],
    [...dispo.map(x => h("button", { class: "btn blanc large", onclick: () => { fermerBoite(); lireHistoire(x, true); } }, x.emoji + " " + x.titre)),
    h("button", { class: "btn blanc", onclick: fermerBoite }, "Plus tard")]));
  dire("Quelle histoire ce soir ?", null);
}
function ecranPrieres() {
  const zone = h("div", { class: "corps", style: "justify-content:flex-start" });
  coucheJeu("🙏 Mes petites prières", ["#0EA5E9", "#BAE6FD"], zone);
  zone.append(h("div", { class: "texte center" }, h("p", {}, "Touche une prière pour l'écouter, puis dis-la avec ta famille."), h("p", { class: "muted small" }, "Tu peux aussi parler à Dieu avec tes propres mots !")),
    h("div", { class: "prieres" }, PRIERES.map(x => {
      const b = h("button", { class: "priere", style: `background:${grad(x.c)}`, "aria-expanded": "false" },
        h("span", { class: "em" }, x.em), h("span", { class: "col" }, h("span", { class: "t" }, x.titre), h("span", { class: "txt" }, x.texte)));
      b.onclick = () => {
        zone.querySelectorAll(".priere").forEach(o => { if (o !== b) { o.classList.remove("ouverte"); o.setAttribute("aria-expanded", "false"); } });
        const ouv = !b.classList.contains("ouverte"); b.classList.toggle("ouverte", ouv); b.setAttribute("aria-expanded", String(ouv));
        if (ouv) { SONS.harpe(); dire(x.texte, null, true); const p = P(); p.prieres = p.prieres || {}; if (!p.prieres[x.id]) { p.prieres[x.id] = 1; gagne(1); toast("+1 ⭐"); } save(); } else tais();
      };
      return b;
    })));
  dire("Mes petites prières. Touche une prière pour l'écouter.");
}

// Une scène de 5 images ou plus ne doit jamais dépasser de l'écran : on réduit la taille juste ce qu'il faut.
// Illustrations peintes : histoire → nombre de pages illustrées (fichiers illus/<id>-<page>.webp).
// Une histoire absente de la liste garde ses émojis animés.
const ILLUS = { creation: 6, noe: 6, david: 5, noel: 5, enfants: 5 };
function illustration(id, i) {
  if (!(i < (ILLUS[id] || 0))) return null;
  const img = h("img", { src: `illus/${id}-${i + 1}.webp`, alt: "", decoding: "async", draggable: "false" });
  // Si l'image ne se charge pas (hors connexion, jamais vue), on garde un cadre doux plutôt qu'une icône cassée.
  img.onerror = () => img.parentElement && img.parentElement.classList.add("vide");
  img.onload = () => img.parentElement && img.parentElement.classList.add("prete");
  img.onclick = () => { img.classList.remove("hop"); void img.offsetWidth; img.classList.add("hop"); SONS.pop(2); };
  return img;
}
function ajusteScene(sc) {
  const fit = () => {
    if (!sc.isConnected) return removeEventListener("resize", fit);
    sc.style.fontSize = "";
    const par = sc.parentElement, cs = getComputedStyle(par), spans = [...sc.children];
    if (!par || !spans.length) return;
    let dispo = par.clientWidth - parseFloat(cs.paddingLeft) - parseFloat(cs.paddingRight);
    const mw = getComputedStyle(sc).maxWidth; if (mw.endsWith("%")) dispo *= parseFloat(mw) / 100; else if (mw.endsWith("px")) dispo = Math.min(dispo, parseFloat(mw));
    const besoin = sc.scrollWidth > sc.clientWidth ? sc.scrollWidth : Math.max(...spans.map(e => e.offsetLeft + e.offsetWidth)) - Math.min(...spans.map(e => e.offsetLeft));
    if (besoin > dispo) sc.style.fontSize = (parseFloat(getComputedStyle(sc).fontSize) * dispo / besoin * .94) + "px";
  };
  requestAnimationFrame(fit); addEventListener("resize", fit);
}
function lireHistoire(hist, soir = false) {
  if (!soir) sfx.tap();
  const p = P();
  const n = hist.pages.length;
  let i = 0, minuteur = null, precedent = -1;
  const lect = h("div", { class: "lecteur" + (soir ? " soir" : ""), style: `background:${grad(hist.ciel)}` });
  const progres = h("div", { class: "progress" }, [...Array(n + 2)].map(() => h("i")));
  const corps = h("div", { class: "corps" });
  const bas = h("div", { class: "bas" });
  let fx = h("div", { class: "fx" });
  lect.append(fx, h("div", { class: "haut" }, h("button", { class: "rond", "aria-label": "Fermer", onclick: () => fermerCouche() }, "✖"), progres,
    boutonCoeur(hist), h("button", { class: "rond", "aria-label": "Écouter", onclick: () => { sfx.tap(); lireAVoix(); } }, "🔊")), corps, bas);

  let texteCourant = "", fichier = null;
  // Le soir, les pages tournent toutes seules quand le conteur a fini (2 secondes de calme entre deux pages).
  const actif = () => couche === lect && !document.hidden && !document.querySelector(".pause");
  const lireAVoix = () => dire(texteCourant, fichier, true, soir && i <= n ? () => { const id = paroleId, ici = i;
    apres(2000, () => { if (id === paroleId && ici === i && actif()) { i++; maj(); } }); } : null);
  const changeFx = type => { const nv = ambiance(type); fx.replaceWith(nv); fx = nv; };
  function maj() {
    clearTimeout(minuteur);
    [...progres.children].forEach((e, k) => e.classList.toggle("on", k <= i));
    corps.innerHTML = ""; bas.innerHTML = "";
    // Tourner la page : la nouvelle page glisse doucement dans le sens de la lecture.
    corps.classList.remove("avance", "recule"); void corps.offsetWidth;
    if (precedent >= 0 && precedent !== i) corps.classList.add(i > precedent ? "avance" : "recule");
    precedent = i;
    let delai = 350;
    if (i < n) {
      const pg = hist.pages[i];
      changeFx(pg.anim);
      const jouerSon = () => pg.son && SONS[pg.son[1]] ? SONS[pg.son[1]]() : SONS.pop(Math.random() * 8);
      const illu = illustration(hist.id, i);
      const sc = illu ? h("div", { class: "scene illu", "aria-hidden": "true" }, illu) : h("div", { class: "scene" + (MOUVEMENT[pg.anim] ? " " + MOUVEMENT[pg.anim] : ""), "aria-hidden": "true" }, pg.scene.split(" ").map((e, k) => {
        // L'arche de Noé : notre dessin en bois plutôt que l'émoji 🚢, qui s'affiche en paquebot moderne.
        const s = e === "🚢" ? h("span", { class: "em-arche", style: `animation-delay:${k * .12}s`, html: ARCHE_SVG }) : h("span", { style: `animation-delay:${k * .12}s` }, e);
        s.onclick = () => { s.classList.remove("hop"); void s.offsetWidth; s.classList.add("hop"); SONS.pop(k * 3); };
        return s;
      }));
      corps.append(sc, h("p", { class: "texte" }, typo(pg.texte)));
      if (!illu) ajusteScene(sc);
      texteCourant = (i === 0 ? hist.titre + ". " : "") + pg.texte;
      fichier = fichierConteur(hist.id, i);
      if (pg.son && !soir) {
        minuteur = apres(300, jouerSon);
        delai = 1100;
      }
      bas.append(h("button", { class: "btn blanc retour", style: i === 0 ? "visibility:hidden" : null, "aria-label": "Page précédente", onclick: () => { sfx.page(); i--; maj(); } }, chev("g")),
        h("button", { class: "btn", onclick: () => { sfx.page(); i++; maj(); } }, "Suite", chev("d")));
    } else if (i === n) {
      changeFx("eclat");
      corps.append(h("div", { class: "scene", "aria-hidden": "true" }, "📜"),
        h("div", { class: "verset" }, h("p", { class: "muted small" }, "Le verset à retenir"), h("q", {}, vt(hist.verset.texte)), h("p", { class: "ref" }, hist.verset.ref)));
      texteCourant = "Le verset à retenir. " + hist.verset.texte + " " + hist.verset.ref.replace(":", ", verset ");
      fichier = fichierConteur(hist.id, n);
      if (!soir) SONS.magie();
      if (!p.lus[hist.id]) { p.lus[hist.id] = true; gagne(1); }
      { const j = journal(p); if (!j.h.includes(hist.id)) j.h.push(hist.id); save(); }
      bonusDuJour(hist);
      bas.append(h("button", { class: "btn blanc retour", "aria-label": "Page précédente", onclick: () => { sfx.page(); i--; maj(); } }, chev("g")),
        h("button", { class: "btn violet", onclick: () => { sfx.page(); i++; maj(); } }, soir ? "Suite" : "Le quiz !", chev("d")));
    } else if (soir) {
      changeFx("nuit");
      const pr = PRIERES.find(x => x.id === "soir");
      corps.append(h("div", { class: "scene", "aria-hidden": "true" }, "🌙 😴 ⭐"),
        h("div", { class: "verset" }, h("p", { class: "muted small" }, "Petite prière du soir"), h("q", {}, pr.texte)),
        h("p", { class: "texte" }, "Bonne nuit, " + p.nom + " ! 💤"));
      texteCourant = "Avant de dormir, disons ensemble la petite prière du soir. " + pr.texte + " Bonne nuit, " + p.nom + " !";
      fichier = null;
      p.soirs = (p.soirs || 0) + 1; save();
      bas.append(h("span"), h("button", { class: "btn violet", onclick: () => fermerCouche() }, "Bonne nuit 🌙"));
    } else {
      changeFx("");
      fichier = null;
      quiz(hist, corps, bas, txt => { texteCourant = txt; fichier = null; if (S.reglages.voix) lireAVoix(); }, () => changeFx("fete"));
      return;
    }
    tais();
    if (S.reglages.voix || soir) { const ici = i; setTimeout(() => { if (ici === i && actif()) lireAVoix(); }, soir ? 900 : delai); }
  }
  ouvrirCouche(lect); maj();
}

function quiz(hist, corps, bas, annonce, feteFin) {
  const p = P();
  let q = 0, score = 0, essai = 0;
  function pose() {
    corps.innerHTML = ""; bas.innerHTML = "";
    const Q = hist.quiz[q];
    const bonne = Q.choix[Q.bon], melange = shuffle(Q.choix);
    corps.append(h("div", { class: "quiz-em", "aria-hidden": "true" }, hist.emoji),
      h("p", { class: "texte quiz-q" },
        h("span", { class: "quiz-pas", role: "img", "aria-label": `Question ${q + 1} sur ${hist.quiz.length}` }, hist.quiz.map((_, k) => h("i", { class: k < q ? "fait" : k === q ? "ici" : "" }))),
        typo(Q.q)),
      h("div", { class: "choix" + (melange.some(c => c.length > 24) ? " longues" : "") }, melange.map(c => h("button", { class: "btn blanc large rep", onclick: e => {
        if (e.target.closest(".ecoute")) return;
        const b = e.currentTarget;
        if (c === bonne) {
          sfx.bon(); b.classList.add("bon"); if (essai === 0) score++;
          corps.querySelectorAll(".choix .btn").forEach(x => x.disabled = true);
          apres(900, () => { q++; essai = 0; q < hist.quiz.length ? pose() : fin(); });
        } else { sfx.faux(); essai++; b.classList.add("faux", "secoue"); b.disabled = true; }
      } }, h("span", {}, c), h("span", { class: "ecoute", role: "button", "aria-label": "Écouter : " + c, onclick: e => { e.stopPropagation(); dire(c, null, true); } }, "🔊")))));
    annonce(Q.q + " " + melange.join(", ou, "));
  }
  function fin() {
    const avant = p.quiz[hist.id] || 0;
    if (score > avant) gagne(score - avant);
    p.quiz[hist.id] = Math.max(score, avant); save();
    corps.innerHTML = ""; bas.innerHTML = "";
    sfx.bravo(); confettis(); feteFin && feteFin();
    corps.append(h("div", { class: "scene saute" }, hist.emoji),
      h("div", { class: "texte center" }, h("h1", {}, score === 3 ? "Parfait !" : score ? "Bravo !" : "Bien essayé !"),
        h("p", { class: "etoiles-res" }, [0, 1, 2].map(k => h("span", { class: "etoile-res" + (k < score ? " ok" : ""), style: `animation-delay:${.25 + k * .3}s` }, "⭐"))),
        h("p", { class: "muted" }, "Tu as gagné l'autocollant de l'histoire pour ton album !")),
      hist.famille ? h("div", { class: "famille" }, h("p", { class: "muted small" }, "👨‍👩‍👧 Pour en parler en famille"), h("p", {}, typo(hist.famille)), boutonParle(hist)) : null);
    for (let k = 0; k < score; k++) setTimeout(() => { try { SONS.pop(k * 4); } catch {} }, 250 + k * 300);
    annonce(score === 3 ? "Bravo, parfait ! Tu as gagné l'autocollant de l'histoire." : "Bravo ! Tu as gagné l'autocollant de l'histoire.");
    bas.append(h("button", { class: "btn blanc", "aria-label": "Accueil", onclick: () => { fermerCouche(); rendre(); } }, "🏠"),
      FICHES[hist.id] ? h("button", { class: "btn violet", onclick: () => { sfx.page(); pagePriere(hist, corps, bas, annonce, () => pageBilan(hist, corps, bas, annonce)); } }, "Prions 🙏", chev("d"))
        : h("button", { class: "btn vert", onclick: () => { fermerCouche(); onglet = "jeux"; rendre(); } }, "Jouer 🎮"));
  }
  pose();
}

/* ============ Mon chemin avec Dieu ============ */
// Chaque histoire est une étape complète : écouter, répondre au quiz, en parler en famille, prier, revoir le verset.
const FICHES = window.FICHES || {};
const CHAPITRES = [
  { t: "Au commencement", em: "🌍", ids: ["creation", "noe", "babel", "abraham", "jacob", "joseph"] },
  { t: "Dieu libère son peuple", em: "🌊", ids: ["moise", "jericho", "gedeon", "ruth", "samuel", "david"] },
  { t: "Rois et prophètes", em: "👑", ids: ["elie", "naaman", "jonas", "josias"] },
  { t: "Fidèles loin de chez eux", em: "🦁", ids: ["fournaise", "daniel", "esther", "nehemie"] },
  { t: "Jésus vient parmi nous", em: "⭐", ids: ["noel", "temple", "peche", "toit", "tempete", "pains", "pierre"] },
  { t: "Ce que Jésus enseigne", em: "🐑", ids: ["marthe", "samaritain", "brebis", "prodigue", "veuve"] },
  { t: "Jésus guérit et pardonne", em: "🤗", ids: ["merci", "enfants", "bartimee", "zachee"] },
  { t: "Jésus est vivant !", em: "✝️", ids: ["paques", "magdala", "emmaus", "pentecote", "ethiopien", "prison"] }
];
const CHEMIN = CHAPITRES.flatMap(c => c.ids).map(id => HIST.find(x => x.id === id)).filter(Boolean);
const ETAPES = [
  { k: "lu", em: "📖", t: "Écouter l'histoire" },
  { k: "quiz", em: "❓", t: "Répondre au quiz" },
  { k: "parle", em: "💬", t: "En parler en famille" },
  { k: "prie", em: "🙏", t: "Prier" },
  { k: "coeur", em: "💖", t: "Revoir le verset" }
];
function etapesFaites(p, id) {
  return { lu: !!p.lus[id], quiz: p.quiz[id] !== undefined, parle: !!(p.parle && p.parle[id]), prie: !!(p.prie && p.prie[id]), coeur: !!(p.coeur && p.coeur[id] && p.coeur[id].n >= 1) };
}
const nbFaites = (p, id) => Object.values(etapesFaites(p, id)).filter(Boolean).length;
const etapeActuelle = p => CHEMIN.find(x => ouvert(x) && nbFaites(p, x.id) < 5);
function pastilles(p, id) {
  const f = etapesFaites(p, id);
  return h("span", { class: "pastilles", role: "img", "aria-label": `${nbFaites(p, id)} étapes sur 5` }, ETAPES.map(e => h("i", { class: f[e.k] ? "ok" : "" }, e.em)));
}
function fetePalier(id, avant) {
  const p = P();
  if (avant >= 5 || nbFaites(p, id) < 5) return;
  const x = HIST.find(h => h.id === id), ch = CHAPITRES.find(c => c.ids.includes(id));
  const chapitreFini = ch && ch.ids.every(i => nbFaites(p, i) === 5);
  setTimeout(() => { confettis(); sfx.bravo(); toast(chapitreFini ? `🧭 Chapitre « ${ch.t} » terminé !` : `🏅 Étape réussie : ${x.titre} !`); }, 900);
}
function marqueParle(hist) {
  const p = P(); p.parle = p.parle || {};
  if (p.parle[hist.id]) return false;
  const avant = nbFaites(p, hist.id);
  p.parle[hist.id] = 1; gagne(1); save(); sfx.bravo(); toast("💬 Bravo ! +1 ⭐");
  fetePalier(hist.id, avant);
  return true;
}
function boutonParle(hist, apres) {
  const fait = () => !!(P().parle && P().parle[hist.id]);
  const b = h("button", { class: "btn blanc parle-btn" + (fait() ? " fait" : ""), disabled: fait() ? "" : null }, fait() ? "✅ Vous en avez parlé" : "✅ On en a parlé");
  b.onclick = () => { if (marqueParle(hist)) { b.textContent = "✅ Vous en avez parlé"; b.classList.add("fait"); b.disabled = true; apres && apres(); } };
  return b;
}

// La prière de l'histoire (dans le lecteur, ou seule depuis le chemin).
function pagePriere(hist, corps, bas, annonce, finir) {
  const p = P(), F = FICHES[hist.id];
  corps.innerHTML = ""; bas.innerHTML = "";
  if (!F) return finir();
  corps.append(h("div", { class: "scene", "aria-hidden": "true" }, "🙏"),
    h("div", { class: "verset priere-h" }, h("p", { class: "muted small" }, "Prions ensemble"), h("q", {}, typo(F.priere)),
      h("p", { class: "muted small" }, "Dis-la avec ta famille, ou parle à Dieu avec tes mots.")));
  annonce("Prions ensemble. " + F.priere);
  bas.append(h("button", { class: "btn blanc", "aria-label": "Écouter la prière", onclick: () => { sfx.tap(); dire(F.priere, null, true); } }, "🔊 Écouter"),
    h("button", { class: "btn violet", onclick: () => {
      p.prie = p.prie || {};
      if (!p.prie[hist.id]) { p.prie[hist.id] = 1; gagne(1); toast("🙏 Amen ! +1 ⭐"); }
      save(); SONS.harpe(); finir();
    } }, "Amen 🙏"));
}
// Le bilan de l'étape : les 5 pastilles et la suite.
function pageBilan(hist, corps, bas, annonce) {
  const p = P(), n = nbFaites(p, hist.id);
  corps.innerHTML = ""; bas.innerHTML = "";
  const reste = ETAPES.filter(e => !etapesFaites(p, hist.id)[e.k]);
  corps.append(h("div", { class: "scene saute", "aria-hidden": "true" }, n === 5 ? "🏅" : "👣"),
    h("div", { class: "texte center" }, h("h1", {}, n === 5 ? "Étape réussie !" : "Bien avancé !"),
      n === 5 && CHAPITRES.some(c => c.ids.includes(hist.id) && c.ids.every(i => nbFaites(p, i) === 5)) ? h("p", { class: "chap-fini" }, "🧭 Tu as terminé le chapitre « " + CHAPITRES.find(c => c.ids.includes(hist.id)).t + " » !") : null,
      pastilles(p, hist.id),
      h("p", { class: "muted" }, n === 5 ? "Tu as fait les 5 étapes de cette histoire. Tu avances sur ton chemin avec Dieu !" : "Il te reste : " + reste.map(e => e.t.toLowerCase()).join(", ") + ".")));
  if (n === 5) { confettis(); sfx.bravo(); }
  annonce(n === 5 ? "Bravo ! Tu as fait les cinq étapes de cette histoire." : "Bien avancé ! Il te reste : " + reste.map(e => e.t.toLowerCase()).join(", ") + ".");
  const coeurDu = estDu(p, hist.id);
  bas.append(h("button", { class: "btn blanc", "aria-label": "Accueil", onclick: () => { fermerCouche(); rendre(); } }, "🏠"),
    coeurDu ? h("button", { class: "btn rose", onclick: () => { fermerCouche(); revoirVersets([hist.id]); } }, "💖 Le verset")
      : h("button", { class: "btn vert", onclick: () => { fermerCouche(); ecranChemin(); } }, "👣 Mon chemin"));
}
// Prière seule (depuis le chemin) : même présentation que le lecteur.
function priereSeule(hist) {
  const lect = h("div", { class: "lecteur", style: `background:${grad(hist.ciel)}` });
  const corps = h("div", { class: "corps" }), bas = h("div", { class: "bas" });
  lect.append(ambiance("eclat"), h("div", { class: "haut" }, h("button", { class: "rond", "aria-label": "Fermer", onclick: () => fermerCouche() }, "✖"), h("h2", { style: "flex:1;color:#fff;text-shadow:0 2px 0 rgba(0,0,0,.25)" }, hist.emoji + " " + hist.titre)), corps, bas);
  ouvrirCouche(lect);
  const annonce = t => dire(t, null);
  pagePriere(hist, corps, bas, annonce, () => pageBilan(hist, corps, bas, annonce));
}

function ecranChemin() {
  sfx.tap();
  const p = P(), ici = etapeActuelle(p);
  const zone = h("div", { class: "chemin-zone" });
  const c = coucheJeu("👣 Mon chemin avec Dieu", ["#38BDF8", "#7DD3FC"], zone);
  c.classList.add("chemin-couche");
  const total = CHEMIN.reduce((a, x) => a + nbFaites(p, x.id), 0), finies = CHEMIN.filter(x => nbFaites(p, x.id) === 5).length;
  zone.append(h("div", { class: "chemin-tete" },
    h("span", { class: "av", "aria-hidden": "true" }, p.avatar),
    h("div", { class: "col", style: "flex:1;gap:6px" },
      h("b", {}, ici ? (finies ? `${pluriel(finies, "étape réussie", "étapes réussies")} sur ${CHEMIN.length}` : "Ton chemin commence ici !") : "Tu as parcouru tout le chemin ! 🏆"),
      h("div", { class: "jauge", role: "progressbar", "aria-valuemin": "0", "aria-valuemax": String(CHEMIN.length * 5), "aria-valuenow": String(total), "aria-label": "Progression sur le chemin" }, h("i", { style: `width:${Math.round(total / (CHEMIN.length * 5) * 100)}%` })),
      h("span", { class: "small" }, "Pour chaque histoire : 📖 écouter · ❓ quiz · 💬 en famille · 🙏 prier · 💖 verset"))));
  const piste = h("div", { class: "piste" });
  const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg"); svg.setAttribute("class", "route"); svg.setAttribute("aria-hidden", "true");
  piste.append(svg);
  let k = 0;
  for (const ch of CHAPITRES) {
    const xs = ch.ids.map(id => HIST.find(x => x.id === id)).filter(Boolean);
    const fin = xs.filter(x => nbFaites(p, x.id) === 5).length;
    piste.append(h("div", { class: "chap" + (fin === xs.length ? " fini" : "") }, h("span", { "aria-hidden": "true" }, ch.em), h("b", {}, ch.t), h("small", {}, fin === xs.length ? "✅" : `${fin}/${xs.length}`)));
    for (const x of xs) {
      const ok = ouvert(x), n = nbFaites(p, x.id), cur = ici && x.id === ici.id;
      const pos = 50 + Math.sin(k * 1.05) * 30; k++;
      const noeud = h("button", { class: "noeud" + (n === 5 ? " fini" : "") + (ok ? "" : " verrou") + (cur ? " ici" : ""), style: `--x:${pos}%;--pct:${n * 20}%`, "aria-label": `${x.titre}, ${ok ? n + " étapes sur 5" : "verrouillée"}${cur ? ", tu es ici" : ""}`,
        onclick: () => ok ? ficheEtape(x) : verrouille() },
        h("span", { class: "rond-n", style: `background:${grad(x.ciel)}` }, h("span", { class: "em" }, x.emoji)),
        !ok ? h("span", { class: "badge-n" }, "🔒") : n === 5 ? h("span", { class: "badge-n" }, "⭐") : null,
        cur ? h("span", { class: "moi", "aria-hidden": "true" }, p.avatar) : null,
        h("span", { class: "nom-n" }, x.titre));
      piste.append(noeud);
    }
  }
  piste.append(h("div", { class: "arrivee", "aria-hidden": "true" }, "🏆"));
  zone.append(piste);
  // La route passe derrière les étapes : on la dessine une fois les étapes en place.
  const trace = () => {
    const r = piste.getBoundingClientRect();
    if (!r.width) return;
    const pts = [...piste.querySelectorAll(".rond-n, .arrivee")].map(e => { const b = e.getBoundingClientRect(); return [b.left - r.left + b.width / 2, b.top - r.top + b.height / 2]; });
    svg.setAttribute("viewBox", `0 0 ${r.width} ${piste.scrollHeight}`); svg.setAttribute("width", r.width); svg.setAttribute("height", piste.scrollHeight);
    let d = `M${pts[0][0]} ${pts[0][1]}`;
    for (let i = 1; i < pts.length; i++) { const [x0, y0] = pts[i - 1], [x1, y1] = pts[i], m = (y0 + y1) / 2; d += ` C${x0} ${m} ${x1} ${m} ${x1} ${y1}`; }
    svg.innerHTML = `<path d="${d}" fill="none" stroke="#E9D5A8" stroke-width="30" stroke-linecap="round"/><path d="${d}" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round" stroke-dasharray="2 16" opacity=".9"/>`;
  };
  requestAnimationFrame(() => { trace(); const e = piste.querySelector(".noeud.ici"); if (e) e.scrollIntoView({ block: "center" }); });
  const surRedim = () => { if (c.isConnected) trace(); else removeEventListener("resize", surRedim); };
  addEventListener("resize", surRedim);
  dire(ici ? "Mon chemin avec Dieu. Touche une étape pour continuer." : "Bravo ! Tu as parcouru tout le chemin.", null);
}
function ficheEtape(x) {
  sfx.tap();
  const p = P(), f = etapesFaites(p, x.id);
  const liste = h("ul", { class: "etapes-liste" }, ETAPES.map(e => h("li", { class: f[e.k] ? "ok" : "" }, h("span", { "aria-hidden": "true" }, e.em), e.t, h("b", { "aria-label": f[e.k] ? "fait" : "à faire" }, f[e.k] ? "✅" : "⬜"))));
  const actions = [h("button", { class: "btn", onclick: () => { fermerBoite(); lireHistoire(x); } }, f.lu ? "📖 Relire l'histoire" : "📖 Écouter l'histoire")];
  if (f.lu && !f.prie && FICHES[x.id]) actions.push(h("button", { class: "btn violet", onclick: () => { fermerBoite(); priereSeule(x); } }, "🙏 Prier"));
  if (f.lu && estDu(p, x.id)) actions.push(h("button", { class: "btn rose", onclick: () => { fermerBoite(); revoirVersets([x.id]); } }, "💖 Revoir le verset"));
  boite(...deuxCol([h("div", { class: "center", style: "font-size:3.2rem" }, x.emoji), h("h2", { class: "center" }, x.titre), h("p", { class: "center muted small" }, x.ref),
    f.lu && !f.parle && x.famille ? h("div", { class: "famille petite" }, h("p", { class: "muted small" }, "💬 À demander en famille"), h("p", {}, typo(x.famille)), boutonParle(x, () => { fermerBoite(); ficheEtape(x); })) : null],
    [liste, ...actions,
    h("button", { class: "btn blanc", onclick: fermerBoite }, "Fermer")]));
  dire(x.titre, null);
}

/* ============ Les versets de mon cœur (révision espacée) ============ */
// Un verset revu sans faute remplit un cœur de plus et revient plus tard : 1, 3, 7, 14 puis 30 jours. Après une erreur, il revient demain.
const DELAIS = [0, 1, 3, 7, 14, 30];
const plusJours = k => { const d = new Date(); d.setDate(d.getDate() + k); return dateLocale(d); };
function coeurs(p) {
  p.coeur = p.coeur && typeof p.coeur === "object" ? p.coeur : {};
  for (const id of Object.keys(p.lus)) if (!p.coeur[id] && HIST.some(x => x.id === id)) p.coeur[id] = { n: 0, d: today() };
  return p.coeur;
}
const estDu = (p, id) => { const c = coeurs(p)[id]; return !!c && c.d <= today(); };
const versetsDus = p => Object.keys(coeurs(p)).map(id => HIST.find(x => x.id === id)).filter(x => x && ouvert(x) && estDu(p, x.id)).sort((a, b) => p.coeur[a.id].d.localeCompare(p.coeur[b.id].d) || p.coeur[a.id].n - p.coeur[b.id].n);
const cinqCoeurs = n => h("span", { class: "coeurs", role: "img", "aria-label": `${n} cœurs sur 5` }, [0, 1, 2, 3, 4].map(k => h("i", { class: k < n ? "ok" : "" }, k < n ? "💖" : "🤍")));
const MOTS_VIDES = new Set("dans pour avec vous nous elle elles mais comme cette ceux celui sont leur leurs quand point plus sera était avait ainsi alors aussi donc sans sous vers chez après avant entre lui toi moi qui que dit".split(" "));
function decoupe(texte) {
  return texte.split(" ").map(tok => {
    const m = tok.match(/^([«"(]*)((?:[dlmnstjc]|qu)['’])?(.*?)([.,;:!?»")]*)$/i);
    const mot = m[3];
    return { tok, avant: m[1] + (m[2] || ""), mot, apres: m[4], bon: mot.length >= 4 && !MOTS_VIDES.has(mot.toLowerCase()) && /^[\p{L}-]+$/u.test(mot) };
  });
}
// Les mots à retrouver dans chaque verset : des noms (ou des verbes, marqués ~). Les leurres sont de la même sorte,
// pour que la phrase reste naturelle : un nom remplace un nom, un prénom un prénom, un verbe un verbe.
const MOTS_CLES = {
  creation: "commencement Dieu cieux terre", noe: "arc signe alliance terre", abraham: "ciel étoiles postérité", joseph: "tunique couleurs",
  moise: "Éternel silence", david: "Dieu", daniel: "crainte", jonas: "Jonas ventre poisson", esther: "Éternel Dieu",
  noel: "ville David Sauveur Christ Seigneur", enfants: "enfants", tempete: "~crains", pains: "pain vie", zachee: "Fils homme ~chercher ~sauver",
  samaritain: "prochain ~aimeras", brebis: "berger vie brebis", paques: "résurrection vie", samuel: "serviteur ~écoute ~Parle", ruth: "peuple Dieu",
  elie: "corbeaux pain viande matin soir", gedeon: "Éternel héros", pierre: "peur", bartimee: "foi", merci: "grâces choses",
  prodigue: "père compassion cou", jericho: "foi murailles Jéricho tour jours", peche: "pêcheur hommes", marthe: "chose Marie part",
  babel: "Éternel maison", jacob: "~garderai", pentecote: "puissance Saint-Esprit témoins", prison: "Seigneur Jésus famille",
  fournaise: "Dieu fournaise", temple: "Jésus sagesse stature grâce hommes", naaman: "Dieu terre Israël", veuve: "veuve tronc",
  nehemie: "joie Éternel force", josias: "parole lampe pieds lumière sentier", ethiopien: "Philippe bouche passage nouvelle Jésus",
  emmaus: "Seigneur ~ressuscité", toit: "Jésus foi paralytique enfant péchés", magdala: "Jésus Marie Rabbouni Maître"
};
const DIVIN = new Set("Dieu Éternel Seigneur Jésus Christ Sauveur Fils Saint-Esprit Maître Rabbouni".split(" "));
const sorte = w => w.startsWith("~") ? "verbe" : /^\p{Lu}/u.test(w) ? (DIVIN.has(w) ? "divin" : "nom-propre") : /[sx]$/.test(w) ? "noms" : "nom";
let reserveMots = null, GENRE = null;
function genres() {
  if (GENRE) return GENRE;
  GENRE = {};
  const F = /^(la|une|ma|ta|sa|cette|grande|bonne|seule|pauvre)$/i, M = /^(le|un|du|au|ce|cet|bon|grand|mon|ton|son)$/i;
  for (const x of HIST) {
    const cles = (MOTS_CLES[x.id] || "").split(" "), toks = decoupe(x.verset.texte);
    toks.forEach((t, i) => {
      if (!cles.includes(t.mot) || /^\p{Lu}/u.test(t.mot)) return;
      const av = i ? toks[i - 1].tok.toLowerCase() : "";
      if (/^l['’]/i.test(t.avant) || !av) return;
      if (F.test(av)) GENRE[t.mot] = "f"; else if (M.test(av)) GENRE[t.mot] = "m";
    });
  }
  return GENRE;
}
function leurres(mot, verset = "") {
  if (!reserveMots) reserveMots = [...new Set(Object.values(MOTS_CLES).flatMap(l => l.split(" ")))];
  const G = genres(), g = G[mot];
  const cle = reserveMots.find(w => w.replace("~", "").toLowerCase() === mot.toLowerCase()) || mot;
  const voulue = sorte(cle) === "divin" ? "nom-propre" : sorte(cle), norm = s => s.replace("~", "").toLowerCase().normalize("NFD").replace(/[\u0300-\u036f]/g, "");
  const dans = new Set(verset.split(/[\s,.;:!?«»']+/).map(norm));
  const res = [];
  for (const w of shuffle(reserveMots.filter(w => sorte(w) === voulue))) {
    if (norm(w) === norm(mot) || dans.has(norm(w)) || res.some(x => norm(x) === norm(w))) continue;
    if (g && voulue.startsWith("nom") && voulue !== "nom-propre" && G[w] !== g) continue;
    let v = w.replace("~", ""); if (voulue === "verbe") v = /^\p{Lu}/u.test(mot) ? v[0].toUpperCase() + v.slice(1) : v.toLowerCase();
    res.push(v); if (res.length === 2) break;
  }
  if (res.length < 2 && g) { const G0 = G[mot]; delete G[mot]; const plus = leurres(mot, verset).filter(w => !res.includes(w)); G[mot] = G0; res.push(...plus.slice(0, 2 - res.length)); }
  return res;
}
function ecranVersets() {
  sfx.tap();
  const p = P(), C = coeurs(p); save();
  const ids = Object.keys(C).map(id => HIST.find(x => x.id === id)).filter(x => x && ouvert(x));
  const dus = versetsDus(p);
  const zone = h("div", { class: "corps", style: "justify-content:flex-start" });
  coucheJeu("💖 Les versets de mon cœur", ["#DB2777", "#F9A8D4"], zone);
  if (!ids.length) {
    zone.append(h("div", { class: "texte center" }, h("p", { style: "font-size:3rem" }, "📜"), h("p", {}, "Écoute une histoire jusqu'au verset : il viendra se ranger ici, dans ton cœur !")));
    return dire("Écoute une histoire jusqu'au verset : il viendra se ranger ici.", null);
  }
  const graves = ids.filter(x => C[x.id].n >= 5).length;
  zone.append(h("div", { class: "texte center" },
    h("p", {}, dus.length ? `${pluriel(dus.length, "verset t'attend", "versets t'attendent")} aujourd'hui.` : "Bravo, tous tes versets sont revus pour aujourd'hui !"),
    h("p", { class: "muted small" }, "Chaque verset revu sans faute remplit un cœur. À 5 cœurs, il est gravé dans ton cœur ! " + (graves ? `(${graves} déjà gravé${graves > 1 ? "s" : ""} ✨)` : ""))),
    dus.length ? h("button", { class: "btn rose large", onclick: () => revoirVersets(dus.slice(0, 3).map(x => x.id)) }, `💖 Revoir ${dus.length > 3 ? "3 versets" : dus.length > 1 ? "mes " + dus.length + " versets" : "mon verset"}`)
      : h("button", { class: "btn blanc large", onclick: () => revoirVersets(shuffle(ids).slice(0, 3).map(x => x.id), true) }, "🎯 M'entraîner quand même"),
    h("div", { class: "liste-coeur" }, ids.sort((a, b) => C[a.id].d.localeCompare(C[b.id].d) || C[b.id].n - C[a.id].n).map(x => {
      const c = C[x.id], du = c.d <= today();
      const jours = Math.round((new Date(c.d + "T12:00") - new Date(today() + "T12:00")) / 864e5);
      return h("button", { class: "ligne-coeur", "aria-label": `${x.titre}, ${x.verset.ref}, ${c.n} cœurs sur 5`, onclick: () => revoirVersets([x.id], !du) },
        h("span", { class: "em", "aria-hidden": "true" }, x.emoji),
        h("span", { class: "col" }, h("span", { class: "v" }, "«\u00A0" + vt(x.verset.texte) + "\u00A0»"), h("span", { class: "r" }, x.verset.ref),
          h("span", { class: "row" }, cinqCoeurs(c.n), h("small", { class: du ? "du" : "" }, c.n >= 5 && !du ? "✨ Gravé" : du ? "À revoir" : jours === 1 ? "Demain" : `Dans ${jours} jours`))));
    })));
  dire(dus.length ? "Les versets de mon cœur. " + pluriel(dus.length, "verset t'attend", "versets t'attendent") + " aujourd'hui." : "Bravo, tous tes versets sont revus pour aujourd'hui !", null);
}
// Révision : on écoute le verset, puis on retrouve les mots qui manquent (1, 2 ou 3 selon le nombre de cœurs).
function revoirVersets(ids, entrainement = false) {
  sfx.tap();
  const p = P(); coeurs(p);
  const liste = ids.map(id => HIST.find(x => x.id === id)).filter(Boolean);
  if (!liste.length) return;
  const lect = h("div", { class: "lecteur revision", style: "background:linear-gradient(160deg,#DB2777,#F9A8D4)" });
  const progres = h("div", { class: "progress" }, liste.map(() => h("i")));
  const corps = h("div", { class: "corps" }), bas = h("div", { class: "bas" });
  lect.append(ambiance("eclat"), h("div", { class: "haut" }, h("button", { class: "rond", "aria-label": "Fermer", onclick: () => { fermerCouche(); rendre(); } }, "✖"), progres,
    h("button", { class: "rond", "aria-label": "Écouter", onclick: () => { sfx.tap(); dire(dernier, null, true); } }, "🔊")), corps, bas);
  ouvrirCouche(lect);
  let v = 0, reussis = 0, dernier = "";
  const annonce = t => { dernier = t; dire(t, null); };
  function ecoute() {
    const x = liste[v];
    [...progres.children].forEach((e, k) => e.classList.toggle("on", k <= v));
    corps.innerHTML = ""; bas.innerHTML = "";
    corps.append(h("div", { class: "scene", "aria-hidden": "true" }, x.emoji),
      h("div", { class: "verset" }, h("p", { class: "muted small" }, x.titre), h("q", {}, vt(x.verset.texte)), h("p", { class: "ref" }, x.verset.ref)));
    dernier = x.verset.texte + " " + x.verset.ref.replace(":", ", verset ");
    dire("Le verset à retenir. " + dernier, fichierConteur(x.id, x.pages.length));
    bas.append(h("span"), h("button", { class: "btn violet", onclick: () => { sfx.page(); trous(); } }, "Je suis prêt !", chev("d")));
  }
  function trous() {
    const x = liste[v], c = p.coeur[x.id];
    const toks = decoupe(x.verset.texte);
    const cles = (MOTS_CLES[x.id] || "").split(" ").filter(Boolean).map(w => w.replace("~", ""));
    let cand = toks.map((t, i) => cles.includes(t.mot) ? i : -1).filter(i => i >= 0);
    cand = cand.filter((i, k) => cand.findIndex(j => toks[j].mot === toks[i].mot) === k);
    if (!cand.length) cand = toks.map((t, i) => t.bon ? i : -1).filter(i => i >= 0);
    const nb = Math.min(cand.length, c.n <= 1 ? 1 : c.n <= 3 ? 2 : 3);
    const pris = shuffle(cand.sort((a, b) => toks[b].mot.length - toks[a].mot.length).slice(0, nb + 2)).slice(0, nb).sort((a, b) => a - b);
    let t = 0, erreurs = 0;
    corps.innerHTML = ""; bas.innerHTML = "";
    // Chaque mot reste collé à sa ponctuation ; les guillemets aussi (« … ») pour qu'aucun signe ne se retrouve seul sur une ligne.
    const dernier = toks.length - 1;
    const spans = toks.map((tk, i) => h("span", { class: "mot-v" }, i === 0 ? "«\u00a0" : "", pris.includes(i) ? [tk.avant, h("span", { class: "trou", "aria-label": "mot manquant" }, "?"), tk.apres] : tk.tok, i === dernier ? "\u00a0»" : ""));
    const q = h("q", { class: "sans-guillemets" }, ...spans.flatMap((s, i) => i ? [" ", s] : [s]));
    const choix = h("div", { class: "choix" });
    corps.append(h("div", { class: "verset" }, h("p", { class: "muted small" }, "Quel mot manque ?"), q, h("p", { class: "ref" }, x.verset.ref)), choix);
    function pose() {
      const i = pris[t], bon = toks[i].mot;
      const trou = spans[i].querySelector(".trou"); trou.classList.add("actif");
      choix.innerHTML = "";
      const opts = shuffle([bon, ...leurres(bon, x.verset.texte)]);
      opts.forEach(w => choix.append(h("button", { class: "btn blanc large rep", onclick: e => {
        if (e.target.closest(".ecoute")) return;
        const b = e.currentTarget;
        if (w === bon) {
          sfx.bon(); b.classList.add("bon"); trou.textContent = bon; trou.classList.remove("actif"); trou.classList.add("ok");
          choix.querySelectorAll(".btn").forEach(o => o.disabled = true);
          t++; apres(700, () => t < pris.length ? pose() : fin(erreurs));
        } else { sfx.faux(); erreurs++; b.classList.add("faux", "secoue"); b.disabled = true; }
      } }, h("span", {}, w), h("span", { class: "ecoute", role: "button", "aria-label": "Écouter : " + w, onclick: e => { e.stopPropagation(); dire(w, null, true); } }, "🔊"))));
      annonce("Quel mot manque ? " + opts.join(", ou, "));
    }
    pose();
  }
  function fin(erreurs) {
    const x = liste[v], c = p.coeur[x.id], avant = c.n, etapesAvant = nbFaites(p, x.id);
    if (!entrainement) {
      if (erreurs === 0) { c.n = Math.min(5, c.n + 1); c.d = plusJours(DELAIS[c.n]); gagne(1); reussis++; }
      else { c.n = erreurs > 1 ? Math.max(0, c.n - 1) : c.n; c.d = plusJours(1); }
      save();
    } else if (erreurs === 0) reussis++;
    corps.innerHTML = ""; bas.innerHTML = "";
    const grave = c.n >= 5 && avant < 5;
    corps.append(h("div", { class: "scene saute", "aria-hidden": "true" }, erreurs ? "🙂" : grave ? "✨" : "💖"),
      h("div", { class: "texte center" }, h("h1", {}, erreurs === 0 ? (grave ? "Gravé dans ton cœur !" : "Bravo !") : "Bien essayé !"),
        cinqCoeurs(c.n),
        h("p", { class: "muted" }, entrainement ? "C'était pour t'entraîner." : erreurs === 0 ? (grave ? "Tu connais ce verset par cœur. Il reviendra dans un mois." : "Un cœur de plus ! Ce verset reviendra " + (DELAIS[c.n] === 1 ? "demain." : `dans ${DELAIS[c.n]} jours.`)) : "On le revoit demain, tu vas y arriver !")));
    if (erreurs === 0) { confettis(); if (!entrainement) toast("+1 ⭐"); const nv = corps.querySelectorAll(".coeurs i")[c.n - 1]; if (nv && c.n > avant) nv.classList.add("nouveau"); }
    annonce(erreurs === 0 ? (grave ? "Bravo ! Ce verset est gravé dans ton cœur." : "Bravo ! Un cœur de plus.") : "Bien essayé ! On le revoit demain.");
    if (!entrainement) fetePalier(x.id, etapesAvant);
    v++;
    bas.append(h("span"), v < liste.length ? h("button", { class: "btn violet", onclick: () => { sfx.page(); ecoute(); } }, "Verset suivant", chev("d"))
      : h("button", { class: "btn vert", onclick: () => { fermerCouche(); if (liste.length > 1 || reussis) ecranVersets(); else rendre(); } }, "Terminé ✅"));
  }
  ecoute();
}

/* ============ Fiches pour les parents ============ */
function carteFiches() {
  return h("section", { class: "carte", id: "fiches" }, h("h2", {}, "📚 Fiches pour les parents"),
    h("p", { class: "small" }, "Pour chaque histoire : le message à retenir, le verset, une question, une petite prière et une activité à faire en famille, sans écran."),
    h("div", { class: "fiches-grille" }, CHEMIN.map(x => h("button", { class: "fiche-btn", onclick: () => ouvrirFiche(x) },
      h("span", { "aria-hidden": "true" }, x.emoji), h("span", { class: "t" }, x.titre),
      S.profils.length ? h("span", { class: "mini", "aria-hidden": "true" }, "●".repeat(nbFaites(P(), x.id)) + "○".repeat(5 - nbFaites(P(), x.id))) : null))));
}
function ouvrirFiche(x) {
  const F = FICHES[x.id] || {};
  const bloc = (titre, ...contenu) => h("div", { class: "fiche-bloc" }, h("p", { class: "muted small", style: "font-weight:900" }, titre), ...contenu);
  boite(h("div", { class: "fiche" },
    h("div", { class: "fiche-tete", style: `background:${grad(x.ciel)}` }, h("span", { class: "em", "aria-hidden": "true" }, x.emoji), h("div", {}, h("h2", {}, x.titre), h("p", { class: "small" }, x.ref))),
    F.message ? bloc("💡 Le message", h("p", {}, typo(F.message))) : null,
    bloc("📜 Le verset à retenir", h("p", { style: "font-family:var(--serif);font-weight:600" }, "«\u00A0" + vt(x.verset.texte) + "\u00A0»"), h("p", { class: "small", style: "color:var(--violet-d);font-weight:800" }, x.verset.ref)),
    x.famille ? bloc("💬 La question à poser", h("p", {}, typo(x.famille))) : null,
    F.priere ? bloc("🙏 La prière à dire ensemble", h("p", {}, h("i", {}, typo(F.priere)))) : null,
    F.activite ? bloc("🏡 Une activité sans écran", h("p", {}, typo(F.activite))) : null,
    bloc("👣 Où en sont vos enfants", ...S.profils.map(p => h("div", { class: "row", style: "gap:10px" }, h("span", { style: "font-size:1.5rem" }, p.avatar), h("b", { style: "flex:1" }, p.nom), pastilles(p, x.id))))),
    h("button", { class: "btn blanc", onclick: fermerBoite }, "Fermer"));
}

/* ============ Jeux ============ */
const JEUX = [
  { id: "memory", nom: "Memory", em: "🃏", s: "Retrouve les paires", c: ["#7B5CFF", "#B49CFF"], f: jeuMemory },
  { id: "arche", nom: "L'arche de Noé", em: "🦒", s: "Les animaux deux par deux", c: ["#2FA8F5", "#8FD3FE"], f: jeuArche },
  { id: "labyrinthe", nom: "La brebis perdue", em: "🐑", s: "Trouve le chemin du berger", c: ["#4FAE3A", "#9BDB7A"], f: jeuLabyrinthe },
  { id: "puzzle", nom: "Verset en désordre", em: "🧩", s: "Remets les mots dans l'ordre", c: ["#FF8A3D", "#FFC371"], f: jeuPuzzle },
  { id: "image", nom: "Puzzle image", em: "🖼️", s: "Reconstitue l'image", c: ["#FF6FA8", "#FFB3CF"], f: jeuImage, premium: true },
  { id: "vraifaux", nom: "Vrai ou faux ?", em: "👍", s: "Teste ce que tu sais", c: ["#22B573", "#8FE0B0"], f: jeuVraiFaux, premium: true },
  { id: "ordre", nom: "Dans l'ordre !", em: "🎞️", s: "Remets l'histoire en images", c: ["#F59E0B", "#FCD34D"], f: jeuOrdre },
  { id: "relie", nom: "Qui va avec quoi ?", em: "🔗", s: "Relie chaque personnage à son objet", c: ["#0D9488", "#5EEAD4"], f: jeuRelie },
  { id: "orchestre", nom: "L'orchestre de David", em: "🎵", s: "Répète la mélodie", c: ["#DB2777", "#F9A8D4"], f: jeuOrchestre },
  { id: "qui", nom: "Qui suis-je ?", em: "🕵️", s: "Devine le personnage", c: ["#1E88E5", "#64B5F6"], f: jeuQui },
  { id: "coloriage", nom: "Coloriage", em: "🖍️", s: "Colorie les dessins", c: ["#E0539A", "#FF9FC6"], f: jeuColoriage }
];
const JEU = id => JEUX.find(j => j.id === id);
function vueJeux() {
  return [h("h2", {}, "🎮 Choisis un jeu"),
    h("div", { class: "jeux" }, JEUX.map(j => { const ok = !j.premium || premium(); return h("button", { class: "jeu", style: `background:${grad(j.c)}`, onclick: () => { if (!ok) return verrouille(); sfx.tap(); j.f(); } }, h("b", {}, j.em), h("div", {}, h("p", { class: "t" }, j.nom), h("p", { class: "s" }, j.s)), ok ? null : h("span", { class: "verrou" }, "🔒")); }))];
}
function cartesNiveau(root) {
  root.querySelectorAll(".choix:not(.niveaux)").forEach(ch => {
    const bs = [...ch.children];
    if (!bs.length || !bs.every(b => b.matches(".btn.blanc.large") && /^(🐣|🦁|🐘|🦊)\s/u.test(b.textContent))) return;
    ch.classList.add("niveaux");
    bs.forEach(b => {
      const t = b.textContent.trim(), ver = / 🔒$/.test(t), m = t.replace(/ 🔒$/, "").match(/^(\S+)\s+(.*)$/u);
      const lib = m[2].replace(/\s*\((.*)\)$/, ""), det = (m[2].match(/\((.*)\)$/) || [])[1];
      b.textContent = "";
      b.append(...[h("span", { class: "ic" }, m[1]), h("span", { class: "lib" }, lib), det ? h("span", { class: "det" }, det) : null, ver ? h("span", { class: "cad", "aria-label": "Premium" }, "🔒") : null].filter(Boolean));
      if (ver) b.classList.add("prem");
    });
  });
}
new MutationObserver(ms => { for (const m of ms) for (const n of m.addedNodes) if (n.nodeType === 1 && (n.matches?.(".choix") || n.querySelector?.(".choix"))) { cartesNiveau(n.parentNode || document); return; } }).observe(document.body, { childList: true, subtree: true });
function coucheJeu(titre, couleurs, contenu) {
  const c = h("div", { class: "lecteur", style: `background:${grad(couleurs)};overflow:auto` },
    // La barre du haut (✖) reste visible quand on fait défiler une longue liste (ex. les 42 histoires du puzzle).
    h("div", { class: "haut", style: `position:sticky;top:0;z-index:5;background:linear-gradient(${couleurs[0]} 72%,transparent)` }, h("button", { class: "rond", "aria-label": "Fermer", onclick: () => { fermerCouche(); rendre(); } }, "✖"), h("h2", { style: "flex:1;text-shadow:0 2px 0 rgba(0,0,0,.2)" }, titre)),
    contenu);
  ouvrirCouche(c);
  return c;
}
const JEUX_NIVEAUX = ["memory", "arche", "image", "labyrinthe", "orchestre", "ordre", "relie"];
function finJeu(id, etoiles, rejouer) {
  const p = P(); p.jeux[id] = (p.jeux[id] || 0) + 1;
  // Les étoiles récompensent les 3 premières parties de chaque jeu dans la journée (on peut rejouer autant qu'on veut).
  if (!p.jeuxJour || p.jeuxJour.date !== today()) p.jeuxJour = { date: today(), n: {} };
  const nb = p.jeuxJour.n[id] = (p.jeuxJour.n[id] || 0) + 1;
  if (nb > 3) etoiles = 0;
  gagne(etoiles); save(); sfx.bravo(); confettis();
  boite(h("div", { html: MASCOTTE, class: "center saute" }), h("h1", { class: "center titre-fete" }, "Super !"),
    etoiles ? h("p", { class: "etoiles-res" }, [0, 1, 2].map(k => h("span", { class: "etoile-res" + (k < etoiles ? " ok" : ""), style: `animation-delay:${.3 + k * .3}s` }, "⭐"))) : h("p", { class: "center muted" }, "Tu as déjà gagné tes étoiles pour ce jeu aujourd'hui. Mais tu peux rejouer autant que tu veux !"),
    h("button", { class: "btn vert large", onclick: () => { fermerBoite(); rejouer(); } }, "Rejouer", chev("re", 24)),
    JEUX_NIVEAUX.includes(id) ? h("button", { class: "btn violet large", onclick: () => { sfx.tap(); fermerBoite(); fermerCouche(); JEU(id).f(); } }, etoiles === 3 ? "🦁 Plus difficile ?" : "🐣🦁 Changer de niveau") : null,
    h("button", { class: "btn blanc large", onclick: () => { fermerBoite(); fermerCouche(); rendre(); } }, "Retour aux jeux"));
  document.querySelector(".boite")?.classList.add("fete");
  for (let k = 0; k < etoiles; k++) setTimeout(() => { try { SONS.pop(k * 4); } catch {} }, 300 + k * 300);
  dire(etoiles ? "Super ! Tu as gagné " + etoiles + " étoile" + (etoiles > 1 ? "s" : "") : "Super ! Bravo !");
}

/* Memory */
// Grille de cartes carrées la plus grande possible sans rien couper : on essaie chaque nombre de colonnes.
function ajusteGrille(grille, n, sel, max = 150) {
  const ajuste = () => {
    if (!grille.isConnected) return removeEventListener("resize", ajuste);
    const g = 10, W = Math.min(innerWidth - 36, grille.parentElement.getBoundingClientRect().width - 8, 900), H = innerHeight - grille.getBoundingClientRect().top - 18;
    let best = null;
    for (let c = 2; c <= n; c++) { if (n % c) continue; const rg = n / c, t = Math.min((W - (c - 1) * g) / c, (H - (rg - 1) * g) / rg); if (!best || t > best.t) best = { c, t }; }
    let t = Math.max(40, Math.min(max, Math.floor(best.t)));
    // Trop peu de hauteur (paysage sur petit téléphone) : on garde des cases de 40 px au moins, mais sans jamais
    // dépasser la largeur de l'écran — mieux vaut faire défiler vers le bas que couper des cartes sur le côté.
    if (best.c * t + (best.c - 1) * g > W) {
      let c = best.c;
      while (c > 2 && c * t + (c - 1) * g > W) { c--; while (c > 2 && n % c) c--; }
      best = { c, t }; t = Math.max(40, Math.min(max, Math.floor((W - (c - 1) * g) / c)));
    }
    grille.style.gridTemplateColumns = `repeat(${best.c}, ${t}px)`; grille.style.width = grille.style.maxWidth = (best.c * t + (best.c - 1) * g) + "px";
    grille.querySelectorAll(sel).forEach(a => a.style.fontSize = Math.round(t * .5) + "px");
  };
  requestAnimationFrame(ajuste); addEventListener("resize", ajuste);
}
function jeuMemory() {
  const choixNiv = h("div", { class: "corps" },
    h("div", { class: "texte center" }, "Choisis ton niveau"),
    h("div", { class: "choix" },
      h("button", { class: "btn blanc large", onclick: () => partie(6, 3) }, "🐣 Facile (6 paires)"),
      h("button", { class: "btn blanc large", onclick: () => premium() ? partie(8, 4) : verrouille() }, "🦁 Difficile (8 paires)", premium() ? "" : " 🔒")));
  const zone = h("div", { style: "flex:1;display:flex;flex-direction:column" }, choixNiv);
  coucheJeu("🃏 Memory", JEU("memory").c, zone);
  function partie(paires, colonnes) {
    sfx.tap();
    const pool = shuffle([...new Set(HIST.map(x => x.emoji).concat(["🕊️", "🐑", "🌈", "🐟", "🦁", "⭐", "🍞", "🌳"]))]).slice(0, paires);
    const cartes = shuffle(pool.concat(pool));
    let ouvertes = [], trouvees = 0, coups = 0, bloque = false;
    const grille = h("div", { class: "memo", style: `grid-template-columns:repeat(${colonnes},1fr)` });
    cartes.forEach(em => {
      const c = h("button", { class: "carteM", "aria-label": "Carte cachée" }, h("span", {}, em));
      c.onclick = () => {
        if (bloque || c.classList.contains("ouverte") || c.classList.contains("trouvee")) return;
        sfx.tap(); c.classList.add("ouverte"); c.setAttribute("aria-label", "Carte " + em); ouvertes.push(c);
        if (ouvertes.length === 2) {
          coups++; bloque = true;
          const [a, b] = ouvertes;
          if (a.textContent === b.textContent) {
            apres(400, () => { sfx.bon(); a.classList.add("trouvee"); b.classList.add("trouvee"); ouvertes = []; bloque = false; compte(trouvees + 1); if (++trouvees === paires) finJeu("memory", coups <= paires * 2 ? 3 : coups <= paires * 3 ? 2 : 1, () => partie(paires, colonnes)); });
          } else apres(900, () => { a.classList.remove("ouverte"); b.classList.remove("ouverte"); a.setAttribute("aria-label", "Carte cachée"); b.setAttribute("aria-label", "Carte cachée"); ouvertes = []; bloque = false; });
        }
      };
      grille.append(c);
    });
    zone.innerHTML = "";
    const etoilesP = h("span", { class: "memo-paires", "aria-live": "polite" });
    const compte = k => { etoilesP.textContent = ""; for (let i = 0; i < paires; i++) etoilesP.append(h("span", { class: i < k ? "ok" : "", "aria-hidden": "true" }, "★")); etoilesP.setAttribute("aria-label", `${k} paire${k > 1 ? "s" : ""} sur ${paires}`); };
    compte(0);
    zone.append(h("div", { class: "corps", style: "justify-content:flex-start" },
      h("div", { class: "texte center memo-tete" }, h("span", {}, "Trouve les images pareilles !"), etoilesP), grille));
    ajusteGrille(grille, cartes.length, ".carteM", 130);
    dire("Retourne deux cartes. Trouve les images pareilles !");
  }
}

/* Verset en désordre */
function jeuPuzzle() {
  const p = P();
  const dispo = HIST.filter(ouvert);
  const zone = h("div", { style: "flex:1;display:flex;flex-direction:column" });
  coucheJeu("🧩 Verset en désordre", JEU("puzzle").c, zone);
  function choix() {
    zone.innerHTML = "";
    zone.append(h("div", { class: "corps", style: "justify-content:flex-start" },
      h("div", { class: "texte center" }, "Quel verset veux-tu reconstruire ?"),
      h("div", { class: "choix liste-versets" }, dispo.map(x => h("button", { class: "btn blanc large ligne-verset", "aria-label": x.titre + ", " + x.verset.ref + (p.versets[x.id] ? ", déjà réussi" : ""), onclick: () => partie(x) },
        h("span", { class: "lv-em", style: `background:${grad(x.ciel)}` }, x.emoji),
        h("span", { class: "lv-t" }, h("b", {}, x.titre), h("small", {}, x.verset.ref)),
        p.versets[x.id] ? h("span", { class: "lv-ok", "aria-hidden": "true" }, "⭐") : null))),
      premium() ? null : h("button", { class: "btn violet", onclick: verrouille }, "🔒 Plus de versets")));
  }
  function partie(x) {
    sfx.tap();
    const mots = x.verset.texte.split(/\s+/);
    const taille = Math.ceil(mots.length / 8);
    const morceaux = []; for (let k = 0; k < mots.length; k += taille) morceaux.push(mots.slice(k, k + taille).join(" "));
    let pos = 0, erreurs = 0, rates = 0;
    const cible = h("div", { class: "puzzle-zone", "aria-live": "polite" });
    const aide = () => { tas.querySelectorAll(".mot").forEach(o => o.classList.toggle("indice", rates >= 2 && o.textContent === typo(morceaux[pos]))); };
    const tas = h("div", { class: "mots" });
    shuffle(morceaux.map((m, k) => ({ m, k }))).forEach(({ m, k }) => {
      const b = h("button", { class: "mot" }, m);
      b.onclick = () => {
        dire(m);
        if (morceaux[pos] === m) {
          sfx.bon(); b.remove(); cible.append(h("span", { class: "mot place" }, m)); pos++; rates = 0; aide();
          if (pos === morceaux.length) { if (!p.versets[x.id]) p.versets[x.id] = true; save(); apres(500, () => { dire(x.verset.texte); finJeu("puzzle", erreurs === 0 ? 3 : erreurs < 3 ? 2 : 1, () => partie(x)); }); }
        } else { sfx.faux(); erreurs++; rates++; b.classList.add("secoue"); setTimeout(() => b.classList.remove("secoue"), 420); aide(); }
      };
      tas.append(b);
    });
    zone.innerHTML = "";
    zone.append(h("div", { class: "corps", style: "justify-content:flex-start" },
      h("div", { class: "texte center puzzle-tete" },
        h("div", {}, x.emoji, " Touche les mots dans le bon ordre", h("br"), h("span", { class: "muted small" }, x.verset.ref)),
        h("button", { class: "btn blanc puzzle-ecoute", "aria-label": "Écouter le verset", onclick: () => dire(x.verset.texte, null, true) }, "🔊 Écouter")),
      h("div", { class: "puzzle-jeu" }, cible, tas)));
    dire("Écoute le verset, puis touche les mots dans le bon ordre. " + x.verset.texte);
  }
  choix();
}

/* Qui suis-je ? */
function jeuQui() {
  const libres = ["Noé", "David", "Marie"];
  const pool = premium() ? PERSOS : PERSOS.filter(x => libres.includes(x.nom));
  const zone = h("div", { class: "corps", style: "justify-content:flex-start" });
  coucheJeu("🕵️ Qui suis-je ?", JEU("qui").c, zone);
  function partie() {
    const tours = shuffle(pool).slice(0, Math.min(5, pool.length));
    let t = 0, pts = 0;
    function tour() {
      const perso = tours[t];
      let indice = 0;
      const autres = shuffle(PERSOS.filter(x => x !== perso)).slice(0, 3);
      const indices = h("div", { class: "texte" });
      const montre = () => { indices.innerHTML = ""; indices.append(h("p", { class: "muted small" }, `Personnage ${t + 1} / ${tours.length} · indice ${indice + 1} / 3`)); perso.indices.slice(0, indice + 1).forEach(i => indices.append(h("p", {}, "💬 " + typo(i)))); dire(perso.indices[indice]); };
      zone.innerHTML = "";
      zone.append(indices, h("div", { class: "choix", style: "grid-template-columns:repeat(2,minmax(0,1fr))" }, shuffle([perso, ...autres]).map(x => h("button", { class: "btn blanc large", onclick: e => {
        const b = e.currentTarget;
        if (x === perso) {
          sfx.bon(); b.classList.add("bon"); pts += 3 - indice; zone.querySelectorAll(".choix .btn").forEach(y => y.disabled = true);
          dire("Oui ! C'est " + perso.nom);
          apres(1300, () => { t++; t < tours.length ? tour() : finJeu("qui", Math.max(1, Math.round(pts / tours.length)), partie); });
        } else { sfx.faux(); b.classList.add("faux", "secoue"); b.disabled = true; if (indice < 2) { indice++; montre(); } }
      } }, x.emoji === "🚢" ? h("span", { class: "qui-em em-arche", "aria-hidden": "true", html: ARCHE_SVG }) : h("span", { class: "qui-em", "aria-hidden": "true" }, x.emoji), " ", x.nom))),
      ...(premium() ? [] : [h("button", { class: "btn violet", onclick: verrouille }, "🔒 Plus de personnages")]));
      montre();
    }
    tour();
  }
  partie();
}

/* L'arche de Noé : fais monter les animaux deux par deux */
const NOMS_ANIMAUX = { "🐘": "Les éléphants", "🦒": "Les girafes", "🦁": "Les lions", "🐑": "Les moutons", "🐰": "Les lapins", "🐻": "Les ours", "🐢": "Les tortues", "🦓": "Les zèbres", "🐒": "Les singes", "🐧": "Les pingouins", "🦊": "Les renards", "🐮": "Les vaches", "🐷": "Les cochons", "🐔": "Les poules", "🦉": "Les hiboux", "🐸": "Les grenouilles" };
const ARCHE_SVG = `<svg viewBox="0 0 400 150" aria-hidden="true"><path d="M10 80 L390 80 L350 140 L50 140Z" fill="#9C5B2E" stroke="#5B3A1E" stroke-width="5" stroke-linejoin="round"/><path d="M40 100 H360 M55 120 H345" stroke="#7A4421" stroke-width="4"/><rect x="110" y="18" width="180" height="64" fill="#C98B4E" stroke="#5B3A1E" stroke-width="5"/><path d="M96 22 L200 -2 L304 22Z" fill="#E05A3A" stroke="#5B3A1E" stroke-width="5" stroke-linejoin="round"/><rect x="185" y="44" width="30" height="38" rx="4" fill="#5B3A1E"/></svg>`;
function jeuArche() {
  const zone = h("div", { class: "corps", style: "justify-content:flex-start" });
  coucheJeu("🦒 L'arche de Noé", ["#2FA8F5", "#9FE0FF"], zone);
  function partie(paires) {
    sfx.tap();
    const choisis = shuffle(Object.keys(NOMS_ANIMAUX)).slice(0, paires);
    let premier = null, faites = 0, erreurs = 0;
    const pont = h("div", { class: "pont", "aria-live": "polite" });
    const arche = h("div", { class: "arche", html: ARCHE_SVG }, pont);
    const grille = h("div", { class: "animaux" }, shuffle(choisis.concat(choisis)).map(em => {
      const b = h("button", { class: "animal", "aria-label": NOMS_ANIMAUX[em] }, em);
      b.onclick = () => {
        if (b.classList.contains("parti") || b === premier) return;
        SONS.pop(Math.random() * 6);
        if (!premier) { premier = b; b.classList.add("choisi"); return; }
        const a = premier; premier = null; a.classList.remove("choisi");
        if (a.textContent !== em) {
          // Un seul son d'erreur (et non deux en même temps) et une phrase dite à voix haute pour les petits qui ne lisent pas encore.
          erreurs++; sfx.faux();
          [a, b].forEach(x => { x.classList.add("secoue"); apres(450, () => x.classList.remove("secoue")); });
          dire(NOMS_ANIMAUX[a.textContent] + " et " + NOMS_ANIMAUX[em].toLowerCase() + ", ce n'est pas pareil ! Cherche deux animaux pareils.");
          return;
        }
        [a, b].forEach(x => {
          const r = x.getBoundingClientRect(), ra = arche.getBoundingClientRect();
          const vol = h("div", { style: `position:fixed;z-index:60;left:${r.left}px;top:${r.top}px;font-size:3rem;pointer-events:none` }, em);
          document.body.append(vol); x.classList.add("parti");
          vol.animate([{ transform: "translate(0,0) scale(1)" }, { transform: `translate(${(ra.left + ra.width / 2 - r.left) / 2}px,${ra.top - r.top - 80}px) scale(1.2)` }, { transform: `translate(${ra.left + ra.width / 2 - r.left - 20}px,${ra.top + 40 - r.top}px) scale(.5)` }], { duration: 750, easing: "ease-in-out" }).finished.then(() => vol.remove());
        });
        apres(750, () => {
          pont.append(h("span", {}, em + em)); SONS.hourra();
          arche.animate([{ transform: "rotate(0)" }, { transform: "rotate(-4deg)" }, { transform: "rotate(3deg)" }, { transform: "rotate(0)" }], { duration: 600 });
          dire(NOMS_ANIMAUX[em] + " montent dans l'arche !");
          if (++faites === paires) apres(900, () => { SONS.tonnerre(); apres(900, () => { SONS.magie(); finJeu("arche", erreurs === 0 ? 3 : erreurs < 4 ? 2 : 1, () => partie(paires)); }); });
        });
      };
      return b;
    }));
    zone.innerHTML = "";
    zone.append(arche, h("p", { class: "texte center", style: "padding:10px 16px;font-size:1.05rem" }, "Touche deux animaux pareils pour les faire monter dans l'arche !"), grille);
    ajusteGrille(grille, paires * 2, ".animal");
    dire("Aide Noé ! Touche deux animaux pareils pour les faire monter dans l'arche.");
  }
  zone.append(h("div", { class: "texte center" }, "🦒 Combien d'animaux ?"),
    h("div", { class: "choix" },
      h("button", { class: "btn blanc large", onclick: () => partie(4) }, "🐣 4 paires"),
      h("button", { class: "btn blanc large", onclick: () => premium() ? partie(6) : verrouille() }, "🦁 6 paires", premium() ? "" : " 🔒"),
      h("button", { class: "btn blanc large", onclick: () => premium() ? partie(8) : verrouille() }, "🐘 8 paires", premium() ? "" : " 🔒")));
}

/* Vrai ou faux ? Des questions sur les histoires déjà ouvertes */
/* Dans l'ordre ! : les images d'une histoire sont mélangées, l'enfant les touche dans l'ordre (pas besoin de savoir lire). */
function jeuOrdre() {
  const zone = h("div", { class: "corps", style: "justify-content:flex-start" });
  coucheJeu("🎞️ Dans l'ordre !", ["#F59E0B", "#FDE68A"], zone);
  function choix() {
    zone.innerHTML = "";
    zone.append(h("div", { class: "texte center" }, "Choisis ton niveau"),
      h("div", { class: "choix" },
        h("button", { class: "btn blanc large", onclick: () => partie(3) }, "🐣 3 images"),
        h("button", { class: "btn blanc large", onclick: () => premium() ? partie(4) : verrouille() }, "🦁 4 images", premium() ? "" : " 🔒")));
  }
  function partie(n) {
    const x = shuffle(HIST.filter(ouvert))[0];
    const idx = [...Array(n).keys()].map(k => Math.round(k * (x.pages.length - 1) / (n - 1)));
    const cartes = shuffle(idx.map((pi, rang) => ({ pg: x.pages[pi], rang })));
    let suivant = 0, erreurs = 0;
    zone.innerHTML = "";
    const aide = h("div", { class: "texte center" }, h("p", {}, x.emoji + " " + x.titre), h("p", { class: "muted small" }, "Touche les images dans l'ordre de l'histoire : d'abord le début !"));
    const grille = h("div", { class: "ordre-g" + (n === 4 ? " q" : "") });
    cartes.forEach(c => {
      const b = h("button", { class: "ordre-c", "aria-label": "Image : " + c.pg.texte }, h("span", { class: "sc", "aria-hidden": "true" }, c.pg.scene.split(" ").filter(Boolean).slice(0, 4).map(e => e === "🚢" ? h("span", { class: "em-arche", html: ARCHE_SVG }) : h("span", {}, e))), h("span", { class: "num" }, ""));
      b.onclick = () => {
        if (b.classList.contains("ok")) return dire(c.pg.texte);
        if (c.rang === suivant) {
          b.classList.add("ok"); b.querySelector(".num").textContent = ++suivant; sfx.bon(); dire(c.pg.texte);
          if (suivant === n) apres(1800, () => finJeu("ordre", erreurs === 0 ? 3 : erreurs < 3 ? 2 : 1, () => partie(n)));
        } else { erreurs++; sfx.faux(); b.classList.add("secoue"); apres(420, () => b.classList.remove("secoue")); dire(suivant === 0 ? "Hmm, ce n'est pas le début. Essaie encore !" : "Pas encore celle-là. Qu'est-ce qui se passe ensuite ?"); }
      };
      grille.append(b);
    });
    zone.append(aide, grille);
    dire("Remets l'histoire " + x.titre + " dans l'ordre. Touche d'abord l'image du début !");
  }
  choix();
}

/* Qui va avec quoi ? : on touche un personnage puis l'objet de son histoire (Noé → 🚢). */
function jeuRelie() {
  const zone = h("div", { class: "corps", style: "justify-content:flex-start" });
  coucheJeu("🔗 Qui va avec quoi ?", ["#0D9488", "#99F6E4"], zone);
  function choix() {
    zone.innerHTML = "";
    zone.append(h("div", { class: "texte center" }, "Choisis ton niveau"),
      h("div", { class: "choix" },
        h("button", { class: "btn blanc large", onclick: () => partie(4) }, "🐣 4 personnages"),
        h("button", { class: "btn blanc large", onclick: () => premium() ? partie(6) : verrouille() }, "🦁 6 personnages", premium() ? "" : " 🔒")));
  }
  function partie(n) {
    const vus = new Set(), lot = [];
    for (const x of shuffle(PERSONNAGES.filter(x => x.nom !== "Noé"))) { if (!vus.has(x.emoji)) { vus.add(x.emoji); lot.push(x); } if (lot.length === n) break; }
    let choisi = null, trouves = 0, erreurs = 0;
    zone.innerHTML = "";
    const gauche = h("div", { class: "relie-col" }), droite = h("div", { class: "relie-col" });
    const fini = (a, b) => { a.classList.add("ok"); b.classList.add("ok"); a.disabled = b.disabled = true; };
    lot.forEach(x => {
      const b = h("button", { class: "btn blanc relie-n" }, h("span", { class: "relie-son", "aria-hidden": "true" }, "🔊"), x.nom);
      b.onclick = () => { zone.querySelectorAll(".relie-n").forEach(o => o.classList.remove("choisi")); b.classList.add("choisi"); choisi = x; sfx.tap(); dire(x.nom); };
      b.dataset.nom = x.nom; gauche.append(b);
    });
    shuffle(lot).forEach(x => {
      const b = h("button", { class: "btn blanc relie-o", "aria-label": NOMS_OBJETS[x.emoji] || "objet" }, x.emoji);
      b.onclick = () => {
        if (!choisi) { SONS.pop(4); return dire("Touche d'abord un personnage !"); }
        const nb = gauche.querySelector(`[data-nom="${choisi.nom}"]`);
        if (choisi.emoji === x.emoji) {
          fini(nb, b); sfx.bon(); nb.classList.remove("choisi"); dire(choisi.nom + " ! Bravo !"); choisi = null;
          if (++trouves === n) apres(900, () => finJeu("relie", erreurs === 0 ? 3 : erreurs < 3 ? 2 : 1, () => partie(n)));
        } else { erreurs++; sfx.faux(); b.classList.add("secoue"); apres(420, () => b.classList.remove("secoue")); dire("Ce n'est pas celui " + (/^[AEIOUYÉÈ]/.test(choisi.nom) ? "d'" : "de ") + choisi.nom + ". Essaie encore !"); }
      };
      droite.append(b);
    });
    zone.append(h("div", { class: "texte center consigne-relie" }, h("p", {}, "Touche un personnage, puis l'objet de son histoire."), h("p", { class: "muted small" }, "Exemple : Noé va avec ", h("span", { style: "white-space:nowrap" }, "l'arche ", h("span", { class: "em-arche", html: ARCHE_SVG })))),
      h("div", { class: "relie" }, gauche, droite));
    dire("Touche un personnage, puis l'objet de son histoire.");
  }
  choix();
}
const NOMS_OBJETS = { "🚢": "l'arche", "🪨": "une pierre", "🌊": "la mer", "🐋": "un grand poisson", "🦁": "un lion", "🌳": "un arbre", "👑": "une couronne", "🧥": "une tunique", "👶": "un bébé", "⭐": "une étoile", "👂": "une oreille", "🌾": "du blé", "🐦": "un oiseau", "🎺": "une trompette", "⛵": "une barque", "🍲": "une marmite", "🪜": "une échelle", "⛓️": "des chaînes", "👀": "des yeux", "📜": "un rouleau" };

// Harpe de David dessinée (pas d'émoji de harpe ; le banjo 🪕 n'existait pas à l'époque).
const HARPE_SVG = `<svg viewBox="0 0 100 110" aria-hidden="true"><defs><linearGradient id="hb" x1="0" x2="1"><stop offset="0" stop-color="#C47A2C"/><stop offset="1" stop-color="#8A4A16"/></linearGradient></defs>
<g stroke-linecap="round"><g stroke="#F4E3B5" stroke-width="2.2"><line x1="31" y1="24" x2="31" y2="86"/><line x1="40" y1="21" x2="40" y2="86"/><line x1="49" y1="20" x2="49" y2="86"/><line x1="58" y1="22" x2="58" y2="86"/><line x1="67" y1="27" x2="67" y2="86"/><line x1="76" y1="35" x2="76" y2="86"/></g>
<path d="M22 96 L22 20 Q22 10 32 12 Q58 16 84 40 Q90 46 84 50" fill="none" stroke="url(#hb)" stroke-width="9"/>
<rect x="16" y="84" width="72" height="12" rx="6" fill="url(#hb)"/><circle cx="22" cy="18" r="6" fill="#F5B800" stroke="#B8860B" stroke-width="2"/>
<g fill="#F5B800"><circle cx="31" cy="23" r="2.4"/><circle cx="40" cy="20" r="2.4"/><circle cx="49" cy="19" r="2.4"/><circle cx="58" cy="21" r="2.4"/><circle cx="67" cy="26" r="2.4"/><circle cx="76" cy="34" r="2.4"/></g></g></svg>`;
/* L'orchestre de David : les instruments jouent une mélodie de plus en plus longue, l'enfant la répète. */
const INSTRUMENTS = [
  { em: "🎺", nom: "la trompette", f: 392, type: "square", c: "#F59E0B" },
  { em: "🥁", nom: "le tambour", f: 147, type: "triangle", c: "#EF4444" },
  { em: "harpe", nom: "la harpe", f: 523, type: "sine", c: "#8B5CF6" },
  { em: "🔔", nom: "la cloche", f: 784, type: "sine", c: "#10B981" }
];
function jeuOrchestre() {
  const zone = h("div", { class: "corps", style: "justify-content:flex-start" });
  coucheJeu("🎵 L'orchestre de David", ["#DB2777", "#FBCFE8"], zone);
  function choix() {
    zone.innerHTML = "";
    zone.append(h("div", { class: "texte center" }, h("p", {}, "Le roi David aimait jouer de la musique pour Dieu !"), h("p", { class: "muted small" }, "Écoute les instruments, puis rejoue la mélodie dans le même ordre.")),
      h("div", { class: "choix" },
        h("button", { class: "btn blanc large", onclick: () => partie(4) }, "🐣 Mélodie de 4 notes"),
        h("button", { class: "btn blanc large", onclick: () => premium() ? partie(7) : verrouille() }, "🦁 Mélodie de 7 notes", premium() ? "" : " 🔒")));
  }
  function partie(but) {
    const suite = [Math.floor(Math.random() * 4)];
    let pos = 0, ecoute = false, erreurs = 0;
    zone.innerHTML = "";
    const info = h("div", { class: "texte center" }, "");
    const pads = INSTRUMENTS.map((x, k) => {
      const b = x.em === "harpe" ? h("button", { class: "pad pad-svg", style: `--c:${x.c}`, "aria-label": x.nom, html: HARPE_SVG }) : h("button", { class: "pad", style: `--c:${x.c}`, "aria-label": x.nom }, x.em);
      b.onclick = () => {
        if (!ecoute) return;
        joue(k);
        if (k === suite[pos]) {
          if (++pos === suite.length) {
            ecoute = false;
            if (suite.length === but) return apres(700, () => finJeu("orchestre", erreurs === 0 ? 3 : erreurs < 3 ? 2 : 1, () => partie(but)));
            info.textContent = "Bravo ! On ajoute une note…"; sfx.bon();
            suite.push(Math.floor(Math.random() * 4)); apres(1100, montre);
          }
        } else {
          ecoute = false; erreurs++; sfx.faux(); b.classList.add("secoue"); apres(420, () => b.classList.remove("secoue"));
          info.textContent = "Oups ! Écoute bien encore une fois…"; dire("Oups ! Écoute encore une fois.");
          apres(1600, montre);
        }
      };
      return b;
    });
    function joue(k) {
      const x = INSTRUMENTS[k], b = pads[k];
      ton(x.f, .35, { type: x.type, vol: .2 }); if (x.em === "🥁") bruit(.15, { f: 400, vol: .25 });
      b.classList.add("allume"); apres(320, () => b.classList.remove("allume"));
    }
    function montre() {
      ecoute = false; pos = 0;
      info.textContent = `🎶 Écoute… (${suite.length} / ${but})`;
      suite.forEach((k, j) => apres(650 * j + 400, () => joue(k)));
      apres(650 * suite.length + 500, () => { ecoute = true; info.textContent = "À toi de jouer ! 👉"; });
    }
    zone.append(info, h("div", { class: "pads" }, pads));
    montre();
  }
  choix();
}

function jeuVraiFaux() {
  const zone = h("div", { class: "corps", style: "justify-content:flex-start" });
  coucheJeu("👍 Vrai ou faux ?", ["#22B573", "#9BE8B8"], zone);
  function partie() {
    const qs = shuffle(HIST.filter(ouvert).flatMap(x => x.quiz.map(q => ({ x, q })))).slice(0, 8);
    let t = 0, bons = 0;
    function tour() {
      const { x, q } = qs[t];
      const vrai = Math.random() < .5;
      const propose = vrai ? q.choix[q.bon] : shuffle(q.choix.filter((_, k) => k !== q.bon))[0];
      const reponse = rep => {
        const juste = rep === vrai, bonne = q.choix[q.bon];
        zone.querySelectorAll(".vf .btn").forEach(b => { b.disabled = true; b.classList.add(b.dataset.v === String(vrai) ? "vf-bon" : "vf-non"); });
        if (juste) { bons++; sfx.bon(); }
        else sfx.faux();
        // Message adapté aux 4 cas (on ne répète pas la bonne réponse quand c'était justement celle proposée).
        const [txt, voix] = vrai
          ? (juste ? ["✅ Oui, c'est vrai !", "Oui, c'est vrai !"] : ["❌ Eh si, c'était vrai !", "Eh si, c'était vrai !"])
          : (juste ? [`✅ Bravo, c'était faux ! La bonne réponse : ${bonne}`, "Bravo, c'était faux ! La bonne réponse est : " + bonne] : [`❌ Non, c'était faux. La bonne réponse : ${bonne}`, "Non, c'était faux. La bonne réponse est : " + bonne]);
        msg.textContent = typo(txt); msg.className = "vf-msg " + (juste ? "ok" : "ko");
        dire(voix);
        apres(2400, () => { t++; t < qs.length ? tour() : finJeu("vraifaux", bons >= 7 ? 3 : bons >= 5 ? 2 : 1, partie); });
      };
      const msg = h("p", { class: "small", style: "min-height:1.5em;font-weight:900" });
      zone.innerHTML = "";
      zone.append(h("div", { class: "texte center" }, h("p", { class: "muted small" }, `${x.emoji} ${x.titre} · ${t + 1} / ${qs.length}`), h("p", {}, typo(q.q)), h("p", { style: "margin-top:10px;color:var(--violet-d);font-size:1.4em" }, typo(/^«/.test(propose) ? propose : "«\u00A0" + propose + "\u00A0»")), msg),
        h("div", { class: "vf" }, h("button", { class: "btn vert", "data-v": "true", onclick: () => reponse(true) }, "👍 Vrai"), h("button", { class: "btn", "data-v": "false", style: "background:var(--rouge);box-shadow:0 6px 0 #B83232", onclick: () => reponse(false) }, "👎 Faux")));
      dire(q.q + " Réponse : " + propose + ". Vrai ou faux ?");
    }
    tour();
  }
  partie();
}

/* Puzzle image : remets l'image d'une histoire en ordre en échangeant les pièces */
function imageHistoire(x, pg) {
  const c = document.createElement("canvas"); c.width = c.height = 600;
  const g = c.getContext("2d");
  const d = g.createLinearGradient(0, 0, 600, 600); d.addColorStop(0, x.ciel[0]); d.addColorStop(1, x.ciel[1]); g.fillStyle = d; g.fillRect(0, 0, 600, 600);
  g.fillStyle = "rgba(255,255,255,.25)"; for (let k = 0; k < 9; k++) { g.beginPath(); g.arc(60 + (k * 137) % 520, 50 + (k * 89) % 160, 6 + k % 3 * 4, 0, 7); g.fill(); }
  const em = pg.scene.split(" ").filter(Boolean);
  const lignes = em.length > 3 ? [em.slice(0, Math.ceil(em.length / 2)), em.slice(Math.ceil(em.length / 2))] : [em];
  g.textAlign = "center"; g.textBaseline = "middle";
  g.fillStyle = "#000";
  lignes.forEach((l, li) => { const taille = Math.min(580 / l.length, 440 / lignes.length) * .92; g.font = `${taille}px "Apple Color Emoji","Segoe UI Emoji","Noto Color Emoji",sans-serif`; l.forEach((e, k) => g.fillText(e, 600 * (k + .5) / l.length, 270 + (li - (lignes.length - 1) / 2) * 230)); });
  g.font = "900 44px " + getComputedStyle(document.body).fontFamily; g.fillStyle = "#fff"; g.strokeStyle = "rgba(0,0,0,.35)"; g.lineWidth = 8; g.strokeText(x.titre, 300, 556, 560); g.fillText(x.titre, 300, 556, 560);
  return c.toDataURL("image/png");
}
function jeuImage() {
  const zone = h("div", { class: "corps", style: "justify-content:flex-start" });
  coucheJeu("🖼️ Puzzle image", ["#FF6FA8", "#FFC3DA"], zone);
  function choix() {
    zone.innerHTML = "";
    dire("Choisis une image !");
    zone.append(h("div", { class: "texte center" }, "Choisis une image"),
      h("div", { class: "grille", style: "width:100%;max-width:700px" }, HIST.map(x => {
        const ok = ouvert(x);
        return h("button", { class: "tuile" + (ok ? "" : " verrou"), style: `background:${grad(x.ciel)};min-height:130px`, onclick: () => ok ? niveau(x) : verrouille() },
          h("span", { class: "em" }, x.emoji), h("span", { class: "t" }, x.titre), ok ? null : h("span", { class: "badge" }, "🔒"));
      })));
  }
  function niveau(x) {
    sfx.tap(); zone.innerHTML = "";
    zone.append(h("div", { class: "texte center" }, x.emoji, " Combien de pièces ?"), h("div", { class: "choix" },
      h("button", { class: "btn blanc large", onclick: () => partie(x, 3) }, "🐣 9 pièces"),
      h("button", { class: "btn blanc large", onclick: () => premium() ? partie(x, 4) : verrouille() }, "🦁 16 pièces", premium() ? "" : " 🔒")),
      h("button", { class: "btn blanc", onclick: choix }, chev("g", 22), "Images"));
  }
  function partie(x, n) {
    sfx.tap();
    const pg = x.pages[Math.floor(Math.random() * x.pages.length)];
    const img = imageHistoire(x, pg);
    let ordre; do { ordre = shuffle([...Array(n * n).keys()]); } while (ordre.every((v, k) => v === k));
    let choisie = null, coups = 0, dejaDit = false;
    const taquin = h("div", { class: "taquin", style: `grid-template-columns:repeat(${n},1fr)` });
    let gagnee = false;
    function dessine() {
      taquin.innerHTML = "";
      ordre.forEach((v, k) => {
        const b = h("button", { class: "piece" + (v === k ? " bien" : "") + (choisie === k ? " choisie" : ""), "aria-label": "Pièce " + (k + 1), style: `background-image:url(${img});background-size:${n * 100}% ${n * 100}%;background-position:${(v % n) / (n - 1) * 100}% ${Math.floor(v / n) / (n - 1) * 100}%` });
        b.onclick = () => {
          if (gagnee) return;
          if (choisie === null) { choisie = k; SONS.pop(2); if (!coups && !dejaDit) { dejaDit = true; dire("Maintenant, touche la pièce où elle doit aller !"); } return dessine(); }
          if (choisie !== k) { [ordre[choisie], ordre[k]] = [ordre[k], ordre[choisie]]; coups++; SONS.pop(6); }
          choisie = null; dessine();
          if (ordre.every((v, j) => v === j)) { gagnee = true; SONS.harpe(); apres(600, () => finJeu("image", coups <= n * n ? 3 : coups <= n * n * 1.6 ? 2 : 1, () => partie(x, n))); }
        };
        taquin.append(b);
      });
    }
    dessine();
    dire("Refais l'image ! Touche une pièce, puis touche une autre pièce pour les échanger.");
    zone.innerHTML = "";
    zone.append(h("div", { class: "row", style: "gap:14px" }, h("img", { src: img, alt: "Modèle", style: "width:90px;height:90px;border-radius:14px;box-shadow:0 4px 0 rgba(0,0,0,.15)" }), h("p", { class: "texte", style: "padding:10px 14px;font-size:1rem" }, "Touche deux pièces pour les échanger.")), taquin,
      h("button", { class: "btn blanc", onclick: choix }, chev("g", 22), "Images"));
  }
  choix();
}

/* Labyrinthe : aide la brebis perdue à retrouver son berger (Luc 15) */
function labyrinthe(n) {
  const c = [...Array(n * n)].map(() => ({ n: 1, e: 1, s: 1, o: 1, vu: 0 }));
  const pile = [0]; c[0].vu = 1;
  while (pile.length) {
    const k = pile[pile.length - 1], x = k % n, y = Math.floor(k / n);
    const v = [[0, -1, "n", "s"], [1, 0, "e", "o"], [0, 1, "s", "n"], [-1, 0, "o", "e"]].filter(([dx, dy]) => x + dx >= 0 && x + dx < n && y + dy >= 0 && y + dy < n && !c[(y + dy) * n + x + dx].vu);
    if (!v.length) { pile.pop(); continue; }
    const [dx, dy, a, b] = v[Math.floor(Math.random() * v.length)], j = (y + dy) * n + x + dx;
    c[k][a] = 0; c[j][b] = 0; c[j].vu = 1; pile.push(j);
  }
  return c;
}
function jeuLabyrinthe() {
  const zone = h("div", { class: "corps", style: "justify-content:flex-start" });
  coucheJeu("🐑 La brebis perdue", ["#7BC74D", "#C8EBA6"], zone);
  function choix() {
    zone.innerHTML = "";
    zone.append(h("div", { class: "texte center" }, "Une brebis s'est perdue ! Aide-la à retrouver son berger.", h("br"), h("span", { class: "muted small" }, "Luc 15")),
      h("div", { class: "choix" },
        h("button", { class: "btn blanc large", onclick: () => partie(5) }, "🐣 Petit chemin"),
        h("button", { class: "btn blanc large", onclick: () => premium() ? partie(7) : verrouille() }, "🦊 Grand chemin", premium() ? "" : " 🔒"),
        h("button", { class: "btn blanc large", onclick: () => premium() ? partie(9) : verrouille() }, "🦁 Très grand chemin", premium() ? "" : " 🔒")));
  }
  function partie(n) {
    sfx.tap();
    const L = labyrinthe(n);
    let pos = 0, pas = 0, fini = false;
    const but = n * n - 1;
    const fleurs = new Set(shuffle([...Array(n * n).keys()].slice(1, -1)).slice(0, Math.floor(n * 1.2)));
    const grille = h("div", { class: "labyrinthe", style: `grid-template-columns:repeat(${n},1fr);--fs:calc(var(--taille) / ${n} * .62)` });
    const cases = L.map((c, k) => h("div", { class: "case", style: `border-top-width:${c.n ? 3 : 0}px;border-right-width:${c.e ? 3 : 0}px;border-bottom-width:${c.s ? 3 : 0}px;border-left-width:${c.o ? 3 : 0}px` }));
    grille.append(...cases);
    const dessine = () => cases.forEach((e, k) => e.textContent = k === pos ? "🐑" : k === but ? "🧑‍🌾" : fleurs.has(k) ? "🌼" : "");
    const bouge = (dx, dy, mur) => {
      if (fini) return;
      if (L[pos][mur]) { bip([150], "sine", .06, .1); cases[pos].animate([{ transform: "translateX(0)" }, { transform: `translate(${dx * 6}px,${dy * 6}px)` }, { transform: "translateX(0)" }], { duration: 160 }); return; }
      pos += dy * n + dx; pas++;
      bruit(.08, { f: 400, vol: .3 }); if (fleurs.has(pos)) { fleurs.delete(pos); SONS.miam(); }
      dessine();
      if (pos === but) { fini = true; SONS.hourra(); dire("Bravo ! La brebis a retrouvé son berger. Il est tout content !"); apres(1600, () => finJeu("labyrinthe", n >= 9 ? 3 : n >= 7 ? 2 : 1, () => partie(n))); }
    };
    const H = () => bouge(0, -1, "n"), B = () => bouge(0, 1, "s"), G = () => bouge(-1, 0, "o"), D = () => bouge(1, 0, "e");
    let depart = null;
    grille.addEventListener("pointerdown", e => { depart = [e.clientX, e.clientY]; });
    grille.addEventListener("pointerup", e => {
      if (!depart) return; const dx = e.clientX - depart[0], dy = e.clientY - depart[1]; depart = null;
      if (Math.max(Math.abs(dx), Math.abs(dy)) < 25) return;
      Math.abs(dx) > Math.abs(dy) ? (dx > 0 ? D() : G()) : (dy > 0 ? B() : H());
    });
    const NOMS_FL = { "⬆️": "Haut", "⬅️": "Gauche", "⬇️": "Bas", "➡️": "Droite" };
    const FL_CH = { "⬆️": "h", "⬅️": "g", "⬇️": "b", "➡️": "d" };
    const fl = (t, f, st) => h("button", { class: "btn blanc", style: st, "aria-label": NOMS_FL[t], onclick: f }, chev(FL_CH[t], 34));
    onkeydown = e => { const k = { ArrowUp: H, ArrowDown: B, ArrowLeft: G, ArrowRight: D }[e.key]; if (k && document.body.contains(grille)) { e.preventDefault(); k(); } };
    dessine();
    zone.innerHTML = "";
    zone.append(h("div", { class: "laby-jeu" }, grille, h("div", { class: "fleches" }, fl("⬆️", H, "grid-column:2"), fl("⬅️", G, "grid-column:1;grid-row:2"), fl("⬇️", B, "grid-column:2;grid-row:2"), fl("➡️", D, "grid-column:3;grid-row:2"))),
      h("p", { class: "texte center laby-aide", style: "padding:10px 16px;font-size:1rem" }, "Glisse ton doigt sur le chemin ou touche les flèches. Les fleurs 🌼 sont un petit goûter !"));
    dire("Aide la brebis à retrouver son berger !");
  }
  choix();
}

/* Coloriage : chaque zone se remplit d'un toucher */
const DESSINS = [
  { id: "arche", nom: "L'arche de Noé", gratuit: true, svg: `<rect class="z" x="4" y="4" width="292" height="292" rx="18"/><path class="z" d="M40 170 A110 110 0 0 1 260 170 L240 170 A90 90 0 0 0 60 170Z"/><path class="z" d="M60 170 A90 90 0 0 1 240 170 L220 170 A70 70 0 0 0 80 170Z"/><path class="z" d="M80 170 A70 70 0 0 1 220 170 L200 170 A50 50 0 0 0 100 170Z"/><circle class="z" cx="250" cy="50" r="26"/><rect class="z" x="105" y="135" width="90" height="45"/><path class="z" d="M95 137 L150 100 L205 137Z"/><circle class="z" cx="130" cy="157" r="10"/><circle class="z" cx="170" cy="157" r="10"/><path class="z" d="M45 180 L255 180 L230 225 L70 225Z"/><path class="z" d="M4 230 Q40 215 75 230 T150 230 T225 230 T296 230 L296 278 Q296 296 278 296 L22 296 Q4 296 4 278Z"/>` },
  { id: "brebis", nom: "La brebis", gratuit: true, svg: `<rect class="z" x="4" y="4" width="292" height="292" rx="18"/><circle class="z" cx="245" cy="55" r="28"/><path class="z" d="M4 220 Q150 180 296 220 L296 278 Q296 296 278 296 L22 296 Q4 296 4 278Z"/><rect class="z" x="100" y="190" width="16" height="50" rx="6"/><rect class="z" x="180" y="190" width="16" height="50" rx="6"/><circle class="z" cx="110" cy="150" r="35"/><circle class="z" cx="150" cy="135" r="38"/><circle class="z" cx="190" cy="150" r="35"/><circle class="z" cx="150" cy="175" r="35"/><ellipse class="z" cx="80" cy="120" rx="26" ry="32"/><ellipse class="z" cx="62" cy="96" rx="14" ry="7" transform="rotate(-30 62 96)"/><circle cx="74" cy="115" r="4" fill="#2B2147"/><circle class="z" cx="40" cy="250" r="10"/><circle class="z" cx="260" cy="255" r="10"/>` },
  { id: "colombe", nom: "La colombe", svg: `<rect class="z" x="4" y="4" width="292" height="292" rx="18"/><circle class="z" cx="60" cy="60" r="30"/><ellipse class="z" cx="140" cy="170" rx="80" ry="50"/><circle class="z" cx="210" cy="120" r="34"/><path class="z" d="M240 115 L272 125 L240 135Z"/><path class="z" d="M90 160 Q130 80 190 150 Q150 190 90 160Z"/><path class="z" d="M62 170 L20 140 L30 200Z"/><path d="M245 90 Q262 70 280 80" fill="none" stroke="#2B2147" stroke-width="3"/><ellipse class="z" cx="272" cy="72" rx="12" ry="6" transform="rotate(-30 272 72)"/><circle cx="218" cy="112" r="5" fill="#2B2147"/><path class="z" d="M4 250 Q150 230 296 250 L296 278 Q296 296 278 296 L22 296 Q4 296 4 278Z"/>` },
  { id: "poisson", nom: "Le grand poisson", svg: `<rect class="z" x="4" y="4" width="292" height="292" rx="18"/><path class="z" d="M4 90 Q75 70 150 90 T296 90 L296 278 Q296 296 278 296 L22 296 Q4 296 4 278Z"/><circle class="z" cx="240" cy="45" r="25"/><ellipse class="z" cx="140" cy="185" rx="95" ry="58"/><path class="z" d="M225 185 L285 140 L275 185 L285 230Z"/><path class="z" d="M110 140 Q140 100 170 135Z"/><path class="z" d="M60 195 Q100 225 140 200"/><circle class="z" cx="85" cy="165" r="12"/><circle class="z" cx="60" cy="110" r="8"/><circle class="z" cx="45" cy="130" r="5"/>` },
  { id: "etoile", nom: "L'étoile de Noël", svg: `<rect class="z" x="4" y="4" width="292" height="292" rx="18"/><path class="z" d="M150 25 L164 68 L208 68 L172 94 L186 138 L150 111 L114 138 L128 94 L92 68 L136 68Z"/><path class="z" d="M4 240 Q150 200 296 240 L296 278 Q296 296 278 296 L22 296 Q4 296 4 278Z"/><rect class="z" x="90" y="185" width="120" height="70"/><path class="z" d="M75 188 L150 145 L225 188Z"/><rect class="z" x="135" y="215" width="30" height="40"/><circle class="z" cx="40" cy="50" r="7"/><circle class="z" cx="260" cy="40" r="7"/><circle class="z" cx="250" cy="120" r="6"/><circle class="z" cx="50" cy="140" r="6"/>` },
  { id: "lion", nom: "Le lion", svg: `<rect class="z" x="4" y="4" width="292" height="292" rx="18"/><circle class="z" cx="150" cy="140" r="100"/><circle class="z" cx="150" cy="145" r="62"/><circle class="z" cx="100" cy="90" r="16"/><circle class="z" cx="200" cy="90" r="16"/><ellipse class="z" cx="150" cy="165" rx="26" ry="20"/><path class="z" d="M140 155 L160 155 L150 167Z"/><circle cx="128" cy="135" r="6" fill="#2B2147"/><circle cx="172" cy="135" r="6" fill="#2B2147"/><path class="z" d="M4 255 L296 255 L296 278 Q296 296 278 296 L22 296 Q4 296 4 278Z"/>` }
];
const NOMS_COULEURS = ["Rouge", "Orange", "Jaune", "Vert", "Bleu ciel", "Bleu foncé", "Violet", "Rose", "Marron", "Gris", "Blanc", "Noir"];
const COULEURS = ["#F0504F", "#FF8A3D", "#FFC93C", "#22B573", "#2FA8F5", "#1E3A8A", "#7B5CFF", "#FF6FA8", "#8B5A2B", "#9AA0A6", "#FFFFFF", "#2B2147"];
function jeuColoriage() {
  const p = P();
  const zone = h("div", { class: "corps", style: "justify-content:flex-start" });
  coucheJeu("🖍️ Coloriage", JEU("coloriage").c, zone);
  function choix() {
    zone.innerHTML = "";
    zone.append(h("div", { class: "texte center" }, "Choisis un dessin"),
      h("div", { class: "grille", style: "width:100%;max-width:700px" }, DESSINS.map(d => {
        const ok = d.gratuit || premium();
        return h("button", { class: "tuile" + (ok ? "" : " verrou"), style: "background:#fff;color:var(--fg);min-height:150px", onclick: () => ok ? colorie(d) : verrouille() },
          h("div", { style: "width:90px;height:90px", html: `<svg class="color-mini" viewBox="0 0 300 300" width="90" height="90">${remplir(d, p.coloriages[d.id])}</svg>` }),
          h("span", { class: "t", style: "text-shadow:none" }, d.nom), ok ? null : h("span", { class: "badge" }, "🔒"));
      })));
  }
  function remplir(d, couleurs) {
    let k = 0;
    // Les couleurs viennent de la mémoire de l'appareil : on n'accepte qu'un vrai code couleur, rien d'autre ne peut entrer dans le dessin.
    const sure = c => typeof c === "string" && /^#[0-9a-f]{6}$/i.test(c) ? c : "#fff";
    return d.svg.replace(/class="z"/g, () => `class="z" data-k="${k}" fill="${sure((couleurs || [])[k++])}"`);
  }
  function colorie(d) {
    sfx.tap();
    let pot = COULEURS[0];
    const enreg = p.coloriages[d.id] || [];
    const box = h("div", { style: "width:100%;display:flex;justify-content:center", html: `<svg class="color-svg" viewBox="0 0 300 300">${remplir(d, enreg)}</svg>` });
    const svg = box.firstChild;
    svg.querySelectorAll(".z").forEach(z => {
      if (z.getAttribute("fill") === "none") return;
      z.addEventListener("click", () => { z.setAttribute("fill", pot); enreg[+z.dataset.k] = pot; p.coloriages[d.id] = enreg; save(); bip([500 + Math.random() * 300], "sine", .05, .08); });
    });
    const pal = h("div", { class: "palette" }, COULEURS.map(c => h("button", { class: "pot", style: `background:${c}`, "aria-label": NOMS_COULEURS[COULEURS.indexOf(c)], "aria-pressed": String(c === pot), onclick: e => { pot = c; sfx.tap(); pal.querySelectorAll(".pot").forEach(b => b.setAttribute("aria-pressed", "false")); e.currentTarget.setAttribute("aria-pressed", "true"); } })));
    zone.innerHTML = "";
    zone.append(h("div", { class: "col-jeu" }, box, h("div", { class: "col-outils" }, pal, h("div", { class: "row" },
      h("button", { class: "btn blanc", onclick: choix }, chev("g", 22), "Dessins"),
      h("button", { class: "btn vert", onclick: () => { if (!Object.keys(enreg).length) { toast("Colorie un peu le dessin d'abord 🖍️"); dire("Colorie un peu le dessin d'abord !"); return; } if (!p.jeux["col_" + d.id]) { p.jeux["col_" + d.id] = 1; gagne(2); toast("Magnifique ! +2 ⭐"); confettis(); sfx.bravo(); } else { toast("Magnifique ! 🎨"); sfx.bon(); } } }, "J'ai fini ! ✅")))));
  }
  choix();
}

/* ============ Trésors ============ */
function vueTresors() {
  const p = P();
  const appris = HIST.filter(x => p.versets[x.id] || p.lus[x.id]);
  return [
    h("h2", {}, "🏆 Mes trésors"),
    h("div", { class: "carte row" }, h("span", { style: "font-size:3rem" }, "⭐"), h("div", {}, h("h1", {}, pluriel(p.etoiles, "étoile")), h("p", { class: "muted small" }, prochainTitre(p.etoiles)))),
    carteMedailles(p),
    h("div", { class: "carte col" }, h("h2", {}, "Mon album d'autocollants"),
      h("p", { class: "muted small" }, "Termine le quiz d'une histoire pour gagner son autocollant."),
      h("div", { class: "album" }, HIST.map(x => h("button", { class: "sticker" + (p.quiz[x.id] != null ? "" : " vide"), style: `background:radial-gradient(circle at 35% 30%,rgba(255,255,255,.55),transparent 60%),${grad(x.ciel || ["#FFE29A", "#FFC93C"])};--rot:${(x.titre.length % 7) * 2 - 6}deg`, "aria-label": x.titre, onclick: () => { sfx.tap(); if (p.quiz[x.id] != null) dire(x.titre); else toast("Termine le quiz de « " + x.titre + " » pour le gagner !"); } }, h("span", {}, x.emoji))))),
    h("div", { class: "carte col" }, h("h2", {}, "💖 Mes versets"),
      appris.length ? [
        h("p", { class: "muted small" }, `${pluriel(appris.length, "verset découvert", "versets découverts")} · ${pluriel(appris.filter(x => (coeurs(p)[x.id] || {}).n >= 5).length, "gravé", "gravés")} dans ton cœur. Touche un verset pour l'écouter.`),
        versetsDus(p).length ? h("button", { class: "btn rose", onclick: ecranVersets }, `💖 Revoir mes versets (${versetsDus(p).length})`) : null,
        ...appris.map(x => h("button", { class: "row", style: "text-align:left;padding:8px 0;border-bottom:2px dashed var(--line)", "aria-label": x.titre + ", " + x.verset.ref + ", " + ((coeurs(p)[x.id] || {}).n || 0) + " cœurs sur 5. Écouter.", onclick: () => dire(x.verset.texte + " " + x.verset.ref.replace(":", ", verset "), null, true) },
          h("span", { style: "font-size:2rem", "aria-hidden": "true" }, (coeurs(p)[x.id] || {}).n >= 5 ? "✨" : p.versets[x.id] ? "🏅" : x.emoji),
          h("span", { "aria-hidden": "true" }, h("span", { style: "font-family:var(--serif);font-weight:600" }, "«\u00A0" + vt(x.verset.texte) + "\u00A0»"), h("br"),
            h("span", { class: "muted small" }, x.verset.ref, " 🔊 "), cinqCoeurs((coeurs(p)[x.id] || {}).n || 0))))]
        : h("p", { class: "muted" }, "Lis ta première histoire pour découvrir ton premier verset !"))
  ];
}
// Médailles : calculées à partir de la progression (rien à stocker, sauf les soirées).
function medailles(p) {
  const lus = HIST.filter(x => p.lus[x.id]).length, jeuxDispo = JEUX.filter(j => !j.premium || premium()), jeux = jeuxDispo.filter(j => p.jeux[j.id]).length;
  const pr = Object.keys(p.prieres || {}).length, serie = Math.max(serieActive(p), (p.jour && p.jour.max) || 0), versets = Object.keys(p.versets).length;
  const parfaits = HIST.filter(x => p.quiz[x.id] === 3).length;
  return [
    ["📖", "Petit lecteur", "Lis 3 histoires", lus >= 3],
    ["📚", "Grand lecteur", "Lis 15 histoires", lus >= 15],
    ["👑", "Champion de la Bible", "Lis toutes les histoires", lus >= HIST.length],
    ["🌟", "Quiz parfait", "Réponds juste à tout un quiz", parfaits >= 1],
    ["🧠", "Petit savant", "Fais 10 quiz parfaits", parfaits >= 10],
    ["🎮", "Joueur", "Termine 3 jeux différents", jeux >= 3],
    ["🕹️", "As des jeux", "Termine tous les jeux", jeux >= jeuxDispo.length],
    ["🏅", "Mémoire d'or", "Reconstitue 5 versets", versets >= 5],
    ["🙏", "Cœur qui prie", "Écoute toutes les petites prières", pr >= PRIERES.length],
    ["🔥", "Fidèle", "Lis l'histoire du jour 3 jours de suite", serie >= 3],
    ["🌈", "Super fidèle", "Lis l'histoire du jour 7 jours de suite", serie >= 7],
    ["🌙", "Bonne nuit", "Écoute une histoire du soir jusqu'au bout", (p.soirs || 0) >= 1],
    ["👣", "Premier pas", "Fais les 5 étapes d'une histoire", CHEMIN.some(x => nbFaites(p, x.id) === 5)],
    ["🧭", "Explorateur", "Termine un chapitre de ton chemin", CHAPITRES.some(c => c.ids.every(id => nbFaites(p, id) === 5))],
    ["💖", "Gravé dans mon cœur", "Remplis les 5 cœurs d'un verset", Object.values(coeurs(p)).some(c => c.n >= 5)]
  ];
}
function carteMedailles(p) {
  const M = medailles(p), n = M.filter(m => m[3]).length;
  return h("div", { class: "carte col" }, h("div", { class: "row between" }, h("h2", {}, "Mes médailles"), h("span", { class: "muted small" }, `${n} / ${M.length}`)),
    h("div", { class: "medailles" }, M.map(([em, nom, comment, ok]) => h("button", { class: "medaille" + (ok ? "" : " vide"), "aria-label": nom + (ok ? ", gagnée" : ", pas encore : " + comment), onclick: () => { sfx.tap(); if (ok) { dire("Médaille " + nom + " !"); toast(em + " " + nom); } else { toast(comment + " pour la gagner !"); dire(comment + " pour gagner cette médaille !"); } } },
      h("span", { class: "em" }, em), h("span", { class: "nm" }, nom)))));
}
function prochainTitre(n) {
  const paliers = [[0, "Petite graine 🌱"], [10, "Jeune pousse 🌿"], [30, "Bel arbre 🌳"], [60, "Arbre en fleurs 🌸"], [100, "Arbre plein de fruits 🍎"], [160, "Grand cèdre 🌲"], [250, "Jardin de Dieu 🏞️"]];
  let titre = paliers[0][1], suivant = null;
  for (const [s, t] of paliers) { if (n >= s) titre = t; else { suivant = s; break; } }
  return "Titre : " + titre + (suivant ? ` · encore ${suivant - n} ⭐ pour le prochain` : "");
}

/* ============ Licences (activation de Premium) ============ */
// Un code est signé avec la clé privée du vendeur ; l'application vérifie la signature avec la clé publique de config.js.
const b64u = s => Uint8Array.from(atob(s.replace(/-/g, "+").replace(/_/g, "/") + "===".slice((s.length + 3) % 4)), c => c.charCodeAt(0));
// Vérifie un code signé et renvoie son contenu ; refuse tout code abîmé, trafiqué ou mal formé.
async function lireCode(code) {
  code = (code || "").trim().replace(/^.*[#?&]licence=/, "").replace(/\s+/g, "");
  const [charge, sig] = code.split(".");
  if (!charge || !sig) throw new Error("Code incomplet. Copiez le lien ou le code en entier.");
  if (!CFG.clePublique) throw new Error("La vente n'est pas encore configurée.");
  try { b64u(charge); b64u(sig); } catch { throw new Error("Ce code n'est pas valide."); }
  const cle = await crypto.subtle.importKey("spki", b64u(CFG.clePublique), { name: "ECDSA", namedCurve: "P-256" }, false, ["verify"]);
  const ok = await crypto.subtle.verify({ name: "ECDSA", hash: "SHA-256" }, cle, b64u(sig), new TextEncoder().encode(charge)).catch(() => false);
  if (!ok) throw new Error("Ce code n'est pas valide.");
  let L; try { L = JSON.parse(new TextDecoder().decode(b64u(charge))); } catch { throw new Error("Ce code n'est pas valide."); }
  if (!L || typeof L.id !== "string" || !/^[0-9a-f]{6,32}$/.test(L.id) || !Number.isInteger(L.j) || L.j < 1 || L.j > 400 || typeof L.av !== "number") throw new Error("Ce code n'est pas valide.");
  return { L, code: charge + "." + sig };
}
// Premium est recalculé à partir des codes signés gardés sur l'appareil : modifier la date de fin
// enregistrée ne sert à rien. Une activation ne compte qu'à partir d'une date antérieure à sa limite d'activation.
async function recalculePremium() {
  const avant = JSON.stringify(S.premium || null);
  if (S.premium && S.premium.source === "demo" && !CFG.demo) S.premium = null;
  if (!(S.premium && S.premium.source === "demo")) {
    let fin = 0, offre = null;
    const acts = (Array.isArray(S.activations) ? S.activations : []).filter(a => a && typeof a.c === "string" && typeof a.t === "number").sort((a, b) => a.t - b.t);
    for (const a of acts) {
      try { const { L } = await lireCode(a.c); const t = Math.min(a.t, L.av, Date.now()); fin = Math.max(t, fin) + L.j * 864e5; offre = L.o; } catch {}
    }
    S.premium = fin ? { jusqua: fin, offre, source: "licence" } : null;
  }
  if (JSON.stringify(S.premium || null) !== avant) { save(); return true; }
  return false;
}
// Case à cocher grand format (pour les adultes), avec un lien éventuel.
function caseAccord(...texte) {
  const c = h("input", { type: "checkbox", class: "case" });
  return [h("label", { class: "accord" }, c, h("span", {}, ...texte)), c];
}
// Renonciation au droit de rétractation : demandée seulement si l'achat date de moins de 14 jours
// (le code doit être activé dans les 90 jours suivant l'achat : achat = limite − 90 jours).
async function accordActivation(code) {
  const { L } = await lireCode(code);
  if (Date.now() >= L.av - 76 * 864e5) return true;
  return new Promise(fin => {
    const [lab, c] = caseAccord("Je demande à profiter de Premium tout de suite et je renonce à mon droit de rétractation de 14 jours (", h("a", { href: "conditions.html#retractation", target: "_blank", rel: "noopener noreferrer" }, "en savoir plus"), ").");
    const go = h("button", { class: "btn violet large", disabled: true, onclick: () => { fermerBoite(); fin(true); } }, "Activer Premium");
    c.onchange = () => { go.disabled = !c.checked; };
    boite(h("h2", { class: "center" }, "Avant d'activer"), h("p", { class: "small" }, "Vous avez acheté Premium il y a moins de 14 jours. Tant que vous ne l'activez pas, vous pouvez encore changer d'avis et être remboursé."), lab, go,
      h("button", { class: "btn blanc large", onclick: () => { fermerBoite(); fin(false); } }, "Pas maintenant"));
  });
}
async function activerAvecAccord(code) {
  if (!(await accordActivation(code))) throw new Error("Activation annulée : vous pourrez activer plus tard avec le même lien.");
  return activerLicence(code);
}
async function activerLicence(code) {
  const { L, code: propre } = await lireCode(code);
  if (L.av && Date.now() > L.av) throw new Error("Ce code a expiré : il fallait l'activer avant le " + new Date(L.av).toLocaleDateString("fr-FR") + ".");
  S.licences = Array.isArray(S.licences) ? S.licences : [];
  S.activations = Array.isArray(S.activations) ? S.activations : [];
  if (S.licences.includes(L.id)) throw new Error("Ce code est déjà activé sur cet appareil.");
  if (S.premium && S.premium.source === "demo") S.premium = null;
  S.activations.push({ c: propre, t: Date.now() });
  S.licences.push(L.id);
  await recalculePremium(); save();
  return S.premium;
}
async function licenceDansLien() {
  const m = location.hash.match(/licence=([\w.-]+)/);
  if (!m) return;
  await new Promise(ok => { const t = setInterval(() => { if (!document.querySelector(".intro")) { clearInterval(t); ok(); } }, 300); });
  history.replaceState(null, "", location.pathname + location.search);
  try { const pr = await activerAvecAccord(m[1]); sfx.bravo(); confettis(); rendre(); boite(h("div", { class: "center", style: "font-size:4rem" }, "🎉"), h("h2", { class: "center" }, "Premium est activé !"), h("p", { class: "center" }, "Toutes les histoires et tous les jeux sont débloqués jusqu'au " + new Date(pr.jusqua).toLocaleDateString("fr-FR") + "."), h("button", { class: "btn vert large", onclick: fermerBoite }, "Super !")); }
  catch (e) { boite(h("h2", { class: "center" }, "Activation impossible"), h("p", { class: "center" }, e.message), h("button", { class: "btn blanc large", onclick: fermerBoite }, "Fermer")); }
}

/* ============ Espace parents ============ */
// L'espace parents se referme tout seul : après 5 minutes sans toucher l'écran, ou si l'on revient dans l'appli
// plus d'une minute après l'avoir quittée. Un enfant qui récupère l'appareil retombe donc sur le code parent.
const PARENTS_INACTIF = 5 * 60e3, PARENTS_ABSENT = 60e3;
function gardeParents(c) {
  let vu = Date.now(), parti = 0;
  const evs = ["pointerdown", "keydown", "wheel", "touchmove"];
  const bouge = () => { vu = Date.now(); };
  const ferme = () => { stop(); if (!c.isConnected) return; fermerBoite(); fermerCouche(); rendre(); toast("🔒 Espace parents refermé"); };
  const vis = () => { if (document.hidden) parti = Date.now(); else { if (parti && Date.now() - parti > PARENTS_ABSENT) ferme(); parti = 0; } };
  const iv = setInterval(() => { if (!c.isConnected) stop(); else if (Date.now() - vu > PARENTS_INACTIF) ferme(); }, 10e3);
  function stop() { clearInterval(iv); document.removeEventListener("visibilitychange", vis); evs.forEach(ev => document.removeEventListener(ev, bouge, true)); }
  evs.forEach(ev => document.addEventListener(ev, bouge, true));
  document.addEventListener("visibilitychange", vis);
}
function ouvrirParents(section) {
  const c = h("div", { class: "lecteur", style: "background:var(--bg);color:var(--fg);overflow:auto" });
  const page = h("div", { class: "page full parents", style: "padding-top:0" });
  c.append(h("div", { class: "haut", style: "position:sticky;top:0;background:var(--bg);z-index:2" }, h("button", { class: "rond", "aria-label": "Fermer", onclick: () => { fermerCouche(); rendre(); } }, "✖"), h("h2", { style: "flex:1" }, "Espace parents")), page);
  ouvrirCouche(c);
  gardeParents(c);
  function maj() {
    page.innerHTML = "";
    page.append(...(CFG.modeCreateur ? [carteCreateur(maj)] : []), carteAbonnement(maj), carteEnfants(maj), carteFiches(), carteReglages(maj), carteHorsLigne(), carteInfos(maj));
  }
  maj();
  if (section === "abonnement") setTimeout(() => $("#abonnement", c)?.scrollIntoView({ behavior: "smooth" }), 50);
}
function carteCreateur(maj) {
  return h("section", { class: "carte", style: "border:3px solid #2B2147" }, h("h2", {}, "🛠️ Mode créateur"),
    h("p", { class: "small" }, "Pour vérifier toutes les histoires et tous les jeux avant de publier. Coupez-le pour voir l'application comme un nouvel utilisateur (version gratuite)."),
    h("div", { class: "row" }, h("p", { style: "flex:1;font-weight:800" }, "Tout débloquer"),
      h("button", { class: "inter", role: "switch", "aria-checked": String(createur()), "aria-label": "Tout débloquer", onclick: () => { S.createur = !createur(); save(); maj(); } })),
    h("button", { class: "btn blanc", onclick: () => { fermerCouche(); intro(() => {}); } }, "▶️ Revoir l'ouverture animée"),
    h("p", { class: "muted small" }, "Avant la vente : mettez modeCreateur: false dans config.js. Cette carte disparaîtra."));
}
function carteAbonnement(maj) {
  const actif = licenceActive();
  const champ = h("input", { class: "champ", placeholder: "Collez ici votre code ou lien d'activation", maxlength: 2000, "aria-label": "Code ou lien d'activation Premium", autocomplete: "off", autocapitalize: "off", spellcheck: "false" });
  const message = h("p", { class: "small", role: "status" });
  return h("section", { class: "carte", id: "abonnement" },
    h("h2", {}, "✨ Junior Premium"),
    actif ? h("p", {}, "✅ Premium est actif jusqu'au ", h("b", {}, new Date(S.premium.jusqua).toLocaleDateString("fr-FR", { day: "numeric", month: "long", year: "numeric" })), S.premium.source === "demo" ? " (démo)" : "", ".")
      : h("p", {}, `Version gratuite : ${HIST.filter(x => x.gratuit).length} histoires sur ${HIST.length}. Premium débloque toutes les histoires, tous les niveaux de jeux, les personnages et les coloriages.`),
    h("ul", { style: "margin:0;padding-left:1.2em" }, h("li", {}, `${HIST.length} histoires de la Bible animées et lues à voix haute`), h("li", {}, "Tous les jeux et tous les niveaux : Puzzle image, Vrai ou faux, grands labyrinthes, arche à 8 paires, Memory difficile, Qui suis-je ?, versets, coloriages"), h("li", {}, "Jusqu'à 4 profils enfants"), h("li", {}, "Sans publicité, sans compte, données gardées sur l'appareil")),
    CFG.offres.map(o => h("button", { class: "offre" + (o.conseille ? " conseille" : ""), onclick: () => acheter(o) },
      h("div", {}, h("p", { style: "font-weight:900" }, o.titre, " ", o.conseille ? h("span", { class: "tag" }, "Conseillé") : null), h("p", { class: "muted small" }, o.detail)),
      h("span", { class: "prix" }, o.prix))),
    h("p", { class: "muted small" }, "Après le paiement, vous recevez par e-mail un lien d'activation. Ouvrez-le sur cet appareil, ou collez-le ci-dessous."),
    champ, message,
    h("button", { class: "btn violet", onclick: async () => { message.textContent = "Vérification…"; try { const pr = await activerAvecAccord(champ.value); sfx.bravo(); confettis(); toast("Premium activé jusqu'au " + new Date(pr.jusqua).toLocaleDateString("fr-FR")); maj(); } catch (e) { message.textContent = "❌ " + e.message; sfx.faux(); } } }, "Activer mon code"),
    CFG.demo && !(licenceActive() && S.premium.source === "licence") ? h("button", { class: "btn blanc", onclick: () => { if (licenceActive() && S.premium.source === "demo") S.premium = null; else S.premium = { jusqua: Date.now() + 7 * 864e5, offre: "demo", source: "demo" }; save(); maj(); } }, licenceActive() && S.premium.source === "demo" ? "Arrêter la démo Premium" : "Essayer Premium (démo 7 jours)") : null);
}
function acheter(o) {
  const lien = (CFG.liensPaiement || {})[o.id];
  // Seul un vrai lien sécurisé (https://…) est ouvert : une faute de frappe ou un lien piégé dans config.js n'ouvre rien.
  const sur = typeof lien === "string" && /^https:\/\/[^\s"'<>]+$/i.test(lien.trim());
  if (!sur) return toast("Le paiement en ligne arrive bientôt !");
  const [lab, c] = caseAccord("J'ai lu et j'accepte les ", h("a", { href: "conditions.html", target: "_blank", rel: "noopener noreferrer" }, "conditions générales de vente"), ".");
  const go = h("button", { class: "btn vert large", disabled: true, onclick: () => { fermerBoite(); window.open(lien.trim(), "_blank", "noopener,noreferrer"); } }, `Payer ${o.prix}`);
  c.onchange = () => { go.disabled = !c.checked; };
  boite(h("h2", { class: "center" }, o.titre), h("p", { class: "center small" }, `${o.prix}, payé une seule fois. Pas de renouvellement automatique.`), lab, go,
    h("button", { class: "btn blanc large", onclick: fermerBoite }, "Annuler"));
}
// Journal des 14 derniers jours (minutes et histoires lues), pour le résumé de la semaine des parents.
const dateLocale = d => d.getFullYear() + "-" + String(d.getMonth() + 1).padStart(2, "0") + "-" + String(d.getDate()).padStart(2, "0");
function journal(p) {
  p.journal = p.journal && typeof p.journal === "object" ? p.journal : {};
  const d = today();
  if (!p.journal[d]) {
    p.journal[d] = { min: 0, h: [] };
    const limite = new Date(); limite.setDate(limite.getDate() - 14);
    for (const k of Object.keys(p.journal)) if (k < dateLocale(limite)) delete p.journal[k];
  }
  return p.journal[d];
}
function resumeSemaine(p) {
  const jours = [...Array(7).keys()].reverse().map(k => { const d = new Date(); d.setDate(d.getDate() - k); return d; });
  const J = jours.map(d => (p.journal || {})[dateLocale(d)] || { min: 0, h: [] });
  const min = J.reduce((a, j) => a + j.min, 0), ids = [...new Set(J.flatMap(j => j.h))];
  const max = Math.max(15, ...J.map(j => j.min));
  const noms = ids.map(id => HIST.find(x => x.id === id)).filter(Boolean);
  const derniere = noms[noms.length - 1];
  return h("div", { class: "semaine" },
    h("p", { style: "font-weight:800" }, "Ces 7 derniers jours : ", min < 60 ? min + " min" : Math.floor(min / 60) + " h " + String(min % 60).padStart(2, "0"), " · ", pluriel(noms.length, "histoire lue", "histoires lues")),
    h("div", { class: "barres", "aria-hidden": "true" }, J.map((j, k) => h("div", { class: "barre" }, h("i", { style: `height:${Math.round(j.min / max * 100)}%` }), h("span", {}, "DLMMJVS"[jours[k].getDay()])))),
    noms.length ? h("p", { class: "muted small" }, noms.map(x => x.emoji + " " + x.titre).join(" · ")) : h("p", { class: "muted small" }, "Pas encore d'histoire lue cette semaine."),
    derniere && derniere.famille ? h("p", { class: "small" }, "💬 Pour en parler : ", h("i", {}, typo(derniere.famille))) : null,
    h("p", { class: "small" }, "👣 Chemin avec Dieu : ", pluriel(CHEMIN.filter(x => nbFaites(p, x.id) === 5).length, "étape réussie", "étapes réussies"), " sur ", CHEMIN.length, " · 💖 ", pluriel(Object.values(coeurs(p)).filter(c => c.n >= 1).length, "verset revu", "versets revus"), versetsDus(p).length ? ` (${versetsDus(p).length} à revoir)` : ""));
}
function carteEnfants(maj) {
  const max = premium() ? 4 : 1;
  return h("section", { class: "carte" }, h("h2", {}, "👧 Enfants et progrès"),
    S.profils.map(p => {
      const lus = HIST.filter(x => p.lus[x.id]).length, versets = Object.keys(p.versets).length;
      return h("div", { class: "col", style: "gap:6px;padding:10px 0;border-bottom:2px dashed var(--line)" },
        h("div", { class: "row" }, h("span", { style: "font-size:2rem" }, p.avatar), h("b", { style: "flex:1" }, p.nom),
          h("button", { class: "small", style: "color:var(--violet-d);font-weight:800", onclick: () => { const n = prompt("Nouveau prénom", p.nom); if (n && n.trim()) { p.nom = n.trim().slice(0, 16); save(); maj(); } } }, "Renommer"),
          S.profils.length > 1 ? h("button", { class: "small", style: "color:var(--rouge);font-weight:800", onclick: () => { if (confirm("Supprimer le profil de " + p.nom + " et sa progression ?")) { S.profils = S.profils.filter(x => x !== p); if (S.actif === p.id) S.actif = S.profils[0].id; save(); maj(); } } }, "Supprimer") : null),
        resumeSemaine(p),
        h("div", { class: "stat" }, h("span", {}, `📖 ${lus}/${HIST.length} histoires`), h("span", {}, `⭐ ${pluriel(p.etoiles, "étoile")}`), h("span", {}, `🏅 ${pluriel(versets, "verset reconstitué", "versets reconstitués")}`), h("span", {}, `⏱️ ${p.totalMin || 0} min au total`), h("span", {}, `🗓️ ${p.temps.jour === today() ? p.temps.min : 0} min aujourd'hui`)));
    }),
    S.profils.length < max ? h("button", { class: "btn blanc", onclick: () => ajouterEnfant(maj) }, "➕ Ajouter un enfant")
      : S.profils.length < 4 ? h("p", { class: "muted small" }, "Plusieurs profils enfants sont inclus dans Premium.") : null);
}
function ajouterEnfant(maj) {
  let avatar = AVATARS[Math.floor(Math.random() * AVATARS.length)];
  const nom = h("input", { class: "champ", placeholder: "Prénom de l'enfant", maxlength: 16 });
  const avs = h("div", { class: "row wrap" }, AVATARS.map(a => h("button", { class: "avatar", style: a === avatar ? "outline:4px solid var(--violet)" : "", onclick: e => { avatar = a; avs.querySelectorAll(".avatar").forEach(b => b.style.outline = ""); e.currentTarget.style.outline = "4px solid var(--violet)"; } }, a)));
  boite(...deuxCol([h("h2", {}, "Nouvel enfant"), nom, h("p", { class: "muted small" }, "Choisis un animal :")], [avs, h("button", { class: "btn vert large", onclick: () => { nouveauProfil(nom.value.trim(), avatar); fermerBoite(); maj(); toast("Profil ajouté"); } }, "Ajouter"), h("button", { class: "btn blanc large", onclick: fermerBoite }, "Annuler")]));
}
function carteReglages(maj) {
  const inter = (cle, nom, desc) => h("div", { class: "row" }, h("div", { style: "flex:1" }, h("p", { style: "font-weight:800" }, nom), h("p", { class: "muted small" }, desc)),
    h("button", { class: "inter", role: "switch", "aria-checked": String(!!S.reglages[cle]), "aria-label": nom, onclick: () => { S.reglages[cle] = !S.reglages[cle]; save(); maj(); } }));
  return h("section", { class: "carte" }, h("h2", {}, "⚙️ Réglages"),
    inter("son", "Sons et musique", "Petits sons quand l'enfant touche, gagne ou se trompe."),
    inter("voix", "Lecture automatique", "Chaque page est lue à voix haute : par le conteur pour les histoires enregistrées, sinon par la voix de l'appareil."),
    h("div", {}, h("p", { style: "font-weight:800" }, "Voix hors connexion"), h("p", { class: "muted small" }, "Télécharge toutes les voix du conteur (environ 8 Mo) pour écouter les histoires sans internet : en voiture, en avion…"),
      h("button", { class: "btn blanc", style: "margin-top:8px", onclick: e => telechargerVoix(e.currentTarget) }, "⬇️ Télécharger les voix")),
    h("div", { class: "row" }, h("div", { style: "flex:1" }, h("p", { style: "font-weight:800" }, "Ouverture animée"), h("p", { class: "muted small" }, "Les animaux construisent le nom de l'application au démarrage.")),
      h("button", { class: "inter", role: "switch", "aria-checked": String(S.reglages.intro !== false), "aria-label": "Ouverture animée", onclick: () => { S.reglages.intro = S.reglages.intro === false; save(); maj(); } })),
    h("div", {}, h("p", { style: "font-weight:800" }, "Temps d'écran par jour"), h("p", { class: "muted small" }, "Une pause est demandée quand la limite est atteinte. Elle se lève avec le code parent."),
      h("div", { class: "seg", style: "margin-top:8px" }, [0, 15, 30, 45, 60].map(m => h("button", { "aria-pressed": String(S.reglages.limite === m), onclick: () => { S.reglages.limite = m; save(); maj(); } }, m ? m + " min" : "Aucune")))),
    h("div", {}, h("p", { style: "font-weight:800" }, "Code parent"), h("p", { class: "muted small" }, "Il protège cet espace, les achats et la limite de temps d'écran."),
      reinitRecente() ? h("p", { class: "small", role: "status", style: "color:var(--rouge);font-weight:700;margin-top:6px" }, `⚠️ Le code a été remplacé avec « Code oublié ? » le ${new Date(S.pinReinit).toLocaleDateString("fr-FR")}. Si ce n'était pas vous, choisissez un nouveau code.`) : null,
      h("button", { class: "btn blanc", style: "margin-top:8px", onclick: () => nouveauCode(() => { delete S.pinReinit; save(); maj(); }) }, "🔑 Changer le code")));
}
/* Voix du conteur hors connexion : on peut tout garder sur l'appareil avant un trajet */
function fichiersVoix() {
  const l = [];
  for (const x of HIST) if (ouvert(x)) for (let k = 0; k <= x.pages.length; k++) { const f = fichierConteur(x.id, k); if (f) l.push(f); }
  return l;
}
function carteHorsLigne() {
  const etat = h("p", { class: "small", "aria-live": "polite" }, "…");
  const bouton = h("button", { class: "btn violet", disabled: true }, "📥 Garder les voix sur cet appareil");
  const sec = h("section", { class: "carte" }, h("h2", {}, "✈️ Sans internet"),
    h("p", { class: "small" }, "L'application marche sans internet. Pour que le conteur lise aussi toutes les histoires en voiture ou en avion, gardez ses voix sur cet appareil (moins de 10 Mo, une seule fois, de préférence en wifi)."),
    etat, bouton);
  const fichiers = fichiersVoix();
  if (!("caches" in window) || !navigator.serviceWorker?.controller) { etat.textContent = "Disponible quand l'application est installée ou ouverte depuis son adresse internet."; return sec; }
  const compte = async () => { const c = await caches.open("vs-junior-audio-1"); let n = 0; for (const f of fichiers) if (await c.match(new URL(f, location.href).href)) n++; return n; };
  const affiche = n => { etat.textContent = n >= fichiers.length ? `✅ Toutes les voix sont gardées (${n} / ${fichiers.length}).` : `Voix gardées : ${n} / ${fichiers.length}.`; bouton.disabled = n >= fichiers.length; bouton.textContent = n >= fichiers.length ? "✅ Prêt pour le voyage" : "📥 Garder les voix sur cet appareil"; };
  compte().then(affiche).catch(() => { etat.textContent = ""; });
  bouton.onclick = async () => {
    bouton.disabled = true; let fait = await compte(), rate = 0;
    const c = await caches.open("vs-junior-audio-1");
    for (const f of fichiers) {
      if (!sec.isConnected) return;
      if (await c.match(new URL(f, location.href).href)) continue;
      try { const rep = await fetch(f); if (rep.ok) { await rep.arrayBuffer(); fait++; } else rate++; } catch { rate++; }
      etat.textContent = `Téléchargement… ${fait} / ${fichiers.length}`;
    }
    affiche(await compte());
    if (rate) { etat.textContent += " Certaines voix n'ont pas pu être téléchargées : réessayez avec internet."; bouton.disabled = false; }
  };
  return sec;
}
function carteInfos(maj) {
  return h("section", { class: "carte" }, h("h2", {}, "ℹ️ Informations"),
    h("p", { class: "small" }, "Textes bibliques : Louis Segond 1910 (domaine public). Les récits sont adaptés pour les enfants de 3 à 9 ans."),
    h("p", { class: "small" }, "Aucune publicité, aucun compte, aucun traceur. La progression reste sur cet appareil."),
    h("p", { class: "small" }, "La voix du conteur est une voix de synthèse, créée par intelligence artificielle (ElevenLabs) : ce n'est pas une personne réelle. Les autres passages sont lus par la voix de l'appareil."),
    h("p", { class: "small" }, h("a", { href: "confidentialite.html", target: "_blank", rel: "noopener noreferrer" }, "Politique de confidentialité"), " · ", h("a", { href: "conditions.html", target: "_blank", rel: "noopener noreferrer" }, "Conditions de vente"), " · ", h("a", { href: "cgu.html", target: "_blank", rel: "noopener noreferrer" }, "Conditions d'utilisation"), " · ", h("a", { href: "mentions-legales.html", target: "_blank", rel: "noopener noreferrer" }, "Mentions légales"), " · ", h("a", { href: "credits.html", target: "_blank", rel: "noopener noreferrer" }, "Crédits"), " · ", h("a", { href: "accessibilite.html", target: "_blank", rel: "noopener noreferrer" }, "Accessibilité"), " · ", h("a", { href: "mailto:" + CFG.contact }, "Nous écrire")),
    h("button", { class: "btn blanc", style: "color:var(--rouge)", onclick: () => { if (confirm("Effacer toutes les données de l'application sur cet appareil (profils, progrès, réglages) ? L'accès Premium est conservé.")) { S = { profils: [], actif: null, reglages: { son: true, voix: true, limite: 0 }, premium: S.premium, licences: S.licences, activations: S.activations }; save(); fermerCouche(); rendre(); } } }, "Tout effacer"));
}

/* ============ Temps d'écran ============ */
// Compté par tranches de 15 s, et la fraction de minute est enregistrée : recharger la page
// avant chaque minute pleine ne remet plus le compteur à zéro.
let tempsVu = Date.now();
document.addEventListener("visibilitychange", () => { tempsVu = Date.now(); });
setInterval(() => {
  const maintenant = Date.now(), ecart = maintenant - tempsVu;
  tempsVu = maintenant;
  if (document.hidden || !S.profils.length) return;
  const reste = Number.isFinite(S.tempsReste) ? Math.min(Math.max(S.tempsReste, 0), 60e3) : 0;
  S.tempsReste = reste + Math.min(Math.max(ecart, 0), 20e3); // au plus 20 s par tranche (veille, horloge déréglée)
  if (S.tempsReste < 60e3) return save();
  S.tempsReste -= 60e3;
  const p = P();
  if (p.temps.jour !== today()) p.temps = { jour: today(), min: 0 };
  p.temps.min++; p.totalMin = (p.totalMin || 0) + 1; journal(p).min++;
  if (S.temps.jour !== today()) S.temps = { jour: today(), min: 0 };
  S.temps.min++; save();
  if (limiteAtteinte() && !document.querySelector(".pause")) pause();
}, 15000);
// Temps d'écran de l'appareil aujourd'hui (tous les enfants ensemble).
const limiteAtteinte = () => !!S.reglages.limite && S.pauseLevee !== today() && S.temps.jour === today() && S.temps.min >= S.reglages.limite;
function pause() {
  fermerBoite(); tais(); if (couche) { fermerCouche(true); rendre(); }
  const v = h("div", { class: "voile pause", style: "background:var(--bg)" }, h("div", { class: "boite center", style: "box-shadow:none" },
    h("div", { html: MASCOTTE, class: "saute" }), h("h1", {}, "C'est l'heure de faire une pause !"),
    h("p", { class: "muted" }, "Tu as bien joué aujourd'hui. Va raconter une histoire à quelqu'un 💛"),
    h("button", { class: "btn blanc", onclick: () => porteParents(() => { S.pauseLevee = today(); save(); v.remove(); toast("Limite levée pour aujourd'hui"); }) }, "🔒 Parents")));
  document.body.append(v);
  [...document.body.children].forEach(el => { if (el !== v && !el.inert) { el.inert = true; el.dataset.inertePause = "1"; } });
  const leve = () => document.querySelectorAll("[data-inerte-pause]").forEach(el => { el.inert = false; delete el.dataset.inertePause; });
  new MutationObserver((_, o) => { if (!v.isConnected) { leve(); o.disconnect(); } }).observe(document.body, { childList: true });
  dire("C'est l'heure de faire une pause ! Tu as bien joué aujourd'hui.");
}

/* ============ Ouverture animée : le livre magique se réveille ============ */
// Nuit étoilée → l'enfant touche le livre (ou il s'ouvre seul) → le jour se lève, l'arc-en-ciel se dessine,
// la colombe s'envole, les lettres montent du livre en étincelles sur une mélodie de boîte à musique.
// Toucher le ciel fait naître une étoile qui joue une note.
function intro(fin) {
  if (matchMedia("(prefers-reduced-motion: reduce)").matches) { fin(); return; }
  let stop = false;
  const I = h("div", { class: "intro", role: "dialog", "aria-label": "Bienvenue dans Verset School Junior" });
  const fini = () => { if (stop) return; stop = true; tais(); I.classList.add("sort"); setTimeout(() => I.remove(), 650); fin(); };
  const att = ms => new Promise(r => setTimeout(r, ms));
  const anime = (el, kf, o) => el.animate(kf, Object.assign({ fill: "forwards" }, o)).finished.catch(() => {});
  const ok = () => !stop;
  // Sons doux : boîte à musique (fondamentale + harmonique), souffle d'ailes
  const note = (f, v = 1) => { if (stop) return; try { ton(f, 1.1, { vol: .085 * v, att: .004 }); ton(f * 2, .55, { vol: .028 * v, att: .004 }); ton(f * 3, .25, { type: "triangle", vol: .012 * v }); } catch {} };
  const souffle = () => { if (stop) return; try { [0, .16, .32].forEach(d => bruit(.12, { f: 900, type: "bandpass", q: .8, vol: .07, att: .03, delai: d })); } catch {} };
  const GAMME = [523.25, 587.33, 659.25, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98, 1760];
  let iNote = 0; const noteSuivante = () => note(GAMME[iNote++ % GAMME.length]);

  const ns = "http://www.w3.org/2000/svg";
  const svg = (html, attrs = {}) => { const s = document.createElementNS(ns, "svg"); for (const k in attrs) s.setAttribute(k, attrs[k]); s.innerHTML = html; return s; };
  // Ciel : trois couches qui se fondent (nuit, aube, jour)
  const nuit = h("div", { class: "i2-ciel i2-nuit" }), aube = h("div", { class: "i2-ciel i2-aube" }), jour = h("div", { class: "i2-ciel i2-jour" });
  const etoiles = h("div", { class: "i2-etoiles" });
  for (let k = 0; k < 46; k++) { const t = 2 + Math.random() * 3; etoiles.append(h("i", { style: `left:${Math.random() * 100}%;top:${Math.random() * 62}%;width:${t}px;height:${t}px;animation-delay:${-Math.random() * 3}s;animation-duration:${2 + Math.random() * 2.5}s` })); }
  const lune = svg('<defs><radialGradient id="i2l" cx=".4" cy=".4"><stop offset="0" stop-color="#FFF8D6"/><stop offset="1" stop-color="#F6E7A8"/></radialGradient></defs><circle cx="50" cy="50" r="30" fill="url(#i2l)"/><circle cx="63" cy="42" r="27" fill="#2A1E63"/>', { class: "i2-lune", viewBox: "0 0 100 100" });
  const soleil = svg('<g class="i2-rayons">' + Array.from({ length: 12 }, (_, k) => `<rect x="47" y="2" width="6" height="16" rx="3" fill="#FFC93C" transform="rotate(${k * 30} 50 50)"/>`).join("") + '</g><circle cx="50" cy="50" r="27" fill="#FFD54A" stroke="#FFB300" stroke-width="3"/><circle cx="41" cy="47" r="3.2" fill="#7A4A00"/><circle cx="59" cy="47" r="3.2" fill="#7A4A00"/><path d="M40 57 Q50 66 60 57" fill="none" stroke="#7A4A00" stroke-width="3" stroke-linecap="round"/><circle cx="35" cy="55" r="4" fill="#FF9E7A" opacity=".6"/><circle cx="65" cy="55" r="4" fill="#FF9E7A" opacity=".6"/>', { class: "i2-soleil", viewBox: "0 0 100 100" });
  const nuages = [h("div", { class: "i2-nuage n1", style: "top:10%;left:52%;--d:46s" }), h("div", { class: "i2-nuage petit", style: "top:43%;left:2%;--d:60s" })];
  const collines = svg('<path d="M0 70 Q120 20 260 55 T520 48 T800 60 V120 H0Z" fill="#7FD98B"/><path d="M0 88 Q160 50 330 80 T640 74 T800 82 V120 H0Z" fill="#3DBB60"/>', { class: "i2-collines", viewBox: "0 0 800 120", preserveAspectRatio: "none" });

  // Le livre : pages, couverture en 3D (dos = page de gauche), lumière derrière
  const lignes = y => [0, 1, 2, 3].map(k => `<rect x="14" y="${y + k * 11}" width="${k === 3 ? 44 : 70}" height="4" rx="2" fill="#E7DCCB"/>`).join("");
  const pageD = h("div", { class: "i2-page droite" }); pageD.append(svg(lignes(22), { viewBox: "0 0 100 80" }));
  const couv = h("div", { class: "i2-couv" },
    h("div", { class: "i2-face avant" }, h("div", { class: "i2-embleme" }, "✦")),
    h("div", { class: "i2-face arriere" }));
  couv.lastChild.append(svg(lignes(22), { viewBox: "0 0 100 80" }));
  const lumiere = h("div", { class: "i2-lumiere" });
  const livre = h("div", { class: "i2-livre", role: "button", "aria-label": "Ouvrir le livre" }, lumiere, h("div", { class: "i2-ombre" }), pageD, couv);
  const arc = svg(["#FF5A5F", "#FF9F1C", "#F5B800", "#22B573", "#2FA8F5", "#7B5CFF"].map((c, k) => `<path d="M${20 + k * 9} 150 A${130 - k * 9} ${130 - k * 9} 0 0 1 ${280 - k * 9} 150" fill="none" stroke="${c}" stroke-width="9.5" stroke-linecap="round" pathLength="1" stroke-dasharray="1" stroke-dashoffset="1"/>`).join(""), { class: "i2-arc", viewBox: "0 0 300 155" });
  const colombe = h("div", { class: "i2-colombe", html: MASCOTTE });
  const scene = h("div", { class: "i2-scene" }, arc, livre, colombe);

  // Le titre : lettres posées mais invisibles, « Junior » sur un ruban
  const mot = (m, cls) => h("div", { class: "i2-mot " + cls }, [...m].map(l => h("span", { class: "i2-l" + (l === " " ? " esp" : "") }, l)));
  const ruban = h("div", { class: "i2-ruban" }, mot("Junior", "jun"));
  const titre = h("div", { class: "i2-titre", "aria-hidden": "true" }, mot("Verset School", "vs"), ruban);
  const indice = h("p", { class: "i2-indice" }, "Touche le livre ✨");

  I.append(nuit, aube, jour, etoiles, lune, soleil, ...nuages, collines, scene, titre, indice,
    h("button", { class: "passer", onclick: e => { e.stopPropagation(); fini(); } }, "Passer ⏩"),
    h("p", { class: "signature" }, "par Verset School"));
  document.body.append(I);

  // Toucher le ciel : une étoile naît et chante
  let ouvrir; const ouvert = new Promise(r => ouvrir = r);
  I.addEventListener("pointerdown", e => {
    try { ctxAudio(); } catch {}
    if (e.target.closest(".passer")) return;
    if (e.target.closest(".i2-livre")) { ouvrir(); return; }
    if (e.target.closest(".i2-colombe")) { souffle(); note(1567.98); anime(colombe, [{ transform: "translateY(0) rotate(0)" }, { transform: "translateY(-18%) rotate(-8deg)" }, { transform: "translateY(0) rotate(0)" }], { duration: 450, easing: "ease-out", fill: "none" }); return; }
    const r = I.getBoundingClientRect(), x = e.clientX - r.left, y = e.clientY - r.top;
    const s = h("div", { class: "i2-touche", style: `left:${x}px;top:${y}px` }, "✦"); I.append(s);
    noteSuivante();
    anime(s, [{ transform: "translate(-50%,-50%) scale(.2) rotate(0)", opacity: 1 }, { transform: "translate(-50%,-50%) scale(1.3) rotate(90deg)", opacity: 1, offset: .35 }, { transform: "translate(-50%,-120%) scale(.6) rotate(180deg)", opacity: 0 }], { duration: 1100, easing: "ease-out" }).then(() => s.remove());
  });
  requestAnimationFrame(() => jouer());

  async function jouer() {
    try { ctxAudio(); } catch {}
    anime(livre, [{ transform: "translate(-25%,0)" }, { transform: "translate(-25%,-4%)" }, { transform: "translate(-25%,0)" }], { duration: 2200, iterations: Infinity, easing: "ease-in-out", fill: "none" });
    anime(indice, [{ opacity: 0, transform: "translateY(8px)" }, { opacity: 1, transform: "none" }], { duration: 500, delay: 600 });
    await Promise.race([ouvert, att(2300)]); if (!ok()) return;
    livre.getAnimations().forEach(a => a.cancel());
    anime(indice, [{ opacity: 1 }, { opacity: 0 }], { duration: 250 });
    // 1. Le livre s'ouvre, la lumière jaillit
    try { SONS.magie(); } catch {}
    anime(livre, [{ transform: "translate(-25%,0)" }, { transform: "translate(0,0)" }], { duration: 900, easing: "cubic-bezier(.3,.8,.3,1)" });
    anime(couv, [{ transform: "rotateY(0deg)" }, { transform: "rotateY(-178deg)" }], { duration: 1100, easing: "cubic-bezier(.45,.05,.25,1)" });
    anime(lumiere, [{ opacity: 0, transform: "translate(-50%,-50%) scale(.3) rotate(0)" }, { opacity: 1, transform: "translate(-50%,-50%) scale(1) rotate(25deg)" }], { duration: 1400, delay: 350, easing: "ease-out" });
    // 2. Le jour se lève
    anime(aube, [{ opacity: 0 }, { opacity: 1 }], { duration: 1200, delay: 200 });
    anime(jour, [{ opacity: 0 }, { opacity: 1 }], { duration: 1600, delay: 1200 });
    anime(etoiles, [{ opacity: 1 }, { opacity: 0 }], { duration: 1600, delay: 300 });
    anime(lune, [{ opacity: 1, transform: "translateY(0)" }, { opacity: 0, transform: "translateY(-30px)" }], { duration: 1400, delay: 200 });
    anime(soleil, [{ transform: "translateY(60vh) scale(.8)", opacity: 0 }, { transform: "translateY(0) scale(1)", opacity: 1 }], { duration: 2200, delay: 500, easing: "cubic-bezier(.2,.7,.3,1)" });
    anime(collines, [{ filter: "brightness(.42) saturate(.6)" }, { filter: "none" }], { duration: 2200, delay: 300 });
    nuages.forEach((n, k) => anime(n, [{ opacity: 0, transform: "translateX(-20px)" }, { opacity: 1, transform: "none" }], { duration: 1200, delay: 1500 + k * 300 }));
    await att(1000); if (!ok()) return;
    // 3. L'arc-en-ciel se dessine, bande après bande
    arc.style.opacity = 1;
    [...arc.children].forEach((p, k) => { anime(p, [{ strokeDashoffset: 1 }, { strokeDashoffset: 0 }], { duration: 900, delay: k * 110, easing: "cubic-bezier(.4,0,.2,1)" }); setTimeout(() => note(GAMME[k + 2], .7), k * 110); });
    await att(900); if (!ok()) return;
    // 4. La colombe s'envole du livre et se pose dessus
    souffle();
    await anime(colombe, [
      { transform: "translate(0,40%) scale(.15) rotate(0)", opacity: 0 },
      { transform: "translate(40%,-70%) scale(.8) rotate(-12deg)", opacity: 1, offset: .35 },
      { transform: "translate(-45%,-95%) scale(.95) rotate(8deg)", offset: .7 },
      { transform: "translate(0,0) scale(1) rotate(0)", opacity: 1 }], { duration: 1500, easing: "cubic-bezier(.4,0,.3,1)" });
    if (!ok()) return;
    note(1046.5, .8); note(1318.51, .5);
    anime(colombe, [{ transform: "translateY(0)" }, { transform: "translateY(-5%)" }, { transform: "translateY(0)" }], { duration: 1600, iterations: Infinity, easing: "ease-in-out" });
    // 5. Les lettres montent du livre en étincelles
    const MELODIE = [659.25, 783.99, 880, 1046.5, 880, 783.99, 0, 783.99, 880, 1046.5, 1174.66, 1318.51, 1567.98];
    const lettres = [...titre.querySelectorAll(".vs .i2-l")];
    const rL = livre.getBoundingClientRect(), rI = I.getBoundingClientRect();
    const ox = rL.left + rL.width / 2 - rI.left, oy = rL.top + rL.height * .3 - rI.top;
    for (const [k, l] of lettres.entries()) {
      if (l.classList.contains("esp")) { await att(90); continue; }
      const r = l.getBoundingClientRect(), tx = r.left + r.width / 2 - rI.left, ty = r.top + r.height / 2 - rI.top;
      const e = h("div", { class: "i2-etincelle" }); I.append(e);
      const mx = (ox + tx) / 2 + (k % 2 ? 40 : -40), my = Math.min(oy, ty) - 30;
      anime(e, [{ transform: `translate(${ox}px,${oy}px) scale(.4)`, opacity: 0 }, { transform: `translate(${mx}px,${my}px) scale(1)`, opacity: 1, offset: .5 }, { transform: `translate(${tx}px,${ty}px) scale(.6)`, opacity: 1 }], { duration: 520, easing: "cubic-bezier(.3,.6,.4,1)" })
        .then(() => { e.remove(); if (!ok()) return; l.classList.add("on"); note(MELODIE[k] || 1046.5); anime(l, [{ transform: "translateY(10px) scale(.4)", opacity: 0, filter: "blur(4px)" }, { transform: "translateY(-6px) scale(1.15)", opacity: 1, filter: "blur(0)", offset: .6 }, { transform: "none", opacity: 1, filter: "blur(0)" }], { duration: 420, easing: "ease-out" }); });
      await att(150); if (!ok()) return;
    }
    await att(650); if (!ok()) return;
    // 6. Le ruban « Junior » se déroule
    ruban.classList.add("on");
    await anime(ruban, [{ clipPath: "inset(0 50% 0 50% round 999px)", transform: "rotate(-3deg) scale(.9)" }, { clipPath: "inset(0 0 0 0 round 999px)", transform: "rotate(-3deg) scale(1.06)", offset: .75 }, { clipPath: "inset(0 0 0 0 round 999px)", transform: "rotate(-3deg) scale(1)" }], { duration: 650, easing: "cubic-bezier(.3,1.3,.5,1)" });
    if (!ok()) return;
    [1046.5, 1318.51, 1567.98, 2093].forEach((f, k) => setTimeout(() => note(f, .8), k * 70));
    [...ruban.querySelectorAll(".i2-l")].forEach((l, k) => anime(l, [{ transform: "translateY(0)" }, { transform: "translateY(-30%)" }, { transform: "translateY(0)" }], { duration: 420, delay: k * 60, easing: "ease-out", fill: "none" }));
    await att(1500); if (!ok()) return;
    // 7. On entre dans le livre
    anime(scene, [{ transform: "translateX(-50%) scale(1)" }, { transform: "translateX(-50%) scale(1.6) translateY(-8%)" }], { duration: 650, easing: "ease-in" });
    fini();
  }
}

async function telechargerVoix(bouton) {
  if (!navigator.onLine) return toast("Il faut être connecté à internet.");
  const liste = HIST.flatMap(x => [...Array(x.pages.length + 1).keys()].map(k => fichierConteur(x.id, k)).filter(Boolean));
  bouton.disabled = true; let faits = 0, rates = 0;
  for (let k = 0; k < liste.length; k += 6) {
    await Promise.all(liste.slice(k, k + 6).map(f => fetch(f).then(r => { if (!r.ok) rates++; return r.arrayBuffer(); }).catch(() => rates++)));
    faits = Math.min(liste.length, k + 6); bouton.textContent = `⬇️ ${Math.round(faits / liste.length * 100)} %`;
  }
  bouton.disabled = false;
  bouton.textContent = rates ? "⬇️ Réessayer" : "✅ Voix téléchargées";
  toast(rates ? "Certaines voix n'ont pas pu être téléchargées. Réessayez." : "Toutes les voix sont prêtes hors connexion 🎧");
}

/* ============ Démarrage ============ */
// Affichée dans le cadre d'un autre site (iframe), l'appli refuse de démarrer : un site tiers ne peut ni la faire
// passer pour la sienne, ni piéger un clic sur le code parent ou l'achat. GitHub Pages ne permet pas d'envoyer
// l'en-tête qui l'interdit, d'où ce contrôle. Le mode créateur l'autorise pour la page de test.
const dansUnCadre = (() => { try { return window.top !== window.self; } catch { return true; } })();
if (dansUnCadre && !CFG.modeCreateur) {
  app.replaceChildren(h("div", { class: "center", style: "min-height:100vh;padding:40px 20px;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:16px;max-width:420px;margin:0 auto" },
    h("div", { style: "font-size:4rem", "aria-hidden": "true" }, "🕊️"),
    h("h1", {}, "Verset School Junior"),
    h("p", {}, "Pour jouer en toute sécurité, ouvre l'application depuis son adresse officielle."),
    h("a", { class: "btn violet large", style: "text-decoration:none;width:100%;max-width:340px;min-height:0", href: location.href.split("#")[0], target: "_top", rel: "noopener" }, "Ouvrir Verset School Junior")));
} else {
  rendre();
  document.addEventListener("visibilitychange", () => { if (document.hidden) tais(); });
  if (S.profils.length && limiteAtteinte()) pause();
  try { if (history.state && history.state.couche) history.replaceState({ garde: 1 }, ""); else garde(); } catch {}
  if (S.reglages.intro !== false) intro(() => {});
  recalculePremium().then(change => { if (change) rendre(); }).catch(() => {});
  licenceDansLien();
  addEventListener("hashchange", licenceDansLien);
  if ("serviceWorker" in navigator && location.protocol === "https:") navigator.serviceWorker.register("sw.js").catch(() => {});
}
