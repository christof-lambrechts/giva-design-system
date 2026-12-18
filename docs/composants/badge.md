---
nom: Badge
niveau: atome
statut: en cours (❌ dans Figma)
figma:
  fichier: gOrPOysyDyVDvPoKQkBiox
  page: 💬 Atomes / Badge
  set: 49:260
code: src/components/atoms/Badge/Badge.tsx
depend_de: [—]
---

# Badge

## À quoi il sert
Statut figé d'un objet (contrat, fiche, dossier). Ne se clique pas.

## Quand l'employer, quand ne pas

| Employer | Ne pas employer |
| --- | --- |
| Statut d’un contrat (« À compléter », « Complété ») | Un filtre ou une sélection : Tag |
| Rôle d’une personne (« Vous », « Conjointe ») | Un repère de contexte (« Question 3 sur 9 ») : Marker |

## API

| Propriété | Type | Valeurs | Défaut | Figma |
| --- | --- | --- | --- | --- |
| `status` | variante | neutral · info · success · warning · error · brand · premium · new · primary · todo | neutral | Status |
| `appearance` | variante | outline · soft · solid | soft | Style |
| `size` | variante | xxs · xs · sm · md · lg | sm | Size |
| `showDot` | booléen | — | true | Show dot |
| `children` | texte | — | — | Label |

Anciens noms de `@giva/ui` acceptés (avertissement en développement) : `dot` → `showDot`. Les `variant` shadcn de @giva/ui (default, secondary, outline…) ne sont pas repris.

## Jetons

| Rôle | Jeton |
| --- | --- |
| Hauteur | `size/tag/height/{size}` |
| Marge | `space/tag/{size}/pad-x` |
| Écart | `space/tag/{size}/gap` |
| Point | `size/tag/dot/{size}` |
| Rayon | `radius/badge/{size}` |
| Couleurs | `feedback/{status}/*, accent/{marque, premium, nouveaute, primaire}/*` |

## États et bornes
Brand (contour et plein) et New (plein) sont en dégradé, comme dans Figma.

## Accessibilité
Texte lisible : le statut ne repose pas que sur la couleur (le libellé le dit).

## Ce qui reste ouvert
Success et Warning en Solid : texte foncé sur aplat vif, contraste à vérifier dans Figma.
