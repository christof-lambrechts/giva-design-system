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
`items` (`id`, `label`, `icon`, `activeIcon`, `counter`, `href`, `disabled`), `activeId`, `onSelect`, `variant` (ghost · filled, Figma `Style`), `collapsed` / `defaultCollapsed` / `onCollapsedChange` (Figma `Size = Collapsed`), `showCollapse`, `showBrand`, `showLogout`, `onLogout`, `header`.

## Jetons
size/menu/width/lg, size/menu/width/collapsed, space/menu/pad-left, pad-right, pad-y, space/menu/lg/section, gap, item-gap, size/menu/item/lg, size/tab/icon/lg, radius/card, surface/tab/ghost/active, ghost/hover, tinted/active, icon/active

## Ce qui reste ouvert
Le menu Mobile de Figma n'est pas repris (Bottom nav à coder). L'entrée est le Tab Lg de Figma, intégré ici ; le composant Tab complet (onglets Underline) reste à coder. Mémoriser le choix réduit / déplié est laissé à l'application.
