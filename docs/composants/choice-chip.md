---
nom: Choice chip
niveau: atome
statut: en cours (❌ dans Figma)
figma:
  fichier: gOrPOysyDyVDvPoKQkBiox
  page: ✏️ Atomes / Choice chip
  set: 16273:21
code: src/components/atoms/ChoiceChip/ChoiceChip.tsx
depend_de: [—]
---

# Choice chip

## À quoi il sert
Pastille de choix court, posée en rangée : un nombre, « 5 + ».

## Quand l'employer, quand ne pas

| Employer | Ne pas employer |
| --- | --- |
| Choisir un nombre parmi quelques valeurs | Libellé de plus de quelques caractères : Option card ou Choice |
|  | Filtre d'une liste : Tag |

## API

| Propriété | Type | Valeurs | Défaut | Figma |
| --- | --- | --- | --- | --- |
| `selected` | booléen | — | false | State = Selected |
| `size` | variante | sm · md · lg | md | Size |
| `disabled` | booléen | — | false | State = Disabled |
| `children` | texte | — | — | Label |

Anciens noms de `@giva/ui` : `ChoiceChip` de @giva/ui.

## Jetons

| Rôle | Jeton |
| --- | --- |
| Hauteur | `size/control/height/{size}` |
| Largeur minimale | `size/pastille/min/{size}` |
| Marge | `space/pastille/{size}/pad-x` |
| Rayon | `radius/pill` |
| Couleurs | `surface/subtle, border/subtle, action/primary/bg, action/primary/fg, surface/disabled, text/disabled` |

## États et bornes
Ronde pour un caractère, en pilule au-delà. Pas d'état Hover dans Figma.

## Accessibilité
Bouton avec aria-pressed ; la rangée porte role=group et un nom.

## Ce qui reste ouvert
État Hover à dessiner dans Figma.
