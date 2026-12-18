---
nom: Input
niveau: atome
statut: en cours (❌ dans Figma)
figma:
  fichier: gOrPOysyDyVDvPoKQkBiox
  page: ✏️ Atomes / Input
  set: 56:402
code: src/components/atoms/Input/Input.tsx
depend_de: [Icon]
---

# Input

## À quoi il sert
Champ de saisie avec libellé, aide et message d'erreur. Type Text et Date ; `Select` pour la liste de choix.

## Quand l'employer, quand ne pas

| Employer | Ne pas employer |
| --- | --- |
| Saisie courte (e-mail, nom, SIRET) | Texte long : Textarea |
| Date en saisie clavier (jj/mm/aaaa) | Choix parmi 2 à 4 options visibles : Choice ou Option |

## API

| Propriété | Type | Valeurs | Défaut | Figma |
| --- | --- | --- | --- | --- |
| `label` | texte | — | obligatoire | Label |
| `showLabel` | booléen | — | true | Show label |
| `help` | texte | — | — | Help, Show help |
| `errorMessage` | texte | — | — | Error message |
| `invalid` | booléen | — | false | State = Error |
| `size` | variante | sm · md · lg | md | Size |
| `leadingIcon` | icône | — | — | Show icon, Glyph |
| `type` | variante | text · date (+ types HTML) | text | Type |
| `disabled` | booléen | — | false | State = Disabled |

Anciens noms de `@giva/ui` acceptés (avertissement en développement) : Remplace `FieldShell` + `Input` + `FieldLabel` + `FieldMessage` (FieldShell reste dans @giva/ui pour les champs composés).

## Jetons

| Rôle | Jeton |
| --- | --- |
| Hauteur | `size/control/height/{size}` |
| Marge | `space/field/{size}/pad-x` |
| Rayon | `radius/field/{size}` |
| Couleurs | `field/bg, bg-hover, bg-disabled, border, border-hover, border-focus, border-error, text, placeholder, label, helper, helper-error` |

## États et bornes
Focus : contour 2 en field/border-focus sans décalage. Erreur : le message remplace l'aide.

## Accessibilité
Libellé lié (label for), aide liée (aria-describedby), erreur annoncée (role=alert), aria-invalid.

## Ce qui reste ouvert
Type Select : liste native ; la liste flottante du DS (Dropdown menu) sera un composant à part.
