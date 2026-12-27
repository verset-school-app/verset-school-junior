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

## Limites connues (assumées)
- Une application qui marche sans internet ne peut pas vérifier l'heure : reculer la date du téléphone prolonge un accès Premium déjà activé.
- Un code d'activation partagé peut être activé sur plusieurs appareils (chaque appareil ne l'accepte qu'une fois). Les codes sont personnels (voir les conditions de vente).
- L'hébergeur (GitHub Pages) ne permet pas d'envoyer des en-têtes HTTP de sécurité personnalisés ; la CSP est donc déclarée dans les pages. La page n'empêche pas d'être affichée dans un cadre (la page de test en a besoin) ; elle ne contient de toute façon aucun formulaire sensible.
- Le code parent protège contre un enfant curieux, pas contre un adulte qui a l'appareil en main.
- Affichage dans le cadre d'un autre site (iframe) : l'appli refuse de démarrer et propose d'ouvrir son adresse officielle (empêche un site tiers de la faire passer pour la sienne ou de piéger un clic). GitHub Pages ne permettant pas l'en-tête qui l'interdit, le contrôle est fait dans le code. Il est désactivé en mode créateur, pour la page de test : il s'activera tout seul quand modeCreateur passera à false.
- Limite connue (sans serveur) : reculer la date du téléphone prolonge un Premium expiré sur cet appareil. Un garde-fou « date la plus récente vue » a été étudié (tour 77) et écarté : il gênerait surtout les clients dont l'horloge a été un jour mal réglée, et seul l'adulte qui a payé aurait intérêt à tricher. À revoir le jour où un serveur de licences existe.
- Temps d'écran : compté par tranches de 15 secondes, la fraction de minute est enregistrée ; recharger la page ne remet plus le compteur à zéro. Limite connue : sans serveur, changer la date du téléphone remet le compteur du jour à zéro (cela demande d'aller dans les réglages du téléphone, que le parent peut protéger).
- « Code oublié ? » demande une multiplication de deux nombres à deux chiffres (une calculatrice suffit à un adulte) ; si le code a été remplacé ainsi, l'espace parents l'indique pendant 30 jours.
- L'espace parents se referme tout seul après 5 minutes sans toucher l'écran, ou si l'on revient dans l'appli plus d'une minute après l'avoir quittée : un enfant qui récupère l'appareil retombe sur le code parent.

## Pour le propriétaire
- Gardez la clé privée des licences (`.verset-junior/`) hors du dépôt et sauvegardée à part (clé USB, gestionnaire de mots de passe). Si elle fuit : créer une nouvelle clé, mettre la nouvelle clé publique dans `config.js` et renvoyer des codes aux acheteurs.
- Activez la double authentification sur les comptes GitHub, ElevenLabs et du prestataire de paiement.
