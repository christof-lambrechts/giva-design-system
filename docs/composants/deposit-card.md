# Deposit card

Statut : en cours. Figma : page « Molécules / Deposit card », set 16837:18544. Code : `src/components/molecules/DepositCard/`.

## À quoi il sert
Carte qui invite à déposer son contrat pour préremplir le questionnaire. Elle vit en bas du sommaire des questions.

## Propriétés
`title`, `text` (le bénéfice chiffré), `insurer` (pastille sur la miniature), `actionLabel`, `onDeposit`, `layout` stacked · inline.

## Jetons
`radius/card`, `space/stack/md · sm · xs`, `surface/soft-blue`, `feedback/info/border` (pointillé), `surface/raised`, ombre Shadow/SM.

## Accessibilité
Le bouton porte l'action ; la miniature est décorative.

## Ce qui reste ouvert
La miniature du contrat est redessinée dans le code (taille 48, légère rotation) : à comparer avec Figma. Le dépôt par glisser-déposer sur la carte n'est pas codé.

## Mise à jour v0.17.0

- `illustration` : à l'essai, une illustration de marque (« depot » dans le sommaire, « contrat » dans l'introduction) à la place de la miniature dessinée. `actionType` : bouton Secondary quand la carte accompagne une autre action principale.
- La carte en `layout="inline"` sert de bloc d'introduction au-dessus de la première question (ordinateur).
