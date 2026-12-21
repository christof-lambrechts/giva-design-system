---
nom: Contract card
niveau: organisme
statut: en cours (❌ dans Figma)
figma: 🧱 Organismes / Contract card · 229:80
code: src/components/organisms/ContractCard/ContractCard.tsx
---

# Contract card

## À quoi il sert
Carte d'un contrat à renseigner : déposer le document, ou donner mandat à Giva pour le récupérer. Complétée : le document et la coche.

## API
`title`, `subtitle`, `illustration`, `insurer`, `state` (incomplete · complete), `size` (desktop · mobile), `link`, `onLink`, `upload` (réglages de l'Upload zone), `mandateLabel`, `mandateDetail`, `onMandate`, `file`, `onRemoveFile`.

## Jetons
space/contract/{md,sm}/pad, gap, size/contract/overlap, size/contract/brand/{md,sm}, size/contract/check/md, radius/card, radius/control, surface/page, border/subtle, border/active, surface/contract-card/hover, border/contract-card/hover, Shadow/SM

## Ce qui reste ouvert
Les trois options sous la zone de dépôt décrites dans Figma (« Je n'ai pas trouvé ce contrat »…) ne sont pas dans les variantes lues : non codées. Le bouton de mandat est dessiné à part dans Figma (pas un Button du DS).

## Mise à jour v0.11.2

- Survol : pas d'ombre ni de montée. Fond `surface/subtle`, contour `border/subtle-strong`. Écart avec Figma (Shadow/SM, montée de 2, fond blanc) : à corriger dans Figma.
