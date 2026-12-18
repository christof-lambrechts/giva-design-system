---
nom: Marker
niveau: atome
statut: en cours (❌ dans Figma)
figma:
  fichier: gOrPOysyDyVDvPoKQkBiox
  page: 💬 Atomes / Marker
  set: 17000:453
code: src/components/atoms/Marker/Marker.tsx
depend_de: [Icon]
---

# Marker

## À quoi il sert
Repère de contexte, doux, non cliquable : « Question 3 sur 9 », « Pré-rempli, à vérifier », « Obligatoire ».

## Quand l'employer, quand ne pas

| Employer | Ne pas employer |
| --- | --- |
| Repère à côté d’un titre ou d’un champ | Un statut d’objet : Badge |
| Marque d’obligation (rond à astérisque) | Une action : Tag ou Button |

## API

| Propriété | Type | Valeurs | Défaut | Figma |
| --- | --- | --- | --- | --- |
| `tone` | variante | blue · neutral · orange · red | blue | Tone |
| `size` | variante | xxs · xs · sm · md · lg | sm | Size |
| `content` | variante | label · icon | label | Content |
| `showDot` | booléen | — | true | Show dot |
| `icon` | icône | nom d’icône (asterisk en content icon) | — | Show icon, Icon |
| `label` | texte | nom accessible (content icon) | — | — |
| `children` | texte | — | — | Label |

Anciens noms de `@giva/ui` acceptés (avertissement en développement) : `RequiredMark` de @giva/ui → `Marker content="icon" label="Obligatoire"` (non aliasé : composant d’app-init).

## Jetons

| Rôle | Jeton |
| --- | --- |
| Hauteur | `size/marker/height/{size}` |
| Marge | `space/marker/{size}/pad-x, pad-icon` |
| Point | `size/marker/dot/{size}` |
| Icône | `size/marker/icon/{size}` |
| Rayon | `radius/marker` |

## États et bornes
En content icon : rond (largeur = hauteur).

## Accessibilité
Content icon : role=img et aria-label (« Obligatoire »).

## Ce qui reste ouvert
—
