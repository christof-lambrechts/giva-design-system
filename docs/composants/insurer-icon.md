---
nom: Insurer icon
niveau: atome
statut: en cours (❌ dans Figma)
figma:
  fichier: gOrPOysyDyVDvPoKQkBiox
  page: 🎨 Atomes / Logos
  set: 195:1054
code: src/components/atoms/InsurerIcon/InsurerIcon.tsx
---

# Insurer icon

## À quoi il sert
Pastille d'identité ronde de 40 : logo d'un assureur ou pictogramme de nature d'un document. Générée depuis Figma (`figma/insurers/`, `npm run illustrations`). Jetons : surface/subtle, border/subtle, text/body, radius/pill.

## API

| Propriété | Valeurs | Défaut | Figma |
| --- | --- | --- | --- |
| `type` | allianz · axa · mma · swiss-life · document · folder · user · entreprise · giva · nothing | — | Type |
| `border` | booléen | true | Border |
| `size` | nombre ou longueur CSS | 40 | — |
| `label` | texte ; vide : décoratif | nom de l’assureur | — |

## Ce qui reste ouvert
Les logos d'assureurs sont des images (PNG × 3) : pour un nouvel assureur, l'ajouter dans Figma puis régénérer. **Écarts Figma** : `decorative/decorative-2` (fond de la pastille Giva) absent de l'export des variables ; pastille « nothing » avec un trait en dur (#3D4754) ; pas de jeton de taille pour la pastille.
