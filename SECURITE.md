# Sécurité de Verset School Junior

## Signaler une faille
Écrivez à **witnessfactory.brand@gmail.com** (objet : « Sécurité »). Merci de ne pas publier la faille avant notre réponse. Nous répondons au plus vite et vous tenons informé de la correction.
Fichier standard : [`.well-known/security.txt`](.well-known/security.txt).

## Ce que l'application protège, et comment
- **Aucune donnée d'enfant ne quitte l'appareil** : prénoms, progrès et réglages restent dans le stockage local du navigateur. Pas de compte, pas de publicité, pas de mesure d'audience, aucun service tiers.
- **Politique de sécurité du contenu (CSP)** stricte : le code ne peut venir que du site lui-même, aucune connexion vers l'extérieur, aucun cadre, aucun formulaire. Pas de dépendance externe.
- **Textes saisis** (prénom, code d'activation) : longueur limitée, jamais insérés comme du HTML ; les couleurs enregistrées sont filtrées.
- **Code parent** : jamais gardé en clair (empreinte SHA-256) ; blocage progressif après 3 erreurs (30 s jusqu'à 4 min).
- **Licences Premium** : codes signés (ECDSA P-256) avec la clé privée du vendeur, qui n'est jamais dans ce dépôt (`.gitignore`). L'application ne contient que la clé publique. Premium est recalculé à chaque ouverture à partir des codes signés gardés : modifier les données enregistrées ne débloque rien.
- **Mémoire hors connexion** (`sw.js`) : seules les réponses valides du site lui-même sont gardées ; les adresses sont gardées sans leurs paramètres (un code d'activation n'est jamais mis en cache).
- **Espace parents** : se referme tout seul après 5 minutes sans toucher l'écran, ou si l'on revient dans l'appli plus d'une minute après l'avoir quittée : un enfant qui récupère l'appareil retombe sur le code parent.
- **« Code oublié ? »** : demande une multiplication de deux nombres à deux chiffres (une calculatrice suffit à un adulte) ; si le code a été remplacé ainsi, l'espace parents l'indique pendant 30 jours.
- **Temps d'écran** : compté par tranches de 15 secondes, la fraction de minute est enregistrée ; recharger la page ne remet pas le compteur à zéro.
- **Affichage dans un autre site** : dans le cadre (iframe) d'un autre site, l'appli refuse de démarrer et propose d'ouvrir son adresse officielle. Ce contrôle est fait dans le code, car GitHub Pages ne permet pas l'en-tête qui l'interdit ; il est désactivé en mode créateur, pour la page de test, et s'active tout seul quand `modeCreateur` passe à `false`.

## Limites connues (assumées)
- Sans serveur, l'application ne peut pas vérifier l'heure : les contrôles qui dépendent de la date (durée de Premium, temps d'écran du jour) reposent sur l'horloge de l'appareil. Pour le temps d'écran, le contrôle parental du téléphone (par exemple Google Family Link) peut protéger ses réglages. Un garde-fou sans serveur a été étudié et écarté : il aurait surtout gêné des clients honnêtes.
- Un code d'activation partagé peut être activé sur plusieurs appareils (chaque appareil ne l'accepte qu'une fois). Les codes sont personnels (voir les conditions de vente).
- L'hébergeur (GitHub Pages) ne permet pas d'envoyer des en-têtes HTTP de sécurité personnalisés ; la CSP est donc déclarée dans les pages, et la protection contre l'affichage dans un cadre est faite dans le code (voir plus haut).
- Le code parent protège contre un enfant curieux, pas contre un adulte qui a l'appareil en main.
- Junior et Verset School sont servis depuis la même adresse (verset-school-app.github.io) : pour le navigateur, c'est le même site. Les deux applications partagent donc le même stockage local (environ 5 Mo) et chacune pourrait techniquement lire les données de l'autre. Les clés sont distinctes (vsjunior pour Junior), et les deux applications appartiennent au même éditeur. Une faille dans l'une toucherait l'autre : garder la même rigueur (pas de dépendance externe, pas de HTML venant de l'utilisateur) dans Verset School. Si le stockage est plein, Junior continue de fonctionner et prévient une fois que les progrès n'ont pas pu être enregistrés (testé). Un nom de domaine propre à Junior supprimerait ce partage.

## Pour le propriétaire
- Gardez la clé privée des licences (`.verset-junior/`) hors du dépôt et sauvegardée à part (clé USB, gestionnaire de mots de passe). Si elle fuit : créer une nouvelle clé, mettre la nouvelle clé publique dans `config.js` et renvoyer des codes aux acheteurs.
- Activez la double authentification sur les comptes GitHub, ElevenLabs et du prestataire de paiement.
