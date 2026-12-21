# CRM nav item

Statut : en cours (Figma ❌). Figma : page « 🧭 Molécules / CRM nav item », set 17582:550. Code : `src/components/molecules/CrmNavItem`.

Entrée du rail de navigation de l'outil interne : une icône seule, son nom en infobulle au survol et au clavier.

## API
`icon` (Figma `Icon`), `activeIcon` (`Active icon`, duotone, style Ghost), `label` (`Label`, infobulle et nom accessible), `active` (`State = Active`), `counter` (`Show counter`), `variant` ghost · gradient (`Style`).

## Quand ne pas l'employer
Le menu de l'espace client : Tab et Side menu.

## Jetons
`size/crm-nav-item/ghost|gradient`, `size/crm-nav-item/icon/*`, `radius/crm-nav-item/*`, `surface/crm-nav-item/*/hover|active`, `icon/crm-nav-item/*`, infobulle `surface/crm-tooltip/bg`, `text/crm-tooltip`, `radius/crm-tooltip`, `space/crm-tooltip/*`.
