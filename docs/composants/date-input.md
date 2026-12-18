---
nom: Date input
niveau: atome
statut: en cours (❌ dans Figma)
figma:
  fichier: gOrPOysyDyVDvPoKQkBiox
  page: ✏️ Atomes / Date input
  set: 17308:1255
code: src/components/atoms/DateInput/DateInput.tsx
---

# Date input

## À quoi il sert
Date connue (naissance, effet d'un contrat) saisie au clavier en trois cases. Pas de calendrier : plus rapide qu'un défilement d'années. Pour choisir une date à venir dans un calendrier : Date picker (à venir).

## API

| Propriété | Valeurs | Défaut | Figma |
| --- | --- | --- | --- |
| `label` | texte, obligatoire | — | Label, Show label |
| `help` | texte | — | Help, Show help |
| `errorMessage / invalid` | texte / booléen | — | Error message, State = Error |
| `size` | sm · md · lg | md | Size |
| `value / defaultValue` | { day, month, year } | — | Day, Month, Year |
| `onChange` | fonction | — | — |
| `birthday` | booléen (suggestions du navigateur) | false | — |
| `disabled` | booléen | false | State = Disabled |

## Jetons

| Rôle | Jeton |
| --- | --- |
| Largeur des cases | `size/date-input/day, size/date-input/year` |
| Écart et marge | `space/date-input/gap, space/date-input/pad-x` |
| Hauteur | `size/control/height/{size}` |
| Rayon | `radius/field/{size}` |
| Couleurs | `field/* (comme Input)` |

## États et bornes
Chiffres seulement. Le curseur passe à la case suivante quand une case est pleine ; Retour arrière dans une case vide revient à la précédente. `isValidDate(value)` dit si la date existe (31 02 : non).

## Accessibilité
Groupe nommé par le libellé ; chaque case a son nom (Jour, Mois, Année) ; erreur annoncée.

## Ce qui reste ouvert
**Écart Figma** : les cases font 25 de haut dans Figma (hauteur non liée), codées à la hauteur des contrôles comme l'Input. Disabled : Figma met tout le composant à 60 % d'opacité, le code reprend les couleurs désactivées de l'Input.
