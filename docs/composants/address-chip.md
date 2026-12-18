---
nom: Address chip
niveau: molécule
statut: en cours (❌ dans Figma)
figma:
  fichier: gOrPOysyDyVDvPoKQkBiox
  page: ✏️ Molécules / Recipient field
  set: 17615:1919
code: src/components/molecules/AddressChip/AddressChip.tsx
---

# Address chip

## À quoi il sert
Adresse e-mail en pastille avec croix, pour les champs À, Cc, Cci.

## API
`address`, `invalid`, `onRemove`.

## Jetons
size/address-chip/height, space/address-chip/pad-left, pad-right, gap, radius/address-chip, surface/address-chip/bg, bg-hover, bg-invalid, text/address-chip, text/address-chip/invalid, icon/address-chip/remove

## Ce qui reste ouvert
Le champ `Recipient field` qui les contient reste à coder. Écart Figma : en sombre, l'adresse invalide est peu lisible (rouge sur rouge foncé).
