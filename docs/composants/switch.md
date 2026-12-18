---
nom: Switch
niveau: atome
statut: en cours (❌ dans Figma)
figma:
  fichier: gOrPOysyDyVDvPoKQkBiox
  page: ✏️ Atomes / Switch
  set: 160:147
code: src/components/atoms/Switch/Switch.tsx
depend_de: [—]
---

# Switch

## À quoi il sert
Interrupteur qui prend effet tout de suite (activer une alerte, donner un accord).

## Quand l'employer, quand ne pas

| Employer | Ne pas employer |
| --- | --- |
| Réglage appliqué immédiatement | Choix validé par un bouton : Choice |

## API

| Propriété | Type | Valeurs | Défaut | Figma |
| --- | --- | --- | --- | --- |
| `checked` | booléen | — | — | On |
| `onCheckedChange` | fonction | — | — | — |
| `size` | variante | sm · md · lg | sm | Size |
| `tone` | variante | primary · success | primary | Tone |
| `label` | texte | nom accessible | — | — |
| `disabled` | booléen | — | false | State = Disabled |

Anciens noms de `@giva/ui` acceptés (avertissement en développement) : `Switch` de @giva/ui : mêmes props `size`, `tone`.

## Jetons

| Rôle | Jeton |
| --- | --- |
| Piste | `size/toggle/track/w|h/{size}` |
| Pastille | `size/toggle/knob/on|off/{size}` |
| Marges | `space/toggle/pad, space/toggle/pad/off/{size}, space/toggle/ring` |
| Couleurs | `control/toggle/*, action/primary/bg, feedback/success/accent` |

## États et bornes
La pastille glisse et grandit en 150 ms.

## Accessibilité
role=switch, aria-checked ; focus : anneau 2 en border/focus.

## Ce qui reste ouvert
Switch field (libellé et description) : molécule à venir.
