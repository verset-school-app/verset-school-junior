# Feuille de route – livraison du 25/12/2026

Un tour d'amélioration toutes les 2 h, mis en ligne à chaque tour (accord du propriétaire du 23/12 ; il valide au réveil). Points pour le pasteur : `PASTEUR.md`.

## Audits (faits le 23/12)
- [x] Contenu biblique : corrections appliquées (tour 1)
- [x] Bugs : bloquants et gênants corrigés (tour 2)
- [x] Expérience enfants/parents : bloquants et importants corrigés (tour 2)

## À faire – qualité (reste des audits)
- [ ] Fenêtres : rendre la page derrière inerte (lecteur d'écran) ; focus déjà placé, Échap ferme
- [ ] Service worker : servir l'appli depuis le cache tout de suite quand le réseau est lent
- [ ] Changer d'enfant derrière le code parent quand une limite de temps est active (le temps est déjà compté pour tout l'appareil)
- [ ] À tester sur un vrai iPhone : lecture automatique du conteur

## À faire – enrichissement
- [ ] Nouvelles histoires (fidèles à la Bible, verset vérifié) : Néhémie, la Pentecôte, Paul et Silas
- [ ] Nouveaux jeux : rythme / chanson, mots à relier pour les lecteurs
- [ ] Album : nouveaux autocollants liés aux nouvelles histoires

## Attend la recharge ElevenLabs (14/01/2027) ou des crédits en plus
- [ ] Réenregistrer les 27 passages corrigés (liste `A_REENREGISTRER` dans index.html, texte prêt dans `outils/a_reenregistrer.txt`, ordre dans `outils/a_reenregistrer_ordre.json`) puis vider la liste
- [ ] Voix des nouvelles histoires : jericho, peche, marthe, babel, jacob (liste `SANS_VOIX` dans index.html ; d'ici là : voix de l'appareil)

## Attend le propriétaire
- [ ] Liens de paiement, `demo: false`, `modeCreateur: false`
- [ ] Pages légales complétées (identité, SIRET, médiateur)
- [ ] Relecture par le pasteur (`PASTEUR.md`)

## Fait
- Tour 6 : « Pour en parler en famille » : une question par histoire (30, fichier `outils/famille.json`) à la fin du quiz ; espace parents : résumé des 7 derniers jours par enfant (temps par jour en barres, histoires lues, question à poser) ; boutons orange plus foncés pour mieux lire le texte blanc
- Tour 5 : mode « Histoire du soir » (lumière tamisée, sans bruitages, pages qui tournent seules quand le conteur a fini, prière du soir et « Bonne nuit » à la fin, sans quiz) ; boutons « Prières » et « Histoire du soir » côte à côte sur l'accueil ; ligne pour les parents sur l'écran de bienvenue (sans publicité, sans compte, aucune donnée envoyée, ce qui est gratuit)
- Tour 4 : 2 nouvelles histoires Premium (La tour de Babel, Jacob et l'échelle), versets vérifiés (Psaume 127:1, Genèse 28:15), Jacob dans « Qui suis-je ? » ; écran « Mes petites prières » (matin, repas, merci, pardon, soir), lues à voix haute, +1 ⭐ la première fois ; points 10 et 11 ajoutés pour le pasteur
- Tour 3 : 3 nouvelles histoires Premium (Les murailles de Jéricho, La pêche extraordinaire, Marthe et Marie) avec quiz, versets vérifiés sur la Segond 1910, Josué et Marthe dans « Qui suis-je ? » ; « L'histoire du jour » sur l'accueil (+2 ⭐ une fois par jour, série de jours) ; nouveau jeu « Dans l'ordre ! » (remettre l'histoire en images, 3 images gratuit, 4 en Premium)
- Tour 2 : téléphone en paysage utilisable (0 écran bloquant sur 182, contre 128), quiz et Memory lisibles en paysage ; voix gardées hors connexion (cache audio séparé) + bouton « Télécharger les voix » chez les parents ; bouton 🔊 sur chaque réponse du quiz, mots lus dans « Verset en désordre » ; plus rien ne continue après avoir quitté un jeu ; Puzzle image sans étoiles infinies ; coloriage : étoiles seulement après avoir colorié ; limite de temps comptée pour tout l'appareil et vérifiée au démarrage ; jour calculé à l'heure locale ; « Code oublié » protégé contre les essais en rafale ; la démo n'efface plus une licence achetée ; données abîmées réparées au lieu d'un écran blanc ; « Lecture automatique » coupée = plus de voix dans les jeux ; voix coupée quand l'appli passe en arrière-plan ; histoires gratuites en premier en version gratuite ; ouverture sautée si « réduire les animations » ; noms lisibles pour les lecteurs d'écran (avatars, couleurs, flèches)
- Tour 1 : 21 histoires corrigées pour coller au texte biblique (Esther, Création, Noé, Pâques, Élie, Dix malades…), quiz et « Qui suis-je ? » sans réponses ambiguës, autocollant toujours donné en fin de quiz, accords « 1 étoile », typographie française
- 25 histoires lues par le conteur (ElevenLabs Starter, licence commerciale)
