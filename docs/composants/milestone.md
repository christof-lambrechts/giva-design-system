# Milestone

Statut : en cours (Figma ❌). Figma : page « 📊 Molécules / Milestone », set 16466:1300. Code : `src/components/molecules/Milestone/`.

## À quoi il sert
Une étape du parcours sur un rail vertical. Il dit où en est l'étape (faite, en cours, à venir) ou que Giva la prend en charge. Il s'emploie dans une Milestone list, pas seul.

## Propriétés
`state` done · current · upcoming · giva (Figma `State`), `number` (`Number`), `title` (`Title`), `meta` (`Show meta`, badge de durée ou « Terminé »), `description`, `note`, `linkLabel` et `onLink` (`Link`), `actionLabel` et `onAction` (`Show action`), `onEdit` (`Show edit`), `last` (`Last`), `connector` solid · dashed (`Connector`), `size` desktop · mobile.

## Règles
- `onEdit` prend la place du badge : avec lui, `meta` n'est pas affiché.
- Le badge suit l'état : Success (done), Info (current), Neutral (upcoming), Premium (giva).
- Connecteur en pointillé quand la suite n'est pas encore engagée.

## Jetons
Pastille 32 (desktop) ou 28 (mobile), sans jeton de taille dans Figma. Couleurs : `feedback/success/accent`, `action/primary/bg`, `surface/raised` + `border/subtle-strong`, `surface/accent-peach`. Connecteur : `feedback/success/accent`, `control/task/line-active`, `border/subtle-strong`.

## Accessibilité
Élément de liste ; l'état est lu avant le titre (« Terminé : », « En cours : »…) ; l'étape en cours porte `aria-current="step"`.

## Mise à jour v0.14.1

- Bouton de l'étape en cours : Md sur ordinateur, Sm sur mobile (Figma : Lg). À reporter dans Figma.

## Mise à jour v0.19.6

- L'action (`actionLabel`) est un lien souligné, bouton Tertiary Sm, plus discret que le bouton plein de Figma. Écart à reporter dans Figma si gardé.
