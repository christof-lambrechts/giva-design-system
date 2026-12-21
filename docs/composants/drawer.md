# Drawer

Statut : en cours (Figma ❌). Figma : page « 🧩 Organismes / Drawer », set 17335:251. Code : `src/components/organisms/Drawer/`.

## À quoi il sert
Panneau de détail ouvert au clic sur une carte. Overlay : superposé sur un voile. Inline : posé en colonne dans la page, le menu se réduit pour lui faire de la place.

## Propriétés
`title`, `description`, `children` (des `DrawerSection` avec `title`), `footer` (`Show footer`), `onClose` (`Show close`), `placement` overlay · inline, `size` desktop · mobile, `contained`.

## Jetons
`size/drawer/width/desktop`, `space/drawer/pad · pad-end · title-end · section-gap · title-gap · footer-gap · offset · mobile/offset-top`, `radius/drawer`, `radius/drawer-inline`, `surface/scrim`, ombre Shadow/LG.

## Accessibilité
Overlay : dialogue modal, Échap et clic sur le voile ferment, le focus entre dans le panneau et revient à l'élément d'origine. Inline : région nommée par son titre.

## Ce qui reste ouvert
Le focus n'est pas encore retenu à l'intérieur du panneau en Overlay (tabulation). L'entrée est animée (240 ms) sans jeton de durée dédié. Le corps n'est pas un emplacement Figma.
