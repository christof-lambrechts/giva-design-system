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
