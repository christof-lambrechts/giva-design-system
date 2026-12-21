# Savings hero

Statut : en cours (Figma ❌). Figma : page « 📊 Organismes / Savings hero », set 17488:80. Code : `src/components/organisms/SavingsHero/`.

## À quoi il sert
Bandeau d'économies de l'accueil. Il montre le montant estimé et, par la jauge, combien de contrats sont ajoutés sur 6. Plus on ajoute de contrats, plus la jauge avance.

## Propriétés
`label` (Figma `Label`), `amount` (`Amount`, déjà mis en forme), `period` (`Period`), `filled` (jauge exposée, 0 à 6), `showMarker` et `markerLabel` (`Show marker`), `showIllustration` et `illustration` (`Show illustration`), `size` desktop · mobile (`Size`).

## Jetons
Fond : dégradé `surface/savings-hero/gradient-start · mid · end` (suit la marque). Rayon `radius/savings-hero`. Marges `space/savings-hero/pad-top · pad-start · pad-end · mobile/pad`, écart `space/savings-hero/gap`. Encart : `surface/savings-hero/panel`, `radius/savings-hero/panel`, `space/savings-hero/panel/*`, ombre Shadow/MD. Jauge : Progress / Dial Md Bold.

## États et bornes
Desktop : jauge à gauche posée sur le bord bas, encart à droite. Mobile : jauge au-dessus de l'encart. `filled` est borné entre 0 et 6. Le montant ne passe pas à la ligne.

## Accessibilité
La section porte un nom lisible (« Économies estimées : ~720 € /an »), la jauge annonce le nombre de contrats.

## Ce qui reste ouvert
En sombre : le dégradé reste clair et l'illustration disparaît dans l'encart (jeton `illustration/ink` sans valeur Dark). Le grain du remplissage de la jauge n'est pas repris.

## Mise à jour v0.12.0

- L'illustration se masque d'office quand l'encart est trop étroit (sous `size/contract-gauge/dim/lg`), pour ne pas chevaucher le montant.
