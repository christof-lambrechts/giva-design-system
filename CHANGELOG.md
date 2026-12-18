# Journal des versions

## v0.3.0 · 18/12/2026

Premier lot d'atomes, codés **en cours** : aucun n'est encore validé (✅) dans Figma, chaque page l'affiche en bandeau. Le rendu peut encore changer à la validation.

- **Button** et **Icon button** : 8 types, 4 tailles, pastille d'icône (`iconChip`), icônes de tête et de fin, pleine largeur.
- **Badge** (10 statuts × Outline / Soft / Solid, 5 tailles), **Tag** (5 tons, sélection, suppression), **Marker** (libellé ou icône ronde, remplace la marque « obligatoire »).
- **Input** (Text, Date) et **Select**, **Textarea** (aide et compteur), **Switch** (Primary / Success), **Choice** (case, radio, coche ronde).
- Noms de propriétés Figma (`type="primary"`, `size="md"`) ; anciens noms de `@giva/ui` acceptés avec un avertissement en développement (`variant="brand"`, `width="full"`, `dot`, `tone="peach"`, `Checkbox shape="round"`…). Tableau complet : page Correspondance.
- Une fiche développeur par composant dans `docs/composants/`.
- Deux écarts relevés sur capture, notés dans `docs/ECARTS-FIGMA.md` : Tag Neutral sélectionné illisible en sombre ; Zilo ne change pas le bleu en sombre.

## v0.2.0 · 18/12/2026

- **Icônes** : les 80 icônes de Figma (page « 🎨 Atomes / Icons », Hugeicons Rounded), exportées directement depuis Figma : au trait, `duotone/*` (entrée active du menu), `solid/*` (en-tête teinté de la Thread card), plus Google (multicolore) et le logo Giva.
- Composant **`Icon`** (`name`, `size` 16 · 20 · 24 sur les jetons de taille, `label` pour les lecteurs d'écran, sinon décorative) ; couleur héritée du texte (`currentColor`).
- Page **Atomes / Icon** : catalogue cherchable, tailles et couleurs. Régénération : `npm run icons`.

## v0.1.0 · 18/12/2026

- **Premier Storybook** : fondations générées depuis Figma (« Design Syteme Giva »).
  - **Jetons** : les 6 collections Figma (primitives, sémantique Light / Dark, marque Giva / Zilo, typographie Desktop / Mobile, forme Rond / Anguleux, ton d'icône), soit 1 571 variables CSS, plus 5 ombres, 6 dégradés et 26 styles de texte (classes `type-*`, mêmes noms que giva-front).
  - **Noms de variables** identiques à giva-front : chemin Figma avec des tirets (`surface/page` → `--surface-page`).
  - **Preset Tailwind 3** (`tailwind.preset.js`) : `bg-surface-subtle`, `text-text-secondary`, `rounded-card`, `shadow-ds-sm`…
  - **Modes** : `data-theme="dark"`, `data-brand="zilo"`, `data-shape="angular"`, typographie Mobile sous 768 px ou `data-typography="mobile"`.
  - **Pages** : Couleurs, Marque blanche, Typographie, Espacements et tailles, Rayons, Ombres et dégradés, Mouvement ; Pour les développeurs ; correspondance des propriétés Figma ↔ code.
- Barre d'outils : thème, marque, forme, support Web / Mobile (cadre de téléphone de 390).
- 11 jetons Figma dont le nom donne la même variable CSS qu'un autre : listés dans `docs/ECARTS-FIGMA.md`, à corriger dans Figma.
- Pas encore de composant : aucun n'est validé (✅) dans Figma au 18/12.
