---
nom: Brand loader
niveau: atome
statut: en cours (❌ dans Figma)
figma:
  fichier: gOrPOysyDyVDvPoKQkBiox
  page: 💬 Atomes / Brand loader
  set: 371:6491
code: src/components/atoms/BrandLoader/BrandLoader.tsx
---

# Brand loader

## À quoi il sert
Chargeur de marque : un secteur part de midi et révèle le symbole Giva. Réservé aux attentes en pleine page ; ailleurs, Spinner.

## API

| Propriété | Valeurs | Défaut | Figma |
| --- | --- | --- | --- |
| `size` | sm · md · lg | md | Size |
| `value` | 0 à 100 ; absent : boucle | — | Step |
| `label` | texte | Chargement | — |

## Jetons

| Rôle | Jeton |
| --- | --- |
| Côté | `size/brand-loader/dim/{size}` |
| Piste | `border/subtle` |
| Symbole | `action/primary/bg` |

## États et bornes
Boucle : remplissage en 1,3 s puis pause. Si l'utilisateur limite les animations : symbole plein, fixe.

## Accessibilité
role=status en boucle, role=progressbar avec `value`.

## Ce qui reste ouvert
Durée de la boucle à valider (Figma ne la fixe pas).
