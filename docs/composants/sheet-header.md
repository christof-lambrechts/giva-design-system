# Sheet header

Statut : en cours (Figma ❌). Figma : page « 🧭 Molécules / Sheet header », set 16444:292. Code : `src/components/molecules/SheetHeader`.

En-tête d'une feuille mobile ou d'un panneau : retour, titre, description, croix.

## API
`title`, `description` (`Show description`), `onBack` (`Show back`), `onClose` (`Show close`), `illustration` (`Show illustration`), `size` sm · md · lg, `align` left · center, `as`, `titleId`.

## Règles
- Centré : quand un seul des deux boutons est présent, un espace de même largeur est réservé de l'autre côté pour que le titre reste au milieu.
- `titleId` sert à nommer la feuille (`aria-labelledby`).

## Jetons
Écart `space/12`, textes `space/4`, boutons icône Ghost (Md, Sm en taille Sm). Titre H5 · H4 · H3.
