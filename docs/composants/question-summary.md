# Question summary

Statut : en cours (Figma ❌). Figma : page « 🧭 Organismes / Question summary », set 17046:27702 (lignes 16788:73, groupes 16788:84). Code : `src/components/organisms/QuestionSummary/`.

## À quoi il sert
Le sommaire des questions : où on en est, et un accès direct à chaque question.

## Propriétés
`title`, `subtitle`, `progress`, `progressText`, `groups` (`id`, `title`, `items` avec `id`, `label`, `answer`, `status` answered · empty · unknown · to-check), `activeId`, `onSelect`, `footer` (`Show deposit card`), `size` desktop · mobile.

## Jetons
`radius/surface`, `radius/sm`, `size/question-list/status`, `size/question-list/status-icon`, `space/question-list/group-gap`, `space/stack/*`, `surface/soft-blue` (ligne active).

## Accessibilité
Navigation nommée, groupes repliables (`aria-expanded`), question affichée en `aria-current`, état lu pour chaque ligne.

## Ce qui reste ouvert
La Deposit card du pied n'est pas codée (emplacement `footer`). « À vérifier » utilise `color/orange/500`, une couleur de base sans jeton sémantique.

## Mise à jour v0.19.6

- `bordered` (défaut true) : à false, le bloc sur ordinateur n'a plus de contour, seulement son fond `surface/raised`, pour un écran teinté.

## Mise à jour v0.21.1 · suivi de la question en cours

- À chaque changement de `activeId`, si la ligne en cours est sous 55 % de la hauteur de la liste ou hors de vue, la liste défile pour la placer à 30 % du haut. Rien ne bouge si la liste tient sans défilement. Défilement doux, coupé avec `prefers-reduced-motion`.
- Thème terminé : coche et compte dans un Badge Sm Success Soft, pour se détacher nettement du compte gris des thèmes en cours.
