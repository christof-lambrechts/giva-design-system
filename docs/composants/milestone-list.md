# Milestone list

Statut : en cours (Figma ❌). Figma : page « 📊 Organismes / Milestone list », set 128:351. Code : `src/components/organisms/MilestoneList/`.

## À quoi il sert
La liste des étapes du parcours : celles du client, un séparateur, puis ce que Giva prend en charge. C'est la frontière que la maquette rend visible.

## Propriétés
`title`, `subtitle`, `counter` (badge « 2 sur 5 »), `progress` et `progressLabel` (`Show progress`), `steps` et `givaSteps` (étapes exposées, mêmes propriétés que Milestone avec un `id`), `dividerLabel`, `actionLabel` et `onAction` (`Show action`), `size` desktop · mobile, `variant` plain · outline (Figma `Style`), `density` detailed · compact (`Density`).

## Règles
- Plain : bloc blanc sans contour, sur le fond teinté de l'espace client. Outline : contour, sur une page blanche.
- Compact (colonne de droite de l'accueil) : pas de sous-titre ni de bouton de pied ; seule l'étape en cours garde son détail ; les étapes à venir perdent leur badge.
- La dernière étape du client a un connecteur en pointillé par défaut.

## Jetons
`space/task/md · sm/pad` et `gap`, `radius/surface`, `surface/raised`, `surface/page` + `border/subtle`.

## Ce qui reste ouvert
« Progress / Labelled » (libellé, valeur, barre) est monté dans la liste : il n'est pas encore codé comme composant à part. Le bouton de pied a sa flèche au bord droit ; dans Figma elle suit le libellé.

## Mise à jour v0.19.6

- Le séparateur porte l'icône `giva-star` (16) devant son libellé.
