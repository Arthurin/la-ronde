export const siteContent = {
  nom: "La rOnde",
  url: "la-ronde-par-meublez-main.fr",
  accroche: "Créations pour arrondir les angles",
  accueil: [
    "Bienvenue au cœur de la collection La rOnde, imaginée et réalisée artisanalement près de Rennes.",
    "Je vous propose du mobilier de qualité, alliant mes deux passions : le bois massif de seconde-main et les meubles des années 60 à 80."
  ],
  photoDescriptions: {
    "formitable": [
      "TAM 1 FORMITABLE Juin 2024 -1",
      "TAM 1 FORMITABLE Juin 2024-2",
      "TAM 1 FORMITABLE Juin 2024-3",
      "TAM 1 FORMITABLE Juin 2024-5",
      "TAM 1 FORMITABLE Juin 2024-6",
    ],
    "ecoliere": [
      "Console L'\u00e9coli\u00e8re LARGE",
      "Console L'\u00e9coli\u00e8re COIN",
      "Console L'\u00e9coli\u00e8re PIED",
      "Console L'\u00e9coli\u00e8re DESSUS",
      "Console L'\u00e9coli\u00e8re CONTEXTE",
      "Console L'\u00e9coli\u00e8re ORDI",
    ],
    "tricoteuse": [
      "Console La Tricoteuse Biais LARGE",
      "Console La Tricoteuse PROFIL DESSUS",
      "Console La Tricoteuse PLIEE",
      "Console La Tricoteuse DETAILS PIED",
      "Console La Tricoteuse CONTEXTE",
      "Console La Tricoteuse DETAILS DESSUS ",
      "Console La Tricoteuse PROFIL PIEDS",
    ],
    "vue-a-la-tele": [
      "Desserte Vue \u00e0 la t\u00e9l\u00e9 PLANTE LARGE",
      "Desserte Vue \u00e0 la t\u00e9l\u00e9 LARGE",
      "Desserte Vue \u00e0 la t\u00e9l\u00e9 DESSUS",
      "Desserte Vue \u00e0 la t\u00e9l\u00e9 CONTEXTE",
    ],
    "chaises-formitables": [
      "Chaise LARGE plante",
      "Chaise  PROCHE",
      "Chaise D\u00e9tails ARRIERE",
      "Chaise ASSISE",
    ],
    "tabourets-formitables": [
      "Tabouret LARGE",
      "Tabouret DETAIL",
      "Tabourets PAIRE",
      "Tabourets PILE",
    ]
  },
  contact: {
    titre: "CONTACT",
    intro: "Pour toutes demandes d'informations, de devis ou de partenariats :",
    tel: "07 56 93 88 92",
    mail: "meublezmain@gmail.com"
  },
  artisane: {
    nom: "Camille Serrazin",
    role: "Menuisière Créatrice",
    bio: [
      "Diplômée du CAP menuisier-fabricant en 2017.",
      "Atelier situé à Brie, près de Rennes (35). Visites sur rendez-vous uniquement."
    ]
  },
  legal: [
    "Propriétaire/Éditeur du site : Meublez Main / Camille Serrazin",
    "Hébergeur : Vercel Inc., 340 S Lemon Ave #4133, Walnut, CA 91789, USA",
    "Siège social : Le Grand long pré, 35150 BRIE",
    "07 56 93 88 92 - meublezmain@gmail.com",
    "SIRET : 85042888900024",
    "Code NAF/APE : 31.09B",
    "Responsable de la publication : Camille Serrazin",
    "Crédit photos : Lara Laigneau, Camille Serrazin"
  ],
  privacy: {
    titre: "Politique de confidentialité",
    intro:
      "Ce site vitrine ne collecte pas de données via formulaire, ne dépose aucun cookie de suivi et n’utilise aucun outil d’analytics.",
    sections: [
      {
        titre: "Responsable du traitement",
        texte: "Camille Serrazin – Meublez Main."
      },
      {
        titre: "Données collectées",
        texte:
          "Uniquement celles fournies volontairement par l’utilisateur lors d’un contact direct."
      },
      {
        titre: "Durée de conservation",
        texte:
          "Les échanges sont conservés le temps nécessaire au traitement de la demande."
      },
      {
        titre: "Droits",
        texte:
          "Vous pouvez demander l’accès, la rectification ou la suppression de vos données en écrivant à meublezmain@gmail.com."
      }
    ]
  }
};

const baseSurMesure =
  "Vous avez le même meuble et vous y attachez une valeur sentimentale (souvenirs, héritage familial...) ? Je peux travailler à partir de votre propre meuble et lui donner une nouvelle vie. Devis sur demande (photos et dimensions).";

export const products = [
  {
    id: "formitable",
    nom: "La Formitable, table à manger",
    description: [
      "La célèbre table des années 70 et 80, aux lignes indémodables !",
      "Grand format pour ce modèle puisqu'elle accueille jusqu'à 8 convives."
    ],
    bois: [
      "Les panneaux d'origine en Formica laissent place à de beaux panneaux épais en pin massif.",
      "Bois de seconde-main : ici, le pin massif provient de palettes à usage unique n'ayant reçu aucun traitement chimique.",
      "Méticuleusement sélectionnées pour les qualités structurelles et esthétiques du bois, elles sont totalement démontées afin d'être valorisées pour une nouvelle vie.",
      "Les rallonges se tirent facilement. Une poignée passe-doigts a été creusée sous chacune pour faciliter la manipulation.",
      "Finitions soignées pour un aspect et un toucher très doux. Application d'une huile incolore qui protège et nourrit le bois tout en conservant un aspect naturel clair."
    ],
    pietement: [
      "Structure tubulaire métallique soigneusement nettoyée.",
      "Traces d'usure et d'oxydation normales.",
      "Cabochons de pieds neufs."
    ],
    dimensions: [
      "Épaisseur du plateau : 2,5 cm",
      "Longueur sans rallonge : 1m20 (4 à 6 convives)",
      "Longueur avec 1 rallonge : 1m55 ; avec deux rallonges : 1m90 (6 à 8 convives)",
      "Profondeur : 75 cm",
      "Hauteur : 76 cm"
    ],
    tarifs: ["Tarif TTC : 680€*", "* Hors livraison."],
    surMesure: baseSurMesure,
    photos: [
      "photos-compressed/1.1-TAM 1 FORMITABLE Juin 2024 -1.jpg",
      "photos-compressed/1.2-TAM 1 FORMITABLE Juin 2024-2.jpg",
      "photos-compressed/1.3-TAM 1 FORMITABLE Juin 2024-3.jpg",
      "photos-compressed/1.4-TAM 1 FORMITABLE Juin 2024-5.jpg",
      "photos-compressed/1.5-TAM 1 FORMITABLE Juin 2024-6.jpg"
    ],
    video: "photos/table à manger 1 FORMITABLE Juin 2024/TAM 1 FORMITABLE Juin 2024-Vidéo.mp4",
    avant: "photos/Photos séparées avant transformation/AVANT Formitable 1.png"
  },
  {
    id: "ecoliere",
    nom: "L'Ecolière, console",
    description: [
      "Ancien pupitre d'écoliers des années 60.",
      "Sa faible profondeur et son magnifique plateau en chêne rosé en font une console parfaite dans l'entrée ou la chambre."
    ],
    bois: [
      "Le plateau d'origine en aggloméré a été déposé et laisse place à un magnifique nouveau plateau épais en chêne massif.",
      "Bois de seconde-main : ici, le chêne provient de portes en chêne massif mises au rebut.",
      "Méticuleusement sélectionnées pour la qualité du bois, elles sont totalement démontées et débitées en planches afin d'être valorisées pour une nouvelle vie.",
      "Finitions soignées pour un aspect et un toucher très doux. Application d'une huile incolore qui protège et nourrit le bois tout en conservant un aspect naturel."
    ],
    pietement: [
      "Structure tubulaire métallique soigneusement nettoyée (pieds et casiers).",
      "Traces d'usure et d'oxydation normales.",
      "Cabochons de pieds neufs."
    ],
    dimensions: [
      "Longueur 126 cm, Hauteur 74 cm, Profondeur 45 cm.",
      "Hauteur sous les casiers : 56 cm."
    ],
    tarifs: ["Tarif TTC : 400€*", "* Hors livraison."],
    surMesure: baseSurMesure,
    photos: [
      "photos-compressed/2.1-Console L'\u00e9coli\u00e8re LARGE.jpg",
      "photos-compressed/2.2-Console L'\u00e9coli\u00e8re COIN.jpg",
      "photos-compressed/2.3-Console L'\u00e9coli\u00e8re PIED.jpg",
      "photos-compressed/2.4-Console L'\u00e9coli\u00e8re DESSUS.jpg",
      "photos-compressed/2.5-Console L'\u00e9coli\u00e8re CONTEXTE.jpg",
      "photos-compressed/2.6-Console L'\u00e9coli\u00e8re ORDI.jpg"
    ],
    avant: "photos/Photos séparées avant transformation/AVANT Console l'Ecolière.png"
  },
  {
    id: "tricoteuse",
    nom: "La Tricoteuse, console",
    description: [
      "Ancienne table de machine à tricoter Singer.",
      "Une console peu profonde qui trouvera facilement sa place dans une entrée, le salon ou la chambre."
    ],
    bois: [
      "Le plateau d'origine en aggloméré a été déposé et laisse place à un magnifique nouveau plateau épais en chêne massif.",
      "Bois de seconde-main : ici, le chêne provient de portes en chêne massif mises au rebut.",
      "Méticuleusement sélectionnées pour la qualité du bois, elles sont totalement démontées et débitées en planches afin d'être valorisées pour une nouvelle vie.",
      "Finitions soignées pour un aspect et un toucher très doux. Application d'une huile incolore qui protège et nourrit le bois tout en conservant un aspect naturel."
    ],
    pietement: [
      "Structure tubulaire métallique soigneusement restaurée (peinture vert foncée).",
      "Cabochons de pieds neufs."
    ],
    dimensions: [
      "Pieds entièrement rabattables.",
      "Longueur 110 cm, Profondeur 35 cm, Hauteur 76,5 cm.",
      "Encombrement au sol (piétement ouvert) : 131 cm x 45 cm."
    ],
    tarifs: ["Tarif TTC : 420€*", "* Hors livraison."],
    surMesure: baseSurMesure,
    photos: [
      "photos-compressed/3.1-Console La Tricoteuse Biais LARGE.jpg",
      "photos-compressed/3.2-Console La Tricoteuse PROFIL DESSUS.jpg",
      "photos-compressed/3.3-Console La Tricoteuse PLIEE.jpg",
      "photos-compressed/3.4-Console La Tricoteuse DETAILS PIED.jpg",
      "photos-compressed/3.5-Console La Tricoteuse CONTEXTE.jpg",
      "photos-compressed/3.6-Console La Tricoteuse DETAILS DESSUS .jpg",
      "photos-compressed/3.7-Console La Tricoteuse PROFIL PIEDS.jpg"
    ],
    avant: "photos/Photos séparées avant transformation/AVANT Console La Tricoteuse.png"
  },
  {
    id: "vue-a-la-tele",
    nom: "« Vue à la télé », desserte",
    description: ["Charmante desserte roulante, ancienne table TV des années 60."],
    bois: [
      "Les deux plateaux d'origine en résine vitrifiée ont été déposés et remplacés par des panneaux réalisés en pin massif.",
      "Bois de seconde-main, essentiellement résineux (pin, mélèze...).",
      "Sélection méticuleuse pour ses qualités structurelles et esthétiques.",
      "Provenance : palettes à usage unique n'ayant reçu aucun traitement chimique, vieux meubles ou aménagements mis au rebut.",
      "Finitions soignées pour un aspect et un toucher très doux. Application d'une huile incolore qui protège et nourrit le bois tout en conservant un aspect naturel très clair.",
      "Teintes plus foncées ou colorées également disponibles."
    ],
    pietement: [
      "Structure tubulaire métallique soigneusement restaurée (peinture noire).",
      "Les roulettes d'origine sont fonctionnelles et présentent quelques charmantes traces d'usure (oxydation)."
    ],
    dimensions: [
      "Plateau supérieur : Longueur 71,5 cm, Profondeur 37,5 cm.",
      "Hauteur totale : 71 cm.",
      "Encombrement au sol : Profondeur 44,5 cm."
    ],
    tarifs: ["Tarif TTC : 200€*", "* Hors livraison."],
    surMesure: baseSurMesure,
    photos: [
      "photos-compressed/4.1-Desserte Vue \u00e0 la t\u00e9l\u00e9 PLANTE LARGE.jpg",
      "photos-compressed/4.2-Desserte Vue \u00e0 la t\u00e9l\u00e9 LARGE.jpg",
      "photos-compressed/4.3-Desserte Vue \u00e0 la t\u00e9l\u00e9 DESSUS.jpg",
      "photos-compressed/4.4-Desserte Vue \u00e0 la t\u00e9l\u00e9 CONTEXTE.jpg"
    ],
    avant: "photos/Photos séparées avant transformation/AVANT Desserte Vue à la tv.png"
  },
  {
    id: "chaises-formitables",
    nom: "Les chaises Formitables",
    description: ["Les célèbres chaises des années 70 et 80, aux lignes indémodables."],
    bois: [
      "Assise et dossier d'origine en Formica ou en Skai, remplacés par une assise en bois massif.",
      "Bois de seconde-main, essentiellement résineux (pin, mélèze...).",
      "Sélection méticuleuse pour ses qualités structurelles et esthétiques.",
      "Provenance : palettes à usage unique n'ayant reçu aucun traitement chimique, vieux meubles ou aménagements mis au rebut.",
      "Finitions soignées pour un aspect et un toucher très doux. Application d'une huile incolore qui protège et nourrit le bois tout en conservant un aspect naturel très clair.",
      "Teintes plus foncées ou colorées également disponibles."
    ],
    pietement: [
      "Structure tubulaire métallique d'origine soigneusement nettoyée et traitée anti-rouille.",
      "Traces d'usure et d'oxydation normales.",
      "Cabochons de pieds neufs."
    ],
    dimensions: [
      "Empilables les unes sur les autres.",
      "Assise : L 37,5 x P 35 cm.",
      "Hauteur assise : 43,7 cm.",
      "Plusieurs pièces disponibles. En stock ou fabriquées à la commande."
    ],
    tarifs: [
      "Tarifs TTC :",
      "À l'unité : 65€*",
      "La paire : 120€*",
      "Tarif dégressif au-delà de 10 unités.",
      "* Hors livraison."
    ],
    surMesure:
      "Vous avez les mêmes et vous y attachez une valeur sentimentale (souvenirs, héritage familial...) ? Je peux travailler à partir de vos propres meubles et leur donner une nouvelle vie. Devis sur demande (photos et dimensions).",
    photos: [
      "photos-compressed/5.1-Chaise LARGE plante.jpg",
      "photos-compressed/5.2-Chaise  PROCHE.jpg",
      "photos-compressed/5.3-Chaise D\u00e9tails ARRIERE.jpg",
      "photos-compressed/5.4-Chaise ASSISE.jpg"
    ],
    avant: "photos/Photos séparées avant transformation/AVANT chaise formitable.png"
  },
  {
    id: "tabourets-formitables",
    nom: "Les tabourets Formitables",
    description: ["Les célèbres tabourets des années 70 et 80, aux lignes indémodables."],
    bois: [
      "Assise d'origine en Formica ou en Skai, remplacée par une assise en bois massif.",
      "Bois de seconde-main, essentiellement résineux (pin, mélèze...).",
      "Sélection méticuleuse pour ses qualités structurelles et esthétiques.",
      "Provenance : palettes à usage unique n'ayant reçu aucun traitement chimique, vieux meubles ou aménagements mis au rebut.",
      "Finitions soignées pour un aspect et un toucher très doux. Application d'une huile incolore qui protège et nourrit le bois tout en conservant un aspect naturel très clair.",
      "Teintes plus foncées ou colorées également disponibles."
    ],
    pietement: [
      "Structure tubulaire métallique d'origine soigneusement nettoyée et traitée anti-rouille.",
      "Traces d'usure et d'oxydation normales.",
      "Cabochons de pieds neufs.",
      "Les pieds peuvent différer légèrement les uns des autres (tubes droits ou affinés...)."
    ],
    dimensions: [
      "Empilables les uns sur les autres.",
      "Assise carrée : 26 x 26 cm. Épaisseur 2 cm minimum.",
      "Hauteur totale : 45 cm environ, +/- 2 cm selon piétements d'origine.",
      "Encombrement au sol : environ 30 x 30 cm, +/- 2 cm.",
      "Plusieurs pièces disponibles. En stock ou fabriquées à la commande."
    ],
    tarifs: [
      "Tarifs TTC :",
      "À l'unité : 40€*",
      "La paire : 70€*",
      "Tarif dégressif au-delà de 10 unités.",
      "Assise seule à visser sur votre propre tabouret en Formica ou en Skai : 25€*",
      "* Hors livraison."
    ],
    surMesure:
      "Vous avez les mêmes et vous y attachez une valeur sentimentale (souvenirs, héritage familial...) ? Je peux travailler à partir de vos propres meubles et leur donner une nouvelle vie. Devis sur demande (photos et dimensions).",
    photos: [
      "photos-compressed/6.1-Tabouret LARGE.jpg",
      "photos-compressed/6.2-Tabouret DETAIL.jpg",
      "photos-compressed/6.3-Tabourets PAIRE.jpg",
      "photos-compressed/6.4-Tabourets PILE.jpg"
    ],
    avant: "photos/Photos séparées avant transformation/AVANT tabouret Formitable.png"
  }
];
