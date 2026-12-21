---
nom: Progress (Bar, Segmented, Dial)
niveau: atome
statut: en cours (❌ dans Figma)
figma:
  fichier: gOrPOysyDyVDvPoKQkBiox
  page: 📊 Atomes / Progress bar · Progress segmented · Progress / Dial
  set: 82:51 · 282:111 · 16445:221
code: src/components/atoms/Progress/Progress.tsx
depend_de: [—]
---

# Progress (Bar, Segmented, Dial)

## À quoi il sert
Trois jauges sans libellé : `ProgressBar` (continue), `ProgressSegmented` (un segment par contrat attendu), `ProgressDial` (demi-cercle à six points).

## Quand l'employer, quand ne pas

| Employer | Ne pas employer |
| --- | --- |
| Avancement d'un dossier ou d'un parcours | Attente sans durée connue : Spinner |
| Black à côté d'une action bleue, White sur fond sombre ou coloré | Black sur un fond sombre : il reste noir |

## API

| Propriété | Type | Valeurs | Défaut | Figma |
| --- | --- | --- | --- | --- |
| `value` | nombre | 0 à 100 (Bar) | — | Value |
| `filled` | nombre | 0 à 5 (Segmented), 0 à 6 (Dial) | — | Filled |
| `segments` | nombre | 3 · 4 · 5 (Segmented) | 5 | Show segment 4, Show segment 5 |
| `size` | variante | sm · md · lg | md | Size |
| `tone` | variante | primary · black · white (Bar, Segmented) | primary | Tone |
| `weight` | variante | regular · bold (Dial) | regular | Weight |
| `label` | texte | ce qui est mesuré | obligatoire | — |

Anciens noms de `@giva/ui` : `Progress`, `SegmentedProgress`, `ProgressDial` de @giva/ui.

## Jetons

| Rôle | Jeton |
| --- | --- |
| Hauteur barre | `size/gauge/height/{size}` |
| Hauteur et écart des segments | `size/gauge/seg-h/{size}, space/gauge/seg-gap/{size}` |
| Segments | `gauge/segment/on, gauge/segment/off, radius/control` |
| Largeur du cadran | `size/contract-gauge/dim/{size}` |
| Points du cadran | `size/dot/{size}, size/contract-gauge/dot/bold/{size}, text/on-accent, surface/accent-blue` |
| Cadran | `surface/soft-blue, chart/hint → gauge/segment/on ; complet : gauge/complete/track, start, end` |

## États et bornes
Bar : valeur bornée à 0–100. Dial : à 6, piste et dégradé passent aux couleurs « complet ». Géométrie du cadran relevée dans Figma (anneau 0,87 ou 0,80 du rayon, dépassement de l'arc après le dernier point).

## Accessibilité
Bar et Segmented : role=progressbar avec valeur. Dial : image avec `label` (« 2 contrats renseignés sur 6 »).

## Ce qui reste ouvert
Dial en sombre : les points éteints se confondent avec la piste (écart Figma). La description Figma de la barre parle de cinq tons, le set en a trois.

## Mise à jour v0.11.1 (Dial)

- L'avancée est animée (durée : quatre fois `motion/duration/fast`), le bout de l'arc est arrondi, les points s'allument en douceur.
- `celebrate` (true par défaut) : confettis quand la jauge passe à 6, jamais à l'affichage initial. Décoratif, coupé avec « moins d'animations ».
- Écart : dans Figma le bout de l'arc est droit.
