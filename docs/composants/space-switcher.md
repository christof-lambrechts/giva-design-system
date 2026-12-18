---
nom: Space switcher
niveau: molécule
statut: en cours (❌ dans Figma)
figma: 🧭 Molécules / Space switcher · 16469:599
code: src/components/molecules/SpaceSwitcher/SpaceSwitcher.tsx
---

# Space switcher

## À quoi il sert
Sélecteur d'espace personnel ou professionnel, en bloc blanc flottant (Style Floating, Size Md).

## API
`name`, `space` (personal · business), `compact` (avatar seul, pour le menu réduit).

## Jetons
space/space-switcher/md/pad-x, pad-y, text-gap, radius/card, surface/raised, Shadow/SM, size/avatar/dim/xs

## Ce qui reste ouvert
Style Classic, tailles Sm et Lg, Surface Tinted : non repris. Le menu qui s'ouvre au clic n'est pas dessiné dans Figma. Écart Figma connu : écart avatar–textes de 10 saisi à la main (codé à 12).

## Mise à jour v0.10.1

- Md : même marge sur les quatre côtés (12 autour de l'avatar), hauteur 56 comme une entrée du menu ; réduit, le bloc est carré (56). Figma : 52 de haut, à corriger.
- Le prénom prend la place disponible, l'étiquette et le chevron sont calés à droite. Le chevron prend la couleur du prénom.
