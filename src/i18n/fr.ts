// Contenu français : fait référence. Repris mot pour mot de contenu-fr-v1.md (validé le 24/11/2026)
// et de contenu-fr-v1.1.md (version transitoire validée le 19/12/2026, alignée sur le profil LinkedIn v3),
// plus les textes d'interface de la maquette (proposition 5, acceptée le 25/11).
// Les espaces insécables de la typographie française sont posées par getContent(), pas ici.

export const fr = {
  meta: {
    title: "Harena Juan Rabarijaona · Former votre équipe à l'IA, puis l'intégrer à son travail",
    description:
      "Vos clients et vos chiffres ne se perdent plus entre les cahiers et les téléphones. Je forme votre équipe à l'IA sur ses vraies tâches, puis on met en place une première étape, mesurée.",
    ogLocale: "fr_FR",
    ogImageAlt: "Harena Juan Rabarijaona. Vos clients et vos chiffres ne se perdent plus.",
  },

  // Textes d'interface : navigation, langue, boutons, signature.
  ui: {
    skipLink: "Aller au contenu",
    siteName: "Harena Juan Rabarijaona",
    anchors: {
      top: "haut",
      offer: "offre",
      method: "methode",
      proof: "preuves",
      faq: "faq",
      contact: "contact",
    },
    nav: {
      label: "Navigation principale",
      offer: "L'offre",
      method: "Méthode",
      proof: "Preuves",
      faq: "FAQ",
      contact: "Contact",
    },
    menu: {
      open: "Ouvrir le menu",
      close: "Fermer le menu",
    },
    // Le sélecteur lit le nom et l'étiquette de la langue cible dans son propre fichier.
    lang: {
      groupLabel: "Langue",
      code: "FR",
      name: "Français",
      versionLabel: "Version française",
    },
    bookCall: "Réserver 30 minutes",
    opensInCalendly: "S'ouvre dans Calendly",
    signature: "L'IA prépare, vous décidez.",
  },

  // 1. Hero
  hero: {
    margin: ["AI Integration Lead", "Antananarivo"],
    title: "Vos clients et vos chiffres ne se perdent plus.",
    lead: "Pour les PME malagasy où tout passe par des cahiers et des téléphones : je forme votre équipe à l'IA sur ses vraies tâches, puis on met en place une première étape, mesurée.",
    writeLink: "Ou écrivez-moi ce qui coince",
    note: "Premier échange de 30 minutes en visio. Aucun prix avant d'avoir vu vos données.",
  },

  // 2. Constats
  problems: {
    margin: ["Constats"],
    title: "Ce que je vois chez les dirigeants",
    items: [
      {
        title: "Les messages arrivent plus vite que l'équipe ne répond.",
        text: "Aux heures de pointe, la réponse prend des heures, et des clients repartent sans suite.",
      },
      {
        title: "Les règles sont dans un cahier, ou dans une tête.",
        text: "Prix, stock, conditions : on ne peut pas automatiser ce qui n'est écrit nulle part.",
      },
      {
        title: "Les chiffres passent d'un cahier à l'autre.",
        text: "Du cahier à Excel, puis ailleurs encore. Chaque recopie prend du temps et ajoute des erreurs, et à la fin, plus personne ne sait quel chiffre croire.",
      },
      {
        title: "Le soir, c'est vous qui rattrapez.",
        text: "Le suivi repose sur le dirigeant, entre deux urgences.",
      },
      {
        title: "L'erreur fait peur.",
        text: "Un assistant qui invente une réponse à un client, c'est pire que pas d'assistant du tout.",
      },
    ],
  },

  // 3. L'offre
  offer: {
    margin: ["L'offre", "Former, puis installer"],
    marginMobile: "L'offre · Former, puis installer",
    badge: "L'offre",
    title: "On commence par votre équipe.",
    subtitle:
      "D'abord, votre équipe apprend à se servir de l'IA. Ensuite, on règle un seul problème, celui que vos chiffres désignent, et on mesure le résultat.",
    pillars: [
      {
        title: "La formation, sur vos vraies tâches.",
        text: "Votre équipe s'exerce sur des cas tirés de son propre métier. Elle repart avec des règles écrites sur ce qu'elle peut confier à l'IA. Vous repartez avec la carte des trois processus qui vous coûtent le plus de temps, et de ce qu'on peut installer pour chacun.",
      },
      {
        title: "Le diagnostic, sur vos cahiers et vos conversations.",
        text: "Je lis vos conversations, vos cahiers et vos fichiers Excel. On pose ensemble un point de départ chiffré sur ce qui se perd et sur le temps que ça vous coûte.",
      },
      {
        title: "Une première étape, mesurée.",
        text: "Un système à la fois, installé là où le diagnostic montre la plus grosse perte. À la fin, on mesure avec le même indicateur qu'au départ, et vous décidez de la suite.",
      },
    ],
    includedTitle: "Exemple de première étape : le Système Zéro Client Oublié (8 semaines)",
    included: [
      {
        title: "L'assistant dans Messenger ou WhatsApp",
        text: "Pour les entreprises qui vendent par messages. Il répond aux questions courantes et prépare la commande. Quand il faut conclure, il passe la main à votre équipe.",
      },
      {
        title: "Les relances",
        text: "Chaque conversation a un suivi. Une alerte vous prévient quand un client attend depuis 48 heures.",
      },
      {
        title: "La Liste du Matin",
        text: "Chaque matin, la liste des clients restés sans réponse, avant même que l'assistant soit en place.",
      },
      {
        title: "Le Grand Ménage",
        text: "Les erreurs visibles tout de suite, comme deux messages d'accueil qui se contredisent ou des informations périmées, corrigées dès la première semaine.",
      },
      {
        title: "Le Registre des Règles",
        text: "Vos prix et vos conditions, écrits noir sur blanc. Il vous appartient, même si vous arrêtez.",
      },
    ],
    guarantee: {
      badge: "Garantie",
      title: "La garantie Point de départ",
      text: "À la fin du diagnostic, on fixe ensemble un ou deux objectifs sur vos indicateurs. S'ils ne sont pas atteints à la fin de la première étape, je continue le suivi sans vous le facturer jusqu'à ce qu'ils le soient, pendant deux mois au plus.",
      // Proposition 6 : conditions en liste numérotée, mots inchangés.
      conditionsLabel: "Deux conditions",
      conditions: [
        "Votre équipe applique les règles que nous avons écrites ensemble.",
        "J'ai toujours accès aux données.",
      ],
      closing: "Vous ne vous engagez que sur l'étape en cours. Ensuite, vous décidez.",
    },
  },

  // 4. Méthode
  method: {
    margin: ["Méthode"],
    title: "Comment je travaille",
    steps: [
      {
        title: "On forme avant d'installer.",
        text: "Une équipe qui sait se servir de l'IA sait aussi quand ne pas lui faire confiance. La formation passe donc avant tout le reste.",
      },
      {
        title: "Le diagnostic sur le réel.",
        text: "Je regarde ce qui se passe vraiment chez vous, et je ne chiffre qu'après.",
      },
      {
        title: "Une étape à la fois.",
        text: "On met en place, on mesure, puis on passe à la suivante.",
      },
      {
        title: "L'humain garde la décision.",
        text: "L'IA prépare, trie, rédige et relance. Un prix, une commande sur mesure ou une embauche, ça reste votre décision.",
      },
      {
        title: "La mesure.",
        text: "Un point de départ et un point d'arrivée, chiffrés, pour savoir si ça a marché.",
      },
    ],
    // Étape qui porte la signature en marge (index dans steps).
    signatureStep: 3,
  },

  // 5. Avant, après (registre)
  register: {
    margin: ["Registre"],
    title: "Avant, après",
    columns: {
      number: "N°",
      before: "Avant",
      after: "Après",
    },
    rows: [
      {
        before: "Vous portez le suivi, l'équipe oublie des clients",
        after: "Chaque conversation a un suivi et une relance",
      },
      {
        before: "Les règles sont dans un cahier ou dans une tête",
        after: "Les règles sont écrites, l'équipe et l'assistant appliquent les mêmes",
      },
      {
        before: "Les chiffres sont recopiés de cahier en cahier, et personne ne sait lequel croire",
        after: "Les chiffres sont saisis une seule fois, et tout le monde lit les mêmes",
      },
      {
        before: "Des heures de délai aux heures de pointe",
        after: "Une première réponse rapide et juste, puis l'humain conclut",
      },
      {
        before: "Personne ne sait si l'IA a servi à quelque chose",
        after: "Un point de départ et un point d'arrivée, chiffrés",
      },
      {
        before: "L'IA fait peur ou semble réservée aux grandes entreprises",
        after: "Vous savez ce qu'on automatise, ce qu'on refuse d'automatiser, et pourquoi",
      },
    ],
  },

  // 6. Preuves
  proof: {
    margin: ["Preuves"],
    title: "Ce que j'ai déjà livré",
    note: "Chaque projet est présenté à son stade réel.",
    featured: {
      status: "Prototype livré et démontré",
      title: "Assistant juridique sur WhatsApp",
      text: "Pour un entrepreneur qui connecte les dirigeants aux experts en IA, j'ai construit un assistant qui répond aux questions de droit malagasy directement sur WhatsApp, à partir de six textes de loi (environ 3 000 articles). Au début, il inventait parfois, par exemple un faux délai de préavis. Je l'ai obligé à chercher dans les textes avant chaque réponse et à citer l'article. Depuis, il n'a plus rien inventé sur mes questions de test, et il répond en 3 à 4 secondes.",
      video: {
        tag: "Vidéo 1",
        hint: "Lecture au clic",
        playLabel: "Lire la vidéo : assistant juridique sur WhatsApp",
        playerLabel: "Lecteur vidéo",
      },
    },
    // tagStyle : "badge" = statut encadré en ambre, "note" = annotation grise.
    items: [
      {
        tag: "Rentrée du Jeune Patronat, octobre 2026",
        tagStyle: "note",
        title: "Atelier « Construis ton premier agent en 60 minutes »",
        text: "30 chefs d'entreprise, pour la plupart non techniques. En binôme, ils ont construit 15 agents IA en une heure.",
      },
      {
        tag: "Jeune Patronat de Madagascar, décembre 2026",
        tagStyle: "note",
        title: "Atelier d'initiation à l'IA pour dirigeants",
        text: "Une matinée sur des cas d'entreprise. L'exercice que les participants ont retenu : classer en vert, orange ou rouge ce qu'on peut confier à l'IA.",
      },
      {
        tag: "RISE 30 Challenge, décembre 2026",
        tagStyle: "note",
        title: "Atelier « Vendre avec WhatsApp Business et l'IA »",
        text: "Une matinée avec de jeunes entrepreneurs, sur leur téléphone. Les participants sont repartis avec leur boutique WhatsApp en place et une description de profil écrite avec l'IA. Entendu à la fin : « Il y a des gens qui répondent presque instantanément sur WhatsApp, donc en fait ils utilisaient ça. Maintenant je peux le faire aussi. »",
      },
      {
        tag: "IndabaX Madagascar 2026",
        tagStyle: "note",
        title: "Conférence à IndabaX Madagascar 2026",
        text: "« Gouverner l'IA dans un logiciel métier, ce que le terrain impose ».",
      },
      {
        tag: "En phase de test",
        tagStyle: "badge",
        title: "Chez un éditeur de logiciels",
        text: "L'IA pour la paie et la lecture de factures. La règle : un humain valide chaque résultat.",
      },
    ],
  },

  // 7. Autres formats
  formats: {
    margin: ["Formats"],
    title: "Autres façons de travailler ensemble",
    items: [
      {
        title: "Ateliers IA pour les réseaux de dirigeants.",
        text: "Pour les associations de dirigeants et les cabinets de formation. Les participants travaillent sur des cas de leur métier.",
      },
      {
        title: "Accompagnement individuel.",
        text: "Pour un dirigeant ou un cadre qui veut avancer de son côté : huit séances de deux heures, une par semaine, le soir ou le samedi. Vous construisez vous-même vos assistants et vos automatisations, sur vos cas.",
      },
      {
        title: "Expertise IA en sous-traitance.",
        text: "Pour les cabinets et les intégrateurs qui ont le client, mais pas l'expertise IA.",
      },
    ],
    othersLead: "D'autres problèmes que je résous :",
    othersText:
      "la présélection de CV et la rédaction des annonces, le recouvrement et le suivi commercial, la lecture de documents, et le résumé des comptes rendus que personne n'a le temps de lire.",
  },

  // 8. Refus
  refusals: {
    margin: ["Refus"],
    title: "Ce que je refuse de faire",
    items: [
      "Vendre un outil sans avoir fait le diagnostic.",
      "Promettre un chiffre avant de l'avoir mesuré.",
      "Laisser l'IA décider à votre place de ce qui engage votre entreprise.",
    ],
  },

  // 9. FAQ
  faq: {
    margin: ["Questions"],
    title: "Questions fréquentes",
    items: [
      {
        question: "Combien ça coûte ?",
        answer:
          "Je ne donne pas de prix avant d'avoir vu vos données. Chaque étape est chiffrée à part : la formation, puis la mise en place et son suivi mensuel. Vous ne vous engagez que sur la première.",
      },
      {
        question: "L'IA va-t-elle répondre n'importe quoi à mes clients ?",
        answer:
          "Elle s'appuie sur vos règles écrites et dit quand elle ne sait pas. Ce qui engage l'entreprise reste à votre équipe.",
      },
      {
        question: "Qui met à jour quand mes prix ou mon stock changent ?",
        answer: "C'est la première chose qu'on règle, avant l'assistant. Sans mise à jour fiable, rien ne tient.",
      },
      {
        question: "Mes clients sauront-ils que c'est un assistant ?",
        answer: "C'est vous qui choisissez, tant que les réponses restent cohérentes.",
      },
      {
        question: "Faut-il changer d'outil ?",
        answer: "Non. On part de ce que votre équipe utilise déjà, cahiers et messages compris.",
      },
      {
        question: "Je n'ai pas le temps de m'en occuper.",
        answer:
          "La formation tient en demi-journées, et le diagnostic prend quelques heures avec les bonnes personnes. Ensuite, c'est moi qui construis.",
      },
    ],
  },

  // 10. Qui suis-je
  about: {
    margin: ["À propos"],
    title: "Qui suis-je",
    photoAlt: "Portrait de Harena Juan Rabarijaona",
    photoCaption: "Antananarivo",
    text: "Harena Juan Rabarijaona, à Antananarivo. Je forme les équipes à l'IA, puis je l'intègre à leur travail réel, là où elles perdent du temps et où les erreurs coûtent cher. Je suis aussi AI Integration Lead chez un éditeur de logiciels, où je travaille sur la paie et la lecture de factures. Membre le plus remarquable de la JCI Madagascar en 2026, je préside la JCI Iarivo en 2027.",
    facts: [
      { label: "Rôle", value: "AI Integration Lead" },
      { label: "JCI Madagascar, 2026", value: "Membre le plus remarquable" },
      { label: "JCI Iarivo, 2027", value: "Président" },
    ],
  },

  // 11. Appel final et formulaire
  contact: {
    margin: ["Contact"],
    title: "Racontez-moi ce qui coince.",
    text: "30 minutes en visio pour comprendre votre situation. Pas de prix pendant cet échange : si je vois des pistes, je vous les envoie ensuite, par écrit.",
    form: {
      title: "Vous préférez écrire ?",
      label: "Écrire un message",
      fields: {
        name: "Nom",
        email: "E-mail",
        message: "Votre entreprise et ce qui coince",
      },
      submit: "Envoyer",
      sending: "Envoi en cours",
      successBadge: "Message envoyé",
      success: "Merci, c'est bien reçu. Je vous réponds dans les deux jours.",
      // Rendu : error.text + lien LinkedIn (error.link) + error.end.
      error: {
        text: "L'envoi n'a pas marché. Réessayez, ou écrivez-moi sur",
        link: "LinkedIn",
        end: ".",
      },
      // Objet de l'e-mail reçu via Web3Forms (ne s'affiche pas sur la page).
      emailSubject: "Nouveau message depuis harena.systems (FR)",
    },
  },

  // Pied de page
  footer: {
    copyright: "© 2026 Harena Juan Rabarijaona",
    linkedin: "LinkedIn",
  },
};

export type Content = typeof fr;
