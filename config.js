// Réglages de vente de Verset School Junior : c'est le seul fichier à modifier pour vendre l'application.
// Voir README.md pour le détail de chaque étape.
window.CONFIG = {
  nomApp: "Verset School Junior",
  contact: "witnessfactory.brand@gmail.com",

  // Prix affichés dans l'écran d'abonnement (le paiement lui-même se fait sur la page de paiement).
  offres: [
    { id: "annuel",  titre: "Accès 1 an",   prix: "29,99 €", detail: "soit 2,50 € par mois", jours: 365, conseille: true },
    { id: "mensuel", titre: "Accès 1 mois", prix: "3,99 €",  detail: "sans engagement",      jours: 31 }
  ],

  // Liens de paiement (Stripe Payment Links, Shopify, Gumroad, Lemon Squeezy…).
  // Laisser vide tant que la vente n'est pas ouverte : le bouton affichera « Bientôt disponible ».
  liensPaiement: {
    annuel: "",
    mensuel: ""
  },

  // Clé publique qui vérifie les licences. Elle est remplie automatiquement par :
  //   node outils/licence.mjs init
  // La clé privée correspondante ne doit JAMAIS être mise dans le dépôt.
  clePublique: "",

  // Mode démo : permet d'essayer le contenu Premium depuis l'espace parents (à mettre à false avant la vente).
  demo: true,

  // Mode créateur : tout le contenu Premium est débloqué pour que vous puissiez tout vérifier avant de publier.
  // Une carte « Mode créateur » apparaît dans l'espace parents. À mettre à false avant la vente.
  modeCreateur: true
};
