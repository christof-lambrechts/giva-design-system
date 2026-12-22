# Button group

Statut : en cours (Figma ❌). Figma : page « 🎯 Molécules / Button group », set 16872:250. Code : `src/components/molecules/ButtonGroup`.

Actions groupées dans un même cadre, séparées par des filets.

## API
`items` ({ id, label, icon, iconOnly, disabled, onClick }), `onMore` et `moreLabel` (`Content = Label and more`), `orientation`, `size` sm · md, `label` (nom du groupe).

## Quand ne pas l'employer
Une seule action : Button. Un choix exclusif : Segmented control.

## Jetons
Hauteur `size/control/height/sm` (Md) ou `xs` (Sm), `space/button-group/text-pad`, `radius/control` (horizontal) ou `radius/card` (vertical), filets `border/subtle`.
