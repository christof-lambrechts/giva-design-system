# Input group, Phone field, Flag

Statut : en cours (Figma ❌). Figma : page « ✏️ Molécules / Input group », set 16871:19183 ; « Phone field » et `flag/fr` ajoutés sur la même page le 21/12. Code : `src/components/molecules/InputGroup`, `src/components/molecules/PhoneField`, `src/components/atoms/Flag`.

## À quoi il sert
Input group : un champ dont l'unité ou une action tient dans le même cadre (« € », « m² », effacer). Phone field : un numéro de téléphone avec l'indicatif du pays.

## Quand l'employer, quand ne pas

| Employer | Ne pas employer |
| --- | --- |
| Montant, surface, kilométrage : l'unité se lit dans le champ | Un champ simple : Input |
| Téléphone, dès qu'un numéro étranger est possible | Une recherche avec suggestions : Autocomplete |

## API
`InputGroup` : `label`, `showLabel`, `help`, `errorMessage`, `invalid` (Figma `State = Error`), `icon` (`Show icon`), `prefix` (`Prefix`), `suffix` (`Suffix`), `buttonIcon`, `buttonLabel`, `onButtonClick` (`Show button`, `Button icon`), `leading` et `popover` (absents de Figma, pour l'indicatif), `size` sm · md, et les attributs d'un `input`.
`PhoneField` : `label`, `showLabel`, `help`, `errorMessage`, `invalid`, `value`, `country` (fr · be · ch · lu), `onValueChange(value, country, complete)`, `countries`, `size`, `disabled`.
`Flag` : `country`, `size`, `labelled`.

## Comportement du téléphone
- L'indicatif (drapeau, code du pays, « +33 », chevron) est un bouton accolé à gauche, derrière un filet. Il ouvre la liste des pays, 4 sous le champ ; Échap referme.
- Les espaces se posent tout seuls selon le pays (France : 06 12 34 56 78). `complete` dit si tous les chiffres attendus sont là.

## Jetons
`size/control/height/*`, `radius/field/*`, `space/field/*/pad-x`, `space/stack/xs`, `field/bg`, `field/border`, `field/border-focus`, `field/border-error`, `field/placeholder` pour préfixe et suffixe, `size/control/icon/sm`. Les couleurs des drapeaux sont fixes, comme celles des logos.

## Ce qui reste ouvert
- `Type = Select` de Figma n'est pas repris ici (voir `Select`).
- Drapeaux : quatre pays. À étendre à la demande.
- La validité d'un numéro (préfixes, longueur réelle par pays) reste à l'application.

## Mise à jour v0.23.1 · essai « pastille »

- `PhoneField variant="badge"` : l'indicatif est une mini pastille (drapeau, « +33 » et chevron, `surface/subtle`, `radius/badge/sm`, hauteur `size/tag/height/sm`, Body 12 Semibold) posée dans le champ, sans filet. Le drapeau, le pays et « FR +33 » sont dans la liste ouverte au clic. Figma : `Phone field`, `Style = Badge`.
- `InputGroup leadingDivider` (défaut true) : à false, l'élément de tête flotte dans le champ.
