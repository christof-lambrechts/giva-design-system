# Option card

Statut : en cours (Figma ❌). Figma : page « ✏️ Molécules / Option card », set 304:3992. Code : `src/components/molecules/OptionCard`.

Option sélectionnable illustrée, pour les écrans de choix de catégories. Se distingue d'Option par son visuel (48 à 80) et son indicateur « + » qui devient une coche.

## API
`title`, `description` (`Show description`), `illustration` ou `icon` (visuel), `selected` (`State = Selected`), `role` checkbox · radio, `size` sm · md · lg, `disabled` (`State = Disabled`), attributs d'un bouton. Le survol (`State = Hover`) est porté par le CSS.

## Règles
- Toute la carte est le bouton ; elle annonce son état coché.
- Visuel sur tuile bleue au repos, blanche quand la carte est choisie ou désactivée.
- `icon` n'existe pas dans Figma (le visuel y est toujours une illustration) : ajouté pour les sujets sans dessin.

## Jetons
`radius/surface`, `space/option/gap/*`, `pad/*`, `pad-x/*`, `text-gap/*`, `surface/raised`, `surface/soft-blue`, `surface/disabled`, `border/subtle`, `border/strong`, `border/active`, `size/control/icon/*`.
