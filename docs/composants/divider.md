---
nom: Divider
niveau: atome
statut: en cours (❌ dans Figma)
figma:
  fichier: gOrPOysyDyVDvPoKQkBiox
  page: 🧱 Atomes / Divider
  set: 296:27
code: src/components/atoms/Divider/Divider.tsx
depend_de: [—]
---

# Divider

## À quoi il sert
Trait de séparation : seul, avec un libellé centré, ou vertical entre deux contrôles.

## Quand l'employer, quand ne pas

| Employer | Ne pas employer |
| --- | --- |
| Séparer deux voies d'un même choix (« OU ») | Espacer deux blocs : un écart suffit |
| Séparer deux contrôles d'une barre (vertical) | Encadrer une carte : son contour |

## API

| Propriété | Type | Valeurs | Défaut | Figma |
| --- | --- | --- | --- | --- |
| `type` | variante | plain · label · vertical | déduit de label | Type |
| `size` | variante | sm · md · lg | md | Size |
| `label` | texte | — | OU | Label |

Anciens noms de `@giva/ui` : `Separator` de @giva/ui.

## Jetons

| Rôle | Jeton |
| --- | --- |
| Trait | `size/border/1, border/subtle` |
| Écart autour du libellé | `space/divider/gap/{size}` |
| Hauteur verticale | `size/control/height/{size}` |
| Libellé | `text/muted, Body 12 · 14 · 16 Semibold` |

## États et bornes
Horizontal : prend toute la largeur de son parent.

## Accessibilité
role=separator ; orientation verticale annoncée.

## Ce qui reste ouvert
Type Logo (logo Giva au centre) : attend le composant Logo.
