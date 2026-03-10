# Guide rapide d’édition (sans code)

Ce site est alimenté par un seul fichier de contenu et des images dans le dossier `public`.
Vous avez uniquement besoin de :
1. Ajouter ou remplacer des images dans le dossier `public/`.
2. Modifier le fichier `src/content.js`.

Ce guide explique les actions courantes.

## 1) Ajouter un nouveau produit

Tout se fait dans `src/content.js`, dans la liste `products`.

### Étapes
1. Copiez un produit existant (un bloc complet entre `{` et `}`).
2. Collez-le à la fin de la liste `products`.
3. Modifiez les champs suivants :

- `id` : identifiant unique (ex: `table-ronde-totorito`).
- `nom` : nom affiché.
- `description` : 1 à 2 phrases.
- `bois`, `pietement`, `dimensions`, `tarifs` : chaque élément encadré par "" est sur une ligne différente.
- `surMesure` : laisser `baseSurMesure` (recommandé) pour avoir le même texte à chaque fois.
- `photos` : liste des images du produit.
- `video` : optionnel (peut être supprimé si pas de vidéo).
- `avant` : image “avant transformation” (obligatoire pour l’affichage actuel).

### Exemple (structure)
```js
{
  id: "nouveau-produit",
  nom: "Nom du produit",
  description: [
    "Phrase 1.",
    "Phrase 2."
  ],
  bois: ["Ligne 1", "Ligne 2"],
  pietement: ["Ligne 1", "Ligne 2"],
  dimensions: ["Ligne 1", "Ligne 2"],
  tarifs: ["Tarif TTC : 123€*", "* Hors livraison."],
  surMesure: baseSurMesure,
  photos: [
    "photos-compressed/7.1-Nom photo 1.jpg",
    "photos-compressed/7.2-Nom photo 2.jpg"
  ],
  video: "photos/.../video.mp4",
  avant: "photos/.../AVANT nom.png"
}
```

## 2) Ajouter des images pour un produit

### Où mettre les fichiers
- Dossier : `public/photos-compressed`

### Convention de nommage (important)
Le site utilise une numérotation du type :
```
1.1-Nom de la photo.jpg
1.2-Nom de la photo.jpg
...
2.1-Nom de la photo.jpg
```
- Le premier chiffre = numéro du produit (ordre d’affichage).
- Le second = numéro de la photo.

Exemple pour un nouveau 7ᵉ produit :
```
7.1-Mon produit vue 1.jpg
7.2-Mon produit vue 2.jpg
7.3-Mon produit détail.jpg
```

### Mettre à jour `photos`
Dans le produit correspondant, ajoutez les chemins exacts des fichiers :
```js
photos: [
  "photos-compressed/7.1-Mon produit vue 1.jpg",
  "photos-compressed/7.2-Mon produit vue 2.jpg"
]
```

## 3) Texte alternatif des images (accessibilité)

Dans `photoDescriptions`(à partir de la ligne 9), chaque produit a une liste de descriptions.
Ces textes servent à décrire les images pour le référencement, les malvoyants, etc.

### Exemple
```js
photoDescriptions: {
  "nouveau-produit": [
    "Nom du produit - vue principale",
    "Nom du produit - détail"
  ]
}
```

### Règle
- Le nombre de descriptions doit être identique au nombre d’images dans `photos`.
- L’ordre doit être le même.

## 4) Ajouter une vidéo (optionnel)

Si un produit a une vidéo :
1. Placez la vidéo dans `public` (ex: `public/photos/mon-produit/video.mp4`).
2. Ajoutez la ligne `video: "photos/mon-produit/video.mp4"` dans le produit.

Si vous ne voulez pas de vidéo, supprimez complètement la ligne `video`.

## 5) Modifier la politique de confidentialité

Le contenu se trouve dans la partie `privacy` dans `src/content.js`.
Vous pouvez modifier :
- `titre`
- `intro`
- `sections` (titres + textes)

## 6) Ajouter/Modifier les mentions légales

Dans `legal` (`src/content.js`).

## 7) Publier les changements

Il faut me les envoyer pour que fasse un push git.