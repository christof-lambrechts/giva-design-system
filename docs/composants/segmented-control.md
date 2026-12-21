# Segmented control

Statut : en cours (Figma ❌). Figma : page « ✏️ Molécules / Segmented control », sets 17307:66 et 17307:29. Code : `src/components/molecules/SegmentedControl`.

## À quoi il sert
Basculer entre deux à quatre vues ou unités d'une même donnée : « par an / par mois », « À compléter / Complétés / Tous ».

## Quand l'employer, quand ne pas

| Employer | Ne pas employer |
| --- | --- |
| Changer d'unité ou de vue sans quitter l'écran | Répondre à une question : Option ou Choice chip |
| Deux à quatre libellés courts | Naviguer entre des pages : Tab bar |

## API
`items` (`id`, `label`, `disabled`), `value`, `onValueChange`, `label` (lecteurs d'écran), `size` sm · md, `width` hug · fill.

## Comportement
Groupe de boutons radio : un seul arrêt de tabulation, flèches gauche et droite pour changer.

## Jetons
`surface/segmented/track`, `surface/segmented/selected`, `radius/segmented`, `space/segmented/pad`, `gap`, `*/pad-x`, `size/segmented/*/item`, `Shadow/XS` sur le segment choisi.

## Ce qui reste ouvert
`Content = Icon` non codé.
