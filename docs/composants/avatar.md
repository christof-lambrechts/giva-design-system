---
nom: Avatar
niveau: atome
statut: en cours (❌ dans Figma)
figma:
  fichier: gOrPOysyDyVDvPoKQkBiox
  page: 🎨 Atomes / Avatar
  set: 61:454
code: src/components/atoms/Avatar/Avatar.tsx
depend_de: [Icon]
---

# Avatar

## À quoi il sert
Représente une personne (rond) ou un objet, un contrat (carré arrondi) : photo, illustration, initiales ou icône.

## Quand l'employer, quand ne pas

| Employer | Ne pas employer |
| --- | --- |
| Auteur d'un message, membre du foyer | Logo d'un assureur : Insurer icon |
| Vignette d'un objet assuré (rounded + illustration) | Icône d'action : Icon button |

## API

| Propriété | Type | Valeurs | Défaut | Figma |
| --- | --- | --- | --- | --- |
| `type` | variante | photo · illustration · initials · icon | déduit du contenu | Type |
| `size` | variante | xxs · xs · sm · md · lg · xl · xxl · xxxl | md | Size |
| `tone` | variante | blue · beige · neutral · white | blue | Tone |
| `shape` | variante | circle · rounded | circle | Shape |
| `initials` | texte | 1 ou 2 lettres | — | Initials |
| `icon` | icône | nom d’icône | user-circle | Glyph |
| `src` | texte | adresse de la photo | — | — |
| `label` | texte | nom lu par les lecteurs d’écran | — | — |
| `children` | contenu | illustration | — | — |

Anciens noms de `@giva/ui` : —

## Jetons

| Rôle | Jeton |
| --- | --- |
| Côté | `size/avatar/dim/{size}` |
| Icône | `size/avatar/glyphe/{size}` |
| Illustration | `size/avatar/illustration/{size}` |
| Rayon rounded | `radius/avatar/rounded/{size}` |
| Fonds | `surface/accent-blue (initiales), surface/soft-blue, surface/soft-beige, surface/subtle, surface/raised` |
| Texte et icône | `text/link` |

## États et bornes
Initiales : deux lettres au plus, en capitales, toujours sur surface/accent-blue. Photo : recadrée pour remplir.

## Accessibilité
Sans `label`, l'avatar est décoratif (le nom est écrit à côté). Avec `label`, il est annoncé comme image.

## Ce qui reste ouvert
Les illustrations du DS ne sont pas encore codées : `children` reçoit l'illustration en attendant.
