# Number picker

Statut : en cours (Figma ❌). Figma : page « ✏️ Molécules / Number picker », set 16275:11320. Code : `src/components/molecules/NumberPicker`.

## À quoi il sert
Poser un petit nombre : pièces d'un logement, personnes au foyer, sinistres. Une seule donnée, trois présentations selon la plage attendue.

## Quand l'employer, quand ne pas

| Employer | Ne pas employer |
| --- | --- |
| Segments : la plupart des réponses tiennent entre 1 et 5, un appui suffit | Un montant, une surface, une année : un champ de saisie |
| Stepper : plage quelconque, souvent 0 ou 1, on ajuste d'un cran | Segments au-delà de six pastilles |
| Field : le nombre dépasse souvent la dizaine | Un choix parmi des libellés : Option ou Choice chip |

## API

| Propriété | Figma | Valeurs | Défaut |
| --- | --- | --- | --- |
| `value`, `onValueChange` | `Value` | nombre | aucun |
| `display` | `Display` | segments · stepper · field | segments |
| `label` | (accessibilité) | texte | obligatoire |
| `unit`, `unitPlural` | `Unit`, `Show unit` | texte | aucun |
| `caption` | `Caption`, `Show caption` | texte | aucun |
| `captionPosition` | `Caption position` | below · right | below |
| `segments` | `Show segment 5`, `Show segment 6` | 4 · 5 · 6 | 5 |
| `allowMore` | absent de Figma | booléen | true |
| `hints` | absent de Figma | nom courant par valeur (« Studio », « T2 ») | aucun |
| `min`, `max` | `State = Min`, `Max` (boutons désactivés aux bornes) | nombres | 1 ou 0, 99 |
| `size` | `Size` | sm · md · lg | md |
| `disabled` | `State = Disabled` | booléen | false |

## Comportement
- Segments : groupe de boutons radio, la dernière pastille se lit « 5 et + ». Quand elle est choisie, un champ s'ouvre à côté, pré-rempli avec sa valeur et sélectionné, pour saisir un nombre plus grand ; il porte aussi les boutons moins et plus. Redescendre sous 5 referme le champ.
- Stepper et field : boutons « Moins » et « Plus » désactivés aux bornes, valeur annoncée aux lecteurs d'écran.
- Field : chiffres seulement, trois au plus, ramené entre `min` et `max` à la sortie du champ.

- `hints` : une ligne sous les pastilles donne le nom courant de la valeur survolée, focalisée ou choisie (« T3 · 3 pièces »). Le nom est aussi lu avec la pastille. Il ne dépend pas du survol seul, pour rester lisible au doigt.

## Jetons
Pastilles : ceux de Choice chip (`size/control/height/*`, `size/pastille/min/*`, `space/pastille/*/pad-x`). Écart entre pastilles `space/control/*/gap`. Compteur : `radius/pill`, `space/selecteur/*/pad`, `space/counter/gap/*`, `size/selecteur/valeur/*`, `surface/raised`, `border/subtle`. Champ : `radius/field/*`, `space/control/*/pad-x`, `border/strong`. Valeur en Heading H4 (H5 en Sm), unité en Body 16 (14 en Sm), légende en Body 14 `text/secondary`.

## Ce qui reste ouvert
- Le champ après « 5 et + » n'existe pas dans Figma : à dessiner si l'essai est gardé.
- `Background = Gradient` (compteur sans contour sur fond dégradé) non codé.
- Field : dans Figma, les boutons moins et plus sont un Button group, pas encore codé ; ici deux boutons icône dans une pilule.
