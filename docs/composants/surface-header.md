# Surface header

Statut : en cours (Figma ❌). Figma : page « 🧭 Organismes / Surface header », set 17333:26096. Code : `src/components/organisms/SurfaceHeader/`.

## À quoi il sert
En-tête d'un bloc blanc de l'espace client : la Top bar puis des onglets, avec un filet d'un bord à l'autre du bloc.

## Propriétés
Celles de Top bar (sans `inset`), plus `tabs` (`Show tabs`, une Tab bar sans son filet) et `showDivider`.

## Jetons
`space/surface/pad`, `radius/surface`, `size/border/1`, `border/subtle`.

## Accessibilité
Voir Top bar et Tab bar.

## Ce qui reste ouvert
À poser dans un `AppSurface` sans marge intérieure (`style={{ padding: 0 }}`).
