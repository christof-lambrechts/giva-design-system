---
nom: Button
niveau: atome
statut: en cours (❌ dans Figma)
figma:
  fichier: gOrPOysyDyVDvPoKQkBiox
  page: 🎯 Atomes / Button
  set: 34:110
code: src/components/atoms/Button/Button.tsx
depend_de: [Icon]
---

# Button

## À quoi il sert
L'action d'un écran. Primary pour l'action principale (une seule par écran), Secondary à côté, Tertiary pour une action discrète en texte souligné. Noir, Blanc, Ghost pour les fonds colorés ou teintés ; Success et Danger pour confirmer ou supprimer.

## Quand l'employer, quand ne pas

| Employer | Ne pas employer |
| --- | --- |
| Action principale d’un écran (Primary, souvent avec pastille) | Naviguer vers une page : un lien |
| Action secondaire à côté (Secondary) | Deux Primary côte à côte |
| Action discrète dans un texte (Tertiary) | Une icône seule : Icon button |

## API

| Propriété | Type | Valeurs | Défaut | Figma |
| --- | --- | --- | --- | --- |
| `type` | variante | primary · secondary · tertiary · black · white · ghost · success · danger | primary | Type |
| `size` | variante | xs · sm · md · lg | md | Size |
| `iconChip` | booléen ou icône | true = arrow-right | false | Icon chip = Yes |
| `leadingIcon` | icône | nom d’icône | — | Show leading icon |
| `trailingIcon` | icône | nom d’icône | — | Show trailing icon |
| `fullWidth` | booléen | — | false | — |
| `disabled` | booléen | — | false | State = Disabled |
| `htmlType` | texte | button · submit · reset | button | — |
| `children` | texte | — | — | Label |

Anciens noms de `@giva/ui` acceptés (avertissement en développement) : `variant="brand…"` → `type`, `size="brand…"` → `size`, `size="brandIcon…"` (bouton carré, préférer IconButton), `width="full"` → `fullWidth`, enfant `<ButtonChip />` → `iconChip`.

## Jetons

| Rôle | Jeton |
| --- | --- |
| Hauteur | `size/control/height/{size}` |
| Marge latérale | `space/button/{size}/pad-x` |
| Marge du libellé | `space/button/{size}/text-pad` |
| Marge droite avec pastille | `space/button/{size}/pad-pastille` |
| Pastille | `size/button/pastille/{size}` |
| Icône | `size/control/icon/{size}` |
| Rayon | `radius/control` |
| Couleurs | `action/{type}/bg, bg-hover, bg-disabled, fg, fg-disabled` |
| Survol | `motion/duration/fast, motion/easing/standard` |

## États et bornes
Hover : fond …/bg-hover (Secondary : contour border/strong). Disabled : fond …/bg-disabled, texte …/fg-disabled, curseur interdit. Pastille : opaque en …/fg, flèche en …/bg ; Disabled : surface/raised et action/primary/fg-disabled. Un libellé long ne passe pas à la ligne.

## Accessibilité
Focus clavier : contour 2 en border/focus, décalé de 2. Contraste flèche / pastille ≥ 3:1 en Giva et Zilo (mode clair). `type="submit"` passé par habitude est compris comme attribut HTML.

## Ce qui reste ouvert
Pastille en pleine largeur : libellé centré sur la place restante, pas sur le bouton entier. Mode sombre de la pastille Disabled non vérifié dans Figma.

## Mise à jour v0.27.2
Graisse du libellé : `font/weight/button` (450, entre Regular et Medium), liée dans Figma sur les 192 variantes et reprise en code par `--font-weight-button`. Nécessite Geist en police variable.
