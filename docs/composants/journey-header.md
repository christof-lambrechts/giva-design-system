# Journey header

Statut : en cours (Figma ❌). Figma : page « 🧭 Molécules / Journey header », set 306:4466. Code : `src/components/molecules/JourneyHeader`.

Bloc d'introduction d'un écran de parcours : étiquette, titre, chapô, visuel ou chargeur. Il fige les largeurs de colonne (480 · 582 · 752).

## API
`tag` (Figma `Show tag`), `title`, `intro` (`Show intro`), `illustration` (`Visual = Tile`), `loading` (`Visual = Loading`, vrai ou un avancement de 0 à 100), `onAction` et `actionLabel` (`Show action`, bouton icône Primary « + » à droite du bloc texte, aligné en haut), `size` sm · md · lg, `align` left · center, `as`.

## Règles
- Centré pour les écrans de choix et de résultat, à gauche pour les formulaires.
- Le titre est le `h1` de l'écran par défaut.

## Jetons
`size/journey-head/max/*`, `space/journey-head/gap/*`, `tag-gap/*`, `action-gap`, visuel par Avatar Rounded (Md · Xl · Xxl). Titre H5 · H4 · H3, chapô Body 14 · 16 · 18.
