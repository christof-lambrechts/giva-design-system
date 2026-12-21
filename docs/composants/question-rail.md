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
