# Journey screen (gabarit)

Statut : en cours (Figma ❌). Figma : page « 🧱 Templates / Journey screen template », set 322:4791. Code : `src/components/templates/JourneyScreen`.

Structure commune des écrans de parcours : bandeau de marque, colonne centrée, barre d'actions en bas.

## API
`header` (HeaderBrand), enfants (colonne), `below`, `bar` (Figma `Bar = Visible`, une JourneyActionBar), `format` desktop · mobile, `background` brand-gradient · plain, `column` card (848) · column (752), `valign` top · center.

## Règles
- Il prend la hauteur de son parent ; seule la zone de contenu défile, la barre reste en bas.
- `brand-gradient` : dégradé blanc vers la couleur de la marque, il suit le thème du partenaire.

## Écarts avec Figma
- Les fonds `Full` et `Bottom` (grain et halos) ne sont pas codés : seuls `Brand gradient` et un fond uni `surface/app` le sont.
- La barre d'état iOS du format Mobile n'est pas reprise.

## Jetons
`gradient/journey`, `surface/app`, `space/template/pad-x/*`, `pad-y/*`, `gap/*`, `size/template/col/desktop`.

## Mise en page du tunnel de vente (v0.26.0)
Prototypes 14 et 15, d'après le fichier des parcours (nœud 8527:4421) : `background="plain"`, logo centré dans `header`, une `JourneyCard` qui commence par une `ProgressBar` Sm, et la navigation sous la carte dans `below` (ordinateur : « Je veux être rappelé » en Button White Md à gauche, Icon button Secondary Lg et Continuer Primary Lg à droite) ou dans `bar` (mobile : mêmes boutons en Md, le rappel en bouton icône). Cette navigation est un assemblage de boutons, pas un composant du DS.
