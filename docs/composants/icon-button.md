---
nom: Icon button
niveau: atome
statut: en cours (❌ dans Figma)
figma:
  fichier: gOrPOysyDyVDvPoKQkBiox
  page: 🎯 Atomes / Icon button
  set: 41:247
code: src/components/atoms/IconButton/IconButton.tsx
depend_de: [Icon]
---

# Icon button

## À quoi il sert
Bouton carré à icône seule, de la hauteur du Button de même taille : fermer, retour, aide, envoyer.

## Quand l'employer, quand ne pas

| Employer | Ne pas employer |
| --- | --- |
| Action évidente par son icône (fermer, envoyer) | Action principale d’un écran : Button avec libellé |
| Barre d’outils, en-tête de panneau | Icône dont le sens n’est pas évident, sans infobulle |

## API

| Propriété | Type | Valeurs | Défaut | Figma |
| --- | --- | --- | --- | --- |
| `icon` | icône | nom d’icône | — | Icon |
| `label` | texte | — | obligatoire | — |
| `type` | variante | primary · secondary · tertiary · ghost · success · danger | primary | Type |
| `size` | variante | xs · sm · md · lg | md | Size |
| `disabled` | booléen | — | false | State = Disabled |

Anciens noms de `@giva/ui` acceptés (avertissement en développement) : `Button size="brandIconSm|Md|Lg"` reste accepté par Button (bouton carré) ; préférer IconButton.

## Jetons

| Rôle | Jeton |
| --- | --- |
| Côté | `size/control/height/{size}` |
| Icône | `size/control/icon/{size}` |
| Rayon | `radius/control` |
| Couleurs | `action/{type}/*, Tertiary survol action/secondary/bg-hover` |

## États et bornes
Xs (32) est réservé au desktop dense. Secondary garde son contour border/subtle au survol.

## Accessibilité
`label` devient aria-label. Focus : contour 2 en border/focus.

## Ce qui reste ouvert
Pas de type Black ni White (le Button les a).
