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
- 18/12 · Spinner Inverse : piste et arc de la même couleur (`text/on-inverse`), l'anneau est plein.
- 18/12 · Progress / Dial en sombre : les points éteints (`surface/accent-blue`) se confondent avec la piste (`surface/soft-blue`).
- 18/12 · Progress / Bar : la description parle de cinq tons, le set en a trois (Primary, Black, White).
- 18/12 · Date input : cases de 25 de haut (hauteur non liée à `size/control/height`), codées à la hauteur des contrôles.
- 18/12 · Illustration : `illustration/ink` sans valeur claire en Dark (corrigé le 21/12 : blanc en Dark, `illustration/paper` en bleu nuit) ; `habitation` non liée aux jetons (noir et #F8F5EF en dur).
- 18/12 · Corrigé dans Figma : fond blanc des cadres d'import retiré dans essence, remorque, chasse, parc-attraction, identite-recto, monnaie, autre.
- 18/12 · Insurer icon : `decorative/decorative-2` absent de l'export des variables ; trait en dur (#3D4754) dans « nothing » ; pas de jeton de taille. Contract thumbnail : hauteur 62 sans jeton. Divider type Logo : hauteurs du logo (16, 18, 20) sans jeton.
- 18/12 · Address chip Invalid en sombre : adresse peu lisible (rouge sur rouge foncé).
- 18/12 · Space switcher Floating Md : 52 de haut (10 au-dessus de l'avatar, 12 sur les côtés), 56 x 52 en réduit ; codé à 56 avec 12 partout. Écart avatar-texte de 10 sans jeton.
- 18/12 · Side menu : marge droite à 0 (`space/menu/pad-right`), le rail réduit touche le bord ; codé avec la même marge des deux côtés. Icon button : pas de jeton pour l'échelle de l'icône au clic (0,82).
- 21/12 · Tab Surface = Tinted : compteur en `surface/subtle`, presque invisible sur le fond teinté du menu ; codé en bloc blanc (`surface/raised`).
- 21/12 · Savings hero et Action banner en sombre : dégradé du Savings hero clair en Dark, illustrations invisibles sur l'encart (`illustration/ink`), bouton noir peu visible sur la carte. Halo de l'Action banner : flou et opacité sans jeton.
- 21/12 · Progress / Dial : bout de l'arc arrondi, animation d'avancée et confettis à 6 codés à la demande de Christof ; dans Figma le bout est droit et il n'y a ni jeton de durée longue ni couleurs de confettis.
- 21/12 · Contract card, survol : Figma prévoit Shadow/SM, une montée de 2 et un fond blanc (`surface/contract-card/hover`) ; codé sans ombre, fond `surface/subtle` et contour `border/subtle-strong`, à la demande de Christof. En sombre, `border/subtle-strong` vaut `border/subtle` : le contour ne fonce pas.
- 21/12 · Help card : fond en `color/orange/100` sans jeton sémantique (titre illisible en sombre) ; pastille de 44 sans jeton. Milestone : pastille 32 / 28 et épaisseur du connecteur (1,8) sans jeton ; connecteur Current en `color/blue/400` direct (codé avec `control/task/line-active`).
- 21/12 · Situation card Add en sombre : `surface/situation-card/add` vaut `color/blue/50` en Dark, la carte reste claire et son texte disparaît. Drawer : titre de section (11, capitales) sans style de texte ; pas de jeton de durée pour l'entrée du panneau.
- 21/12 · Tunnel de questions : « À vérifier » du sommaire en `color/orange/500` sans jeton sémantique ; fond de l'aide ouverte de la Question bubble non relevé ; pas de survol dessiné pour Option.
- 21/12 · Retours de Christof à reporter dans Figma : Milestone, bouton d'action en Md (Figma : Lg) ; Action banner, mascotte à 80 (Figma : 64), mot clé en Phudu 600 (Figma : Heading/H4 en 700), bouton calé en bas (Figma : centré).
- 21/12 · Tunnel, retours de Christof à reporter dans Figma : bandeau sans logo avec avatar de l'assureur et type de contrat (Header / Brand n'a pas cette option) ; transition entre questions sans jeton de durée ni de distance.
- 21/12 · Detail list : version en ligne avec filets entre les lignes (codée, `divided`), absente de Figma. Header / Brand : retour avec libellé (« Mes contrats »), absent de Figma.
- 21/12 · Tunnel, essais à trancher puis à reporter dans Figma : introduction (bloc sur ordinateur, écran sur mobile), modale de dépôt, illustration de marque dans la Deposit card, rail dans un bloc à fond léger (pas de jeton d'encre à 2 %).
- 21/12 · Tunnel, essai de Christof : question en cours sans avatar Giva, question précédente avec l'état de la question à la place de l'avatar ; séparateur de catégorie seulement au changement de catégorie. Figma garde l'avatar et le séparateur partout.
- 21/12 · Tunnel : bandeau à 56 de haut (Figma : 108) ; rail encadré avec fond à 3 % sans jeton ; Question intro sans composant Figma ; filet entre la question précédente et la question en cours.
- 18/12 · Gradient/Journey en sombre : l'arrêt bas (`brand/primary/100`) reste clair en Dark (vu sur la colonne de connexion).
