# Option

Statut : en cours (Figma ❌). Figma : page « ✏️ Molécules / Option », set 84:92. Code : `src/components/molecules/Option/`.

## À quoi il sert
Ligne de choix d'une question : l'intitulé se lit d'abord, la case ou le radio confirme au bout de la ligne.

## Propriétés
`label`, `description` (`Show description`), `type` radio · checkbox, `size` sm · md · lg, `frame` outline · divider · none, plus les attributs d'un champ (`checked`, `onChange`, `name`, `disabled`).

## Jetons
`radius/option/*`, `space/option/pad/*`, `space/option/text-gap/*`, `size/select/box/*`, `field/bg`, `field/border`, `action/primary/bg`, `surface/soft-blue`, `border/active`.

## Accessibilité
Vrai champ radio ou case à cocher, toute la ligne est cliquable. Regrouper les options dans un `role="radiogroup"` nommé.

## Ce qui reste ouvert
Le type Check (coche seule) de Figma n'est pas codé. Survol comme les cartes (fond gris léger, contour plus foncé), absent de Figma.
