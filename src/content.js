export const siteContent = {
  nom: "La rOnde",
  url: "la-ronde-par-meublez-main.fr",
  accroche: "Créations pour arrondir les angles",
  accueil: [
    "Bienvenue au cœur de la collection La rOnde, imaginée et réalisée artisanalement près de Rennes.",
    "Je vous propose du mobilier de qualité, alliant mes deux passions : le bois massif de seconde-main et les meubles des années 60 à 80."
  ],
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
    "Siège social : Le Grand long pré, 35150 BRIE",
    "07 56 93 88 92 - meublezmain@gmail.com",
    "SIRET : 85042888900024",
    "Code NAF/APE : 31.09B",
    "Responsable de la publication : Camille Serrazin",
    "Crédit photos : Lara Laigneau, Camille Serrazin"
  ]
};

const baseSurMesure =
  "Vous avez le même meuble et vous y attachez une valeur sentimentale (souvenirs, héritage familial...) ? Je peux travailler à partir de votre propre meuble et lui donner une nouvelle vie. Devis sur demande (photos et dimensions). Contactez-moi si vous êtes intéressé·e.";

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
      "photos/table à manger 1 FORMITABLE Juin 2024/TAM 1 FORMITABLE Juin 2024 -1.jpg",
      "photos/table à manger 1 FORMITABLE Juin 2024/TAM 1 FORMITABLE Juin 2024-2.jpg",
      "photos/table à manger 1 FORMITABLE Juin 2024/TAM 1 FORMITABLE Juin 2024-3.jpg",
      "photos/table à manger 1 FORMITABLE Juin 2024/TAM 1 FORMITABLE Juin 2024-5.jpg",
      "photos/table à manger 1 FORMITABLE Juin 2024/TAM 1 FORMITABLE Juin 2024-6.jpg"
    ],
    video: "photos/table à manger 1 FORMITABLE Juin 2024/TAM 1 FORMITABLE Juin 2024-Vidéo.mp4",
    avant: "photos/Photos séparées avant transformation/AVANT Formitable 1.jpg"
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
      "photos/Console l'Ecolière/1-Console L'écolière LARGE.JPG",
      "photos/Console l'Ecolière/2-Console L'écolière COIN.JPG",
      "photos/Console l'Ecolière/3-Console L'écolière PIED.JPG",
      "photos/Console l'Ecolière/4-Console L'écolière DESSUS.JPG",
      "photos/Console l'Ecolière/5-Console L'écolière CONTEXTE.JPG",
      "photos/Console l'Ecolière/6-Console L'écolière ORDI.JPG"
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
      "photos/Console la tricoteuse/1-Console La Tricoteuse Biais LARGE.JPG",
      "photos/Console la tricoteuse/2-Console La Tricoteuse PROFIL DESSUS.JPG",
      "photos/Console la tricoteuse/3-Console La Tricoteuse PLIEE.JPG",
      "photos/Console la tricoteuse/4-Console La Tricoteuse DETAILS PIED.JPG",
      "photos/Console la tricoteuse/5-Console La Tricoteuse CONTEXTE.JPG",
      "photos/Console la tricoteuse/6-Console La Tricoteuse DETAILS DESSUS .JPG",
      "photos/Console la tricoteuse/7-Console La Tricoteuse PROFIL PIEDS.JPG"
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
      "photos/Desserte Vue à la télé/1-Desserte Vue à la télé PLANTE LARGE.JPG",
      "photos/Desserte Vue à la télé/2-Desserte Vue à la télé LARGE.JPG",
      "photos/Desserte Vue à la télé/3-Desserte Vue à la télé DESSUS.JPG",
      "photos/Desserte Vue à la télé/4-Desserte Vue à la télé CONTEXTE.JPG"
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
      "Vous avez les mêmes et vous y attachez une valeur sentimentale (souvenirs, héritage familial...) ? Je peux travailler à partir de vos propres meubles et leur donner une nouvelle vie. Devis sur demande (photos et dimensions). Contactez-moi si vous êtes intéressé·e.",
    photos: [
      "photos/chaises FORMITABLES/1-Chaise LARGE plante.JPG",
      "photos/chaises FORMITABLES/2-Chaise  PROCHE.JPG",
      "photos/chaises FORMITABLES/3-Chaise Détails ARRIERE.JPG",
      "photos/chaises FORMITABLES/4-Chaise ASSISE.JPG"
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
      "Vous avez les mêmes et vous y attachez une valeur sentimentale (souvenirs, héritage familial...) ? Je peux travailler à partir de vos propres meubles et leur donner une nouvelle vie. Devis sur demande (photos et dimensions). Contactez-moi si vous êtes intéressé·e.",
    photos: [
      "photos/tabourets FORMITABLES/1-Tabouret LARGE.JPG",
      "photos/tabourets FORMITABLES/2-Tabouret DETAIL.JPG",
      "photos/tabourets FORMITABLES/3-Tabourets PAIRE.JPG",
      "photos/tabourets FORMITABLES/4-Tabourets PILE.JPG"
    ],
    avant: "photos/Photos séparées avant transformation/AVANT tabouret Formitable.png"
  }
];
