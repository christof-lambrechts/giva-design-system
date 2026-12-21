# Help card

Statut : en cours (Figma ❌). Figma : page « 💬 Molécules / Help card », set 16452:176. Code : `src/components/molecules/HelpCard/`.

## À quoi il sert
Carte d'aide de l'accueil : une photo, un titre, et trois raccourcis vers l'équipe Giva.

## Propriétés
`title`, `description` (`Show description`), `chips` (trois au plus, Figma `Chip 1` à `Chip 3`) et `onSelect`, `onContact` (rend la pastille cliquable), `image` (photo par défaut exportée de Figma, `null` pour la retirer), `size` sm · md · lg.

## Jetons
`radius/help-card`, `surface/raised` (raccourcis), `action/black/bg` (pastille). Fond : `color/orange/100`, une couleur de base sans jeton sémantique.

## Ce qui reste ouvert
- En sombre, le fond reste clair alors que les textes passent en clair : titre illisible. Il manque un jeton de fond avec une valeur sombre.
- Pastille de 44 en Lg dans Figma, sans jeton : codée à 40.
- La photo (`help-card.jpg`, 540 × 240) vient du composant Figma ; vérifier ses droits d'usage avant la production.
