# List row

Statut : en cours (Figma ❌). Figma : page « 🧱 Molécules / List row », set 86:119. Code : `src/components/molecules/ListRow`.

Ligne de liste : visuel, titre, sous-titre, statut et chevron. Trois usages : statut, sélection (case ronde), navigation.

## API
`title` (`Label`), `subtitle`, `visual`, `status`, `secondaryAction`, `usage` status · selection · navigation, `background` neutral · grey · white · gradient, `size`, `selected` et `onSelectedChange`, `active`, `showAction`, `showDivider`, `onClick` ou `href`.

## Quand ne pas l'employer
Une carte de contrat dans une grille : Contract card compact.

## Jetons
Fonds par `Background` (repos et survol) relevés dans Figma ; navigation `surface/list-row/nav/bg|bg-hover|bg-active`, `radius/list-row/nav` ; marges `space/control/{taille}/pad-y`, `space/stack/*`.
