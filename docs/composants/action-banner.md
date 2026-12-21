# Action banner

Statut : en cours (Figma ❌). Figma : page « 🎯 Organismes / Action banner », set 17488:153. Code : `src/components/organisms/ActionBanner/`.

## À quoi il sert
Bandeau d'action de l'accueil : une mascotte, une phrase en deux temps (le second sur une pastille de la couleur de marque) et une seule action.

## Propriétés
`title` (Figma `Title`), `keyword` et `showKeyword` (`Keyword`, `Show keyword`), `showMascot` et `mascot` (`Show mascot`), `showHalo` (`Show halo`), `actionLabel` et `onAction` (bouton exposé, Button Sm Black à pastille), `action` (remplace le bouton), `size` desktop · mobile.

## Jetons
`surface/action-banner/bg · halo · keyword`, `text/action-banner/keyword`, `radius/action-banner`, `radius/action-banner/keyword`, `space/action-banner/pad-x · pad-y · gap · phrase-gap · keyword/pad-x · keyword/pad-y`, ombre Shadow/MD.

## États et bornes
Desktop : une ligne, bouton à droite. Mobile : mascotte et phrase, puis le bouton en largeur pleine. Une seule action par bandeau. Le halo dépasse sous la carte : prévoir de l'air dessous.

## Ce qui reste ouvert
En sombre : la mascotte et le bouton noir se voient mal sur la carte (jetons sans valeur Dark adaptée). Le flou et l'opacité du halo sont réglés à l'œil, sans jeton.

## Mise à jour v0.12.0

- Le bandeau passe d'office en disposition mobile quand sa colonne est plus étroite que `size/savings-hero/max/md` (560).

## Mise à jour v0.14.1

- Mascotte à 80 (`space/80`), mot clé en graisse 600, bouton calé en bas sur ordinateur. À reporter dans Figma (64, 700, centré).
