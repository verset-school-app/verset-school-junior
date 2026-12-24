// Contenu de Verset School Junior. Versets : Louis Segond 1910 (domaine public).
// Pour ajouter une histoire : copier un bloc, changer l'id, et mettre gratuit:true ou false.
// scene : quelques émojis qui forment l'image de la page ; ciel : deux couleurs du fond.
window.HISTOIRES = [
{
  id: "creation", titre: "Dieu crée le monde", emoji: "🌍", ref: "Genèse 1 et 2", gratuit: true,
  ciel: ["#1E2A78", "#5B8DEF"],
  pages: [
    { scene: "🌑", anim: "nuit", son: ["CHUT…", "chut"], texte: "Au tout début, il n'y avait rien. Seulement le noir et le silence." },
    { scene: "☀️ 🌙 ⭐", anim: "soleil", son: ["TA-DAAA !", "magie"], texte: "Dieu a dit : « Que la lumière soit ! » Et la lumière est apparue." },
    { scene: "🌊 ⛰️ 🌳 🌸", anim: "vagues", son: ["SPLASH !", "splash"], texte: "Dieu a séparé la mer et la terre. Il a fait pousser les arbres, les fleurs et les fruits. Puis il a fait le soleil, la lune et les étoiles." },
    { scene: "🐟 🐦 🦒 🐘 🐇", anim: "eclat", son: ["CUI-CUI ! MEUH !", "magie"], texte: "Ensuite, Dieu a fait les poissons, les oiseaux et tous les animaux. Les grands et les tout petits !" },
    { scene: "👫 🌍 💛", anim: "coeurs", son: ["OOOH !", "coeur"], texte: "Enfin, Dieu a fait l'homme et la femme. Il les a bénis. Dieu a regardé tout ce qu'il avait fait : c'était très bon !" },
    { scene: "😴 ☁️", anim: "nuit", son: ["ZZZ…", "zzz"], texte: "Le septième jour, Dieu s'est reposé. Ce jour-là est un jour spécial." }
  ],
  verset: { ref: "Genèse 1:1", texte: "Au commencement, Dieu créa les cieux et la terre." },
  famille: "Qu'est-ce que tu préfères dans tout ce que Dieu a créé ? Pourquoi ?",
  quiz: [
    { q: "Qu'a fait Dieu le premier jour ?", choix: ["La lumière", "Les animaux", "Les arbres"], bon: 0 },
    { q: "Qu'a fait Dieu le septième jour ?", choix: ["Il s'est reposé", "Il a fait la mer", "Il a fait la lune"], bon: 0 },
    { q: "Comment Dieu a-t-il trouvé tout ce qu'il avait fait ?", choix: ["Très bon", "Pas fini", "Trop petit"], bon: 0 }
  ]
},
{
  id: "noe", titre: "Noé et la grande arche", emoji: "🌈", ref: "Genèse 6 à 9", gratuit: true,
  ciel: ["#0F6E8C", "#6FD3E8"],
  pages: [
    { scene: "🧔 🔨 🪵", anim: "vent", son: ["TOC TOC TOC !", "toc"], texte: "Noé obéissait à Dieu. Un jour, Dieu lui a dit : « Construis un très grand bateau, une arche ! »" },
    { scene: "🚢 🪵 🔨", anim: "soleil", son: ["HO HISSE !", "toc"], texte: "Noé a travaillé longtemps. Il a fait tout ce que Dieu lui avait demandé." },
    { scene: "🦁 🦒 🐘 🐑 🐇", anim: "eclat", son: ["HI-HAN ! GROAR !", "rugit"], texte: "Les animaux sont arrivés, deux par deux. Noé et sa famille sont montés dans l'arche, et Dieu a fermé la porte." },
    { scene: "🌧️ 🌊 🚢", anim: "orage", son: ["PLIC PLOC ! BOUM !", "tonnerre"], texte: "Il a plu pendant quarante jours et quarante nuits. L'eau a tout recouvert, mais l'arche flottait." },
    { scene: "🕊️ 🌿", anim: "eclat", son: ["FLAP FLAP !", "vent"], texte: "Plus tard, Noé a lâché une colombe. La deuxième fois, elle est revenue avec une feuille d'olivier : la terre séchait !" },
    { scene: "🌈 🚢 🐾", anim: "arcenciel", son: ["WAOUH !", "magie"], texte: "Tout le monde est sorti de l'arche. Dieu a mis un arc-en-ciel dans le ciel. C'est le signe de sa promesse : il n'y aura plus jamais de déluge pour détruire la terre." }
  ],
  verset: { ref: "Genèse 9:13", texte: "j'ai placé mon arc dans la nue, et il servira de signe d'alliance entre moi et la terre." },
  famille: "Noé a obéi à Dieu même quand c'était difficile. Quand est-ce que c'est difficile pour toi d'obéir ?",
  quiz: [
    { q: "Qu'est-ce que Noé a construit ?", choix: ["Une arche", "Une tour", "Un château"], bon: 0 },
    { q: "Comment les animaux sont-ils entrés ?", choix: ["Deux par deux", "Tout seuls", "Dix par dix"], bon: 0 },
    { q: "Quel signe Dieu a-t-il mis dans le ciel ?", choix: ["Un arc-en-ciel", "Une étoile", "Un nuage rose"], bon: 0 }
  ]
},
{
  id: "abraham", titre: "Abraham et les étoiles", emoji: "⭐", ref: "Genèse 12, 15 et 21", gratuit: false,
  ciel: ["#21124D", "#5A3FB8"],
  pages: [
    { scene: "🧔 🏠 🐪", anim: "vent", son: ["EN ROUTE !", "pas"], texte: "Dieu a dit à Abraham : « Quitte ton pays, je vais te montrer où aller. » Abraham a obéi et il est parti." },
    { scene: "⛺ 🐑 🐪", anim: "soleil", son: ["BÊÊÊ !", "pas"], texte: "Abraham et sa femme Sara vivaient sous une tente. Ils étaient vieux et n'avaient pas d'enfant." },
    { scene: "🌌 ⭐ ✨ ⭐", anim: "etoiles", son: ["WAOUH !", "magie"], texte: "Une nuit, Dieu a dit : « Regarde le ciel et compte les étoiles. Ta famille sera aussi nombreuse ! »" },
    { scene: "🤔 💭", anim: "nuit", son: ["HMM…", "chut"], texte: "Abraham ne savait pas comment cela arriverait. Mais il a cru Dieu." },
    { scene: "👶 😄 💛", anim: "coeurs", son: ["HI HI HI !", "hourra"], texte: "Et Dieu a tenu sa promesse : Sara a eu un bébé ! Ils l'ont appelé Isaac, ce qui veut dire « il rit »." }
  ],
  verset: { ref: "Genèse 15:5", texte: "Regarde vers le ciel, et compte les étoiles, si tu peux les compter. Et il lui dit: Telle sera ta postérité." },
  famille: "Essaie de compter les étoiles ce soir à la fenêtre. Qu'est-ce que Dieu avait promis à Abraham ?",
  quiz: [
    { q: "Qu'est-ce que Dieu a demandé à Abraham de compter ?", choix: ["Les étoiles", "Les moutons", "Les pierres"], bon: 0 },
    { q: "Comment s'appelait la femme d'Abraham ?", choix: ["Sara", "Marie", "Ruth"], bon: 0 },
    { q: "Comment s'appelait leur bébé ?", choix: ["Isaac", "Moïse", "David"], bon: 0 }
  ]
},
{
  id: "joseph", titre: "Joseph et sa tunique", emoji: "🧥", ref: "Genèse 37 à 45", gratuit: false,
  ciel: ["#8A3B12", "#F2A65A"],
  pages: [
    { scene: "👦 🧥 🌈", anim: "eclat", son: ["OOOH !", "magie"], texte: "Jacob avait douze fils. Il a offert à Joseph une belle tunique de plusieurs couleurs." },
    { scene: "😠 😠 😠", anim: "vent", son: ["GRRR !", "boum"], texte: "Ses frères étaient jaloux. Ils l'ont vendu à des marchands qui partaient en Égypte." },
    { scene: "⛓️ 🙏", anim: "nuit", son: ["CLIC CLAC !", "toc"], texte: "En Égypte, Joseph a même été mis en prison, sans avoir rien fait de mal. Mais Dieu était avec lui." },
    { scene: "👑 💭 🐄 🌾", anim: "eclat", son: ["MEUH !", "magie"], texte: "Le roi, Pharaon, faisait des rêves étranges. Dieu a aidé Joseph à les expliquer : il fallait garder du blé pour les années difficiles." },
    { scene: "🤴 🌾 🏛️", anim: "soleil", son: ["HOURRA !", "hourra"], texte: "Pharaon a nommé Joseph chef de toute l'Égypte, juste après lui. Grâce à lui, il y avait à manger pour tout le monde." },
    { scene: "🤗 👨‍👦‍👦 💛", anim: "coeurs", son: ["CÂLIN !", "coeur"], texte: "Un jour, ses frères sont venus acheter du blé. Joseph leur a pardonné et les a serrés dans ses bras." }
  ],
  verset: { ref: "Genèse 37:3", texte: "il lui fit une tunique de plusieurs couleurs." },
  famille: "Les frères de Joseph étaient jaloux. Est-ce que ça t'arrive d'être jaloux ? Que peut-on faire ?",
  quiz: [
    { q: "Quel cadeau Joseph a-t-il reçu ?", choix: ["Une tunique de couleurs", "Un chameau tout blanc", "Une couronne en or"], bon: 0 },
    { q: "Pourquoi les frères étaient-ils méchants ?", choix: ["Ils étaient jaloux", "Ils avaient faim", "Ils étaient malades"], bon: 0 },
    { q: "Qu'a fait Joseph quand il a revu ses frères ?", choix: ["Il leur a pardonné", "Il les a chassés", "Il s'est caché"], bon: 0 }
  ]
},
{
  id: "moise", titre: "Moïse et la mer qui s'ouvre", emoji: "🌊", ref: "Exode 2 à 15", gratuit: false,
  ciel: ["#0B4F6C", "#20A4F3"],
  pages: [
    { scene: "👶 🧺 🌿", anim: "vagues", son: ["PLOUF !", "splash"], texte: "Bébé, Moïse a été caché dans un panier sur le fleuve. Une princesse l'a trouvé et l'a gardé." },
    { scene: "👑 ✋ 🚫", anim: "vent", son: ["NON !", "boum"], texte: "Le peuple d'Israël travaillait comme esclave en Égypte. Pharaon ne voulait pas le laisser partir." },
    { scene: "🔥 🌳 🐑", anim: "feu", son: ["FFFRRR !", "feu"], texte: "Plus tard, Dieu a parlé à Moïse depuis un buisson qui brûlait sans se consumer : « Va libérer mon peuple ! »" },
    { scene: "🏃 🏃‍♀️ 🌊", anim: "vent", son: ["VITE, VITE !", "pas"], texte: "Enfin, le peuple est parti. Mais devant eux, il y avait la mer ! Et derrière eux, l'armée de Pharaon." },
    { scene: "🙌 🌊 ↔️ 🌊", anim: "vagues", son: ["WOUUUSH !", "vent"], texte: "Moïse a levé son bâton. Dieu a envoyé un grand vent et la mer s'est ouverte en deux !" },
    { scene: "🚶 🚶‍♀️ 🎉", anim: "fete", son: ["HOURRA !", "hourra"], texte: "Le peuple a traversé à pied sec. De l'autre côté, tout le monde a chanté pour remercier Dieu." }
  ],
  verset: { ref: "Exode 14:14", texte: "L'Éternel combattra pour vous; et vous, gardez le silence." },
  famille: "As-tu déjà eu peur, comme le peuple devant la mer ? Qu'est-ce qui t'aide quand tu as peur ?",
  quiz: [
    { q: "Où Moïse bébé a-t-il été caché ?", choix: ["Dans un panier", "Dans une grotte", "Dans un arbre"], bon: 0 },
    { q: "D'où Dieu a-t-il parlé à Moïse ?", choix: ["D'un buisson en feu", "D'un nuage noir", "D'un puits"], bon: 0 },
    { q: "Qu'est-il arrivé à la mer ?", choix: ["Elle s'est ouverte", "Elle a gelé", "Elle a débordé"], bon: 0 }
  ]
},
{
  id: "david", titre: "David et le géant Goliath", emoji: "🪨", ref: "1 Samuel 17", gratuit: true,
  ciel: ["#3D6B1E", "#A6D96A"],
  pages: [
    { scene: "👦 🐑 🐑 🎵", anim: "soleil", son: ["BÊÊÊ !", "harpe"], texte: "David était un jeune berger. Il gardait les moutons de son père et jouait de la harpe." },
    { scene: "🛡️ 😨 ⚔️", anim: "vent", son: ["BOUM ! BOUM !", "boum"], texte: "L'armée d'Israël avait très peur d'un géant nommé Goliath. Il était immense et criait fort." },
    { scene: "👦 💪 🙏", anim: "eclat", son: ["JE N'AI PAS PEUR !", "hourra"], texte: "David a dit : « Je n'ai pas peur. L'Éternel m'a délivré du lion et de l'ours, il me délivrera aussi de ce géant ! »" },
    { scene: "🪨 🪨 🪨 🪨 🪨", anim: "vagues", son: ["PLIC !", "splash"], texte: "David n'a pas pris d'armure. Il a choisi cinq pierres bien lisses dans la rivière et a pris sa fronde." },
    { scene: "🪨 💨 💥", anim: "eclat", son: ["BAM !", "boum"], texte: "Il a lancé une seule pierre… et le géant est tombé par terre ! Avec Dieu, le petit berger a gagné." }
  ],
  verset: { ref: "Romains 8:31", texte: "Si Dieu est pour nous, qui sera contre nous?" },
  famille: "Quel est ton « géant », la chose qui te fait peur ? Comment David a-t-il eu du courage ?",
  quiz: [
    { q: "Quel était le métier de David ?", choix: ["Berger", "Pêcheur", "Boulanger"], bon: 0 },
    { q: "Combien de pierres David a-t-il choisies ?", choix: ["Cinq", "Deux", "Dix"], bon: 0 },
    { q: "Pourquoi David n'avait-il pas peur ?", choix: ["Il avait confiance en Dieu", "Il était un géant", "Il avait une épée"], bon: 0 }
  ]
},
{
  id: "daniel", titre: "Daniel et les lions", emoji: "🦁", ref: "Daniel 6", gratuit: false,
  ciel: ["#6B3E0A", "#E8B04B"],
  pages: [
    { scene: "🧑 🙏 🪟", anim: "soleil", son: ["AMEN !", "cloche"], texte: "Daniel vivait loin de chez lui, à Babylone. Trois fois par jour, il priait Dieu près de sa fenêtre." },
    { scene: "😈 📜", anim: "nuit", son: ["CHUT !", "chut"], texte: "Des hommes jaloux ont fait signer au roi une loi : « Interdit de prier quelqu'un d'autre que le roi ! »" },
    { scene: "🙏 💛", anim: "coeurs", son: ["AMEN !", "cloche"], texte: "Daniel a continué à prier Dieu, comme avant. Il savait que Dieu était le plus important." },
    { scene: "🦁 🦁 🕳️", anim: "nuit", son: ["ROAAAR !", "rugit"], texte: "Alors on l'a jeté dans une fosse pleine de lions ! Le roi était très triste, il n'a pas dormi de la nuit." },
    { scene: "👼 🦁 😴", anim: "eclat", son: ["ZZZ…", "zzz"], texte: "Dieu a envoyé son ange. Il a fermé la gueule des lions. Ils n'ont fait aucun mal à Daniel !" },
    { scene: "👑 😃 🧑", anim: "soleil", son: ["HOURRA !", "hourra"], texte: "Au matin, le roi a couru voir Daniel. Il était vivant ! Le roi a dit à tout le monde de respecter le Dieu de Daniel." }
  ],
  verset: { ref: "Psaume 56:4", texte: "Quand je suis dans la crainte, En toi je me confie." },
  famille: "Daniel priait tous les jours. À quel moment de la journée aimerais-tu prier ?",
  quiz: [
    { q: "Combien de fois par jour Daniel priait-il ?", choix: ["Trois fois", "Une fois", "Jamais"], bon: 0 },
    { q: "Où a-t-on jeté Daniel ?", choix: ["Dans la fosse aux lions", "Dans la mer", "Dans un puits"], bon: 0 },
    { q: "Qui a fermé la gueule des lions ?", choix: ["L'ange de Dieu", "Le roi", "Un dompteur"], bon: 0 }
  ]
},
{
  id: "jonas", titre: "Jonas et le grand poisson", emoji: "🐋", ref: "Jonas 1 à 3", gratuit: false,
  ciel: ["#0A3D62", "#3C9DD0"],
  pages: [
    { scene: "🧔 🏘️ 👉", anim: "vent", son: ["QUOI ?!", "boum"], texte: "Dieu a dit à Jonas : « Va dans la ville de Ninive, dis aux gens d'arrêter de faire le mal. »" },
    { scene: "🧔 🏃 ⛵", anim: "vagues", son: ["HOP !", "pas"], texte: "Mais Jonas ne voulait pas. Il est monté dans un bateau qui partait dans l'autre sens !" },
    { scene: "⛈️ 🌊 ⛵", anim: "orage", son: ["BOUM ! SPLASH !", "tonnerre"], texte: "Une énorme tempête a secoué le bateau. Jonas a dit aux marins : « C'est ma faute. Jetez-moi à la mer. »" },
    { scene: "🐋 🧔 🙏", anim: "bulles", son: ["GLOUP !", "glou"], texte: "Un grand poisson a avalé Jonas ! Pendant trois jours, dans le ventre du poisson, Jonas a prié Dieu." },
    { scene: "🐋 🏝️", anim: "vagues", son: ["PTOUI !", "splash"], texte: "Le poisson a recraché Jonas sur la plage. Cette fois, Jonas est allé à Ninive." },
    { scene: "🏘️ 🙏 💛", anim: "coeurs", son: ["PARDON !", "coeur"], texte: "Les gens de Ninive ont écouté. Ils ont demandé pardon, et Dieu leur a pardonné. Dieu aime tout le monde !" }
  ],
  verset: { ref: "Jonas 2:2", texte: "Jonas, dans le ventre du poisson, pria l'Éternel, son Dieu." },
  famille: "Jonas s'est enfui au lieu d'obéir. Que s'est-il passé ensuite ? Dieu lui a-t-il donné une deuxième chance ?",
  quiz: [
    { q: "Où Dieu voulait-il envoyer Jonas ?", choix: ["À Ninive", "En Égypte", "À Bethléem"], bon: 0 },
    { q: "Qui a avalé Jonas ?", choix: ["Un grand poisson", "Un lion", "Un crocodile"], bon: 0 },
    { q: "Qu'a fait Jonas dans le ventre du poisson ?", choix: ["Il a prié", "Il a dormi", "Il a mangé"], bon: 0 }
  ]
},
{
  id: "esther", titre: "Esther, la reine courageuse", emoji: "👑", ref: "Esther 2 à 8", gratuit: false,
  ciel: ["#5C1A4A", "#D9609B"],
  pages: [
    { scene: "👧 👨 🏠", anim: "coeurs", son: ["COUCOU !", "coeur"], texte: "Esther était une jeune fille juive. Son cousin Mardochée s'occupait d'elle." },
    { scene: "👑 👸 ✨", anim: "eclat", son: ["TA-DAAA !", "magie"], texte: "Le roi de Perse a choisi Esther pour être sa reine. Elle vivait maintenant dans le palais." },
    { scene: "😈 📜 😢", anim: "nuit", son: ["GRRR !", "boum"], texte: "Mais un homme méchant, Haman, voulait faire du mal à tout le peuple juif." },
    { scene: "👸 ⏳ 🚪", anim: "eclat", son: ["TOC TOC…", "toc"], texte: "Esther avait peur : on ne pouvait pas aller voir le roi sans être appelé. Elle a demandé à son peuple de jeûner avec elle pendant trois jours. Jeûner, c'est ne pas manger. Puis elle y est allée quand même." },
    { scene: "👑 🤝 🎉", anim: "fete", son: ["HOURRA !", "hourra"], texte: "Le roi l'a bien accueillie. Esther lui a tout raconté, et son peuple a été sauvé ! Dieu s'est servi de son courage." }
  ],
  verset: { ref: "Josué 1:9", texte: "Ne t'effraie point et ne t'épouvante point, car l'Éternel, ton Dieu, est avec toi dans tout ce que tu entreprendras." },
  famille: "Esther a été courageuse pour aider son peuple. Qui pourrais-tu aider cette semaine ?",
  quiz: [
    { q: "Qui s'occupait d'Esther ?", choix: ["Son cousin Mardochée", "Le roi de Perse", "Le méchant Haman"], bon: 0 },
    { q: "Qu'est devenue Esther ?", choix: ["Une reine", "Une bergère", "Une pêcheuse"], bon: 0 },
    { q: "Qu'a demandé Esther à son peuple avant d'aller voir le roi ?", choix: ["De jeûner avec elle", "De se cacher", "De faire la fête"], bon: 0 }
  ]
},
{
  id: "noel", titre: "Jésus est né", emoji: "⭐", ref: "Luc 1 et 2, Matthieu 2", gratuit: true,
  ciel: ["#14213D", "#3E5C9A"],
  pages: [
    { scene: "👼 👩 ✨", anim: "eclat", son: ["OH !", "magie"], texte: "Un ange est venu voir Marie. Il lui a dit : « Tu vas avoir un bébé. Ce sera le Fils de Dieu, tu l'appelleras Jésus. »" },
    { scene: "🫏 👩 👨", anim: "nuit", son: ["CLOP CLOP !", "pas"], texte: "Marie et Joseph ont fait un long voyage jusqu'à Bethléem. Il n'y avait pas de place pour eux à l'hôtellerie." },
    { scene: "⭐ 👶 🐂 🫏", anim: "etoiles", son: ["OUIN OUIN !", "cloche"], texte: "Jésus est né. Marie l'a couché dans une crèche, une mangeoire où mangent les animaux." },
    { scene: "👼 🐑 🧑‍🌾", anim: "etoiles", son: ["ALLÉLUIA !", "cloche"], texte: "Dans les champs, des anges ont annoncé la bonne nouvelle aux bergers. Ils ont couru voir le bébé !" },
    { scene: "⭐ 🐪 🎁", anim: "etoiles", son: ["UNE ÉTOILE !", "magie"], texte: "Des mages venus de loin ont suivi une étoile. Ils ont apporté des cadeaux à Jésus : de l'or, de l'encens et de la myrrhe." }
  ],
  verset: { ref: "Luc 2:11", texte: "c'est qu'aujourd'hui, dans la ville de David, il vous est né un Sauveur, qui est le Christ, le Seigneur." },
  famille: "Pourquoi fête-t-on Noël ? Quel cadeau Dieu nous a-t-il fait ?",
  quiz: [
    { q: "Dans quelle ville Jésus est-il né ?", choix: ["Bethléem", "Ninive", "Babylone"], bon: 0 },
    { q: "Où Marie a-t-elle couché Jésus ?", choix: ["Dans une mangeoire", "Dans un palais", "Dans un bateau"], bon: 0 },
    { q: "Qu'ont suivi les mages ?", choix: ["Une étoile", "Une rivière", "Un ange"], bon: 0 }
  ]
},
{
  id: "enfants", titre: "Jésus aime les enfants", emoji: "🤗", ref: "Marc 10:13-16", gratuit: true,
  ciel: ["#0E7C66", "#5ED3B4"],
  pages: [
    { scene: "👨‍👩‍👧 👨‍👩‍👦 🚶", anim: "soleil", son: ["YOUPI !", "pas"], texte: "Des parents ont amené leurs enfants à Jésus. Ils voulaient qu'il les bénisse." },
    { scene: "🙅 🧔 🧔", anim: "vent", son: ["PARTEZ !", "chut"], texte: "Mais les disciples ont grondé les parents et voulaient les renvoyer." },
    { scene: "😠 ✋", anim: "eclat", son: ["LAISSEZ-LES VENIR !", "boum"], texte: "Jésus n'était pas content. Il a dit : « Laissez les enfants venir à moi ! Ne les en empêchez pas. »" },
    { scene: "🤗 👧 👦 💛", anim: "coeurs", son: ["CÂLIN !", "coeur"], texte: "Jésus a pris les enfants dans ses bras, il a posé les mains sur eux et il les a bénis." },
    { scene: "👧 👦 ❤️", anim: "coeurs", son: ["JE T'AIME !", "coeur"], texte: "Pour Jésus, chaque enfant est important. Toi aussi, il t'aime et tu peux toujours venir à lui !" }
  ],
  verset: { ref: "Marc 10:14", texte: "Laissez venir à moi les petits enfants, et ne les en empêchez pas" },
  famille: "Les disciples voulaient renvoyer les enfants, mais Jésus a dit « Laissez-les venir ». Qu'est-ce que tu aimerais dire à Jésus ?",
  quiz: [
    { q: "Qui voulait empêcher les enfants de venir ?", choix: ["Les disciples", "Les mamans", "Les soldats"], bon: 0 },
    { q: "Qu'a fait Jésus avec les enfants ?", choix: ["Il les a bénis", "Il les a renvoyés", "Il les a grondés"], bon: 0 },
    { q: "Est-ce que Jésus t'aime aussi ?", choix: ["Oui, beaucoup !", "Non", "Seulement les grands"], bon: 0 }
  ]
},
{
  id: "tempete", titre: "Jésus calme la tempête", emoji: "⛵", ref: "Marc 4:35-41", gratuit: false,
  ciel: ["#283048", "#859398"],
  pages: [
    { scene: "⛵ 🌅 😴", anim: "nuit", son: ["ZZZ…", "zzz"], texte: "Le soir, Jésus et ses amis ont pris un bateau pour traverser le lac. Jésus s'est endormi à l'arrière." },
    { scene: "⛈️ 🌊 ⛵", anim: "orage", son: ["BOUM ! SPLASH !", "tonnerre"], texte: "Tout à coup, une grosse tempête est arrivée ! Les vagues entraient dans le bateau." },
    { scene: "😱 😱 🗣️", anim: "orage", son: ["AU SECOURS !", "tonnerre"], texte: "Les disciples avaient très peur. Ils ont réveillé Jésus : « Maître, nous allons couler ! »" },
    { scene: "🙌 🌬️ ✋", anim: "vent", son: ["SILENCE !", "vent"], texte: "Jésus s'est levé. Il a parlé au vent et à la mer : « Silence ! Tais-toi ! »" },
    { scene: "🌤️ ⛵ 😮", anim: "soleil", son: ["CHUUUT…", "chut"], texte: "Et tout est devenu calme. Les disciples se sont dit : « Qui est-il ? Même le vent et la mer lui obéissent ! »" }
  ],
  verset: { ref: "Ésaïe 41:10", texte: "Ne crains rien, car je suis avec toi" },
  famille: "Les disciples avaient peur dans la tempête. Que fais-tu quand tu as peur ?",
  quiz: [
    { q: "Que faisait Jésus pendant la tempête ?", choix: ["Il dormait", "Il pêchait", "Il nageait"], bon: 0 },
    { q: "Comment se sentaient les disciples ?", choix: ["Ils avaient peur", "Ils riaient", "Ils dormaient"], bon: 0 },
    { q: "Qui a obéi à Jésus ?", choix: ["Le vent et la mer", "Les poissons", "Personne"], bon: 0 }
  ]
},
{
  id: "pains", titre: "Cinq pains et deux poissons", emoji: "🐟", ref: "Jean 6:1-14", gratuit: false,
  ciel: ["#6A4C1A", "#E0B867"],
  pages: [
    { scene: "👥 👥 👥 ⛰️", anim: "soleil", son: ["J'AI FAIM !", "miam"], texte: "Une très grande foule était venue écouter Jésus. Tout le monde avait faim." },
    { scene: "🤔 🧔", anim: "vent", son: ["HMM ?", "chut"], texte: "Jésus a demandé à ses disciples : « Où trouver à manger pour tous ces gens ? » Personne ne savait." },
    { scene: "👦 🍞 🐟", anim: "eclat", son: ["TIENS, JÉSUS !", "magie"], texte: "Le disciple André a dit : « Il y a ici un jeune garçon qui a cinq pains et deux poissons. » Jésus a pris les pains et les poissons." },
    { scene: "🙏 🍞 🐟", anim: "eclat", son: ["MERCI !", "cloche"], texte: "Jésus a remercié Dieu, puis il a partagé le pain et les poissons. Il y en avait encore, et encore…" },
    { scene: "😋 🧺 🧺 🧺", anim: "fete", son: ["MIAM MIAM !", "miam"], texte: "Il y avait environ cinq mille hommes, et tout le monde a mangé ! Et on a rempli douze paniers avec les restes." }
  ],
  verset: { ref: "Jean 6:35", texte: "Je suis le pain de vie." },
  famille: "Un garçon a donné son petit repas. Qu'est-ce que tu pourrais partager ?",
  quiz: [
    { q: "Qu'avait le petit garçon ?", choix: ["5 pains et 2 poissons", "Un gros gâteau au miel", "3 pommes et du fromage"], bon: 0 },
    { q: "Qu'a fait Jésus avant de partager ?", choix: ["Il a remercié Dieu", "Il a dormi", "Il est parti"], bon: 0 },
    { q: "Combien de paniers de restes ?", choix: ["Douze", "Un", "Cent"], bon: 0 }
  ]
},
{
  id: "zachee", titre: "Zachée dans l'arbre", emoji: "🌳", ref: "Luc 19:1-10", gratuit: false,
  ciel: ["#2F6F3E", "#9BD770"],
  pages: [
    { scene: "🧑 💰 💰", anim: "soleil", son: ["DING DING !", "cloche"], texte: "Zachée était très riche. Il prenait trop d'argent aux gens, et personne ne l'aimait." },
    { scene: "👥 👥 🧑", anim: "soleil", son: ["JE NE VOIS RIEN !", "pas"], texte: "Un jour, Jésus est venu dans sa ville. Zachée voulait le voir, mais il était tout petit et il y avait trop de monde." },
    { scene: "🌳 🧑 👀", anim: "vent", son: ["HOP, HOP !", "pas"], texte: "Alors Zachée a grimpé dans un arbre, un sycomore, pour voir Jésus passer." },
    { scene: "🧔 👆 🌳", anim: "eclat", son: ["ZACHÉE !", "cloche"], texte: "Jésus s'est arrêté sous l'arbre et a levé les yeux : « Zachée, descends vite ! Aujourd'hui, je viens chez toi. »" },
    { scene: "🏠 🍽️ 😊", anim: "coeurs", son: ["YOUPI !", "hourra"], texte: "Zachée était tout content. Son cœur a changé : il a donné la moitié de ce qu'il avait aux pauvres. Et à ceux qu'il avait volés, il a rendu quatre fois plus." }
  ],
  verset: { ref: "Luc 19:10", texte: "Car le Fils de l'homme est venu chercher et sauver ce qui était perdu." },
  famille: "Zachée a changé après avoir rencontré Jésus. Qu'a-t-il fait de son argent ?",
  quiz: [
    { q: "Pourquoi Zachée est-il monté dans l'arbre ?", choix: ["Pour voir Jésus", "Pour cueillir des fruits", "Pour se cacher"], bon: 0 },
    { q: "Où Jésus est-il allé ensuite ?", choix: ["Chez Zachée", "Au temple", "Sur le lac"], bon: 0 },
    { q: "Qu'a fait Zachée de l'argent ?", choix: ["Il l'a rendu et donné", "Il l'a caché", "Il l'a perdu"], bon: 0 }
  ]
},
{
  id: "samaritain", titre: "Le bon Samaritain", emoji: "🫏", ref: "Luc 10:25-37", gratuit: false,
  ciel: ["#7A4E2D", "#E6B98A"],
  pages: [
    { scene: "🧔 🗣️ 👥", anim: "soleil", son: ["ÉCOUTEZ !", "chut"], texte: "Jésus a raconté une histoire pour expliquer ce que veut dire « aimer son prochain »." },
    { scene: "🚶 🦹 🦹", anim: "vent", son: ["AÏE !", "boum"], texte: "Un homme marchait sur la route. Des voleurs l'ont attaqué et l'ont laissé blessé au bord du chemin." },
    { scene: "🚶 ➡️ 🙈", anim: "vent", son: ["TIP TAP…", "pas"], texte: "Un prêtre est passé, puis un autre homme du temple. Ils ont vu le blessé… et ils ont continué leur route." },
    { scene: "🫏 🧑 🤲", anim: "coeurs", son: ["DOUCEMENT…", "coeur"], texte: "Puis un Samaritain est arrivé. Il s'est arrêté, il a soigné les blessures et il a mis l'homme sur sa monture." },
    { scene: "🏠 🪙 💛", anim: "coeurs", son: ["MERCI !", "cloche"], texte: "Il l'a conduit dans une auberge et a payé pour qu'on s'occupe de lui. Jésus a dit : « Va, et toi, fais de même. »" }
  ],
  verset: { ref: "Matthieu 22:39", texte: "Tu aimeras ton prochain comme toi-même." },
  famille: "Qui est ton « prochain » ? Comment peux-tu être gentil avec quelqu'un aujourd'hui ?",
  quiz: [
    { q: "Qu'est-il arrivé à l'homme sur la route ?", choix: ["Des voleurs l'ont attaqué", "Il s'est perdu", "Il a gagné un prix"], bon: 0 },
    { q: "Qui s'est arrêté pour l'aider ?", choix: ["Le Samaritain", "Le prêtre", "Personne"], bon: 0 },
    { q: "Que nous demande Jésus ?", choix: ["D'aider les autres", "De passer vite", "D'avoir peur"], bon: 0 }
  ]
},
{
  id: "brebis", titre: "La brebis perdue", emoji: "🐑", ref: "Luc 15:3-7", gratuit: false,
  ciel: ["#3B7A57", "#B5E48C"],
  pages: [
    { scene: "🧑‍🌾 🐑 🐑 🐑", anim: "soleil", son: ["BÊÊÊ !", "pas"], texte: "Un berger avait cent brebis. Il les connaissait toutes et il les aimait beaucoup." },
    { scene: "🐑 ❓ 🌙", anim: "nuit", son: ["OH NON !", "chut"], texte: "Un soir, en les comptant, il s'est aperçu qu'il en manquait une : quatre-vingt-dix-neuf seulement !" },
    { scene: "🧑‍🌾 ⛰️ 🪔", anim: "vent", son: ["OHÉ ! OÙ ES-TU ?", "vent"], texte: "Le berger est parti la chercher, dans les rochers et les buissons, jusqu'à ce qu'il la retrouve." },
    { scene: "🧑‍🌾 🐑 💛", anim: "coeurs", son: ["TE VOILÀ !", "coeur"], texte: "Quand il l'a trouvée, il l'a mise sur ses épaules, tout joyeux, et il l'a ramenée à la maison." },
    { scene: "🎉 🥳 🐑", anim: "fete", son: ["HOURRA !", "hourra"], texte: "Il a appelé ses amis pour faire la fête. Jésus est comme ce berger : il cherche chacun de nous parce qu'il nous aime." }
  ],
  verset: { ref: "Jean 10:11", texte: "Je suis le bon berger. Le bon berger donne sa vie pour ses brebis." },
  famille: "Le berger a cherché sa brebis jusqu'à la retrouver. As-tu déjà perdu quelque chose de précieux ?",
  quiz: [
    { q: "Combien de brebis avait le berger ?", choix: ["Cent", "Dix", "Mille"], bon: 0 },
    { q: "Qu'a fait le berger quand une brebis manquait ?", choix: ["Il est parti la chercher", "Il a dormi", "Il en a acheté une autre"], bon: 0 },
    { q: "Qui est comme le bon berger ?", choix: ["Jésus", "Le loup", "Le roi"], bon: 0 }
  ]
},
{
  id: "paques", titre: "Jésus est vivant !", emoji: "✝️", ref: "Luc 19 à 24, Jean 12, Matthieu 28", gratuit: false,
  ciel: ["#7B3F00", "#FFC371"],
  pages: [
    { scene: "🌴 🫏 🎉", anim: "fete", son: ["HOSANNA !", "hourra"], texte: "Jésus est entré à Jérusalem sur un ânon. La foule agitait des branches de palmier et criait : « Hosanna ! »" },
    { scene: "🍞 🍷 🧔", anim: "nuit", son: ["MERCI !", "cloche"], texte: "Le soir, Jésus a partagé un dernier repas avec ses amis. Il a rompu le pain et l'a partagé avec eux." },
    { scene: "✝️ 😢", anim: "nuit", son: ["SNIF…", "chut"], texte: "Ensuite, Jésus a été arrêté et il est mort sur une croix. Ses amis étaient très tristes. On l'a mis dans un tombeau fermé par une grosse pierre." },
    { scene: "🌅 🪨 👼", anim: "soleil", son: ["BOUM ! ÇA ROULE !", "boum"], texte: "Le troisième jour, de grand matin, des femmes sont venues au tombeau. La pierre était roulée ! Un ange leur a dit : « Il est ressuscité ! »" },
    { scene: "🧔 ✨ 😃", anim: "eclat", son: ["IL EST VIVANT !", "hourra"], texte: "Jésus est apparu à ses amis. Il était vivant ! Il a vaincu la mort, et il est toujours vivant aujourd'hui." }
  ],
  verset: { ref: "Jean 11:25", texte: "Je suis la résurrection et la vie." },
  famille: "Pourquoi les amis de Jésus étaient-ils si tristes, puis si joyeux ?",
  quiz: [
    { q: "Sur quel animal Jésus est-il entré à Jérusalem ?", choix: ["Un ânon", "Un cheval", "Un chameau"], bon: 0 },
    { q: "Qu'y avait-il devant le tombeau ?", choix: ["Une grosse pierre", "Une porte en bois", "Un arbre"], bon: 0 },
    { q: "Qu'a dit l'ange aux femmes ?", choix: ["Il est ressuscité !", "Il est parti en bateau", "Revenez demain"], bon: 0 }
  ]
},
{
  id: "samuel", titre: "Samuel entend Dieu", emoji: "👂", ref: "1 Samuel 3", gratuit: false,
  ciel: ["#1B1F4B", "#4B5BB5"],
  pages: [
    { scene: "👦 🏛️ 🕯️", anim: "soleil", son: ["BONJOUR !", "cloche"], texte: "Le petit Samuel vivait dans la maison de Dieu, avec le vieux prêtre Éli. Chaque jour, il l'aidait de son mieux." },
    { scene: "🌙 👦 😴", anim: "nuit", son: ["SAMUEL !", "cloche"], texte: "Une nuit, pendant qu'il dormait, une voix l'a appelé : « Samuel ! »" },
    { scene: "🏃 👴 🛏️", anim: "nuit", son: ["TIP TAP TIP TAP !", "pas"], texte: "Samuel a couru vers Éli : « Me voici ! » Mais Éli a dit : « Je ne t'ai pas appelé. Retourne te coucher. »" },
    { scene: "👦 🔁 👴", anim: "nuit", son: ["ENCORE ?", "chut"], texte: "C'est arrivé trois fois ! Alors Éli a compris : c'était Dieu qui appelait Samuel." },
    { scene: "👂 ✨ 🙏", anim: "eclat", son: ["J'ÉCOUTE !", "magie"], texte: "La fois suivante, Samuel a répondu : « Parle, car ton serviteur écoute. » Dieu lui a parlé, et Samuel l'a écouté toute sa vie." }
  ],
  verset: { ref: "1 Samuel 3:10", texte: "Parle, car ton serviteur écoute." },
  famille: "Samuel a répondu « Parle, ton serviteur écoute ». Comment peut-on écouter Dieu ?",
  quiz: [
    { q: "Qui appelait Samuel pendant la nuit ?", choix: ["Dieu", "Éli", "Un copain"], bon: 0 },
    { q: "Combien de fois Samuel a-t-il couru vers Éli ?", choix: ["Trois fois", "Une fois", "Dix fois"], bon: 0 },
    { q: "Qu'a répondu Samuel à Dieu ?", choix: ["Parle, j'écoute", "Laisse-moi dormir", "Je ne sais pas"], bon: 0 }
  ]
},
{
  id: "ruth", titre: "Ruth, l'amie fidèle", emoji: "🌾", ref: "Ruth 1 à 4", gratuit: false,
  ciel: ["#9C5B17", "#F4C76B"],
  pages: [
    { scene: "👵 👩 👩", anim: "vent", son: ["SNIF…", "chut"], texte: "Noémi vivait loin de son pays avec ses deux belles-filles, Ruth et Orpa. Elles étaient très tristes, car leurs maris étaient morts." },
    { scene: "👵 🚶 🏠", anim: "vent", son: ["EN ROUTE !", "pas"], texte: "Noémi a décidé de rentrer chez elle, à Bethléem. Orpa est restée dans son pays." },
    { scene: "👩 🤝 👵", anim: "coeurs", son: ["JE RESTE AVEC TOI !", "coeur"], texte: "Mais Ruth a dit : « Je ne te quitte pas ! Ton peuple sera mon peuple, et ton Dieu sera mon Dieu. »" },
    { scene: "🌾 👩 🧺", anim: "soleil", son: ["HOP, UN ÉPI !", "pas"], texte: "À Bethléem, Ruth ramassait les épis d'orge dans le champ de Booz. Booz était gentil : il en laissait exprès pour elle !" },
    { scene: "💍 👶 💛", anim: "fete", son: ["HOURRA !", "hourra"], texte: "Booz a épousé Ruth. Ils ont eu un bébé, Obed. Et l'arrière-petit-fils de Ruth, c'est… le roi David !" }
  ],
  verset: { ref: "Ruth 1:16", texte: "ton peuple sera mon peuple, et ton Dieu sera mon Dieu" },
  famille: "Ruth est restée fidèle à Noémi. Qu'est-ce que ça veut dire, être un ami fidèle ?",
  quiz: [
    { q: "Qui n'a pas voulu quitter Noémi ?", choix: ["Ruth", "Orpa", "Booz"], bon: 0 },
    { q: "Que ramassait Ruth dans le champ ?", choix: ["Des épis d'orge", "Des pommes", "Des fleurs"], bon: 0 },
    { q: "Qui est l'arrière-petit-fils de Ruth ?", choix: ["Le roi David", "Moïse", "Jonas"], bon: 0 }
  ]
},
{
  id: "elie", titre: "Élie et les corbeaux", emoji: "🐦", ref: "1 Rois 17", gratuit: false,
  ciel: ["#7A3E12", "#F0A35E"],
  pages: [
    { scene: "🧔 ☀️ 🏜️", anim: "soleil", son: ["OUF, QUELLE CHALEUR !", "vent"], texte: "Élie était un prophète de Dieu. Il a dit au roi Achab : « Il n'y aura plus de pluie. » Et la pluie s'est arrêtée. La terre est devenue toute sèche." },
    { scene: "🏞️ 🧔 💧", anim: "vagues", son: ["GLOU GLOU !", "glou"], texte: "Dieu a dit à Élie : « Va te cacher près du torrent. Tu boiras son eau, et je m'occuperai de toi. »" },
    { scene: "🐦 🍞 🍖", anim: "vent", son: ["CROA CROA !", "vent"], texte: "Chaque matin et chaque soir, des corbeaux lui apportaient du pain et de la viande. Quels drôles de livreurs !" },
    { scene: "👩 👦 🍞", anim: "coeurs", son: ["PARTAGEONS !", "coeur"], texte: "Plus tard, Élie a rencontré une veuve très pauvre. Elle n'avait plus qu'un peu de farine et d'huile. Elle a quand même partagé avec lui." },
    { scene: "🏺 ✨ 🏺", anim: "eclat", son: ["MIRACLE !", "magie"], texte: "Et là, miracle : il y avait toujours de la farine dans le pot et de l'huile dans la cruche, jusqu'au retour de la pluie ! Dieu l'avait promis. Il prenait soin d'eux." }
  ],
  verset: { ref: "1 Rois 17:6", texte: "Les corbeaux lui apportaient du pain et de la viande le matin, et du pain et de la viande le soir" },
  famille: "Dieu a pris soin d'Élie avec des corbeaux ! Comment Dieu prend-il soin de nous ?",
  quiz: [
    { q: "Qui apportait à manger à Élie ?", choix: ["Des corbeaux", "Des lions", "Des poissons"], bon: 0 },
    { q: "Qu'est-ce que la veuve avait encore ?", choix: ["Un peu de farine et d'huile", "Beaucoup d'or", "Un grand jardin"], bon: 0 },
    { q: "Qu'est-il arrivé à la farine ?", choix: ["Elle n'a pas manqué", "Elle s'est envolée", "Elle est devenue bleue"], bon: 0 }
  ]
},
{
  id: "gedeon", titre: "Gédéon et les trompettes", emoji: "🎺", ref: "Juges 6 et 7", gratuit: false,
  ciel: ["#3A1F5C", "#A05FD1"],
  pages: [
    { scene: "🧑‍🌾 🌾 😟", anim: "vent", son: ["CHUT…", "chut"], texte: "Gédéon battait son blé en cachette, parce que des ennemis venaient tout voler." },
    { scene: "👼 🌳 🧑‍🌾", anim: "eclat", son: ["MOI ?!", "magie"], texte: "Un ange est venu lui dire : « L'Éternel est avec toi, vaillant héros ! » Gédéon n'en revenait pas : « Moi ? Mais je suis le plus petit de ma famille ! »" },
    { scene: "👥 👥 👤", anim: "vent", son: ["TROIS CENTS SEULEMENT ?", "chut"], texte: "Gédéon a réuni une grande armée. Mais Dieu a dit : « Il y a trop de monde ! » Il n'est resté que trois cents hommes." },
    { scene: "🎺 🏺 🔥", anim: "nuit", son: ["CHUT… CHUT…", "pas"], texte: "Pendant la nuit, chacun tenait une trompette, et une torche cachée dans une cruche." },
    { scene: "🎺 💥 🔥", anim: "feu", son: ["TUUUT ! CRAC !", "trompette"], texte: "Tous ensemble, ils ont soufflé dans les trompettes, cassé les cruches et crié très fort ! Les ennemis se sont enfuis. Dieu leur a donné la victoire !" }
  ],
  verset: { ref: "Juges 6:12", texte: "L'Éternel est avec toi, vaillant héros!" },
  famille: "Gédéon se sentait tout petit, mais Dieu l'a choisi. Est-ce que tu te sens parfois trop petit ?",
  quiz: [
    { q: "Comment l'ange a-t-il appelé Gédéon ?", choix: ["Vaillant héros", "Petit paresseux", "Grand roi"], bon: 0 },
    { q: "Combien d'hommes sont restés avec Gédéon ?", choix: ["Trois cents", "Trois", "Trois mille"], bon: 0 },
    { q: "Qu'avaient-ils dans les mains ?", choix: ["Des trompettes et des torches", "Des épées et des boucliers d'or", "Des tambours et des ballons"], bon: 0 }
  ]
},
{
  id: "pierre", titre: "Pierre marche sur l'eau", emoji: "🌊", ref: "Matthieu 14:22-33", gratuit: false,
  ciel: ["#0D3B66", "#3E92CC"],
  pages: [
    { scene: "⛵ 🌙 🌊", anim: "vagues", son: ["FLIC FLAC !", "splash"], texte: "La nuit, les disciples traversaient le lac en bateau. Le vent soufflait fort contre eux. Jésus, lui, était resté prier sur la montagne." },
    { scene: "🚶 🌊 😱", anim: "nuit", son: ["AAAH ! UN FANTÔME !", "boum"], texte: "Vers le matin, Jésus est venu vers eux… en marchant sur l'eau ! Les disciples ont eu très peur." },
    { scene: "🧔 ✋ 😊", anim: "eclat", son: ["C'EST MOI !", "magie"], texte: "Jésus leur a dit tout de suite : « Rassurez-vous, c'est moi ; n'ayez pas peur ! »" },
    { scene: "🧔 🚶 🌊", anim: "vagues", son: ["WAOUH !", "magie"], texte: "Pierre a dit : « Seigneur, si c'est toi, dis-moi de venir ! » Jésus a répondu : « Viens ! » Et Pierre a marché sur l'eau !" },
    { scene: "🌬️ 😨 🤝", anim: "vent", son: ["GLOUP ! HOP !", "glou"], texte: "Mais Pierre a regardé le vent, il a eu peur et il a commencé à couler. « Seigneur, sauve-moi ! » Aussitôt, Jésus lui a pris la main." },
    { scene: "⛵ 🙇 ✨", anim: "eclat", son: ["CALME", "magie"], texte: "Ils sont remontés dans le bateau, et le vent s'est arrêté. Les disciples ont dit à Jésus : « Tu es vraiment le Fils de Dieu ! »" }
  ],
  verset: { ref: "Matthieu 14:27", texte: "Rassurez-vous, c'est moi; n'ayez pas peur!" },
  famille: "Pierre a commencé à couler quand il a eu peur du vent. Qu'a fait Jésus ?",
  quiz: [
    { q: "Sur quoi Jésus marchait-il ?", choix: ["Sur l'eau", "Sur un pont", "Sur le sable"], bon: 0 },
    { q: "Qui est sorti du bateau ?", choix: ["Pierre", "Jean", "Zachée"], bon: 0 },
    { q: "Qu'a fait Jésus quand Pierre coulait ?", choix: ["Il lui a pris la main", "Il a rigolé", "Il est parti"], bon: 0 }
  ]
},
{
  id: "bartimee", titre: "Bartimée voit enfin", emoji: "👀", ref: "Marc 10:46-52", gratuit: false,
  ciel: ["#B5552B", "#FFD08A"],
  pages: [
    { scene: "🧑‍🦯 🪙 🌄", anim: "vent", son: ["S'IL VOUS PLAÎT…", "chut"], texte: "Bartimée était aveugle. Il était assis au bord de la route, près de Jéricho, et demandait un peu d'argent aux passants." },
    { scene: "👂 👥 🧔", anim: "vent", son: ["JÉSUS ! JÉSUS !", "boum"], texte: "Un jour, il a entendu que Jésus passait par là ! Il s'est mis à crier : « Jésus, aie pitié de moi ! »" },
    { scene: "🤫 👥 🗣️", anim: "vent", son: ["ENCORE PLUS FORT !", "boum"], texte: "Les gens lui disaient : « Tais-toi ! » Mais Bartimée criait encore plus fort !" },
    { scene: "🧔 ✋ 🧑‍🦯", anim: "eclat", son: ["STOP !", "cloche"], texte: "Jésus s'est arrêté. Il a demandé : « Que veux-tu que je fasse pour toi ? » Bartimée a répondu : « Que je voie ! »" },
    { scene: "👀 ✨ 😃", anim: "soleil", son: ["JE VOIS ! JE VOIS !", "hourra"], texte: "Jésus a dit : « Va, ta foi t'a sauvé. » Aussitôt, Bartimée a vu ! Tout joyeux, il a suivi Jésus sur la route." }
  ],
  verset: { ref: "Marc 10:52", texte: "Va, ta foi t'a sauvé." },
  famille: "Bartimée a crié encore plus fort quand on lui disait de se taire. Que demandait-il à Jésus ?",
  quiz: [
    { q: "Qui était Bartimée ?", choix: ["Un homme aveugle", "Un roi", "Un pêcheur"], bon: 0 },
    { q: "Que disaient les gens à Bartimée ?", choix: ["Tais-toi !", "Bravo !", "Viens manger !"], bon: 0 },
    { q: "Qu'a demandé Bartimée à Jésus ?", choix: ["De voir", "Un gâteau", "Une maison"], bon: 0 }
  ]
},
{
  id: "merci", titre: "Les dix malades", emoji: "🙏", ref: "Luc 17:11-19", gratuit: false,
  ciel: ["#1E6B52", "#7FD8B4"],
  pages: [
    { scene: "🤕 🤕 🤕", anim: "vent", son: ["SNIF…", "chut"], texte: "Dix hommes avaient une maladie de peau très grave, la lèpre. Ils devaient vivre loin de tout le monde." },
    { scene: "🧔 👥 🗣️", anim: "vent", son: ["JÉSUS !", "boum"], texte: "Quand ils ont vu Jésus, de loin, ils ont crié : « Jésus, maître, aie pitié de nous ! »" },
    { scene: "🚶 🚶 ✨", anim: "eclat", son: ["GUÉRIS !", "magie"], texte: "Jésus leur a dit d'aller se montrer aux prêtres. Et pendant qu'ils marchaient… ils ont été guéris !" },
    { scene: "🏃 🏃 🏃", anim: "vent", son: ["YOUPI !", "pas"], texte: "Neuf d'entre eux ont continué leur chemin, sans revenir." },
    { scene: "🙇 🧔 💛", anim: "coeurs", son: ["MERCI, JÉSUS !", "cloche"], texte: "Un seul est revenu. Il remerciait Dieu à haute voix et s'est jeté aux pieds de Jésus pour lui dire merci. Jésus lui a dit : « Lève-toi, va ; ta foi t'a sauvé. »" }
  ],
  verset: { ref: "1 Thessaloniciens 5:18", texte: "Rendez grâces en toutes choses" },
  famille: "Un seul malade est revenu dire merci. Pour quoi as-tu envie de dire merci aujourd'hui ?",
  quiz: [
    { q: "Combien d'hommes étaient malades ?", choix: ["Dix", "Deux", "Cent"], bon: 0 },
    { q: "Combien sont revenus dire merci ?", choix: ["Un seul", "Tous", "Aucun"], bon: 0 },
    { q: "Qu'a fait l'homme qui est revenu ?", choix: ["Il a dit merci à Jésus", "Il a demandé de l'argent", "Il s'est caché"], bon: 0 }
  ]
},
{
  id: "prodigue", titre: "Le fils qui revient", emoji: "🏠", ref: "Luc 15:11-24", gratuit: false,
  ciel: ["#6B2D5C", "#E58FB8"],
  pages: [
    { scene: "👨 👦 👦", anim: "vent", son: ["AU REVOIR !", "pas"], texte: "Un père avait deux fils. Un jour, le plus jeune a dit : « Donne-moi ma part d'argent, je m'en vais ! »" },
    { scene: "🎉 💰 💸", anim: "fete", son: ["DING DING… PLUS RIEN !", "cloche"], texte: "Très loin, il a dépensé tout son argent en fêtes. Bientôt, il ne lui restait plus rien." },
    { scene: "🐖 🐖 😢", anim: "vent", son: ["GROUIK GROUIK !", "miam"], texte: "Il a dû garder des cochons. Il avait si faim qu'il aurait bien mangé leur nourriture !" },
    { scene: "🚶 🏃 👨", anim: "coeurs", son: ["MON FILS !", "coeur"], texte: "Alors il a décidé de rentrer pour demander pardon. Son père l'a vu de loin, il a couru vers lui et l'a serré dans ses bras !" },
    { scene: "🎉 🍖 🎶", anim: "fete", son: ["HOURRA !", "hourra"], texte: "Le père a fait une grande fête : « Mon fils était perdu, et il est retrouvé ! » Dieu nous aime comme ce papa." }
  ],
  verset: { ref: "Luc 15:20", texte: "son père le vit et fut ému de compassion, il courut se jeter à son cou et le baisa." },
  famille: "Le père a couru serrer son fils dans ses bras. Comment te sens-tu quand on te pardonne ?",
  quiz: [
    { q: "Qu'a fait le fils loin de chez lui ?", choix: ["Il a dépensé tout son argent", "Il a construit une arche", "Il a pêché"], bon: 0 },
    { q: "De quels animaux s'occupait-il ?", choix: ["Des cochons", "Des lions", "Des chameaux"], bon: 0 },
    { q: "Qu'a fait le père en le voyant ?", choix: ["Il a couru le serrer dans ses bras", "Il l'a grondé", "Il a fermé la porte"], bon: 0 }
  ]
},
{
  id: "jericho", titre: "Les murailles de Jéricho", emoji: "🧱", ref: "Josué 6", gratuit: false,
  ciel: ["#B5651D", "#F4C27A"],
  pages: [
    { scene: "🏰 🧱 🚪", anim: "soleil", son: ["", "boum"], texte: "La ville de Jéricho était entourée de grandes murailles. Ses portes étaient fermées : personne ne sortait, et personne n'entrait." },
    { scene: "🧔 👂 ✨", anim: "eclat", son: ["", "magie"], texte: "Dieu a dit à Josué : « Je te donne Jéricho. Faites le tour de la ville une fois par jour, pendant six jours. »" },
    { scene: "🎺 ✨ 🚶 🚶", anim: "vent", son: ["", "trompette"], texte: "Les prêtres marchaient devant l'arche de l'alliance en sonnant de la trompette. Le peuple suivait, sans dire un mot." },
    { scene: "7️⃣ 🔄 🏰", anim: "soleil", son: ["", "pas"], texte: "Le septième jour, ils se sont levés très tôt et ils ont fait sept fois le tour de la ville." },
    { scene: "🎺 🗣️ 🧱 💥", anim: "orage", son: ["", "boum"], texte: "À la septième fois, les trompettes ont sonné et Josué a dit : « Poussez des cris ! » Tout le peuple a crié très fort… et la muraille s'est écroulée !" },
    { scene: "🙌 💛 🏰", anim: "fete", son: ["", "hourra"], texte: "Le peuple avait obéi à Dieu, même si son plan semblait étrange. Et Dieu a tenu sa parole." }
  ],
  verset: { ref: "Hébreux 11:30", texte: "C'est par la foi que les murailles de Jéricho tombèrent, après qu'on en eut fait le tour pendant sept jours." },
  famille: "Le plan de Dieu semblait étrange, mais le peuple a obéi. Que s'est-il passé ?",
  quiz: [
    { q: "Combien de fois ont-ils fait le tour de la ville le septième jour ?", choix: ["Sept fois", "Une fois", "Cent fois"], bon: 0 },
    { q: "De quel instrument jouaient les prêtres ?", choix: ["De la trompette", "Du tambour", "De la guitare"], bon: 0 },
    { q: "Qu'est-il arrivé quand le peuple a crié ?", choix: ["La muraille s'est écroulée", "Il s'est mis à pleuvoir", "Les portes ont disparu"], bon: 0 }
  ]
},
{
  id: "peche", titre: "La pêche extraordinaire", emoji: "🎣", ref: "Luc 5:1-11", gratuit: false,
  ciel: ["#0B7A75", "#7FD8C9"],
  pages: [
    { scene: "👥 🧔 🌊", anim: "vagues", son: ["", "splash"], texte: "Au bord du lac, une grande foule se pressait autour de Jésus pour écouter la parole de Dieu." },
    { scene: "🛶 🧔 🗣️", anim: "vagues", son: ["", "splash"], texte: "Jésus est monté dans la barque de Simon et, depuis la barque, il enseignait la foule." },
    { scene: "🕸️ 😕 🌙", anim: "nuit", son: ["", "chut"], texte: "Ensuite, il a dit à Simon : « Avance en pleine eau, et jetez vos filets. » Simon a répondu : « Maître, nous avons travaillé toute la nuit et nous n'avons rien pris. Mais puisque tu le dis, je vais jeter le filet. »" },
    { scene: "🐟 🐟 🐠 🐟 🕸️", anim: "bulles", son: ["", "splash"], texte: "Et là, tant de poissons ! Le filet se déchirait. Les amis de l'autre barque sont venus aider, et les deux barques étaient si pleines qu'elles s'enfonçaient." },
    { scene: "🙇 🧔 💛", anim: "coeurs", son: ["", "coeur"], texte: "Simon Pierre est tombé aux genoux de Jésus. Jésus lui a dit : « Ne crains point ; désormais tu seras pêcheur d'hommes. »" },
    { scene: "🛶 🚶 🚶 🧔", anim: "soleil", son: ["", "pas"], texte: "Ils ont ramené les barques sur la plage, ils ont tout laissé, et ils ont suivi Jésus." }
  ],
  verset: { ref: "Luc 5:10", texte: "Ne crains point; désormais tu seras pêcheur d'hommes." },
  famille: "Simon était fatigué, mais il a fait confiance à Jésus. Qu'est-ce que ça veut dire, faire confiance ?",
  quiz: [
    { q: "Combien de poissons Simon avait-il pris pendant la nuit ?", choix: ["Aucun", "Cent", "Un seul"], bon: 0 },
    { q: "Qu'est-il arrivé au filet ?", choix: ["Il se déchirait tant il y avait de poissons", "Il s'est envolé dans le ciel avec le vent", "Il est resté vide, sans un seul poisson"], bon: 0 },
    { q: "Qu'ont fait Simon et ses amis à la fin ?", choix: ["Ils ont suivi Jésus", "Ils sont allés dormir", "Ils ont vendu les poissons"], bon: 0 }
  ]
},
{
  id: "marthe", titre: "Marthe et Marie", emoji: "🏡", ref: "Luc 10:38-42", gratuit: false,
  ciel: ["#C2410C", "#FDBA74"],
  pages: [
    { scene: "🚶 🧔 🏡", anim: "soleil", son: ["", "toc"], texte: "Jésus était en chemin avec ses disciples. Dans un village, une femme nommée Marthe l'a reçu dans sa maison." },
    { scene: "👩 🧔 👂", anim: "coeurs", son: ["", "harpe"], texte: "Marthe avait une sœur, Marie. Marie s'est assise aux pieds de Jésus et elle écoutait sa parole." },
    { scene: "👩‍🍳 🍲 🧺 😓", anim: "feu", son: ["", "toc"], texte: "Marthe, elle, courait partout pour tout préparer. Elle a dit : « Seigneur, ma sœur me laisse servir toute seule. Dis-lui donc de m'aider ! »" },
    { scene: "🧔 💬 👩", anim: "eclat", son: ["", "cloche"], texte: "Jésus lui a répondu doucement : « Marthe, Marthe, tu t'inquiètes et tu t'agites pour beaucoup de choses. »" },
    { scene: "👩 👂 💛", anim: "coeurs", son: ["", "coeur"], texte: "« Une seule chose est nécessaire. Marie a choisi la bonne part. » Prendre du temps pour écouter Jésus, c'est précieux !" }
  ],
  verset: { ref: "Luc 10:42", texte: "Une seule chose est nécessaire. Marie a choisi la bonne part, qui ne lui sera point ôtée." },
  famille: "Marthe était très occupée, Marie écoutait Jésus. Quand peut-on prendre un moment calme avec Dieu ?",
  quiz: [
    { q: "Que faisait Marie ?", choix: ["Elle écoutait Jésus", "Elle faisait la cuisine", "Elle dormait"], bon: 0 },
    { q: "Que faisait Marthe ?", choix: ["Elle préparait tout", "Elle chantait", "Elle jouait dehors"], bon: 0 },
    { q: "Qui a choisi la bonne part ?", choix: ["Marie", "Marthe", "Les disciples"], bon: 0 }
  ]
},
{
  id: "babel", titre: "La tour de Babel", emoji: "🗣️", ref: "Genèse 11:1-9", gratuit: false,
  ciel: ["#7C3AED", "#C4B5FD"],
  pages: [
    { scene: "👥 🗣️ 🌍", anim: "soleil", son: ["", "pas"], texte: "Il y a très longtemps, tous les hommes parlaient la même langue. Ils se comprenaient tous." },
    { scene: "🧱 🔥 🧑", anim: "feu", son: ["", "toc"], texte: "Ils se sont dit : « Allons ! Faisons des briques et cuisons-les au feu. »" },
    { scene: "🧱 ☁️ 😤", anim: "vent", son: ["", "toc"], texte: "« Bâtissons une ville et une tour qui touche le ciel. Faisons-nous un nom ! » Ils voulaient être grands et importants, sans Dieu." },
    { scene: "✨ 👀 🧱", anim: "eclat", son: ["", "magie"], texte: "L'Éternel est descendu pour voir la ville et la tour que les hommes bâtissaient." },
    { scene: "🗣️ ❓ 🤷", anim: "bulles", son: ["", "cloche"], texte: "Alors Dieu a mélangé leurs langues. Plus personne ne comprenait son voisin ! « Quoi ? » « Hein ? » Impossible de continuer à construire." },
    { scene: "🚶 🌍 🚶", anim: "soleil", son: ["", "pas"], texte: "Ils ont arrêté de bâtir la ville et ils sont partis sur toute la terre. Cet endroit s'appelle Babel. Dieu n'aime pas l'orgueil : il veut qu'on reste près de lui." }
  ],
  verset: { ref: "Psaume 127:1", texte: "Si l'Éternel ne bâtit la maison, Ceux qui la bâtissent travaillent en vain" },
  famille: "Les hommes voulaient être plus grands que Dieu. Pourquoi c'est mieux de ne pas se croire plus grand que les autres ?",
  quiz: [
    { q: "Que voulaient construire les hommes ?", choix: ["Une tour jusqu'au ciel", "Un grand bateau", "Un pont"], bon: 0 },
    { q: "Qu'a fait Dieu ?", choix: ["Il a mélangé leurs langues", "Il a fait tomber la pluie", "Il leur a donné des briques"], bon: 0 },
    { q: "Comment s'appelle cet endroit ?", choix: ["Babel", "Bethléem", "Jéricho"], bon: 0 }
  ]
},
{
  id: "jacob", titre: "Jacob et l'échelle", emoji: "🪜", ref: "Genèse 28:10-22", gratuit: false,
  ciel: ["#1E3A8A", "#818CF8"],
  pages: [
    { scene: "🚶 🏜️ 🌅", anim: "soleil", son: ["", "pas"], texte: "Jacob, le petit-fils d'Abraham, était parti de chez lui pour un très long voyage." },
    { scene: "🌙 🪨 😴", anim: "nuit", son: ["", "zzz"], texte: "Quand le soleil s'est couché, il a pris une pierre pour oreiller et il s'est endormi dehors." },
    { scene: "🪜 👼 ✨", anim: "etoiles", son: ["", "harpe"], texte: "Il a fait un rêve : une échelle allait de la terre jusqu'au ciel. Les anges de Dieu montaient et descendaient." },
    { scene: "✨ 🗣️ 💛", anim: "eclat", son: ["", "magie"], texte: "L'Éternel était au-dessus et lui a dit : « Je suis avec toi, je te garderai partout où tu iras, et je te ramènerai dans ce pays. »" },
    { scene: "😲 🌅 🙏", anim: "soleil", son: ["", "cloche"], texte: "Jacob s'est réveillé : « L'Éternel est en ce lieu, et moi, je ne le savais pas ! »" },
    { scene: "🪨 🫒 🏠", anim: "coeurs", son: ["", "harpe"], texte: "Au matin, il a dressé la pierre comme un monument et il a appelé ce lieu Béthel : la maison de Dieu." }
  ],
  verset: { ref: "Genèse 28:15", texte: "Voici, je suis avec toi, je te garderai partout où tu iras" },
  famille: "Dieu a promis à Jacob d'être avec lui partout. Où aimerais-tu que Dieu soit avec toi ?",
  quiz: [
    { q: "Qu'a utilisé Jacob comme oreiller ?", choix: ["Une pierre", "Un coussin", "Son sac"], bon: 0 },
    { q: "Qu'a-t-il vu dans son rêve ?", choix: ["Une échelle jusqu'au ciel", "Un grand bateau", "Une tour"], bon: 0 },
    { q: "Qu'a promis Dieu à Jacob ?", choix: ["D'être avec lui partout", "De lui donner un chameau", "De le rendre roi"], bon: 0 }
  ]
},
{
  id: "pentecote", titre: "Le jour de la Pentecôte", emoji: "🔥", ref: "Actes 1:8 et 2:1-41", gratuit: false,
  ciel: ["#B91C1C", "#FCA5A5"],
  pages: [
    { scene: "🧔 ☁️ 👥", anim: "eclat", son: ["", "magie"], texte: "Avant de remonter au ciel, Jésus avait promis à ses amis : « Vous recevrez une puissance, le Saint-Esprit viendra sur vous. »" },
    { scene: "🏠 👥 🙏", anim: "soleil", son: ["", "chut"], texte: "Le jour de la Pentecôte, ils étaient tous ensemble dans la même maison, à Jérusalem." },
    { scene: "💨 🌪️ 🏠", anim: "vent", son: ["", "vent"], texte: "Tout à coup, un bruit est venu du ciel, comme un vent très fort, et il a rempli toute la maison !" },
    { scene: "🔥 🔥 👥 ✨", anim: "feu", son: ["", "feu"], texte: "De petites flammes, comme des langues de feu, se sont posées sur chacun d'eux. Ils ont tous été remplis du Saint-Esprit." },
    { scene: "🗣️ 🌍 😲", anim: "eclat", son: ["", "cloche"], texte: "Ils se sont mis à parler d'autres langues ! Des gens venus de pays lointains les entendaient parler de Dieu dans leur propre langue." },
    { scene: "🧔 🗣️ 👥👥👥", anim: "fete", son: ["", "hourra"], texte: "Pierre a parlé de Jésus à la foule. Ce jour-là, environ trois mille personnes ont cru et ont été baptisées. L'Église était née !" }
  ],
  verset: { ref: "Actes 1:8", texte: "Mais vous recevrez une puissance, le Saint-Esprit survenant sur vous, et vous serez mes témoins" },
  famille: "Le Saint-Esprit a donné du courage aux disciples pour parler de Jésus. À qui aimerais-tu parler de Jésus ?",
  quiz: [
    { q: "Quel bruit ont-ils entendu ?", choix: ["Comme un vent très fort", "Le tonnerre", "Des trompettes"], bon: 0 },
    { q: "Qu'est-ce qui s'est posé sur chacun d'eux ?", choix: ["Des flammes, comme des langues de feu", "Des colombes blanches qui chantaient", "Des étoiles qui tombaient du ciel"], bon: 0 },
    { q: "Qui a parlé de Jésus à la foule ?", choix: ["Pierre", "Moïse", "David"], bon: 0 }
  ]
},
{
  id: "prison", titre: "Paul et Silas en prison", emoji: "⛓️", ref: "Actes 16:22-34", gratuit: false,
  ciel: ["#334155", "#94A3B8"],
  pages: [
    { scene: "🧔 🧔 ⛓️", anim: "nuit", son: ["", "boum"], texte: "Paul et Silas parlaient de Jésus. Mais des gens se sont fâchés : on les a battus et jetés en prison, les pieds attachés." },
    { scene: "🌙 🎶 🙏", anim: "etoiles", son: ["", "harpe"], texte: "Vers le milieu de la nuit, Paul et Silas priaient et chantaient les louanges de Dieu. Les autres prisonniers les écoutaient." },
    { scene: "💥 🏚️ 🔓", anim: "orage", son: ["", "boum"], texte: "Tout à coup, un grand tremblement de terre ! Toutes les portes de la prison se sont ouvertes et les chaînes sont tombées." },
    { scene: "😱 🗡️ 🧔", anim: "nuit", son: ["", "pas"], texte: "Le gardien s'est réveillé. Il croyait que tout le monde s'était enfui et il allait se faire du mal. Paul a crié : « Ne te fais point de mal, nous sommes tous ici ! »" },
    { scene: "🙇 ❓ 🧔", anim: "eclat", son: ["", "cloche"], texte: "Le gardien, tout tremblant, a demandé : « Que faut-il que je fasse pour être sauvé ? » Ils ont répondu : « Crois au Seigneur Jésus, et tu seras sauvé, toi et ta famille. »" },
    { scene: "🏠 🍲 🎉", anim: "fete", son: ["", "hourra"], texte: "Le gardien a soigné leurs blessures, il a été baptisé avec toute sa famille, et il leur a servi à manger. Quelle joie dans sa maison !" }
  ],
  verset: { ref: "Actes 16:31", texte: "Crois au Seigneur Jésus, et tu seras sauvé, toi et ta famille." },
  famille: "Paul et Silas chantaient même en prison ! Quelle chanson aimes-tu chanter pour Dieu ?",
  quiz: [
    { q: "Que faisaient Paul et Silas au milieu de la nuit ?", choix: ["Ils priaient et chantaient", "Ils dormaient profondément", "Ils pleuraient très fort"], bon: 0 },
    { q: "Qu'est-il arrivé à la prison ?", choix: ["Un tremblement de terre a ouvert les portes", "Un gardien a perdu toutes ses clés", "Elle s'est envolée comme un oiseau"], bon: 0 },
    { q: "Paul et Silas se sont-ils enfuis ?", choix: ["Non, ils sont restés", "Oui, très vite", "Ils se sont cachés"], bon: 0 }
  ]
},
{
  id: "fournaise", titre: "Trois amis dans la fournaise", emoji: "🔥", ref: "Daniel 3", gratuit: false,
  ciel: ["#9A3412", "#FDBA74"],
  pages: [
    { scene: "👑 ✨ 🙇", anim: "soleil", son: ["", "trompette"], texte: "Le roi Nebucadnetsar avait fait une immense statue en or. Il a ordonné : « Quand la musique jouera, tout le monde se prosternera devant la statue ! »" },
    { scene: "🎺 🙇🙇 🧍🧍🧍", anim: "vent", son: ["", "trompette"], texte: "La musique a joué et tout le monde s'est prosterné… sauf trois amis : Schadrac, Méschac et Abed-Nego. Ils n'adoraient que Dieu." },
    { scene: "👑 😡 🔥", anim: "feu", son: ["", "feu"], texte: "Le roi était furieux : « Si vous n'obéissez pas, vous serez jetés dans la fournaise ardente ! »" },
    { scene: "🧍🧍🧍 💪 🙏", anim: "eclat", son: ["", "cloche"], texte: "Les trois amis ont répondu : « Notre Dieu peut nous délivrer. Et même s'il ne le fait pas, nous n'adorerons pas ta statue. » Ils faisaient confiance à Dieu quoi qu'il arrive." },
    { scene: "🔥 🧍🧍🧍🧍 🔥", anim: "feu", son: ["", "feu"], texte: "On les a jetés dans le feu. Mais le roi a regardé et s'est écrié : « Je vois quatre hommes qui marchent au milieu du feu, sans liens et sans aucun mal ! »" },
    { scene: "🧍🧍🧍 ✨ 👑", anim: "fete", son: ["", "hourra"], texte: "Ils sont sortis : pas un cheveu brûlé, pas même l'odeur du feu ! Le roi a dit : « Béni soit leur Dieu, qui a envoyé son ange pour délivrer ceux qui ont eu confiance en lui. »" }
  ],
  verset: { ref: "Daniel 3:17", texte: "Voici, notre Dieu que nous servons peut nous délivrer de la fournaise ardente" },
  famille: "Les trois amis ont dit : « Et même s'il ne le fait pas… ». Qu'est-ce que ça veut dire, faire confiance à Dieu quoi qu'il arrive ?",
  quiz: [
    { q: "Qu'avait fait construire le roi ?", choix: ["Une statue en or", "Un grand bateau", "Une tour"], bon: 0 },
    { q: "Combien d'hommes le roi a-t-il vus dans le feu ?", choix: ["Quatre", "Trois", "Deux"], bon: 0 },
    { q: "Qu'est-il arrivé aux trois amis ?", choix: ["Ils sont sortis sans aucun mal", "Ils se sont enfuis", "Ils ont adoré la statue"], bon: 0 }
  ]
},
{
  id: "temple", titre: "Jésus à 12 ans au Temple", emoji: "🕍", ref: "Luc 2:41-52", gratuit: false,
  ciel: ["#0369A1", "#7DD3FC"],
  pages: [
    { scene: "👨 👩 👦 🚶", anim: "soleil", son: ["", "pas"], texte: "Chaque année, Marie et Joseph allaient à Jérusalem pour la fête de la Pâque. Cette année-là, Jésus avait douze ans." },
    { scene: "🐪 🚶🚶 🌅", anim: "soleil", son: ["", "pas"], texte: "Sur le chemin du retour, Marie et Joseph pensaient que Jésus marchait avec les autres voyageurs. Mais il était resté à Jérusalem !" },
    { scene: "😟 👀 🏘️", anim: "vent", son: ["", "pas"], texte: "Ils ne l'ont pas trouvé. Alors ils sont retournés à Jérusalem pour le chercher, très inquiets." },
    { scene: "🕍 👦 👴👴", anim: "eclat", son: ["", "harpe"], texte: "Au bout de trois jours, ils l'ont trouvé dans le Temple, assis au milieu des maîtres. Il les écoutait et leur posait des questions. Tout le monde était étonné de ses réponses !" },
    { scene: "👩 💬 👦", anim: "coeurs", son: ["", "cloche"], texte: "Marie lui a dit : « Mon enfant, nous te cherchions, nous étions très inquiets ! » Jésus a répondu : « Ne saviez-vous pas qu'il faut que je m'occupe des affaires de mon Père ? »" },
    { scene: "🏡 👨 👩 👦", anim: "coeurs", son: ["", "coeur"], texte: "Puis il est rentré à Nazareth avec eux, et il leur obéissait. Et Jésus grandissait en sagesse et en taille." }
  ],
  verset: { ref: "Luc 2:52", texte: "Et Jésus croissait en sagesse, en stature, et en grâce, devant Dieu et devant les hommes." },
  famille: "Jésus aimait poser des questions sur Dieu. Et toi, quelle question aimerais-tu poser sur Dieu ?",
  quiz: [
    { q: "Quel âge avait Jésus ?", choix: ["Douze ans", "Trois ans", "Trente ans"], bon: 0 },
    { q: "Où Marie et Joseph l'ont-ils trouvé ?", choix: ["Dans le Temple", "Au marché", "Au bord du lac"], bon: 0 },
    { q: "Que faisait Jésus avec les maîtres ?", choix: ["Il les écoutait et posait des questions", "Il dormait dans un coin du Temple", "Il jouait au ballon dans la cour"], bon: 0 }
  ]
},
{
  id: "naaman", titre: "Naaman et la petite servante", emoji: "🌊", ref: "2 Rois 5:1-15", gratuit: false,
  ciel: ["#0F766E", "#99F6E4"],
  pages: [
    { scene: "⚔️ 💪 😔", anim: "soleil", son: ["", "trompette"], texte: "Naaman était le chef de l'armée du roi de Syrie. Un homme fort et courageux… mais il avait une maladie de peau très grave : la lèpre." },
    { scene: "👧 💬 👩", anim: "coeurs", son: ["", "harpe"], texte: "Chez lui, une petite fille venue d'Israël servait sa femme. Elle a dit : « Si seulement mon maître allait voir le prophète de Samarie, il le guérirait ! »" },
    { scene: "🐎 🐎 🏠", anim: "vent", son: ["", "pas"], texte: "Naaman est parti avec ses chevaux et son char jusqu'à la maison du prophète Élisée." },
    { scene: "📜 🌊 7️⃣", anim: "vagues", son: ["", "splash"], texte: "Élisée lui a fait dire : « Va, et lave-toi sept fois dans le Jourdain, et tu seras guéri. » Naaman s'est fâché : « C'est tout ? Il y a de plus belles rivières chez moi ! »" },
    { scene: "🧑‍🤝‍🧑 💬 ⚔️", anim: "eclat", son: ["", "cloche"], texte: "Ses serviteurs lui ont dit : « Si le prophète t'avait demandé quelque chose de difficile, tu l'aurais fait. Alors fais ce qu'il t'a dit ! »" },
    { scene: "🌊 💦 ✨ 😃", anim: "vagues", son: ["", "splash"], texte: "Naaman s'est plongé sept fois dans le Jourdain… et sa peau est devenue douce comme celle d'un petit enfant ! Il était guéri." },
    { scene: "🙏 💛 ✨", anim: "fete", son: ["", "hourra"], texte: "Naaman est revenu voir Élisée et a dit : « Maintenant je sais : il n'y a pas d'autre Dieu sur toute la terre que le Dieu d'Israël ! » Et tout avait commencé grâce à une petite fille !" }
  ],
  verset: { ref: "2 Rois 5:15", texte: "je reconnais qu'il n'y a point de Dieu sur toute la terre, si ce n'est en Israël." },
  famille: "Une petite fille a parlé de Dieu à son maître. Même petit, on peut aider les autres ! À qui pourrais-tu parler de Dieu ?",
  quiz: [
    { q: "Qui a parlé du prophète à la femme de Naaman ?", choix: ["Une petite fille", "Le roi", "Un soldat"], bon: 0 },
    { q: "Combien de fois Naaman devait-il se laver dans le Jourdain ?", choix: ["Sept fois", "Une fois", "Cent fois"], bon: 0 },
    { q: "Qu'est-il arrivé à sa peau ?", choix: ["Elle est devenue douce comme celle d'un enfant", "Elle est devenue toute bleue comme la mer", "Rien du tout, elle est restée malade"], bon: 0 }
  ]
},
{
  id: "veuve", titre: "Les deux petites pièces", emoji: "🪙", ref: "Marc 12:41-44", gratuit: false,
  ciel: ["#A16207", "#FDE68A"],
  pages: [
    { scene: "🕍 🧔 👀", anim: "soleil", son: ["", "pas"], texte: "Un jour, au Temple, Jésus s'est assis près du tronc où l'on mettait les offrandes, et il regardait." },
    { scene: "🧔 💰💰 🧔", anim: "eclat", son: ["", "cloche"], texte: "Beaucoup de gens riches passaient et mettaient beaucoup d'argent." },
    { scene: "👵 🪙🪙", anim: "coeurs", son: ["", "harpe"], texte: "Puis une pauvre veuve est arrivée. Elle a mis seulement deux toutes petites pièces." },
    { scene: "🧔 💬 👥", anim: "eclat", son: ["", "magie"], texte: "Jésus a appelé ses disciples : « Cette pauvre veuve a donné plus que tous les autres ! »" },
    { scene: "👵 💛 ✨", anim: "coeurs", son: ["", "coeur"], texte: "« Les autres ont donné ce qu'ils avaient en trop. Elle, elle a donné tout ce qu'elle avait pour vivre. » Pour Dieu, ce qui compte, c'est le cœur avec lequel on donne." }
  ],
  verset: { ref: "Marc 12:43", texte: "cette pauvre veuve a donné plus qu'aucun de ceux qui ont mis dans le tronc" },
  famille: "Pour Jésus, ce n'est pas la taille du cadeau qui compte, mais le cœur. Qu'est-ce que tu pourrais donner avec tout ton cœur ?",
  quiz: [
    { q: "Combien de pièces la veuve a-t-elle données ?", choix: ["Deux petites pièces", "Un gros sac d'or", "Dix pièces"], bon: 0 },
    { q: "Qui, d'après Jésus, a donné le plus ?", choix: ["La pauvre veuve", "Les gens riches", "Les disciples"], bon: 0 },
    { q: "Qu'est-ce qui compte pour Dieu ?", choix: ["Le cœur avec lequel on donne", "Donner beaucoup d'argent", "Être riche"], bon: 0 }
  ]
},
{
  id: "nehemie", titre: "Néhémie rebâtit la muraille", emoji: "🔨", ref: "Néhémie 1, 2, 4, 6 et 8", gratuit: false,
  ciel: ["#92400E", "#FCD34D"],
  pages: [
    { scene: "🏰 💥 😢", anim: "vent", son: ["", "vent"], texte: "Néhémie travaillait au palais d'un grand roi, loin de chez lui. Un jour, il a appris que les murailles de Jérusalem étaient en ruines et ses portes brûlées." },
    { scene: "🧔 😢 🙏", anim: "nuit", son: ["", "chut"], texte: "Néhémie a pleuré. Pendant plusieurs jours, il a jeûné et il a prié le Dieu des cieux." },
    { scene: "👑 ❓ 🧔", anim: "eclat", son: ["", "cloche"], texte: "Le roi lui a demandé : « Que demandes-tu ? » Néhémie a prié Dieu dans son cœur, puis il a répondu : « Envoie-moi là-bas, pour que je rebâtisse la ville. » Et le roi a dit oui !" },
    { scene: "🧱 🧑🧑🧑 💪", anim: "soleil", son: ["", "toc"], texte: "À Jérusalem, Néhémie a dit au peuple : « Venez, rebâtissons la muraille ! » Ils ont répondu : « Levons-nous, et bâtissons ! » Chacun a pris sa part du travail." },
    { scene: "😠 🧔 🛡️", anim: "orage", son: ["", "tonnerre"], texte: "Des ennemis se moquaient d'eux et voulaient les arrêter. Néhémie a dit : « Ne les craignez pas ! Souvenez-vous du Seigneur. » Et ils ont continué à bâtir." },
    { scene: "🏰 ✅ 5️⃣2️⃣", anim: "fete", son: ["", "hourra"], texte: "La muraille a été finie en cinquante-deux jours seulement ! Même les ennemis ont compris que c'était grâce à Dieu. Quelle grande fête de joie !" }
  ],
  verset: { ref: "Néhémie 8:10", texte: "ne vous affligez pas, car la joie de l'Éternel sera votre force." },
  famille: "Néhémie a prié avant de parler au roi. Avant quoi pourrais-tu faire une petite prière, toi aussi ?",
  quiz: [
    { q: "Qu'est-ce qui était en ruines à Jérusalem ?", choix: ["Les murailles", "Le palais du roi", "Le grand bateau"], bon: 0 },
    { q: "Qu'a fait Néhémie avant de répondre au roi ?", choix: ["Il a prié Dieu", "Il s'est caché", "Il a chanté"], bon: 0 },
    { q: "En combien de jours la muraille a-t-elle été finie ?", choix: ["Cinquante-deux jours", "Un seul petit jour", "Plus de cent ans"], bon: 0 }
  ]
},
{
  id: "josias", titre: "Josias, le roi de 8 ans", emoji: "📜", ref: "2 Rois 22 et 23", gratuit: false,
  ciel: ["#6D28D9", "#DDD6FE"],
  pages: [
    { scene: "👦 👑 8️⃣", anim: "eclat", son: ["", "trompette"], texte: "Josias avait seulement huit ans quand il est devenu roi, à Jérusalem ! Et il faisait ce qui est droit aux yeux de l'Éternel." },
    { scene: "🏛️ 🔨 🧑", anim: "soleil", son: ["", "toc"], texte: "Quand il a grandi, le roi Josias a fait réparer la maison de l'Éternel, le Temple, qui était abîmé." },
    { scene: "👴 📜 ✨", anim: "eclat", son: ["", "magie"], texte: "Pendant les travaux, le prêtre Hilkija a fait une découverte : « J'ai trouvé le livre de la loi dans la maison de l'Éternel ! » C'était la Parole de Dieu, oubliée depuis longtemps." },
    { scene: "📜 👂 👑 😢", anim: "nuit", son: ["", "chut"], texte: "On a lu le livre au roi. En entendant les paroles de Dieu, Josias a été très touché : son peuple n'obéissait plus à Dieu depuis longtemps. Il a pleuré devant l'Éternel." },
    { scene: "👑 📜 👥👥👥", anim: "coeurs", son: ["", "cloche"], texte: "Alors Josias a réuni tout le peuple, du plus petit jusqu'au plus grand, et il a lu à voix haute toutes les paroles du livre." },
    { scene: "🙌 💛 📜", anim: "fete", son: ["", "harpe"], texte: "Le roi a promis de suivre l'Éternel de tout son cœur, et tout le peuple a fait la même promesse. La Parole de Dieu avait été retrouvée !" }
  ],
  verset: { ref: "Psaume 119:105", texte: "Ta parole est une lampe à mes pieds, Et une lumière sur mon sentier." },
  famille: "Le livre de Dieu avait été oublié, puis retrouvé. Où est ta Bible à la maison ? Quand pourrais-tu la lire avec papa ou maman ?",
  quiz: [
    { q: "Quel âge avait Josias quand il est devenu roi ?", choix: ["Huit ans", "Trente ans", "Deux ans"], bon: 0 },
    { q: "Qu'a-t-on trouvé dans le Temple ?", choix: ["Le livre de la loi", "Un trésor en or", "Une couronne"], bon: 0 },
    { q: "Qu'a fait Josias avec le livre ?", choix: ["Il l'a lu à tout le peuple", "Il l'a caché sous son lit", "Il l'a vendu au marché"], bon: 0 }
  ]
},
{
  id: "ethiopien", titre: "Philippe et le voyageur d'Éthiopie", emoji: "🐎", ref: "Actes 8:26-39", gratuit: false,
  ciel: ["#B45309", "#FDE68A"],
  pages: [
    { scene: "😇 🗣️ 🚶", anim: "eclat", son: ["", "magie"], texte: "Un ange du Seigneur a dit à Philippe : « Lève-toi, et va sur le chemin qui descend de Jérusalem à Gaza, dans le désert. » Philippe s'est levé, et il est parti." },
    { scene: "🏜️ 🐎 🐴 📜", anim: "soleil", son: ["", "pas"], texte: "Sur ce chemin, un grand ministre de la reine d'Éthiopie rentrait chez lui. Assis sur son char, il lisait un livre du prophète Ésaïe." },
    { scene: "🏃 🐎 ❓", anim: "vent", son: ["", "pas"], texte: "L'Esprit a dit à Philippe : « Approche-toi de ce char. » Philippe a couru et lui a demandé : « Comprends-tu ce que tu lis ? »" },
    { scene: "🤷 📜 🤝", anim: "coeurs", son: ["", "pop"], texte: "« Comment comprendre, si personne ne m'explique ? » a répondu le voyageur. Et il a invité Philippe à monter s'asseoir à côté de lui." },
    { scene: "📜 🐑 ✝️", anim: "eclat", son: ["", "harpe"], texte: "Le livre parlait d'un agneau qui ne se défend pas. Alors Philippe lui a annoncé la bonne nouvelle de Jésus." },
    { scene: "💧 🙌 😊", anim: "bulles", son: ["", "splash"], texte: "Plus loin, ils ont vu de l'eau. « Voici de l'eau ! » a dit le voyageur. Il a fait arrêter le char, et Philippe l'a baptisé." },
    { scene: "🐎 😄 🌅", anim: "fete", son: ["", "hourra"], texte: "Puis Philippe a disparu, emmené par l'Esprit du Seigneur. Et le voyageur a continué sa route, tout joyeux !" }
  ],
  verset: { ref: "Actes 8:35", texte: "Alors Philippe, ouvrant la bouche et commençant par ce passage, lui annonça la bonne nouvelle de Jésus." },
  famille: "Le voyageur ne comprenait pas tout seul, et Philippe l'a aidé. Qui t'aide à comprendre la Bible ? Toi, à qui pourrais-tu raconter une histoire de Jésus ?",
  quiz: [
    { q: "Que lisait le voyageur sur son char ?", choix: ["Un livre du prophète Ésaïe", "Une carte du désert", "Une lettre de la reine"], bon: 0 },
    { q: "Qu'a demandé Philippe au voyageur ?", choix: ["« Comprends-tu ce que tu lis ? »", "« Où vas-tu sur ce chemin ? »", "« As-tu faim et soif ? »"], bon: 0 },
    { q: "Comment était le voyageur à la fin ?", choix: ["Tout joyeux", "Fâché", "Perdu"], bon: 0 }
  ]
},
{
  id: "emmaus", titre: "Sur le chemin d'Emmaüs", emoji: "🍞", ref: "Luc 24:13-35", gratuit: false,
  ciel: ["#9A3412", "#FED7AA"],
  pages: [
    { scene: "🚶 🚶 😔 🌄", anim: "nuit", son: ["", "pas"], texte: "Le troisième jour après la mort de Jésus, deux de ses disciples marchaient vers un village nommé Emmaüs. Ils étaient tout tristes." },
    { scene: "🚶 🚶 🚶 ❓", anim: "vent", son: ["", "pas"], texte: "Jésus s'est approché et a marché avec eux. Mais ils ne le reconnaissaient pas ! « De quoi parlez-vous ? » leur a-t-il demandé." },
    { scene: "😢 ✝️ 👩‍👩‍👧 😇", anim: "nuit", son: ["", "chut"], texte: "L'un d'eux, Cléopas, a raconté : « Jésus est mort. Et ce matin, des femmes sont allées au tombeau : des anges leur ont dit qu'il est vivant ! »" },
    { scene: "📜 🚶 🔥", anim: "eclat", son: ["", "harpe"], texte: "Alors, en chemin, Jésus leur a expliqué tout ce que les Écritures disaient de lui, en commençant par Moïse et tous les prophètes." },
    { scene: "🏠 🌄 🙏", anim: "soleil", son: ["", "toc"], texte: "Le soir arrivait. « Reste avec nous ! » lui ont-ils dit. Et Jésus est entré dans la maison pour rester avec eux." },
    { scene: "🍞 🙏 👀 ✨", anim: "eclat", son: ["", "magie"], texte: "À table, Jésus a pris le pain, il a remercié Dieu, il l'a rompu et le leur a donné. Alors leurs yeux se sont ouverts : c'était Jésus ! Puis il a disparu." },
    { scene: "🏃 🏃 🌙 🎉", anim: "fete", son: ["", "hourra"], texte: "Tout de suite, ils ont couru jusqu'à Jérusalem. Les autres disciples leur ont dit : « Le Seigneur est réellement ressuscité ! »" }
  ],
  verset: { ref: "Luc 24:34", texte: "Le Seigneur est réellement ressuscité" },
  famille: "Les disciples ne savaient pas que Jésus marchait à côté d'eux. Jésus est vivant : à quel moment de ta journée aimerais-tu lui parler ?",
  quiz: [
    { q: "Comment étaient les deux disciples au début ?", choix: ["Tout tristes", "Très contents", "Fatigués de courir"], bon: 0 },
    { q: "Quand ont-ils reconnu Jésus ?", choix: ["Quand il a rompu le pain", "Quand il a chanté", "Quand il a crié leur nom"], bon: 0 },
    { q: "Qu'ont-ils fait ensuite ?", choix: ["Ils ont couru à Jérusalem", "Ils sont allés dormir", "Ils sont partis en bateau"], bon: 0 }
  ]
},
{
  id: "toit", titre: "Quatre amis et un toit", emoji: "🏠", ref: "Marc 2:1-12", gratuit: false,
  ciel: ["#0E7490", "#A5F3FC"],
  pages: [
    { scene: "🏠 👥👥👥👥", anim: "soleil", son: ["", "pas"], texte: "Jésus était dans une maison, à Capernaüm. Il y avait tellement de monde que plus personne ne pouvait entrer, même pas devant la porte !" },
    { scene: "🧑‍🤝‍🧑 🛏️ 🧑‍🤝‍🧑", anim: "vent", son: ["", "pas"], texte: "Quatre hommes sont arrivés. Ils portaient un ami couché sur un lit : il était paralysé, il ne pouvait pas marcher." },
    { scene: "😟 🚪 👥👥👥", anim: "nuit", son: ["", "chut"], texte: "Mais impossible d'approcher de Jésus, à cause de la foule ! Les quatre amis n'ont pas abandonné : ils avaient une idée." },
    { scene: "🪜 🏠 🔨 🕳️", anim: "eclat", son: ["", "toc"], texte: "Ils sont montés sur le toit de la maison, ils ont fait une ouverture… et ils ont descendu leur ami sur son lit, juste devant Jésus !" },
    { scene: "😊 💛 🛏️", anim: "coeurs", son: ["", "harpe"], texte: "Jésus, voyant leur foi, a dit au paralysé : « Mon enfant, tes péchés sont pardonnés. »" },
    { scene: "🗣️ 🛏️ ➡️ 🚶", anim: "eclat", son: ["", "magie"], texte: "Puis Jésus a ajouté : « Lève-toi, prends ton lit, et va dans ta maison. » À l'instant, l'homme s'est levé et il a pris son lit !" },
    { scene: "🚶 🛏️ 🎉 🙌", anim: "fete", son: ["", "hourra"], texte: "Il est sorti devant tout le monde. Les gens étaient étonnés et ils louaient Dieu : « Nous n'avons jamais rien vu de pareil ! »" }
  ],
  verset: { ref: "Marc 2:5", texte: "Jésus, voyant leur foi, dit au paralytique: Mon enfant, tes péchés sont pardonnés." },
  famille: "Les quatre amis ont tout fait pour amener leur ami à Jésus. Comment peux-tu aider un ami ? Pour qui aimerais-tu prier ce soir ?",
  quiz: [
    { q: "Combien d'amis portaient le lit ?", choix: ["Quatre", "Deux", "Dix"], bon: 0 },
    { q: "Par où sont-ils passés pour arriver jusqu'à Jésus ?", choix: ["Par le toit", "Par la fenêtre", "Par la cave"], bon: 0 },
    { q: "Qu'a fait l'homme à la fin ?", choix: ["Il s'est levé et a pris son lit", "Il s'est endormi", "Il est resté couché"], bon: 0 }
  ]
},
{
  id: "magdala", titre: "Marie au jardin du tombeau", emoji: "🌷", ref: "Jean 20:1-18", gratuit: false,
  ciel: ["#BE185D", "#FBCFE8"],
  pages: [
    { scene: "🌄 🚶‍♀️ 🪨", anim: "nuit", son: ["", "pas"], texte: "Le premier jour de la semaine, très tôt le matin, quand il faisait encore sombre, Marie de Magdala est allée au tombeau de Jésus. La pierre avait été enlevée !" },
    { scene: "🏃‍♀️ 🏃 🏃", anim: "vent", son: ["", "pas"], texte: "Elle a couru prévenir Pierre et un autre disciple. Ils sont venus en courant, ils ont vu le tombeau vide, puis ils sont rentrés chez eux." },
    { scene: "🚶‍♀️ 😢 🪨", anim: "nuit", son: ["", "chut"], texte: "Marie est restée dehors, près du tombeau, et elle pleurait. Elle s'est penchée pour regarder à l'intérieur." },
    { scene: "😇 🤍 😇", anim: "eclat", son: ["", "magie"], texte: "Elle a vu deux anges vêtus de blanc. « Pourquoi pleures-tu ? » lui ont-ils demandé. Elle a répondu : « On a enlevé mon Seigneur, et je ne sais pas où on l'a mis. »" },
    { scene: "🌷 🧍 🚶‍♀️", anim: "soleil", son: ["", "harpe"], texte: "Elle s'est retournée et elle a vu Jésus, debout. Mais elle ne savait pas que c'était lui : elle pensait que c'était le jardinier !" },
    { scene: "🗣️ 💛 😮", anim: "coeurs", son: ["", "cloche"], texte: "Alors Jésus lui a dit : « Marie ! » Elle a reconnu sa voix tout de suite et s'est écriée : « Rabbouni ! », ce qui veut dire « Maître ! »" },
    { scene: "🏃‍♀️ 🗣️ 🎉", anim: "fete", son: ["", "hourra"], texte: "Marie a couru annoncer la grande nouvelle aux disciples : « J'ai vu le Seigneur ! »" }
  ],
  verset: { ref: "Jean 20:16", texte: "Jésus lui dit: Marie! Elle se retourna, et lui dit en hébreu: Rabbouni! C'est-à-dire, Maître!" },
  famille: "Marie a reconnu Jésus quand il l'a appelée par son prénom. Jésus connaît ton prénom à toi aussi ! Qu'aimerais-tu lui dire ?",
  quiz: [
    { q: "Qui Marie croyait-elle voir dans le jardin ?", choix: ["Le jardinier", "Un soldat", "Un berger"], bon: 0 },
    { q: "Comment Marie a-t-elle reconnu Jésus ?", choix: ["Il l'a appelée par son prénom", "Il lui a donné une fleur", "Il a chanté"], bon: 0 },
    { q: "Qu'a dit Marie aux disciples ?", choix: ["« J'ai vu le Seigneur ! »", "« Je suis fatiguée »", "« Le tombeau est fermé »"], bon: 0 }
  ]
}
];

// Jeu « Qui suis-je ? » : trois indices, du plus difficile au plus facile.
window.PERSONNAGES = [
  { nom: "Noé", emoji: "🚢", indices: ["J'ai construit quelque chose de très grand.", "J'ai lâché une colombe qui est revenue avec une feuille d'olivier.", "Les animaux sont venus deux par deux."] },
  { nom: "David", emoji: "🪨", indices: ["Mon père s'appelait Isaï.", "Je jouais de la harpe.", "J'ai vaincu un géant avec une fronde."] },
  { nom: "Moïse", emoji: "🌊", indices: ["Bébé, on m'a mis dans un panier sur un fleuve.", "J'ai vu un buisson qui brûlait sans se consumer.", "La mer s'est ouverte devant moi."] },
  { nom: "Jonas", emoji: "🐋", indices: ["J'ai fui sur un bateau.", "Une grosse tempête est arrivée.", "Un grand poisson m'a avalé."] },
  { nom: "Daniel", emoji: "🦁", indices: ["J'ai été emmené à Babylone.", "J'ai continué à prier même quand c'était interdit.", "Des lions ne m'ont fait aucun mal."] },
  { nom: "Zachée", emoji: "🌳", indices: ["Je ramassais l'argent des impôts à Jéricho.", "J'étais petit de taille.", "Je suis monté dans un arbre pour voir Jésus."] },
  { nom: "Esther", emoji: "👑", indices: ["Mon cousin s'appelait Mardochée.", "J'habitais dans un palais.", "Je suis devenue reine et j'ai sauvé mon peuple."] },
  { nom: "Joseph", emoji: "🧥", indices: ["Mes frères étaient jaloux de moi.", "J'ai expliqué les rêves de Pharaon.", "J'avais une tunique de plusieurs couleurs."] },
  { nom: "Marie", emoji: "👶", indices: ["Je vivais à Nazareth.", "Un ange est venu me parler.", "Je suis la maman de Jésus."] },
  { nom: "Abraham", emoji: "⭐", indices: ["J'ai quitté mon pays parce que Dieu me l'a demandé.", "Ma femme s'appelait Sara.", "Dieu m'a demandé de compter les étoiles."] },
  { nom: "Samuel", emoji: "👂", indices: ["J'ai grandi dans la maison de Dieu.", "J'aidais le vieux prêtre Éli.", "Dieu m'a appelé pendant la nuit."] },
  { nom: "Ruth", emoji: "🌾", indices: ["Je n'ai pas voulu quitter ma belle-mère Noémi.", "J'ai ramassé des épis d'orge.", "J'ai épousé Booz."] },
  { nom: "Élie", emoji: "🐦", indices: ["J'ai dit au roi Achab qu'il ne pleuvrait plus.", "J'étais un prophète.", "Des corbeaux m'apportaient à manger."] },
  { nom: "Gédéon", emoji: "🎺", indices: ["Je battais mon blé en cachette.", "Un ange m'a appelé « vaillant héros ».", "Avec trois cents hommes, j'ai soufflé dans des trompettes."] },
  { nom: "Pierre", emoji: "🛶", indices: ["J'étais pêcheur.", "J'étais un ami de Jésus.", "J'ai marché sur l'eau."] },
  { nom: "Josué", emoji: "🧱", indices: ["J'ai conduit le peuple après Moïse.", "Nous avons fait sept fois le tour d'une ville.", "Les murailles de Jéricho sont tombées."] },
  { nom: "Marthe", emoji: "🍲", indices: ["J'ai reçu Jésus dans ma maison.", "Ma sœur s'appelle Marie.", "Je courais partout pour tout préparer."] },
  { nom: "Jacob", emoji: "🪜", indices: ["Je suis le petit-fils d'Abraham.", "J'ai dormi avec une pierre pour oreiller.", "J'ai rêvé d'une échelle jusqu'au ciel."] },
  { nom: "Paul", emoji: "⛓️", indices: ["J'ai voyagé très loin pour parler de Jésus.", "Avec mon ami Silas, j'ai chanté en prison.", "Les portes se sont ouvertes avec un tremblement de terre."] },
  { nom: "Josias", emoji: "📜", indices: ["J'ai fait réparer le Temple.", "On y a retrouvé le livre de la loi.", "J'avais huit ans quand je suis devenu roi."] },
  { nom: "Bartimée", emoji: "👀", indices: ["J'étais assis au bord de la route.", "On me disait de me taire, mais je criais plus fort.", "J'étais aveugle et Jésus m'a guéri."] }
];
