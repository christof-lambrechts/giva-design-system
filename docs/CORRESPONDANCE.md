# Giva · correspondance des propriétés Figma ↔ code

Décision du 18/12 (option 1) : **le paquet `giva-design-system` parle Figma** et **accepte aussi les noms actuels de `@giva/ui`** comme alias, avec un avertissement en développement. Les développeurs remplacent l'import sans rien casser, puis renomment à leur rythme. Rien n'est renommé sans validation de Christof : chaque ligne passe en « validé » avant que le composant soit codé.

Sources : Figma `gOrPOysyDyVDvPoKQkBiox` (18/12) ; giva-front `origin/dev` e4b7e5392 (15/12), `packages/ui/src/components/shadcnui/` et le tableau de `apps/app-init/src/components/CLAUDE.md`.

## Règles de traduction (toutes les lignes les suivent)

| Figma | Code (nom retenu) | Exemple |
| --- | --- | --- |
| Axe de variante | prop en camelCase, valeurs en minuscules | `Size=Md` → `size="md"` ; `Type=Primary` → `type="primary"` |
| Axe `Style` | **`appearance`** (`style` est réservé par React) | Badge `Style=Soft` → `appearance="soft"` (déjà le nom du code) |
| `State=Hover`, `Focus` | aucune prop : `:hover`, `:focus-visible` | — |
| `State=Disabled` | `disabled` | — |
| `State=Selected` / `Active` | `selected` / `active` (+ `aria-*` posé par le composant) | Tag `selected` |
| `State=Error` | `invalid` (+ `aria-invalid`) | Input |
| Propriété texte | prop camelCase, ou `children` pour le libellé principal | `Label` → `children` ; `Error message` → `errorMessage` |
| Booléen `Show x` qui montre un contenu | la prop du contenu ; absente = masqué | `Show leading icon` + `Glyph` → `leadingIcon="search"` |
| Booléen `Show x` pur | `showX` | `Show border` → `showBorder` |
| Échange d'icône (`Icon`, `Glyph`) | nom de l'icône générée depuis Figma | `icon="close"` |
| Statut ❌ / ✅ | ignoré | — |

Les valeurs `Xxs … Xxxl` deviennent `xxs … xxxl`.

## Composants qui existent des deux côtés

Statut : **à valider** par Christof (ligne par ligne, avant de coder).

### Button
| Figma | Code actuel | Nom retenu | Alias accepté |
| --- | --- | --- | --- |
| `Type` Primary · Secondary · Tertiary · Black · White · Ghost · Success · Danger | `variant` `brand` · `brandOutline` · `brandGhost` · `brandBlack` · `brandWhite` · `brandVeil` · `brandSuccess` · `brandDanger` | `type="primary" \| "secondary" \| "tertiary" \| "black" \| "white" \| "ghost" \| "success" \| "danger"` | `variant="brand…"` |
| `Size` Xs · Sm · Md · Lg | `size` `brandXs` · `brandSm` · `brandMd` · `brandLg` | `size="xs" \| "sm" \| "md" \| "lg"` | `size="brand…"` |
| `State` Disabled | `disabled` | `disabled` | — |
| `Icon chip` Yes | enfant `<ButtonChip />` | `iconChip` (booléen) ou `iconChip="arrow-right"` | `<ButtonChip />` en enfant |
| `Show leading icon` · `Show trailing icon` | icône posée à côté d'un `<span>` | `leadingIcon`, `trailingIcon` (nom d'icône) | icône en enfant |
| `Label` | enfant | `children` | — |
| (pas dans Figma) | `width="full"` | `fullWidth` | `width="full"` |

Attention : `type` est aussi l'attribut HTML d'un bouton (`submit`). Proposition : garder `type` pour Figma et passer l'attribut HTML par `htmlType="submit"`. **À trancher** (alternative : `variant` comme nom Figma, plus courant en React).

Les variantes non-marque de `@giva/ui` (`default`, `outline`, `ghostMuted`, `listRow`, `tableHead`…, employées par le CRM et le portail agent) restent dans `@giva/ui` : le paquet ne les reprend pas.

### Icon button
| Figma | Code actuel | Nom retenu |
| --- | --- | --- |
| composant à part | `Button size="brandIconSm|Md|Lg"` | composant `IconButton` ; alias : `Button size="brandIcon…"` |
| `Type` (6 valeurs, sans Black ni White) | `variant` brand… | `type` |
| `Size` Xs · Sm · Md · Lg | `brandIconSm` · `Md` · `Lg` (pas de Xs) | `size` ; **Xs manque en code** |
| `Icon` | enfant | `icon` + `label` obligatoire (aria-label) |

### Badge
| Figma | Code actuel | Nom retenu |
| --- | --- | --- |
| `Status` Neutral · Info · Success · Warning · Error · Brand · Premium · New · Primary · **Todo** | `status` (sans `todo`) | `status` ; **`todo` manque en code** |
| `Style` Outline · Soft · Solid | `appearance` | `appearance` (identique) |
| `Size` Xxs · Xs · Sm · Md · Lg | `size` xs · sm · md · lg | `size` ; **`xxs` manque en code** |
| `Show dot` | `dot` | `showDot` ; alias `dot` |
| `Label` | enfant | `children` |

### Tag
| Figma | Code actuel | Nom retenu |
| --- | --- | --- |
| `Tone` Neutral · Blue · Green · Orange · Red | `tone` neutral · blue · peach · dark · outline | `tone` ; **écart de valeurs à trancher** (peach, dark, outline en code ; green, orange, red dans Figma) |
| `State` Selected · Disabled | — | `selected`, `disabled` |
| `Size` Xs · Sm · Md · Lg | `size` sm · md · lg | `size` |
| `Show dot` · `Show close` | `dot` | `showDot` (alias `dot`), `onRemove` (la croix s'affiche quand il est fourni) |

### Marker
| Figma | Code actuel | Nom retenu |
| --- | --- | --- |
| `Content` Label · Icon | `RequiredMark appearance="label|icon"` (cas « Obligatoire » seulement) | composant `Marker`, `content="label" \| "icon"` ; `RequiredMark` reste un alias pour l'obligation |
| `Tone` Blue · Neutral · Orange · Red | — | `tone` |
| `Size` Xxs à Lg | — | `size` |

### Input (Champ)
| Figma | Code actuel | Nom retenu |
| --- | --- | --- |
| un composant, `Type` Text · Select · Date | `FieldShell asChild` autour de `Input`, `SelectTrigger`, date maison | composant `Input` (`type` Figma) ; `FieldShell` reste exporté pour les cas composés |
| `Size` Sm · Md · Lg | `size` sm · md · lg | `size` (identique) |
| `State` Error · Disabled | `aria-invalid`, `disabled` | `invalid`, `disabled` |
| `Label`, `Show label` | `FieldLabel` | `label` |
| `Help`, `Show help` | `FormDescription` | `help` |
| `Error message` | `FieldMessage` | `errorMessage` |
| `Show icon` + `Glyph` | icône dans `FieldShell focus-within` | `leadingIcon` |

### Switch · Checkbox · Radio · Option
| Figma | Code actuel | Nom retenu |
| --- | --- | --- |
| Switch `Tone` · `Size` · `On` | `tone`, `size`, `checked` | `tone`, `size`, `checked` (`On` = état contrôlé) |
| Option `Type` Radio · Check · Checkbox | `Checkbox shape="square|round"`, `RadioGroupItem` | à trancher : un composant `Option` (comme Figma) ou garder Checkbox et Radio séparés en code avec la correspondance écrite |
| Option `Frame` Divider · None · Outline | — | `frame` |

### Avatar
| Figma | Code actuel | Nom retenu |
| --- | --- | --- |
| `Type` Photo · Illustration · Initials · Icon | `AvatarImage` / `AvatarFallback variant` | `type` ; alias : structure `Avatar` + `AvatarImage` / `AvatarFallback` gardée |
| `Size` Xxs à Xxxl | `size` xxs à xxxl | `size` (identique) |
| `Tone`, `Shape` | `tone` (sur le repli), `shape` | `tone`, `shape` |

### Progress / Bar · Progress / Dial · Spinner · Divider
| Figma | Code actuel | Nom retenu |
| --- | --- | --- |
| Bar `Tone` Primary · Black · White | `tone` default · black · white | `tone="primary"` ; alias `default` |
| Bar `Value` | `value` | `value` |
| Dial `Filled` 0 à 6, `Weight` | `ProgressDial value/max` | `value`, `max`, `weight` |
| Spinner `Size`, `Tone` | identiques | identiques |
| Divider `Type` Plain · Vertical · Label · Logo | `Separator orientation`, `label`, `logo` | composant `Divider`, `type` ; alias `Separator` |

### Card · Callout · List row · Option card
| Figma | Code actuel | Nom retenu |
| --- | --- | --- |
| Card `Style` Accent · Neutral · Outline · Plain · Add | `appearance` neutral · accent · outline (+ elevated, subtle, selectable, selected) | `appearance` ; **Plain et Add manquent en code** |
| Callout `Tone` Neutral · Blue · Peach | `tone` info · peach | `tone` ; alias `info` → `blue` |
| List row `Usage` Status · Selection · Navigation, `Background`, `State` | `ListRow` (Status seul), `background` white · gradient | `usage`, `background`, `selected`, `active` |
| Option card `State` | `OptionCard indicator` check · radio · checkbox | à rapprocher d'`Option` (même question que plus haut) |

### Organismes et gabarits (dans app-init, pas dans `@giva/ui`)
Side menu, Space switcher, Tab bar, Tabs, Drawer, Milestone list, Action card, Contract card, Help card, Header / Brand, Journey action bar, Journey screen template, Sheet header. Leurs props sont locales à app-init et liées aux données. Proposition : le paquet livre la **partie visuelle** avec les noms Figma (`size`, `style` → `appearance`, `surface`, `placement`…), app-init garde le branchement aux données. Tableau détaillé à faire au moment où chacun passe en ✅.

## Questions à trancher avant le premier lot
1. Button : `type` (nom Figma, collision avec l'attribut HTML) ou `variant` ?
2. Tag : valeurs de `tone` (Figma Green · Orange · Red, code Peach · Dark · Outline).
3. Option : un composant unique comme Figma, ou Checkbox et Radio séparés en code ?
4. Manques en code à ajouter avec le paquet : Badge `todo` et `xxs`, Icon button `xs`, Card `plain` et `add`.
