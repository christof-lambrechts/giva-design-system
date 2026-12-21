# Question block

Statut : en cours (Figma ❌). Figma : page « 💬 Organismes / Question block », set 16857:597. Code : `src/components/organisms/QuestionBlock/`.

## À quoi il sert
La question centrale du parcours de saisie : repères, question en bulle, zone de réponse alignée sous le texte de la question.

## Propriétés
`question`, `eyebrow` (`Show eyebrow`), `required` (`Show required`), `prefilled` (`Show prefilled`), `help`, `children` (la zone de réponse, Figma `Type`), `size` lg · sm, `as`.

## Jetons
`space/stack/lg · sm · xs`, `size/avatar/dim/sm` (retrait de la réponse), Marker Sm Blue, Red, Orange.

## Accessibilité
La zone de réponse est un groupe nommé par la question.

## Ce qui reste ouvert
Le `Type` de Figma devient le contenu : Text, Long text, Date, Yes or no, Single et Multiple choice sont montés dans le prototype. Number picker, Dropdown, Search et Upload ne sont pas encore codés (Number passe par un Input). Le Callout « Pré-rempli » sous la réponse n'est pas codé.

## Mise à jour v0.17.1

- `showAvatar` : `false` retire l'avatar, la zone de réponse s'aligne au bord gauche. Essai du 21/12, absent de Figma.
- Règle d'écran : le séparateur de catégorie (Divider Label) ne se pose qu'à la première question d'une catégorie.

## Mise à jour v0.18.1

- Les repères n'ont plus de point (Marker `Show dot` = non). Figma les montre avec un point : à reporter.

## Mise à jour v0.20.1 · aide en encart

- `helpLabel` : libellé du lien d'aide.
- `helpPlacement` : `inline` (défaut, l'aide s'ouvre sous la question) ou `aside` (taille lg : encart de 240 à droite de la question, fond `surface/soft-blue`, `radius/card`, titre en `text/link`, bouton Fermer). L'encart n'apparaît qu'au clic sur le lien ; le lien porte `aria-expanded` et `aria-controls`. En sm, toujours sous la question.
- Écart : dans l'application, l'encart est affiché d'office.

## Mise à jour v0.20.2 · colonne d'aide

- `helpTarget` : l'élément de la colonne d'aide de l'écran (240, entre la question et le rail). Avec `helpPlacement="aside"`, l'encart s'y affiche, calé sur le haut du bloc de question ; la colonne de la question ne change pas de largeur. Sans `helpTarget`, l'encart reste à droite dans le bloc.
- Grille de l'écran sur ordinateur : sommaire 328 · question (souple, 760 au plus) · aide 240 · rail.
