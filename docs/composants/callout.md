# Callout

Statut : en cours (Figma ❌). Figma : page « 💬 Molécules / Callout », set 16466:1356. Code : `src/components/molecules/Callout`.

Encadré discret dans le fil d'un écran : une précision, une réassurance, une règle. Ce n'est pas une alerte.

## API
Enfants (Figma `Text`), `icon` (`Glyph`, défaut badge-info), `action` (`Show action`, bouton Tertiary Sm), `tone` neutral · blue · peach, `size` sm · md · lg.

## Quand ne pas l'employer
Une erreur ou un succès : message de champ, Toast. Une aide de question : Help panel.

## Jetons
`surface/subtle`, `surface/soft-blue`, `surface/soft-beige`, `radius/card`, marge `space/12`, pastille `surface/raised` en `radius/pill`. Écart pastille et texte : 10 dans Figma, hors échelle, 12 dans le code.
