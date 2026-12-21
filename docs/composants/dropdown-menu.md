# Dropdown menu, Dropdown item, Autocomplete

Statut : en cours (Figma ❌). Figma : page « ✏️ Molécules / Dropdown menu », sets 17059:29660 (menu) et 17059:571 (ligne). Code : `src/components/molecules/DropdownMenu` et `src/components/molecules/Autocomplete`.

## À quoi il sert
Le panneau flottant d'une liste de choix ou de suggestions. `Autocomplete` l'associe à un champ de saisie : adresse, ville, assureur. Le composant affiche ce qu'on lui donne ; la recherche (service d'adresses, liste d'assureurs) reste dans l'application.

## Quand l'employer, quand ne pas

| Employer | Ne pas employer |
| --- | --- |
| Suggestions pendant la frappe (5 au plus, une issue en pied) | Moins de six choix connus et courts : Option ou Choice chip |
| Liste de choix d'un champ fermé | Un menu d'actions : ce n'est pas ce composant |

## API
`DropdownMenu` : `label` (lecteurs d'écran), `title` (Figma `Title`, `Show header`), `footer` (`Show footer`), `size` sm · md · lg, enfants.
`DropdownItem` : `label`, `match` (`Match`, partie déjà tapée, en gras), `subtitle` (`Subtitle`), `icon` (`Icon`), `selected` (`State = Selected`), `active` (`State = Hover`, survol ou clavier), `disabled`, `size`, `onSelect`.
`Autocomplete` : `label`, `showLabel`, `value`, `onValueChange`, `suggestions` (`id`, `label`, `subtitle`), `onSelect`, `title`, `footer`, `emptyText`, `minChars` (3), `placeholder`, `icon`, `size`, `onEnter`.

## Comportement
- La liste s'ouvre à partir de trois caractères, 4 sous le champ, à sa largeur, au-dessus du contenu qui suit.
- Clavier : flèches haut et bas, Entrée choisit, Échap referme. Le champ est un `combobox`, les lignes des `option`.
- Rien ne correspond : un message à la place des lignes, le pied reste.

## Jetons
`radius/dropdown/*`, `radius/dropdown/item`, `space/dropdown/*/pad`, `gap`, `item-pad-x`, `item-pad-y`, `item-gap`, `size/dropdown/*/icon`, `surface/raised`, `border/subtle`, `surface/subtle-hover`, `accent/primaire/bg` et `text`, `Shadow/MD`.

## Ce qui reste ouvert
- `Autocomplete` n'est pas un composant Figma à part : c'est Input plus Dropdown menu `Type = Search`.
- La liste d'un champ fermé (`Select`) reste native pour l'instant.
