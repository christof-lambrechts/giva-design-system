# Design system Giva

Jetons, icônes et composants React du produit Giva, documentés dans Storybook.

- **Source de vérité** : Figma « Design Syteme Giva » (`gOrPOysyDyVDvPoKQkBiox`). On ne code que des composants validés (✅) dans Figma.
- **Pile** : React 18, TypeScript, Tailwind 3, class-variance-authority (la même que giva-front).
- **Storybook en ligne** : https://giva-design-system.christof-lambrechts.workers.dev (Cloudflare, accès protégé par e-mail).

## Commandes

| Commande | Effet |
| --- | --- |
| `npm run storybook` | Storybook en local (port 6006) |
| `npm run build-storybook` | Version statique dans `storybook-static/` (ce que publie Cloudflare) |
| `npm run tokens` | Régénère `src/tokens/tokens.css`, `tokens/tokens.json`, `tailwind.preset.js` depuis `figma/` |
| `npm run tokens:check` | Échoue si un fichier généré n'est pas à jour |
| `npm run icons` | Régénère le registre des icônes depuis `figma/icons/` |

## Arborescence

```
figma/                 export Figma (primitives.json, semantic.txt, styles-*.txt, icons/) — régénéré, jamais édité à la main
scripts/               build-tokens.mjs, build-icons.mjs
src/tokens/            tokens.css et catalog.generated.ts (générés), fonts.ts
src/foundations/       pages Fondations de Storybook
src/components/        atoms, molecules, organisms, templates (un dossier par composant)
docs/                  CORRESPONDANCE.md (Figma ↔ code), FILE-COMPOSANTS.md, ECARTS-FIGMA.md (généré), composants/ (fiches)
tailwind.preset.js     preset Tailwind (généré)
```

## Mise en ligne (Cloudflare)

Cloudflare Workers (fichiers statiques) : build `npm run build-storybook`, déploiement `npx wrangler deploy` (réglages dans `wrangler.jsonc`), Node 22 (`.node-version`). Accès protégé par Cloudflare Access.

Installation et intégration dans l'application : page « Pour les développeurs » du Storybook.
