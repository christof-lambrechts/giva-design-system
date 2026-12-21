---
nom: Contract card compact
niveau: organisme
statut: en cours (❌ dans Figma)
figma: 🧱 Organismes / Contract card compact · 394:598
code: src/components/organisms/ContractCardCompact/ContractCardCompact.tsx
---

# Contract card compact

## À quoi il sert
Carte compacte d'un contrat pour les listes et la grille de l'accueil. Toute la carte est cliquable.

## API
`title`, `subtitle`, `state` (incomplete · complete), `selected`, `saving`, `showFooter`, `size` (desktop · mobile), `visual`, `actionLabel`, `href`, `onClick`.

## Jetons
space/contract-mini/{md,sm}/pad, space/contract-mini/md/gap, space/contract-card-compact/link-gap, radius/card, surface/page, surface/raised, surface/soft-blue, border/subtle, border/active, surface/contract-card/hover, border/contract-card/hover, border/contract-card/focus, size/contract-card/focus-ring, motion/lift/hover, Shadow/SM

## Ce qui reste ouvert
La grande Contract card (dépôt, mandat) attend l'Upload zone.

## Mise à jour v0.11.2

- Survol : pas d'ombre ni de montée. Fond `surface/subtle`, contour `border/subtle-strong`. Écart avec Figma (Shadow/SM, montée de 2, fond blanc) : à corriger dans Figma.
