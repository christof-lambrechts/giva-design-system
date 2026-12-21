# Journey action bar

Statut : en cours (Figma ❌). Figma : page « 🧭 Organismes / Journey action bar », set 311:63. Code : `src/components/organisms/JourneyActionBar/`.

## À quoi il sert
Les actions d'un écran de parcours : progression, retour ou sommaire, poursuite.

## Propriétés
`continueLabel`, `onContinue`, `continueDisabled`, `onBack` et `backLabel` (`Back = Visible`), `questionsLabel` et `onQuestions` (`Back = Questions`), `progress` (`Show progress`), `secondary`, `placement` footer · inline, `size` sm · md · lg.

## Jetons
`space/journey-bar/pad-x/*`, `pad-y/*`, `gap/*`, `size/gauge/height/sm`.

## Accessibilité
Continuer reste visible et désactivé tant qu'il n'y a pas de réponse.

## Ce qui reste ouvert
`Show home indicator` (barre d'accueil iOS) n'est pas codé.

## Mise à jour v0.17.0

- `fullWidth` : Continuer sur toute la largeur (écran d'introduction mobile, « Commencer »). Seul dans un pied, le bouton est sinon calé à droite.

## Mise à jour v0.23.3

- `buttonSize` : taille des boutons indépendante de celle de la barre. Sur mobile, employer md (48 de haut) : le Sm de Figma (40) est petit au doigt pour l'action principale. Écart à reporter dans Figma.
