---
nom: Tag
niveau: atome
statut: en cours (❌ dans Figma)
figma:
  fichier: gOrPOysyDyVDvPoKQkBiox
  page: 💬 Atomes / Tag
  set: 48:236
code: src/components/atoms/Tag/Tag.tsx
depend_de: [Icon]
---

# Tag

## À quoi il sert
Élément interactif en pilule : filtre, sélection, suppression.

## Quand l'employer, quand ne pas

| Employer | Ne pas employer |
| --- | --- |
| Filtres d’une liste | Un statut : Badge |
| Choix multiples retirables | Une action : Button |

## API

| Propriété | Type | Valeurs | Défaut | Figma |
| --- | --- | --- | --- | --- |
| `tone` | variante | neutral · blue · green · orange · red | neutral | Tone |
| `size` | variante | xs · sm · md · lg | sm | Size |
| `selected` | booléen | — | false | State = Selected |
| `disabled` | booléen | — | false | State = Disabled |
| `showDot` | booléen | — | true | Show dot |
| `onClick` | fonction | — | — | — |
| `onRemove` | fonction | — | — | Show close |
| `children` | texte | — | — | Label |

Anciens noms de `@giva/ui` acceptés (avertissement en développement) : `dot` → `showDot` ; `tone` peach → orange, dark → neutral, outline → neutral.

## Jetons

| Rôle | Jeton |
| --- | --- |
| Hauteur | `size/tag/height/{size}` |
| Marge | `space/tag/{size}/pad-x` |
| Icône | `size/tag/icon/{size}` |
| Rayon | `radius/tag` |
| Couleurs | `tag/{tone}/border, tag/{tone}/text ; sélectionné : voir le code` |

## États et bornes
La croix n'existe qu'à l'état sélectionné. Avec `onRemove`, la croix est le seul bouton.

## Accessibilité
Avec `onClick` : bouton avec aria-pressed. Croix : « Retirer <libellé> ».

## Ce qui reste ouvert
**Écart Figma** : Neutral sélectionné en sombre, texte blanc sur fond blanc (`feedback/neutral/accent` et `text/on-accent` valent blanc en Dark).
