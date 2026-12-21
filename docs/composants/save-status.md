# Save status

Statut : en cours (Figma ❌). Figma : page « Molécules / Save status », set 16837:18600. Code : `src/components/molecules/SaveStatus/`.

## À quoi il sert
Pastille d'enregistrement automatique : elle rassure sans interrompre.

## Propriétés
`state` saving · saved · error, `label` (`Saved label`), `action` (`Show action`).

## Jetons
`radius/control`, `space/stack/sm · md`, `feedback/success/accent`, `feedback/error/accent`, `feedback/error/text`.

## Accessibilité
Zone `role="status"`, annoncée poliment.

## Ce qui reste ouvert
Rien.

## Mise à jour v0.18.5

- Texte en Body 12, point de 6. Pendant l'enregistrement, le point bat en `action/primary/bg` (900 ms, coupé si l'utilisateur réduit les animations), puis devient vert. Plus de roue.
- `actionPosition` : `end` (défaut, action après un filet) ou `start` (action avant l'état, sans filet ni retrait à gauche).
- Écart avec Figma : Figma montre une roue et un texte Caption.
