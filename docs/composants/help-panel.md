# Help panel

Statut : en cours (Figma ❌). Figma : page « 💬 Molécules / Help panel », set 17043:349. Code : `src/components/molecules/HelpPanel`.

## À quoi il sert
Répondre à « où trouver cette information ? » pour une question du parcours, sans quitter la question.

## API
`title` (Figma `Title`), enfants (`Text`), `onClose` (`Show close`), `actions` (`Show actions`, `Show secondary action`), `icon` (défaut search), `size` desktop · mobile.

## Emploi
- Ordinateur : dans la troisième colonne de l'écran (240), ouvert au clic sur le lien d'aide de la question (`QuestionBlock helpPlacement="aside"`).
- Mobile : feuille en bas d'écran avec poignée. Dans le tunnel, l'aide reste pour l'instant sous la question.

## Jetons
`accent/marque/bg` et `text`, `radius/help/*`, `space/help/*/pad` et `gap`, `size/help/width/desktop`, texte en Body 14.

## Ce qui reste ouvert
- La feuille mobile n'est pas encore branchée dans le tunnel.
- En sombre, le titre en `accent/marque/text` est à vérifier sur son fond.
