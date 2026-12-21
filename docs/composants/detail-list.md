# Detail list

Statut : en cours (Figma ❌). Figma : page « Molécules / Detail list », set 17313:942. Code : `src/components/molecules/DetailList/`.

## À quoi il sert
Liste de détails en lecture seule : un libellé et sa valeur par ligne. Sert dans la Situation card et dans le Drawer.

## Propriétés
`items` (libellé et valeur ; Figma `Show row 2` à `Show row 5`), `size` sm · md, `layout` stacked · inline.

## Jetons
`space/detail/sm · md/row-y`, `space/detail/stacked-gap`, `space/detail/gap`. Libellé Body/12/Regular `text/secondary`, valeur Body/14 ou 16 Medium `text/body`.

## Accessibilité
Rendu en liste de définitions (`dl`), lue « libellé, valeur ».

## Ce qui reste ouvert
Rien.
