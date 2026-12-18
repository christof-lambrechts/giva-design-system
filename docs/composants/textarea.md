---
nom: Textarea
niveau: atome
statut: en cours (❌ dans Figma)
figma:
  fichier: gOrPOysyDyVDvPoKQkBiox
  page: ✏️ Atomes / Textarea
  set: 16971:979
code: src/components/atoms/Textarea/Textarea.tsx
depend_de: [—]
---

# Textarea

## À quoi il sert
Zone de texte long, avec aide et compteur.

## Quand l'employer, quand ne pas

| Employer | Ne pas employer |
| --- | --- |
| Commentaire, précision libre | Saisie courte : Input |

## API

| Propriété | Type | Valeurs | Défaut | Figma |
| --- | --- | --- | --- | --- |
| `label` | texte | — | obligatoire | Label |
| `help` | texte | — | — | Help |
| `showCounter` | booléen | avec maxLength | false | Show counter |
| `errorMessage` | texte | — | — | Error message |
| `invalid` | booléen | — | false | State = Error |
| `size` | variante | sm · md · lg | md | Size |
| `disabled` | booléen | — | false | State = Disabled |

Anciens noms de `@giva/ui` acceptés (avertissement en développement) : —

## Jetons

| Rôle | Jeton |
| --- | --- |
| Hauteur minimale | `size/field/textarea/min-height` |
| Marges | `space/field/{size}/pad-x, space/stack/sm` |
| Rayon | `radius/field/{size}` |

## États et bornes
Sans aide ni compteur, la ligne du dessous disparaît (demande du 07/12).

## Accessibilité
Mêmes règles que l'Input.

## Ce qui reste ouvert
—
