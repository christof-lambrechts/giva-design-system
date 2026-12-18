---
nom: Illustration
niveau: atome
statut: en cours (❌ dans Figma)
figma:
  fichier: gOrPOysyDyVDvPoKQkBiox
  page: 🎨 Atomes / Illustrations
  set: 16705:5213
code: src/components/atoms/Illustration/Illustration.tsx
---

# Illustration

## À quoi il sert
Les 59 illustrations de marque, générées depuis Figma (`figma/illustrations/`, `npm run illustrations`). Seules ou dans un Avatar.

## API

| Propriété | Valeurs | Défaut | Figma |
| --- | --- | --- | --- |
| `type` | 59 sujets (voir le catalogue) | — | Type |
| `size` | nombre ou longueur CSS | 64 | — |
| `label` | texte ; absent : décorative | — | — |

## Jetons

| Rôle | Jeton |
| --- | --- |
| Trait | `illustration/ink` |
| Aplats | `illustration/paper` |

## États et bornes
Dessinées en 64. Dans un Avatar, la taille vient de l'Avatar.

## Accessibilité
Décorative par défaut ; `label` la fait annoncer comme image.

## Ce qui reste ouvert
**Écarts Figma** : `illustration/ink` n'a pas de valeur claire en mode sombre (trait noir sur fond sombre) ; cinq dessins ont un fond blanc plein (autre, essence, identite-recto, monnaie, remorque) ; `habitation` n'est pas liée aux jetons (noir et #F8F5EF en dur). Poids : le registre pèse 840 Ko, un chargement à la demande sera à prévoir à l'intégration.
