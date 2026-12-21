# Question intro

Statut : essai du 21/12, pas de composant Figma. Code : `src/components/molecules/QuestionIntro/`.

## À quoi il sert
Introduction d'un parcours de saisie : ce qu'on va demander, combien de temps ça prend, et le raccourci du dépôt de contrat. Sur ordinateur, un bloc compact au-dessus de la première question. Sur mobile, un écran d'introduction suivi de « Commencer ».

## Propriétés
`title`, `text`, `facts` (repères courts : « 8 questions », « Environ 3 min »), `illustration` (défaut : contrat), `actionLabel` et `onAction` (bouton Secondary, « Déposer mon contrat »), `layout` inline · stacked, `as`.

## Jetons
Bloc blanc `surface/raised`, `radius/surface`, sans ombre (depuis v0.18.2). La tuile est calée en haut à gauche, le bouton est sous le texte. Tuile de l'illustration : `surface/soft-blue`, `radius/card`, 80 (inline) ou 96 (stacked). Repères : Marker Sm Blue sans point. Écarts `space/stack/lg · md · xs`.

## Règles
- Une seule action dans le bloc, en Secondary : l'action principale de l'écran reste « Continuer » ou « Commencer ».
- Le bloc disparaît dès la deuxième question ou après un dépôt.

## Ce qui reste ouvert
À dessiner dans Figma si l'essai est retenu (composant, tailles de la tuile).

## Mise à jour v0.18.3

- Bloc d'aide (`helpText`, `helpActionLabel`, `onHelp`) : pastille du support, une phrase et un lien pour contacter le service, sur un fond `surface/subtle`. Dans le tunnel, il remplace les repères (`facts` reste disponible mais n'est plus employé).

## Mise à jour v0.18.7

- L'aide n'est plus dans le bloc blanc : bandeau séparé sous le bloc, fond `gradient/jaune`, `radius/surface`, texte et pastille en `color/blue/950` dans les deux modes (le dégradé reste clair en sombre). Lien souligné.

## Mise à jour v0.19.5

- Description : largeur maximale `size/journey/head/max/sm` (480), retours à la ligne équilibrés (`text-wrap: balance`). Le bloc garde sa largeur. Bouton Xs en disposition `inline` (Md en `stacked`).

## Mise à jour v0.23.4

- Disposition `stacked` : tuile 64 et dessin 48 (au lieu de 96 et 72), écart `space/stack/md`. `QuestionIntroHelp` est exporté pour poser le bandeau d'aide seul.
- La largeur maximale de la description (480, retours équilibrés) ne s'applique qu'en `inline`. En `stacked`, le texte prend la largeur du bloc.
