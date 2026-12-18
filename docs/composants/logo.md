---
nom: Logo
niveau: atome
statut: en cours (❌ dans Figma)
figma:
  fichier: gOrPOysyDyVDvPoKQkBiox
  page: 🎨 Atomes / Logos
  set: 244:2511
code: src/components/atoms/Logo/Logo.tsx
---

# Logo

## À quoi il sert
Logo Giva complet (symbole et mot), généré depuis Figma (`figma/logos/giva.svg`).

## API

| Propriété | Valeurs | Défaut | Figma |
| --- | --- | --- | --- |
| `size` | sm (20) · md (24) · lg (28) | md | — |
| `label` | texte ; vide : décoratif | Giva | — |
| `style.color` | couleur | text/heading | — |

## Jetons

| Rôle | Jeton |
| --- | --- |
| Hauteur | `size/logo/h/{size}` |
| Couleur | `text/heading` |

## États et bornes
Rapport largeur / hauteur fixe (2,55 : 1).

## Accessibilité
Annoncé « Giva ».

## Ce qui reste ouvert
Partner logo (marque blanche), Insurer icon et Contract thumbnail : lot suivant (les logos d'assureurs sont des images, pas des tracés).
