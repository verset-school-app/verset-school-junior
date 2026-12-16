# Verset School Junior

Application biblique pour les enfants de 3 à 9 ans, sur téléphone et tablette.
Elle s'installe depuis le navigateur comme une vraie application (icône sur l'écran d'accueil) et fonctionne hors connexion.

Adresse une fois publiée sur GitHub Pages : `https://verset-school-app.github.io/verset-school-junior/`

## Ce que contient l'application

| Partie | Contenu | Gratuit | Premium |
|---|---|---|---|
| Ouverture | Des animaux apportent les lettres et construisent « VERSET SCHOOL JUNIOR » (le O qui roule, la tortue en retard, le lion qui rugit, la colombe), puis message de bienvenue lu à voix haute | ✔ | ✔ |
| Histoires | 25 récits animés (ciel étoilé, pluie et éclairs, vagues, vent, feu, bulles…) avec bruitages et onomatopées façon BD, lus à voix haute, avec un verset à retenir (Louis Segond 1910) et un quiz de 3 questions | 5 histoires (voix du conteur) | les 25 |
| Memory | Retrouver les paires d'images | niveau facile | niveau difficile |
| L'arche de Noé | Faire monter les animaux deux par deux | 4 paires | 6 et 8 paires |
| La brebis perdue | Labyrinthe : ramener la brebis au berger (Luc 15) | petit chemin | grands chemins |
| Puzzle image | Reconstituer l'image d'une histoire | 9 pièces, histoires gratuites | 16 pièces, toutes |
| Vrai ou faux ? | Questions sur les histoires | – | ✔ |
| Verset en désordre | Remettre les mots du verset dans l'ordre | versets des histoires gratuites | tous |
| Qui suis-je ? | Deviner le personnage avec 3 indices | 3 personnages | 16 |
| Coloriage | Colorier en touchant les zones, enregistré automatiquement | 2 dessins | 6 |
| Trésors | Étoiles, titres, album d'autocollants, versets appris | ✔ | ✔ |
| Espace parents | Protégé par un code parent à 4 chiffres : progrès de chaque enfant, limite de temps d'écran, sons, lecture automatique, ouverture animée, abonnement | 1 profil | 4 profils |

## Mode créateur (pour tout vérifier avant de publier)

Dans `config.js`, `modeCreateur: true` débloque tout le contenu Premium et affiche un bandeau « Mode créateur » ainsi qu'une carte dans l'espace parents (interrupteur « Tout débloquer », bouton « Revoir l'ouverture animée »). Coupez l'interrupteur pour voir la version gratuite. **Avant la vente : `modeCreateur: false`.**

## Code parent

À la première visite de l'espace parents, une multiplication écrite en lettres (« vingt-trois fois sept ») vérifie qu'un adulte est là, puis le parent choisit un code à 4 chiffres (tapé deux fois). Après 3 erreurs, le code est bloqué 30 secondes. « Code oublié ? » repose une question pour en choisir un nouveau. Le code se change dans les réglages.

## Voix du conteur (ElevenLabs)

Les 5 histoires gratuites et le message de bienvenue sont lus par une voix naturelle (ElevenLabs, voix « Florian - Le Narrateur »). Les fichiers sont dans `audio/` : `audio/<id>/0.mp3` = titre et page 1, puis une page par fichier, le dernier = le verset. Les histoires sans fichier utilisent la voix de l'appareil. Pour ajouter une histoire enregistrée : créer ses fichiers, puis ajouter son `id` dans `VOIX_CONTEUR` (index.html).

⚠️ Les fichiers actuels ont été créés avec l'offre gratuite d'ElevenLabs, qui **n'autorise pas l'usage commercial**. Avant de vendre, prenez une offre payante (Starter ou plus) et régénérez-les avec cette offre.

Pas de publicité, pas de compte, pas de traceur : c'est un argument de vente fort auprès des parents, et cela simplifie le respect du RGPD pour les enfants.

## Fichiers

- `index.html` : l'application.
- `histoires.js` : tout le contenu. Pour ajouter une histoire, copiez un bloc et changez-le. `gratuit: true` la rend gratuite.
- `config.js` : **le seul fichier à modifier pour vendre** (prix, liens de paiement, clé publique, mode démo, mode créateur).
- `logo.svg` : le logo (les icônes PNG en sont tirées).
- `audio/` : la voix du conteur.
- `outils/licence.mjs` : crée les liens d'activation Premium.
- `confidentialite.html`, `conditions.html` : pages légales. Complétez les passages surlignés en jaune.

## Vendre l'application : étapes

### 1. Créer votre clé de licence (une seule fois)

Sur votre ordinateur, avec [Node.js](https://nodejs.org) installé, dans le dossier du dépôt :

```
node outils/licence.mjs init
```

Cela crée une **clé privée** dans `~/.verset-junior/cle-privee.pem` et écrit la clé publique dans `config.js`.
Sauvegardez la clé privée en lieu sûr. Ne la mettez jamais sur GitHub (le fichier `.gitignore` l'exclut déjà).

### 2. Créer les produits de paiement

Le plus simple : **Stripe Payment Links** (ou un produit numérique Shopify, Gumroad, Lemon Squeezy).
Créez deux produits :

- « Verset School Junior : accès 1 an » à 29,99 €
- « Verset School Junior : accès 1 mois » à 3,99 €

Copiez les deux liens de paiement dans `config.js`, rubrique `liensPaiement`.

### 3. Livrer l'accès après chaque achat

Pour chaque vente, créez un lien d'activation :

```
node outils/licence.mjs annuel        # un lien pour 1 an
node outils/licence.mjs mensuel 10    # dix liens pour 1 mois, d'avance
node outils/licence.mjs jours 14      # un accès offert de 14 jours
```

Envoyez le lien par e-mail au parent. En l'ouvrant sur le téléphone ou la tablette de l'enfant, Premium s'active. Il peut aussi le coller dans l'Espace parents.
Astuce : préparez à l'avance une réserve de liens et utilisez la livraison automatique de « codes de licence » de votre plateforme de vente (Gumroad, Lemon Squeezy et Shopify le proposent).

Chaque lien est signé : personne ne peut en fabriquer un faux. Un lien doit être activé dans les 90 jours, et la durée commence à l'activation.

### 4. Avant d'ouvrir la vente

- Dans `config.js`, mettez `demo: false` (sinon le bouton « Essayer Premium » reste visible) et `modeCreateur: false`.
- Régénérez les voix du conteur avec une offre ElevenLabs commerciale (voir plus haut).
- Complétez `conditions.html` et `confidentialite.html` (identité du vendeur, SIRET, médiateur de la consommation).
- Testez un achat complet avec le mode test de votre plateforme de paiement.

## Pour aller plus loin : Google Play et App Store

Cette version vend en direct (vous gardez ~97 % du prix, contre 70 à 85 % sur les magasins d'applications). Pour être visible dans les magasins et proposer un vrai abonnement à renouvellement automatique :

1. Emballer l'application avec **Capacitor** (elle est déjà prête : un seul dossier, sans dépendance).
2. Remplacer l'activation par code par les achats intégrés, via **RevenueCat** (gère Google Play et Apple ensemble). Le point d'entrée est la fonction `acheter()` dans `index.html`.
3. Compter 25 $ une fois pour Google Play et 99 $ par an pour Apple. Les applications pour enfants y suivent des règles strictes (catégorie « Famille » / « Enfants ») ; l'absence de publicité et de traceur est déjà conforme.

Limite à connaître de la vente directe : un parent peut partager son lien d'activation. Le risque reste faible pour ce type de produit ; les magasins d'applications le suppriment.

## Idées de contenu à ajouter

- Nouvelles histoires chaque mois (Ruth, Élie, Samuel, Pierre marche sur l'eau, la Pentecôte, Paul) : c'est ce qui justifie un abonnement.
- Enregistrer une vraie voix (comédien ou parent) à la place de la voix de synthèse.
- Illustrations dessinées à la place des émojis.
- Chants et comptines.

## Textes bibliques

Versets : Louis Segond 1910 (domaine public), repris de la liste déjà vérifiée de Verset School.
Exception : Marc 10:14 a été ajouté pour Junior : à relire avec une Segond 1910 imprimée.
Les récits sont des adaptations pour enfants, écrites en langage simple.
