# Journal des versions

## v0.1.0 · 18/12/2026

- **Premier Storybook** : fondations générées depuis Figma (« Design Syteme Giva »).
  - **Jetons** : les 6 collections Figma (primitives, sémantique Light / Dark, marque Giva / Zilo, typographie Desktop / Mobile, forme Rond / Anguleux, ton d'icône), soit 1 571 variables CSS, plus 5 ombres, 6 dégradés et 26 styles de texte (classes `type-*`, mêmes noms que giva-front).
  - **Noms de variables** identiques à giva-front : chemin Figma avec des tirets (`surface/page` → `--surface-page`).
  - **Preset Tailwind 3** (`tailwind.preset.js`) : `bg-surface-subtle`, `text-text-secondary`, `rounded-card`, `shadow-ds-sm`…
  - **Modes** : `data-theme="dark"`, `data-brand="zilo"`, `data-shape="angular"`, typographie Mobile sous 768 px ou `data-typography="mobile"`.
  - **Pages** : Couleurs, Marque blanche, Typographie, Espacements et tailles, Rayons, Ombres et dégradés, Mouvement ; Pour les développeurs ; correspondance des propriétés Figma ↔ code.
- Barre d'outils : thème, marque, forme, support Web / Mobile (cadre de téléphone de 390).
- 11 jetons Figma dont le nom donne la même variable CSS qu'un autre : listés dans `docs/ECARTS-FIGMA.md`, à corriger dans Figma.
- Pas encore de composant : aucun n'est validé (✅) dans Figma au 18/12. Icônes à venir (export Figma).
