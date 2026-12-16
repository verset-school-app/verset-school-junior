// Contenu de Verset School Junior. Versets : Louis Segond 1910 (domaine public).
// Pour ajouter une histoire : copier un bloc, changer l'id, et mettre gratuit:true ou false.
// scene : quelques émojis qui forment l'image de la page ; ciel : deux couleurs du fond.
window.HISTOIRES = [
{
  id: "creation", titre: "Dieu crée le monde", emoji: "🌍", ref: "Genèse 1 et 2", gratuit: true,
  ciel: ["#1E2A78", "#5B8DEF"],
  pages: [
    { scene: "🌑", texte: "Au tout début, il n'y avait rien. Seulement le noir et le silence." },
    { scene: "☀️ 🌙 ⭐", texte: "Dieu a dit : « Que la lumière soit ! » Et la lumière est apparue. Puis Dieu a fait le soleil, la lune et les étoiles." },
    { scene: "🌊 ⛰️ 🌳 🌸", texte: "Dieu a séparé la mer et la terre. Il a fait pousser les arbres, les fleurs et les fruits." },
    { scene: "🐟 🐦 🦒 🐘 🐇", texte: "Ensuite, Dieu a fait les poissons, les oiseaux et tous les animaux. Les grands et les tout petits !" },
    { scene: "👫 🌍 💛", texte: "Enfin, Dieu a fait l'homme et la femme. Il les a aimés. Dieu a regardé tout ce qu'il avait fait : c'était très bon !" },
    { scene: "😴 ☁️", texte: "Le septième jour, Dieu s'est reposé. Ce jour-là est un jour spécial." }
  ],
  verset: { ref: "Genèse 1:1", texte: "Au commencement, Dieu créa les cieux et la terre." },
  quiz: [
    { q: "Qu'est-ce que Dieu a créé en premier ?", choix: ["La lumière", "Les animaux", "Les arbres"], bon: 0 },
    { q: "Qu'a fait Dieu le septième jour ?", choix: ["Il s'est reposé", "Il a fait la mer", "Il a fait la lune"], bon: 0 },
    { q: "Comment Dieu a-t-il trouvé tout ce qu'il avait fait ?", choix: ["Très bon", "Pas fini", "Trop petit"], bon: 0 }
  ]
},
{
  id: "noe", titre: "Noé et la grande arche", emoji: "🌈", ref: "Genèse 6 à 9", gratuit: true,
  ciel: ["#0F6E8C", "#6FD3E8"],
  pages: [
    { scene: "🧔 🔨 🪵", texte: "Noé aimait Dieu. Un jour, Dieu lui a dit : « Construis un très grand bateau, une arche ! »" },
    { scene: "🚢 🪵 🔨", texte: "Noé et ses fils ont travaillé longtemps. Les gens se moquaient, mais Noé faisait confiance à Dieu." },
    { scene: "🦁 🦒 🐘 🐑 🐇", texte: "Les animaux sont arrivés, deux par deux. Noé et sa famille sont montés dans l'arche, et Dieu a fermé la porte." },
    { scene: "🌧️ 🌊 🚢", texte: "Il a plu pendant quarante jours et quarante nuits. L'eau a tout recouvert, mais l'arche flottait." },
    { scene: "🕊️ 🌿", texte: "Quand la pluie s'est arrêtée, Noé a lâché une colombe. Elle est revenue avec une feuille d'olivier : la terre séchait !" },
    { scene: "🌈 🚢 🐾", texte: "Tout le monde est sorti de l'arche. Dieu a mis un arc-en-ciel dans le ciel : c'est le signe de sa promesse." }
  ],
  verset: { ref: "Genèse 9:13", texte: "j'ai placé mon arc dans la nue, et il servira de signe d'alliance entre moi et la terre." },
  quiz: [
    { q: "Qu'est-ce que Noé a construit ?", choix: ["Une arche", "Une tour", "Un château"], bon: 0 },
    { q: "Comment les animaux sont-ils entrés ?", choix: ["Deux par deux", "Tout seuls", "Dix par dix"], bon: 0 },
    { q: "Quel signe Dieu a-t-il mis dans le ciel ?", choix: ["Un arc-en-ciel", "Une étoile", "Un nuage rose"], bon: 0 }
  ]
},
{
  id: "abraham", titre: "Abraham et les étoiles", emoji: "⭐", ref: "Genèse 12 et 15", gratuit: false,
  ciel: ["#21124D", "#5A3FB8"],
  pages: [
    { scene: "🧔 🏠 🐪", texte: "Dieu a dit à Abraham : « Quitte ton pays, je vais te montrer où aller. » Abraham a obéi et il est parti." },
    { scene: "⛺ 🐑 🐪", texte: "Abraham et sa femme Sara vivaient sous une tente. Ils étaient vieux et n'avaient pas d'enfant." },
    { scene: "🌌 ⭐ ✨ ⭐", texte: "Une nuit, Dieu a dit : « Regarde le ciel et compte les étoiles. Ta famille sera aussi nombreuse ! »" },
    { scene: "🤔 💭", texte: "Abraham ne savait pas comment cela arriverait. Mais il a cru Dieu." },
    { scene: "👶 😄 💛", texte: "Et Dieu a tenu sa promesse : Sara a eu un bébé ! Ils l'ont appelé Isaac, ce qui veut dire « il rit »." }
  ],
  verset: { ref: "Genèse 15:5", texte: "Regarde vers le ciel, et compte les étoiles, si tu peux les compter." },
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
    { scene: "👦 🧥 🌈", texte: "Jacob avait douze fils. Il a offert à Joseph une belle tunique de plusieurs couleurs." },
    { scene: "😠 😠 😠", texte: "Ses frères étaient jaloux. Ils l'ont vendu à des marchands qui partaient en Égypte." },
    { scene: "⛓️ 🙏", texte: "En Égypte, Joseph a même été mis en prison, sans avoir rien fait de mal. Mais Dieu était avec lui." },
    { scene: "👑 💭 🐄 🌾", texte: "Le roi, Pharaon, faisait des rêves étranges. Dieu a aidé Joseph à les expliquer : il fallait garder du blé pour les années difficiles." },
    { scene: "🤴 🌾 🏛️", texte: "Pharaon a nommé Joseph chef de toute l'Égypte. Grâce à lui, il y avait à manger pour tout le monde." },
    { scene: "🤗 👨‍👦‍👦 💛", texte: "Un jour, ses frères sont venus acheter du blé. Joseph leur a pardonné et les a serrés dans ses bras." }
  ],
  verset: { ref: "Genèse 37:3", texte: "il lui fit une tunique de plusieurs couleurs." },
  quiz: [
    { q: "Quel cadeau Joseph a-t-il reçu ?", choix: ["Une tunique de couleurs", "Un chameau", "Une couronne"], bon: 0 },
    { q: "Pourquoi les frères étaient-ils méchants ?", choix: ["Ils étaient jaloux", "Ils avaient faim", "Ils étaient malades"], bon: 0 },
    { q: "Qu'a fait Joseph quand il a revu ses frères ?", choix: ["Il leur a pardonné", "Il les a chassés", "Il s'est caché"], bon: 0 }
  ]
},
{
  id: "moise", titre: "Moïse et la mer qui s'ouvre", emoji: "🌊", ref: "Exode 2 et 14", gratuit: false,
  ciel: ["#0B4F6C", "#20A4F3"],
  pages: [
    { scene: "👶 🧺 🌿", texte: "Bébé, Moïse a été caché dans un panier sur le fleuve. Une princesse l'a trouvé et l'a gardé." },
    { scene: "🔥 🌳 🐑", texte: "Plus tard, Dieu a parlé à Moïse depuis un buisson qui brûlait sans se consumer : « Va libérer mon peuple ! »" },
    { scene: "👑 ✋ 🚫", texte: "Le peuple d'Israël travaillait comme esclave en Égypte. Pharaon ne voulait pas le laisser partir." },
    { scene: "🏃 🏃‍♀️ 🌊", texte: "Enfin, le peuple est parti. Mais devant eux, il y avait la mer ! Et derrière eux, l'armée de Pharaon." },
    { scene: "🙌 🌊 ↔️ 🌊", texte: "Moïse a levé son bâton. Dieu a envoyé un grand vent et la mer s'est ouverte en deux !" },
    { scene: "🚶 🚶‍♀️ 🎉", texte: "Le peuple a traversé à pied sec. De l'autre côté, tout le monde a chanté pour remercier Dieu." }
  ],
  verset: { ref: "Exode 14:14", texte: "L'Éternel combattra pour vous; et vous, gardez le silence." },
  quiz: [
    { q: "Où Moïse bébé a-t-il été caché ?", choix: ["Dans un panier", "Dans une grotte", "Dans un arbre"], bon: 0 },
    { q: "D'où Dieu a-t-il parlé à Moïse ?", choix: ["D'un buisson en feu", "D'un nuage noir", "D'un puits"], bon: 0 },
    { q: "Qu'est-il arrivé à la mer ?", choix: ["Elle s'est ouverte", "Elle a gelé", "Elle est devenue rouge"], bon: 0 }
  ]
},
{
  id: "david", titre: "David et le géant Goliath", emoji: "🪨", ref: "1 Samuel 17", gratuit: true,
  ciel: ["#3D6B1E", "#A6D96A"],
  pages: [
    { scene: "👦 🐑 🐑 🎵", texte: "David était un jeune berger. Il gardait les moutons de son père et jouait de la harpe." },
    { scene: "🛡️ 😨 ⚔️", texte: "L'armée d'Israël avait très peur d'un géant nommé Goliath. Il était immense et criait fort." },
    { scene: "👦 💪 🙏", texte: "David a dit : « Je n'ai pas peur. Dieu m'a protégé du lion et de l'ours, il me protégera encore ! »" },
    { scene: "🪨 🪨 🪨 🪨 🪨", texte: "David n'a pas pris d'armure. Il a choisi cinq pierres bien lisses dans la rivière et a pris sa fronde." },
    { scene: "🪨 💨 💥", texte: "Il a lancé une seule pierre… et le géant est tombé par terre ! Avec Dieu, le petit berger a gagné." }
  ],
  verset: { ref: "Romains 8:31", texte: "Si Dieu est pour nous, qui sera contre nous?" },
  quiz: [
    { q: "Quel était le métier de David ?", choix: ["Berger", "Pêcheur", "Roi"], bon: 0 },
    { q: "Combien de pierres David a-t-il choisies ?", choix: ["Cinq", "Deux", "Dix"], bon: 0 },
    { q: "Pourquoi David n'avait-il pas peur ?", choix: ["Il avait confiance en Dieu", "Il était un géant", "Il avait une épée"], bon: 0 }
  ]
},
{
  id: "daniel", titre: "Daniel et les lions", emoji: "🦁", ref: "Daniel 6", gratuit: false,
  ciel: ["#6B3E0A", "#E8B04B"],
  pages: [
    { scene: "🧑 🙏 🪟", texte: "Daniel vivait loin de chez lui, à Babylone. Trois fois par jour, il priait Dieu près de sa fenêtre." },
    { scene: "😈 📜", texte: "Des hommes jaloux ont fait une loi : « Interdit de prier quelqu'un d'autre que le roi ! »" },
    { scene: "🙏 💛", texte: "Daniel a continué à prier Dieu, comme avant. Il savait que Dieu était le plus important." },
    { scene: "🦁 🦁 🕳️", texte: "Alors on l'a jeté dans une fosse pleine de lions ! Le roi était très triste, il n'a pas dormi de la nuit." },
    { scene: "👼 🦁 😴", texte: "Dieu a envoyé son ange. Il a fermé la gueule des lions. Ils n'ont fait aucun mal à Daniel !" },
    { scene: "👑 😃 🧑", texte: "Au matin, le roi a couru voir Daniel. Il était vivant ! Le roi a dit à tout le monde de respecter le Dieu de Daniel." }
  ],
  verset: { ref: "Psaume 56:4", texte: "Quand je suis dans la crainte, En toi je me confie." },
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
    { scene: "🧔 🏙️ 👉", texte: "Dieu a dit à Jonas : « Va dans la ville de Ninive, dis aux gens d'arrêter de faire le mal. »" },
    { scene: "🧔 🏃 ⛵", texte: "Mais Jonas ne voulait pas. Il est monté dans un bateau qui partait dans l'autre sens !" },
    { scene: "⛈️ 🌊 ⛵", texte: "Une énorme tempête a secoué le bateau. Jonas a dit aux marins : « C'est ma faute. Jetez-moi à la mer. »" },
    { scene: "🐋 🧔 🙏", texte: "Un grand poisson a avalé Jonas ! Pendant trois jours, dans le ventre du poisson, Jonas a prié Dieu." },
    { scene: "🐋 🏖️", texte: "Le poisson a recraché Jonas sur la plage. Cette fois, Jonas est allé à Ninive." },
    { scene: "🏙️ 🙏 💛", texte: "Les gens de Ninive ont écouté. Ils ont demandé pardon, et Dieu leur a pardonné. Dieu aime tout le monde !" }
  ],
  verset: { ref: "Jonas 2:1", texte: "Jonas, dans le ventre du poisson, pria l'Éternel, son Dieu." },
  quiz: [
    { q: "Où Dieu voulait-il envoyer Jonas ?", choix: ["À Ninive", "En Égypte", "À Bethléem"], bon: 0 },
    { q: "Qui a avalé Jonas ?", choix: ["Un grand poisson", "Un lion", "Un crocodile"], bon: 0 },
    { q: "Qu'a fait Jonas dans le ventre du poisson ?", choix: ["Il a prié", "Il a dormi", "Il a chanté"], bon: 0 }
  ]
},
{
  id: "esther", titre: "Esther, la reine courageuse", emoji: "👑", ref: "Esther 2 à 8", gratuit: false,
  ciel: ["#5C1A4A", "#D9609B"],
  pages: [
    { scene: "👧 👨 🏠", texte: "Esther était une jeune fille juive. Son cousin Mardochée s'occupait d'elle." },
    { scene: "👑 👸 ✨", texte: "Le roi de Perse a choisi Esther pour être sa reine. Elle vivait maintenant dans le palais." },
    { scene: "😈 📜 😢", texte: "Mais un homme méchant, Haman, voulait faire du mal à tout le peuple juif." },
    { scene: "👸 🙏 🚪", texte: "Esther a eu peur, car on ne pouvait pas aller voir le roi sans être appelé. Elle a prié, puis elle y est allée quand même." },
    { scene: "👑 🤝 🎉", texte: "Le roi l'a bien accueillie. Esther lui a tout raconté, et son peuple a été sauvé ! Dieu s'est servi de son courage." }
  ],
  verset: { ref: "Josué 1:9", texte: "Ne t'effraie point et ne t'épouvante point, car l'Éternel, ton Dieu, est avec toi dans tout ce que tu entreprendras." },
  quiz: [
    { q: "Qui s'occupait d'Esther ?", choix: ["Son cousin Mardochée", "Le roi", "Haman"], bon: 0 },
    { q: "Qu'est devenue Esther ?", choix: ["Une reine", "Une bergère", "Une pêcheuse"], bon: 0 },
    { q: "Qu'a fait Esther avant d'aller voir le roi ?", choix: ["Elle a prié", "Elle s'est cachée", "Elle a pleuré"], bon: 0 }
  ]
},
{
  id: "noel", titre: "Jésus est né", emoji: "⭐", ref: "Luc 2 et Matthieu 2", gratuit: true,
  ciel: ["#14213D", "#3E5C9A"],
  pages: [
    { scene: "👼 👩 ✨", texte: "Un ange est venu voir Marie. Il lui a dit : « Tu vas avoir un bébé. Ce sera le Fils de Dieu, tu l'appelleras Jésus. »" },
    { scene: "🫏 👩 👨", texte: "Marie et Joseph ont fait un long voyage jusqu'à Bethléem. Il n'y avait plus de place pour eux dans les maisons." },
    { scene: "⭐ 👶 🐂 🫏", texte: "Jésus est né dans une étable. Marie l'a couché dans une mangeoire, là où mangent les animaux." },
    { scene: "👼 🐑 🧑‍🌾", texte: "Dans les champs, des anges ont annoncé la bonne nouvelle aux bergers. Ils ont couru voir le bébé !" },
    { scene: "⭐ 🐪 🎁", texte: "Des mages venus de loin ont suivi une étoile. Ils ont apporté des cadeaux à Jésus : de l'or, de l'encens et de la myrrhe." }
  ],
  verset: { ref: "Luc 2:11", texte: "C'est qu'aujourd'hui, dans la ville de David, il vous est né un Sauveur, qui est le Christ, le Seigneur." },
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
    { scene: "👨‍👩‍👧 👨‍👩‍👦 🚶", texte: "Des parents ont amené leurs enfants à Jésus. Ils voulaient qu'il les bénisse." },
    { scene: "🙅 🧔 🧔", texte: "Mais les disciples ont dit : « Partez ! Jésus est trop occupé pour les enfants. »" },
    { scene: "😠 ✋", texte: "Jésus n'était pas content. Il a dit : « Laissez les enfants venir à moi ! Ne les en empêchez pas. »" },
    { scene: "🤗 👧 👦 💛", texte: "Jésus a pris les enfants dans ses bras, il a posé les mains sur eux et il les a bénis." },
    { scene: "👧 👦 ❤️", texte: "Pour Jésus, chaque enfant est important. Toi aussi, il t'aime et tu peux toujours venir à lui !" }
  ],
  verset: { ref: "Marc 10:14", texte: "Laissez venir à moi les petits enfants, et ne les en empêchez pas" },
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
    { scene: "⛵ 🌅 😴", texte: "Le soir, Jésus et ses amis ont pris un bateau pour traverser le lac. Jésus s'est endormi à l'arrière." },
    { scene: "⛈️ 🌊 ⛵", texte: "Tout à coup, une grosse tempête est arrivée ! Les vagues entraient dans le bateau." },
    { scene: "😱 😱 🗣️", texte: "Les disciples avaient très peur. Ils ont réveillé Jésus : « Maître, nous allons couler ! »" },
    { scene: "🙌 🌬️ ✋", texte: "Jésus s'est levé. Il a parlé au vent et à la mer : « Silence ! Calme-toi ! »" },
    { scene: "🌤️ ⛵ 😮", texte: "Et tout est devenu calme. Les disciples se sont dit : « Qui est-il ? Même le vent et la mer lui obéissent ! »" }
  ],
  verset: { ref: "Ésaïe 41:10", texte: "Ne crains rien, car je suis avec toi" },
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
    { scene: "👥 👥 👥 ⛰️", texte: "Une très grande foule était venue écouter Jésus. Le soir arrivait, et tout le monde avait faim." },
    { scene: "🤔 🧔", texte: "Jésus a demandé à ses disciples : « Où trouver à manger pour tous ces gens ? » Personne ne savait." },
    { scene: "👦 🍞 🐟", texte: "Un petit garçon avait cinq pains et deux poissons. Il les a donnés à Jésus." },
    { scene: "🙏 🍞 🐟", texte: "Jésus a remercié Dieu, puis il a partagé le pain et les poissons. Il y en avait encore, et encore…" },
    { scene: "😋 🧺 🧺 🧺", texte: "Plus de cinq mille personnes ont mangé ! Et on a rempli douze paniers avec les restes." }
  ],
  verset: { ref: "Jean 6:35", texte: "Je suis le pain de vie." },
  quiz: [
    { q: "Qu'avait le petit garçon ?", choix: ["5 pains et 2 poissons", "Un gâteau", "3 pommes"], bon: 0 },
    { q: "Qu'a fait Jésus avant de partager ?", choix: ["Il a remercié Dieu", "Il a dormi", "Il est parti"], bon: 0 },
    { q: "Combien de paniers de restes ?", choix: ["Douze", "Un", "Cent"], bon: 0 }
  ]
},
{
  id: "zachee", titre: "Zachée dans l'arbre", emoji: "🌳", ref: "Luc 19:1-10", gratuit: false,
  ciel: ["#2F6F3E", "#9BD770"],
  pages: [
    { scene: "🧑 💰 💰", texte: "Zachée était très riche. Il prenait trop d'argent aux gens, et personne ne l'aimait." },
    { scene: "👥 👥 🧑", texte: "Un jour, Jésus est venu dans sa ville. Zachée voulait le voir, mais il était tout petit et il y avait trop de monde." },
    { scene: "🌳 🧑 👀", texte: "Alors Zachée a grimpé dans un arbre, un sycomore, pour voir Jésus passer." },
    { scene: "🧔 👆 🌳", texte: "Jésus s'est arrêté sous l'arbre et a levé les yeux : « Zachée, descends vite ! Aujourd'hui, je viens chez toi. »" },
    { scene: "🏠 🍽️ 😊", texte: "Zachée était tout content. Son cœur a changé : il a rendu l'argent, et même plus, à ceux qu'il avait volés." }
  ],
  verset: { ref: "Luc 19:10", texte: "Car le Fils de l'homme est venu chercher et sauver ce qui était perdu." },
  quiz: [
    { q: "Pourquoi Zachée est-il monté dans l'arbre ?", choix: ["Il était petit", "Il cueillait des fruits", "Il se cachait"], bon: 0 },
    { q: "Où Jésus est-il allé ensuite ?", choix: ["Chez Zachée", "Au temple", "Sur le lac"], bon: 0 },
    { q: "Qu'a fait Zachée de l'argent ?", choix: ["Il l'a rendu", "Il l'a caché", "Il l'a perdu"], bon: 0 }
  ]
},
{
  id: "samaritain", titre: "Le bon Samaritain", emoji: "🩹", ref: "Luc 10:25-37", gratuit: false,
  ciel: ["#7A4E2D", "#E6B98A"],
  pages: [
    { scene: "🧔 🗣️ 👥", texte: "Jésus a raconté une histoire pour expliquer ce que veut dire « aimer son prochain »." },
    { scene: "🚶 🦹 🦹", texte: "Un homme marchait sur la route. Des voleurs l'ont attaqué et l'ont laissé blessé au bord du chemin." },
    { scene: "🚶 ➡️ 🙈", texte: "Un prêtre est passé, puis un autre homme du temple. Ils ont vu le blessé… et ils ont continué leur route." },
    { scene: "🫏 🧑 🩹", texte: "Puis un Samaritain est arrivé. Il s'est arrêté, il a soigné les blessures et il a mis l'homme sur son âne." },
    { scene: "🏠 🪙 💛", texte: "Il l'a conduit dans une auberge et a payé pour qu'on s'occupe de lui. Jésus a dit : « Va, et toi aussi, fais de même. »" }
  ],
  verset: { ref: "Matthieu 22:39", texte: "Tu aimeras ton prochain comme toi-même." },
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
    { scene: "🧑‍🌾 🐑 🐑 🐑", texte: "Un berger avait cent brebis. Il les connaissait toutes et il les aimait beaucoup." },
    { scene: "🐑 ❓ 🌙", texte: "Un soir, en les comptant, il s'est aperçu qu'il en manquait une : quatre-vingt-dix-neuf seulement !" },
    { scene: "🧑‍🌾 ⛰️ 🔦", texte: "Le berger est parti la chercher, dans les rochers et les buissons, jusqu'à ce qu'il la retrouve." },
    { scene: "🧑‍🌾 🐑 💛", texte: "Quand il l'a trouvée, il l'a mise sur ses épaules, tout joyeux, et il l'a ramenée à la maison." },
    { scene: "🎉 🥳 🐑", texte: "Il a appelé ses amis pour faire la fête. Jésus est comme ce berger : il cherche chacun de nous parce qu'il nous aime." }
  ],
  verset: { ref: "Jean 10:11", texte: "Je suis le bon berger. Le bon berger donne sa vie pour ses brebis." },
  quiz: [
    { q: "Combien de brebis avait le berger ?", choix: ["Cent", "Dix", "Mille"], bon: 0 },
    { q: "Qu'a fait le berger quand une brebis manquait ?", choix: ["Il est parti la chercher", "Il a dormi", "Il en a acheté une autre"], bon: 0 },
    { q: "Qui est comme le bon berger ?", choix: ["Jésus", "Le loup", "Le roi"], bon: 0 }
  ]
},
{
  id: "paques", titre: "Jésus est vivant !", emoji: "✝️", ref: "Luc 23 et 24", gratuit: false,
  ciel: ["#7B3F00", "#FFC371"],
  pages: [
    { scene: "🌴 🫏 🎉", texte: "Jésus est entré à Jérusalem sur un ânon. La foule agitait des branches de palmier et criait : « Hosanna ! »" },
    { scene: "🍞 🍷 🧔", texte: "Le soir, Jésus a partagé un dernier repas avec ses amis. Il a rompu le pain et l'a partagé avec eux." },
    { scene: "✝️ 😢", texte: "Ensuite, Jésus a été arrêté et il est mort sur une croix. Ses amis étaient très tristes. On l'a mis dans un tombeau fermé par une grosse pierre." },
    { scene: "🌅 🪨 👼", texte: "Trois jours plus tard, au lever du soleil, des femmes sont venues au tombeau. La pierre était roulée ! Un ange leur a dit : « Il est ressuscité ! »" },
    { scene: "🧔 ✨ 😃", texte: "Jésus est apparu à ses amis. Il était vivant ! Il a vaincu la mort, et il est toujours vivant aujourd'hui." }
  ],
  verset: { ref: "Jean 11:25", texte: "Je suis la résurrection et la vie." },
  quiz: [
    { q: "Sur quel animal Jésus est-il entré à Jérusalem ?", choix: ["Un ânon", "Un cheval", "Un chameau"], bon: 0 },
    { q: "Qu'y avait-il devant le tombeau ?", choix: ["Une grosse pierre", "Une porte en bois", "Un arbre"], bon: 0 },
    { q: "Qu'a dit l'ange aux femmes ?", choix: ["Il est ressuscité !", "Il est parti en bateau", "Revenez demain"], bon: 0 }
  ]
}
];

// Jeu « Qui suis-je ? » : trois indices, du plus difficile au plus facile.
window.PERSONNAGES = [
  { nom: "Noé", emoji: "🚢", indices: ["J'ai construit quelque chose de très grand.", "J'ai lâché une colombe qui est revenue avec une feuille d'olivier.", "Les animaux sont venus deux par deux."] },
  { nom: "David", emoji: "🪨", indices: ["J'ai gardé des brebis.", "Je jouais de la harpe.", "J'ai vaincu un géant avec une fronde."] },
  { nom: "Moïse", emoji: "🌊", indices: ["Bébé, on m'a mis dans un panier sur un fleuve.", "J'ai vu un buisson qui brûlait sans se consumer.", "La mer s'est ouverte devant moi."] },
  { nom: "Jonas", emoji: "🐋", indices: ["J'ai fui sur un bateau.", "Une grosse tempête est arrivée.", "Un grand poisson m'a avalé."] },
  { nom: "Daniel", emoji: "🦁", indices: ["J'ai été emmené à Babylone.", "J'ai continué à prier même quand c'était interdit.", "Des lions ne m'ont fait aucun mal."] },
  { nom: "Zachée", emoji: "🌳", indices: ["J'étais très riche.", "J'étais petit de taille.", "Je suis monté dans un arbre pour voir Jésus."] },
  { nom: "Esther", emoji: "👑", indices: ["Mon cousin s'appelait Mardochée.", "J'habitais dans un palais.", "Je suis devenue reine et j'ai sauvé mon peuple."] },
  { nom: "Joseph", emoji: "🧥", indices: ["Mes frères étaient jaloux de moi.", "J'ai expliqué les rêves de Pharaon.", "J'avais une tunique de plusieurs couleurs."] },
  { nom: "Marie", emoji: "👶", indices: ["Je vivais à Nazareth.", "Un ange est venu me parler.", "Je suis la maman de Jésus."] },
  { nom: "Abraham", emoji: "⭐", indices: ["J'ai quitté mon pays parce que Dieu me l'a demandé.", "Ma femme s'appelait Sara.", "Dieu m'a demandé de compter les étoiles."] }
];
