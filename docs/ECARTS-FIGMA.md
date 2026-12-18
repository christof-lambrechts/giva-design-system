# Écarts relevés dans Figma par la génération des jetons

Fichier généré par scripts/build-tokens.mjs. Chaque ligne est à corriger dans Figma (renommer ou supprimer un des deux jetons), puis relancer l'export.

## Noms qui donnent la même variable CSS

| Jeton gardé | Jeton en conflit | Variable du jeton en conflit |
| --- | --- | --- |
| `size/avatar/illustration/xxs` | `size/avatar-illustration/xxs` | `--size--avatar-illustration--xxs` |
| `size/avatar/illustration/xs` | `size/avatar-illustration/xs` | `--size--avatar-illustration--xs` |
| `size/avatar/illustration/sm` | `size/avatar-illustration/sm` | `--size--avatar-illustration--sm` |
| `size/avatar/illustration/md` | `size/avatar-illustration/md` | `--size--avatar-illustration--md` |
| `size/avatar/illustration/lg` | `size/avatar-illustration/lg` | `--size--avatar-illustration--lg` |
| `size/avatar/illustration/xl` | `size/avatar-illustration/xl` | `--size--avatar-illustration--xl` |
| `size/avatar/illustration/xxl` | `size/avatar-illustration/xxl` | `--size--avatar-illustration--xxl` |
| `size/contract-gauge/track/bold/sm` | `size/contract-gauge/track-bold/sm` | `--size--contract-gauge--track-bold--sm` |
| `size/contract-gauge/track/bold/md` | `size/contract-gauge/track-bold/md` | `--size--contract-gauge--track-bold--md` |
| `size/contract-gauge/track/bold/lg` | `size/contract-gauge/track-bold/lg` | `--size--contract-gauge--track-bold--lg` |
| `space/bottom-nav/item/pad-y` | `space/bottom-nav/item-pad-y` | `--space--bottom-nav--item-pad-y` |

## Relevés à la main (contrôle sur capture)

- 18/12 · Tag Neutral sélectionné en sombre : `feedback/neutral/accent` et `text/on-accent` valent tous deux blanc en Dark, le libellé disparaît.
- 18/12 · Marque Zilo en sombre : la collection 0. Marque n'est branchée que sur le mode Light de 2. Semantic ; en Dark, `action/primary/*` reste bleu.
