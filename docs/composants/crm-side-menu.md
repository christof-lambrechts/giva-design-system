# CRM side menu

Statut : en cours (Figma ❌). Figma : page « 🧭 Organismes / CRM side menu », set 17583:1298. Code : `src/components/organisms/CrmSideMenu`.

Rail de navigation de l'outil interne : logo, entrées, puis profil, notifications et déconnexion en bas. Il prend la hauteur de son parent.

## API
`items` ({ id, label, icon, activeIcon, counter }), `activeId`, `onSelect`, `initials`, `notifications`, `onNotifications`, `onLogout`, `logo`, `variant` ghost (72, sans fond) · gradient (48, dégradé et filet) (Figma `Style`).

## Quand ne pas l'employer
L'espace client : Side menu, qui se déplie et porte des libellés.

## Jetons
`size/crm-menu/width/ghost|gradient`, `space/menu/pad-left|pad-right|pad-y`, `space/menu/lg/gap|section`, `space/crm-menu/gradient/*`, `gradient/crm-menu`, `border/crm-menu/edge`.
