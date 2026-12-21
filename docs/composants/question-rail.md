# Question rail

Statut : en cours. Figma : page « 🧭 Molécules / Question rail », set 17098:32027 (trait 17098:28, aperçu 17098:35). Code : `src/components/molecules/QuestionRail/`.

## À quoi il sert
Rail de navigation du parcours de saisie sur ordinateur, dans la marge droite : un trait par question, pour voir où l'on en est et sauter à une question.

## Propriétés
`items` (`id`, `question`, `answer`, `status` empty · answered · to-check), `activeId`, `onSelect`.

## Jetons
`size/rail/hit-w · hit-h · tick · tick-near-2 · tick-near-1 · tick-active · thickness · preview-width`, `space/rail/gap · pad · offset · preview-pad · preview-gap`, `radius/rail/tick · preview`, `rail/tick-empty · answered · current · to-check`, `border/focus`.

## Accessibilité
Chaque trait est un bouton nommé (« Question 3 : …, répondu »). L'effet de loupe et l'aperçu s'ouvrent aussi au clavier.

## Ce qui reste ouvert
Seul le thème Light de l'aperçu est codé. Sur un écran de 1440, l'aperçu peut recouvrir le bord droit de la question en cours.

## Mise à jour v0.17.0

- `framed` : à l'essai, le rail dans un bloc arrondi (`radius/sm`) à fond léger (`action/veil/bg`, noir à 5 % en clair). Christof demandait environ 2 % : il n'existe pas de jeton à cette valeur, à créer dans Figma si l'essai est retenu.

## Mise à jour v0.18.0

- `framed` revu : fond à 3 % de la couleur des titres (mélange calculé, pas de jeton), traits au repos en `border/subtle-strong` (pas répondu) et `text/muted` (répondu) pour le contraste, bloc à la largeur des traits au repos. Au survol, les traits s'allongent vers la gauche, hors du bloc.
