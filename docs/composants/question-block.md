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
