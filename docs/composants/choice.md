---
nom: Choice
niveau: atome
statut: en cours (❌ dans Figma)
figma:
  fichier: gOrPOysyDyVDvPoKQkBiox
  page: ✏️ Atomes / Choice
  set: 82:26
code: src/components/atoms/Choice/Choice.tsx
depend_de: [Icon]
---

# Choice

## À quoi il sert
Case à cocher, bouton radio, coche ronde.

## Quand l'employer, quand ne pas

| Employer | Ne pas employer |
| --- | --- |
| Accord, liste à choix multiple (checkbox) | Réglage immédiat : Switch |
| Choix unique dans un groupe (radio) | Choix illustrés : Option card |

## API

| Propriété | Type | Valeurs | Défaut | Figma |
| --- | --- | --- | --- | --- |
| `type` | variante | checkbox · radio · check | checkbox | Type |
| `size` | variante | sm · md · lg | sm | Size |
| `checked / defaultChecked` | booléen | — | — | State = Selected |
| `disabled` | booléen | — | false | State = Disabled |
| `children` | texte | libellé | — | — |

Anciens noms de `@giva/ui` acceptés (avertissement en développement) : `Checkbox shape="round"` → `type="check"`.

## Jetons

| Rôle | Jeton |
| --- | --- |
| Case | `size/select/box/{size}` |
| Rayon | `radius/xs (checkbox), radius/pill` |
| Couleurs | `field/bg, field/border, action/primary/bg, action/primary/fg, field/bg-disabled` |

## États et bornes
Un vrai input natif sous le dessin.

## Accessibilité
Clavier et formulaires natifs ; focus : contour 2 en border/focus.

## Ce qui reste ouvert
—
