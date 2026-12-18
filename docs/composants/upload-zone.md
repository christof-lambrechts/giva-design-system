---
nom: Upload zone
niveau: molécule
statut: en cours (❌ dans Figma)
figma: ✏️ Molécules / Upload zone · 216:3321
code: src/components/molecules/UploadZone/UploadZone.tsx
---

# Upload zone

## À quoi il sert
Zone de dépôt d'un document : glisser-déposer ou parcourir.

## API
`state` (idle · loading · dropped · error ; le survol et le glisser sont gérés par le composant), `size` (sm · md · lg), `title`, `detail`, `visual` (illustration), `fileName`, `progress`, `fileInfo`, `errorMessage`, `errorDetail`, `accept`, `onFiles`, `onRemove`, `onRetry`.

## Jetons
size/upload/min-h/{size}, space/upload/{size}/pad, gap, size/upload/icon/{size}, size/upload/track, radius/card, surface/subtle, surface/soft-blue, border/subtle, border/focus, feedback/error/bg, border, text, accent, feedback/success/accent

## Ce qui reste ouvert
Le téléversement réel (envoi, contrôle du format et du poids) est à la charge de l'application.
