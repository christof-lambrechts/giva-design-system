# Tab bar

Statut : en cours (Figma ❌). Figma : page « 🧭 Organismes / Tab bar (et 🧭 Molécules / Tab) », set 104:164 et 85:83. Code : `src/components/organisms/TabBar/`.

## À quoi il sert
Barre d'onglets soulignés pour passer d'une rubrique à l'autre dans une page.

## Propriétés
`items` (`id`, `label`, `icon`, `activeIcon`, `counter`, `disabled`), `activeId`, `onSelect`, `label`, `size` sm · md · lg, `showDivider`, `actions` (`Show actions`), `surface` page · tinted, `idPrefix`.

## Jetons
`size/tab/height/*`, `size/tab/icon/*`, `space/bar/*/gap`, `size/bar/rule`, `size/border/2` (indicateur), `action/primary/bg`, `border/subtle-strong` (survol).

## Accessibilité
Rôles tablist et tab, flèches gauche et droite, Début et Fin. Le panneau associé doit porter `role="tabpanel"` et l'identifiant `${idPrefix}-panel-${id}`.

## Ce qui reste ouvert
Seul le style Underline du Tab est codé ici ; Filled et Ghost servent au menu et à la Bottom nav.
