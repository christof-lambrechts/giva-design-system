---
nom: App layout
niveau: gabarit
statut: en cours (❌ dans Figma)
figma: pas de gabarit desktop dans Figma
code: src/components/templates/AppLayout/AppLayout.tsx
---

# App layout

## À quoi il sert
Gabarit de l'espace client en style Light : fond teinté, menu posé dessus, blocs blancs (`AppSurface`), gouttière de 16, troisième colonne (aide 360 ou détail 480 avec le menu réduit).

## API
`AppLayout` : `menu`, `children`, `aside`, `asideWidth`. `AppSurface` : `fill`.

## Jetons
surface/app, space/app/gutter, surface/raised, radius/surface, space/surface/pad

## Ce qui reste ouvert
**Pas dans Figma** en gabarit : à dessiner (page Templates) pour valider. Les largeurs 360 et 480 de la troisième colonne n'ont pas de jeton. Version mobile (Mobile screen) à coder.
