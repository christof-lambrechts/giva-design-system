# Situation card

Statut : en cours (Figma ❌). Figma : page « 🧱 Molécules / Situation card », set 17345:441. Code : `src/components/molecules/SituationCard/`.

## À quoi il sert
Carte de « Ma situation » : une personne du foyer ou une entreprise. Le clic ouvre son détail dans un Drawer. `SituationCardAdd` est la carte en pointillé pour en ajouter une (Figma `Style = Add`).

## Propriétés
`type` person · company, `name`, `role` (badge), `details`, `contractsLabel` (`Show contracts link`), `status` (`Show status`), `completeLabel` et `onComplete` (`Show complete action`), `selected` (`State = Selected`), `onClick`, `size` sm · md · lg. Ajout : `label`, `showLabel`, `description`, `onClick`.

## Jetons
`surface/situation-card`, `border/situation-card`, `border/situation-card/selected`, `surface/situation-card/add`, `border/situation-card/add`, `radius/situation-card`, `space/situation-card/*`.

## Accessibilité
Toute la carte est un seul bouton (le nom), avec `aria-pressed` quand son détail est ouvert. « Compléter la fiche » reste un bouton à part.

## Ce qui reste ouvert
Survol codé comme les cartes de contrat (fond gris léger, contour plus foncé), absent de Figma. En sombre, la carte d'ajout reste claire et son texte disparaît : `surface/situation-card/add` vaut `color/blue/50` en Dark.
