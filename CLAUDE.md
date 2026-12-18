# giva-design-system · règles pour une session

- Figma « Design Syteme Giva » (`gOrPOysyDyVDvPoKQkBiox`) fait foi. On ne code que des composants **✅** dans Figma. Une idée nouvelle passe par une page « Exploration · … » dans Figma, options côte à côte, avant d'être appliquée.
- `figma/*`, `src/tokens/tokens.css`, `src/tokens/catalog.generated.ts`, `tokens/tokens.json`, `tailwind.preset.js`, `docs/ECARTS-FIGMA.md` sont **générés** : ne pas les éditer à la main. Réexporter depuis Figma puis `npm run tokens`.
- Aucune valeur en dur dans un composant : uniquement les variables CSS du DS (ou les classes du preset).
- API : noms de propriétés Figma traduits selon `docs/CORRESPONDANCE.md` (option 1 du 18/12 : noms Figma, anciens noms de `@giva/ui` acceptés en alias avec avertissement en développement). Textes en français, vouvoiement, sans emoji.
- Un composant par dossier `src/components/<niveau>/<Composant>/` : composant, histoires (États, Animations, en contexte), fiche `docs/composants/<composant>.md`. Vérifier sur capture en clair et en sombre avant de dire que c'est fait.
- À chaque livraison : numéro de version dans `package.json`, section dans `CHANGELOG.md`, mise à jour de `docs/FILE-COMPOSANTS.md`.
- Le code de l'application (giva-front) est en lecture seule. Jamais de jeton ni de mot de passe dans la conversation.
