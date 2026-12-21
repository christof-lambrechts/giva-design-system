# Top bar

Statut : en cours (Figma ❌). Figma : page « 🧭 Organismes / Top bar », set 110:68. Code : `src/components/organisms/TopBar/`.

## À quoi il sert
En-tête de page : titre, chapô, retour, aide, recherche et action principale.

## Propriétés
`title`, `subtitle`, `onBack` et `backLabel` (`Show back`), `onHelp` (`Show help`), `search` (`Show search`), `action` (`Show action`), `showDivider`, `size` sm · md · lg, `inset` default · surface · none, `as` h1 · h2.

## Jetons
`size/nav/height/*`, `space/nav/*/gap`, `space/nav/*/pad-x`, `space/nav/surface/pad-x`, `space/nav/none/pad-x`, `space/nav/title-gap`, `size/bar/rule`.

## Accessibilité
Le titre est le titre de la page (`h1` par défaut). Avec `onBack`, il nomme la page où mène le retour.

## Ce qui reste ouvert
La recherche est un emplacement : y passer un Input.
