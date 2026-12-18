---
nom: Scrollbar (ScrollArea)
niveau: atome
statut: en cours (❌ dans Figma)
figma:
  fichier: gOrPOysyDyVDvPoKQkBiox
  page: 🧱 Atomes / Scrollbar
  set: 17083:1335
code: src/components/atoms/ScrollArea/ScrollArea.tsx
---

# Scrollbar (ScrollArea)

## À quoi il sert
Zone qui défile avec la barre discrète du DS (sommaire, liste d'une feuille, panneau). En code, le composant est la zone : `ScrollArea`.

## API

| Propriété | Valeurs | Défaut | Figma |
| --- | --- | --- | --- |
| `orientation` | vertical · horizontal | vertical | Orientation |
| `style / className` | hauteur ou largeur de la zone | — | — |

## Jetons

| Rôle | Jeton |
| --- | --- |
| Piste | `size/scrollbar/track, scrollbar/track` |
| Curseur | `size/scrollbar/thumb, size/scrollbar/thumb-hover, scrollbar/thumb, scrollbar/thumb-hover` |
| Rayon | `radius/scrollbar` |

## États et bornes
Barre native du navigateur habillée aux jetons : la position et la longueur du curseur (Figma `Position`, `thumb-length`) sont calculées par le navigateur. Firefox : barre fine aux mêmes couleurs, sans élargissement au survol.

## Accessibilité
La zone prend le focus clavier (flèches pour défiler).

## Ce qui reste ouvert
Sur mobile, le système affiche sa propre barre.
