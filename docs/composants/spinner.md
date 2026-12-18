---
nom: Spinner
niveau: atome
statut: en cours (❌ dans Figma)
figma:
  fichier: gOrPOysyDyVDvPoKQkBiox
  page: 💬 Atomes / Spinner
  set: 299:30
code: src/components/atoms/Spinner/Spinner.tsx
depend_de: [—]
---

# Spinner

## À quoi il sert
Chargement sans durée connue.

## Quand l'employer, quand ne pas

| Employer | Ne pas employer |
| --- | --- |
| Attente d'une réponse (sm dans un bloc, lg pour une page) | Durée ou étapes connues : Progress |
|  | Chargement d'entrée de l'application : Brand loader |

## API

| Propriété | Type | Valeurs | Défaut | Figma |
| --- | --- | --- | --- | --- |
| `size` | variante | sm · md · lg | md | Size |
| `tone` | variante | primary · neutral · inverse | primary | Tone |
| `label` | texte | — | Chargement | — |

Anciens noms de `@giva/ui` : —

## Jetons

| Rôle | Jeton |
| --- | --- |
| Côté | `size/spinner/dim/{size}` |
| Piste | `border/subtle` |
| Arc | `action/primary/bg, text/muted, text/on-inverse` |

## États et bornes
Arc de trois quarts, un tour par seconde. Épaisseur relevée dans Figma (rayon intérieur 0,81 · 0,84 · 0,87).

## Accessibilité
role=status, annoncé « Chargement ». Ralenti (4 s) si l'utilisateur a demandé moins d'animations.

## Ce qui reste ouvert
Ton Inverse : Figma donne la même couleur à la piste et à l'arc (anneau plein). Codé avec une piste à 16 %, à trancher dans Figma.
