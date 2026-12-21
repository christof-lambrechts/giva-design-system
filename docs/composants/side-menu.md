---
nom: Side menu
niveau: organisme
statut: en cours (❌ dans Figma)
figma: 🧭 Organismes / Side menu · 116:92
code: src/components/organisms/SideMenu/SideMenu.tsx
---

# Side menu

## À quoi il sert
Menu latéral de l'espace client, posé sur le fond de l'écran. Se réduit en rail d'icônes de 72 (libellés en infobulle).

## API
`items` (`id`, `label`, `icon`, `activeIcon`, `counter`, `href`, `disabled`), `activeId`, `onSelect`, `collapsed` / `defaultCollapsed` / `onCollapsedChange` (Figma `Size = Collapsed`), `showCollapse`, `showBrand`, `showLogout`, `onLogout`, `header`.

## Jetons
size/menu/width/lg, size/menu/width/collapsed, space/menu/pad-left, pad-right, pad-y, space/menu/lg/section, gap, item-gap, size/menu/item/lg, size/tab/icon/lg, radius/card, surface/tab/ghost/active, ghost/hover, tinted/active, icon/active

## Ce qui reste ouvert
Le menu Mobile de Figma n'est pas repris (Bottom nav à coder). L'entrée est le Tab Lg de Figma, intégré ici ; le composant Tab complet (onglets Underline) reste à coder. Mémoriser le choix réduit / déplié est laissé à l'application.

## Mise à jour v0.10.1

- Une seule version, la neutre (Figma `Style = Ghost`) : bloc gris léger, libellé et icône de la même couleur. Le Style Filled n'est plus codé.
- Marge identique à gauche et à droite (`space/menu/pad-left` des deux côtés), en déplié comme en réduit. Dans Figma la marge droite vaut 0 : à corriger dans Figma.

## Mise à jour v0.10.2

- Compteur d'une entrée : Badge Sm (24) sur un bloc blanc (`surface/raised`), pour qu'il se détache du fond teinté. Dans Figma le compteur est en `surface/subtle`, presque invisible sur le fond du menu : à corriger (Tab, Surface = Tinted).
