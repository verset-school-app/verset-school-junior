#!/usr/bin/env node
// Crée les liens d'activation de Verset School Junior Premium.
//
//   node outils/licence.mjs init                 crée votre paire de clés (une seule fois)
//   node outils/licence.mjs annuel               un lien d'activation pour 1 an
//   node outils/licence.mjs mensuel 5            cinq liens d'activation pour 1 mois
//   node outils/licence.mjs jours 14             un accès de 14 jours (cadeau, partenaire…)
//
// La clé privée est rangée HORS du dépôt, dans ~/.verset-junior/cle-privee.pem.
// Sauvegardez ce fichier (clé USB, gestionnaire de mots de passe) : sans lui, vous ne pourrez plus créer de codes.
// Ne le publiez jamais : avec lui, n'importe qui pourrait fabriquer des accès Premium.
import { generateKeyPairSync, createPrivateKey, sign, randomBytes } from "node:crypto";
import { readFileSync, writeFileSync, mkdirSync, existsSync, chmodSync } from "node:fs";
import { homedir } from "node:os";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const ici = dirname(fileURLToPath(import.meta.url));
const dossierCle = process.env.VSJ_CLE_DOSSIER || join(homedir(), ".verset-junior");
const fichierCle = join(dossierCle, "cle-privee.pem");
const fichierConfig = join(ici, "..", "config.js");
const URL_APP = process.env.VSJ_URL || "https://verset-school-app.github.io/verset-school-junior/";
const DUREES = { annuel: 365, mensuel: 31 };
const b64u = buf => Buffer.from(buf).toString("base64url");

const [cmd = "", arg = ""] = process.argv.slice(2);

if (cmd === "init") {
  if (existsSync(fichierCle)) { console.error(`Une clé existe déjà : ${fichierCle}\nSupprimez-la d'abord si vous voulez vraiment la remplacer (les anciens codes ne marcheront plus).`); process.exit(1); }
  const { publicKey, privateKey } = generateKeyPairSync("ec", { namedCurve: "P-256" });
  mkdirSync(dossierCle, { recursive: true, mode: 0o700 });
  try { chmodSync(dossierCle, 0o700); } catch {} // même si le dossier existait déjà : lisible par vous seul
  writeFileSync(fichierCle, privateKey.export({ type: "pkcs8", format: "pem" }), { mode: 0o600 });
  const pub = publicKey.export({ type: "spki", format: "der" }).toString("base64");
  const cfg = readFileSync(fichierConfig, "utf8").replace(/clePublique:\s*"[^"]*"/, `clePublique: "${pub}"`);
  writeFileSync(fichierConfig, cfg);
  console.log(`Clé privée créée : ${fichierCle}  (à sauvegarder, à ne jamais publier)`);
  console.log(`Clé publique écrite dans config.js. Publiez ce fichier pour que l'application reconnaisse vos codes.`);
  process.exit(0);
}

const jours = DUREES[cmd] || (cmd === "jours" ? parseInt(arg, 10) : 0);
// L'application refuse les codes de plus de 400 jours : inutile d'en fabriquer.
if (cmd === "jours" && !(jours >= 1 && jours <= 400)) { console.error("Le nombre de jours doit être entre 1 et 400."); process.exit(1); }
if (!jours) {
  console.log("Usage : node outils/licence.mjs init | annuel [nombre] | mensuel [nombre] | jours <n>");
  process.exit(1);
}
if (!existsSync(fichierCle)) { console.error("Pas encore de clé. Lancez d'abord : node outils/licence.mjs init"); process.exit(1); }
const cle = createPrivateKey(readFileSync(fichierCle));
const nombre = cmd === "jours" ? 1 : Math.max(1, parseInt(arg, 10) || 1);
const offre = cmd === "jours" ? "offert" : cmd;

for (let n = 0; n < nombre; n++) {
  // Le code doit être activé dans les 90 jours ; l'accès dure ensuite « jours » à partir de l'activation.
  const charge = b64u(JSON.stringify({ o: offre, j: jours, id: randomBytes(6).toString("hex"), av: Date.now() + 90 * 864e5 }));
  const sig = b64u(sign("sha256", Buffer.from(charge), { key: cle, dsaEncoding: "ieee-p1363" }));
  console.log(`${URL_APP}#licence=${charge}.${sig}`);
}
