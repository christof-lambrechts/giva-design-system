# Question transition

Statut : en cours. Figma : page « aucune (comportement ajouté dans le code) », set —. Code : `src/components/molecules/QuestionTransition/`.

## À quoi il sert
Passage d'une question à l'autre, à la manière de Typeform : la question validée part vers le haut en s'effaçant, la suivante arrive du bas. En arrière, c'est l'inverse.

## Propriétés
`id` (la question affichée), `direction` forward · back, `children`.

## Jetons
Déplacement de `space/96`. Durées 300 ms (sortie) et 420 ms (entrée, après 140 ms), courbe `motion/easing/standard` : pas de jeton de durée longue dans Figma.

## Accessibilité
Coupé si l'utilisateur a demandé moins d'animations. La question qui sort est retirée de la lecture d'écran et ne reçoit plus le clavier.

## Ce qui reste ouvert
À dessiner ou à décrire dans Figma (jetons de durée et de distance).
