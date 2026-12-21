# Header / Brand

Statut : en cours (Figma ❌). Figma : page « 🧭 Organismes / Header / Brand », set 16556:418. Code : `src/components/organisms/HeaderBrand/`.

## À quoi il sert
Bandeau de marque des parcours : logo, retour vers la liste, action d'aide.

## Propriétés
`onBack` et `backLabel` (`Show back`), `showLogo`, `partnerLogo` (`Show partner logo`), `action` (`Show action`), `exit` (`Show exit`), `showBorder` (`Show border`), `size` sm · md · lg, `surface` transparent · raised.

## Jetons
`size/header/*`, `space/header/*/pad-x`, `space/header/*/gap`, `space/header-brand/actions-gap`.

## Accessibilité
Élément `header` ; le retour a un nom explicite (« Revenir à mes contrats »).

## Ce qui reste ouvert
`Show progress` (jauge sur le bord bas) n'est pas codé.

## Mise à jour v0.16.0

- `context` : un rappel du contrat à la place du logo (`HeaderContext` : avatar de l'assureur, type de contrat, précision). Demande de Christof pour le tunnel de questions ; absent de Figma, à y reporter.

## Mise à jour v0.16.1

- `backText` : libellé affiché à côté de la flèche de retour (« Mes contrats » sur ordinateur). Sur mobile, le retour reste une flèche seule. Absent de Figma (le retour y est un bouton icône), à y reporter.

## Mise à jour v0.18.0

- `compact` : bandeau de 56 de haut (`size/nav/height/sm`) pour l'écran de saisie. Figma : 108 en Lg, 72 en Md et Sm.

## Mise à jour v0.18.4

- `compact` passe à 72 de haut (`size/header/md`) : 56 était trop réduit. Sur ordinateur, Figma est à 108 en Lg.

## Mise à jour v0.18.5

- Le bouton retour avec libellé (`backText`) est en Ghost au lieu de Secondary.

## Mise à jour v0.19.0 · sélecteur de contrat

`HeaderContextSwitcher` remplace `HeaderContext` quand la personne a plusieurs contrats à compléter. Essai du 21/12, absent de Figma.

- Propriétés : `options` (`id`, `visual`, `title`, `subtitle`, `meta`), `activeId`, `onSelect`, `label`, `size` (sm : sans précision, pour le mobile).
- Comportement : le bloc ouvre une liste sous lui (4 d'écart), le contrat en cours est coché ; clic dehors ou Échap referme ; flèches haut et bas pour parcourir ; le focus revient sur le bloc.
- Jetons : `radius/card`, `radius/dropdown/item`, `space/dropdown/md/*`, `surface/raised`, `surface/soft-blue`, `action/veil/bg`, `Shadow/MD`, largeur minimale `size/tooltip/width/md`.
- Reste ouvert : pas de composant Dropdown menu codé, la liste est propre à ce bloc ; à dessiner dans Figma si l'essai est gardé.

## Mise à jour v0.19.1 · bandeau flottant

- `floating` : fond `surface/raised`, `radius/surface`, contour `border/subtle`, pas d'ombre ; marge intérieure 28 (`space/stack/md` + `space/stack/sm`) pour que son contenu tombe à l'aplomb du contenu d'un bloc placé dessous. La marge autour du bandeau est portée par l'écran. Essai du 21/12, absent de Figma.

## Mise à jour v0.19.3

- `floating` : marge intérieure 16 (`space/stack/md`). Avec un bouton retour Sm (marge 12), la flèche tombe à 28 du bord du bloc, à l'aplomb du contenu d'un bloc de sommaire placé dessous.

## Mise à jour v0.19.6

- `floating` : plus de contour, le fond seul.
