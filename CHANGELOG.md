# Journal des versions

## v0.27.2 · 22/12/2026 · graisse des boutons à 450, validée

- Figma : nouvelle variable `font/weight/button` (450) dans « 3. Typography » ; le libellé des 192 variantes de Button y est lié (Geist variable, `wght` 450). Le set Button reste ❌ jusqu'à validation.
- Code : jeton `--font-weight-button` (généré), utilisé par Button à la place de la valeur posée en dur dans la v0.27.1.

## v0.27.1 · 22/12/2026 · essai de graisse des boutons

Ce qui change l'apparence
- Essai : libellé des boutons en graisse 450 (entre Regular et Medium) au lieu de 500, à la demande de Christof. Pas encore reporté dans Figma (Geist Medium), voir la page « Exploration · Graisse des boutons ».
- Geist passe en police variable (`@fontsource-variable/geist`, un seul fichier pour toutes les graisses). Elle prend les deux noms du jeton (« Geist » et « Geist Sans ») et passe donc devant une Geist installée sur le poste.

À savoir
- La valeur 450 est posée dans le composant Button, sans jeton : à transformer en jeton si l'essai est retenu.
- giva-front charge ses propres polices : il faudra la version variable de Geist côté application pour obtenir le même rendu.

## v0.27.0 · 22/12/2026 · lot E, pièces de base

Nouveau (en cours)
- `Card` (Figma 88:173), `ListRow` (86:119), `Tab` (85:83), `ButtonGroup` (16872:250), `Toast` (16816:204), `TooltipPanel` (131:178), `OptionGroup` (17377:2721), `ProgressLabelled` (84:165), `AddRow` (16551:899), `EmptyIllustration` (17618:126, tracés générés depuis Figma).
- Histoire « Molecules / Card » : les dix composants, plus un tableau de bord en contexte.

À savoir
- Tab Ghost n'existe dans Figma que sur fond teinté ; Button group Sm est déduit du Md (hauteur 32).
- Les tailles de texte de la description d'Add row (12, 14, 16) sont déduites, la description étant masquée dans Figma.

## v0.26.2 · 21/12/2026

Prototypes
- Accueil (4 et 5) : la section « Vos contrats » de la maquette (fichier des parcours, 8418:7926) est ajoutée sous le bandeau : Top bar Sm sans marge avec « Ajouter un contrat », grille de six Contract card compact. Les cartes à compléter, le bandeau et l'étape 2 du parcours ouvrent le tunnel de questions ; en revenant, un contrat de plus est compté.
- Histoire Milestone list : le lien de l'étape « Compléter mes contrats » devient « Compléter les contrats ».

## v0.26.1 · 21/12/2026

Ce qui change l'apparence
- CRM side menu, style Ghost : même marge à droite qu'à gauche (16), le rail passe de 72 à 88. Corrigé aussi dans Figma.

## v0.26.0 · 21/12/2026 · lot D et tunnel de vente

Nouveau (en cours)
- Outil de communication : `MessageBubble` (Figma 17531:446), `ThreadCard` (17531:731), `RecipientField` (17615:1326), `CrmNavItem` (17582:550), `CrmSideMenu` (17583:1298). Histoire « Molecules / Message bubble », avec le fil d'un dossier en contexte.
- Prototypes 14 et 15 : tunnel de vente dans la mise en page V7 du fichier des parcours (logo centré, carte blanche, progression en tête de carte, navigation sous la carte). Les étapes suivent les catégories choisies. Textes des maquettes, sans emoji.

À savoir
- Écran de résultat : les cartes d'équivalence ne sont pas encore codées (Equivalence card, lot E).
- Écran d'accueil du tunnel : version simple, sans les illustrations de la maquette.

## v0.25.0 · 21/12/2026 · lot C

Nouveau (en cours)
- `JourneyHeader` (Figma 306:4466), `JourneyCard` (17509:743), gabarit `JourneyScreen` (322:4791, fonds Brand gradient et uni).
- Prototypes 12 et 13 : parcours d'un client arrivé par un partenaire (installation, dépôt, analyse, verdict, accord), sur ordinateur et mobile. Textes d'essai. La marque Zilo se choisit dans la barre d'outils.

## v0.24.0 · 21/12/2026 · lot B et fin du lot A

Nouveau (en cours)
- `Dialog` (Figma 17310:3431) : fenêtre centrée, feuille du bas sur mobile, focus gardé dans la fenêtre.
- `SheetHeader` (16444:292), `Callout` (16466:1356), `OptionCard` (304:3992).
- Tunnel sur ordinateur : le dépôt de contrat s'ouvre dans un Dialog au lieu du panneau latéral.

## v0.23.5 · 21/12/2026

Ce qui change l'apparence
- Mode sombre : les illustrations passent en trait blanc (`illustration/ink` → blanc, `illustration/paper` → bleu nuit en Dark, corrigé dans Figma puis régénéré).
- Tunnel mobile : le bandeau d'aide jaune est retiré de l'écran d'introduction (l'aide reste accessible par le bouton du bandeau).

## v0.23.4 · 21/12/2026

Ce qui change l'apparence
- Tunnel mobile : comme sur ordinateur, le thème est un filet avec son libellé, et le badge « 1 sur 14 » se place à côté de « Obligatoire ». Sur l'écran d'introduction, l'aide revient sous le bloc de dépôt.
- Question intro, disposition `stacked` : dessin du contrat plus petit (tuile 64, dessin 48).
- Question intro, disposition `stacked` : la description prend toute la largeur ; la largeur limitée ne vaut que pour la disposition `inline` (ordinateur).

## v0.23.3 · 21/12/2026

Ce qui change l'apparence
- Journey action bar : `buttonSize`. Dans le tunnel mobile, « Commencer », « Continuer » et le bouton du sommaire passent de Sm (40) à Md (48).
- Tunnel mobile, écran d'introduction : la première question est affichée sous l'introduction, au-dessus de « Commencer ». On peut y répondre tout de suite ; le bandeau d'aide passe dessous. `QuestionIntroHelp` est exporté pour cela.

## v0.23.2 · 21/12/2026

Ce qui change l'apparence
- Phone field `variant="badge"` : le drapeau entre dans la pastille, devant « +33 ».

## v0.23.1 · 21/12/2026

Ce qui change l'apparence
- Phone field : `variant="badge"` (essai), l'indicatif en mini pastille « +33 » dans le champ, sans filet ; « FR +33 » et le drapeau se lisent dans la liste des pays. Aussi dans Figma (`Style = Badge`).

## v0.23.0 · 21/12/2026 · lot A, deuxième partie

Nouveau (en cours)
- `InputGroup` (Figma 16871:19183) : champ avec préfixe, suffixe, icône et bouton accolé.
- `PhoneField` et `Flag` : téléphone avec indicatif (drapeau, FR, +33), liste des pays, espaces automatiques. Ajoutés aussi dans Figma, page Input group.
- Prototype habitation : surface avec « m² » et prix avec « € » dans le champ.

## v0.22.0 · 21/12/2026 · lot A, première partie

Nouveau (molécules, en cours)
- `DropdownMenu` et `DropdownItem` (Figma 17059:29660, 17059:571), `Autocomplete` : champ avec suggestions, la recherche restant dans l'application.
- `HelpPanel` (Figma 17043:349) : l'encart d'aide d'une question. `QuestionBlock` l'emploie.
- `SegmentedControl` (Figma 17307:66).

Prototype habitation
- Adresse avec suggestions (adresses inventées), « par an / par mois » en Segmented control, aide dans le Help panel.

Reste du lot A
- Curseur de montant et icônes d'équipement : absents de Figma, à dessiner. Input group (suffixe €) et Option card : dans Figma, pas encore codés.

## v0.21.1 · 21/12/2026

Ce qui change l'apparence
- Question summary : la liste suit la question en cours. Quand elle passe sous le milieu de la liste, ou sort par le haut, la liste remonte toute seule (défilement doux, immédiat si l'utilisateur réduit les animations).
- Question summary : un thème terminé affiche son compte dans un badge vert (« ✓ 1 / 1 ») au lieu d'un texte vert foncé, trop proche du gris.

## v0.21.0 · 21/12/2026

Nouveau
- `NumberPicker` (molécule, Figma 16275:11320, en cours) : `display` segments (1 · 2 · 3 · 4 · « 5 et + »), stepper (compteur) ou field (champ). En segments, choisir « 5 et + » ouvre un champ pré-rempli à 5 pour saisir davantage (`allowMore`, absent de Figma). `hints` donne le nom courant de chaque valeur (Studio, T2, T3), affiché sous les pastilles au survol et une fois choisi.
- Tunnel habitation : « Combien de pièces compte le logement ? » en segments ; « Combien de ces pièces font plus de 40 m² ? » avec le compteur du design system.

## v0.20.2 · 21/12/2026

Ce qui change l'apparence
- Tunnel (ordinateur) : trois colonnes, sommaire, question, aide, puis le rail à droite. L'aide s'ouvre dans sa colonne, à la hauteur de la question, sans rétrécir la zone de réponse (`QuestionBlock helpTarget`).

## v0.20.1 · 21/12/2026

Ce qui change l'apparence
- Question block : `helpPlacement="aside"`, l'aide s'ouvre au clic dans un encart à droite de la question (ordinateur), avec un bouton pour la refermer. Sur mobile, elle reste sous la question. Employé dans le tunnel, auto et habitation.

## v0.20.0 · 21/12/2026

Nouveau
- Prototypes 10 et 11 : compléter un contrat habitation (ordinateur et mobile). 22 questions, types de réponse et aides relevés sur l'application de test, pour comparer avec le contrat auto. Aussi accessible par le sélecteur de contrat du bandeau.
- Types de réponse ajoutés dans le prototype : adresse, liste déroulante, compteur (plus et moins), curseur de montant, montant avec « par an / par mois », choix multiples sur trois colonnes.
- Question block : `helpLabel`, le libellé du lien d'aide (« Où trouver cette information ? »).

À savoir
- Le compteur, le curseur et le sélecteur de période sont montés dans le prototype avec des atomes existants : ce ne sont pas encore des composants du design system (Number picker, Slider, Segmented control à dessiner dans Figma).

## v0.19.6 · 21/12/2026

Ce qui change l'apparence
- Milestone : l'action de l'étape en cours n'est plus un bouton plein mais un lien souligné (Tertiary Sm).
- Milestone list : le séparateur « Giva » retrouve sa petite icône à côté du mot.
- Question summary : `bordered` (défaut true). Dans le tunnel, le bloc d'état et le bandeau flottant n'ont plus de contour, seulement leur fond blanc.

## v0.19.5 · 21/12/2026

Ce qui change l'apparence
- Question intro : la description est limitée à 480 de large (`size/journey/head/max/sm`) et ses retours à la ligne sont équilibrés ; le bloc garde sa largeur. Sur ordinateur, le bouton passe de Sm à Xs (32 de haut).

## v0.19.4 · 21/12/2026

Ce qui change l'apparence
- Tunnel (ordinateur) : le thème (« Le véhicule ») reste affiché au-dessus de chaque question, en `text/secondary` ; le badge de la question se réduit à « 1 sur 5 ».

## v0.19.3 · 21/12/2026

Ce qui change l'apparence
- Header / Brand `floating` : marge intérieure réduite de 28 à 16. Dans le tunnel, c'est la flèche du bouton retour (et non le bord du bouton) qui s'aligne sur le titre du bloc d'état.
- Tunnel mobile : « Être rappelé » en icône seule.

## v0.19.2 · 21/12/2026

Ce qui change l'apparence
- Tunnel : « Je veux être rappelé » sur le dégradé jaune, comme le bandeau d'aide (essai dans le prototype, pas encore un type de bouton).

## v0.19.1 · 21/12/2026

Ce qui change l'apparence
- Header / Brand : `floating`, le bandeau dans un bloc blanc arrondi, sans ombre (essai). Dans le tunnel sur ordinateur, « Mes contrats » s'aligne sur le titre du bloc d'état des questions.

## v0.19.0 · 21/12/2026

Nouveau
- `HeaderContextSwitcher` : le rappel du contrat dans le bandeau devient un sélecteur, il ouvre la liste des contrats à compléter et permet de passer de l'un à l'autre (essai, absent de Figma).
- Tunnel (ordinateur et mobile) : trois contrats fictifs dans le sélecteur.

## v0.18.7 · 21/12/2026

Ce qui change l'apparence
- Question intro : l'aide sort du bloc blanc et devient un bandeau à part, dessous, sur le dégradé jaune (`gradient/jaune`).

## v0.18.6 · 21/12/2026

Ce qui change l'apparence
- Tunnel (ordinateur) : la page prend la même marge latérale que l'en-tête, le bouton « Mes contrats » s'aligne sur le bloc d'état des questions.

## v0.18.5 · 21/12/2026

Ce qui change l'apparence
- Save status : plus petit (texte 12, point de 6). L'enregistrement n'est plus une roue : le point bat en couleur primaire, puis passe au vert. Nouvelle propriété `actionPosition` (`start` : l'action avant l'état, sans filet).
- Header / Brand : le bouton retour avec libellé (`backText`) passe en Ghost, sans contour.
- Tunnel : « Reprendre plus tard » à gauche, suivi de l'état d'enregistrement.

## v0.18.4 · 21/12/2026

Ce qui change l'apparence
- Header / Brand `compact` : 72 de haut au lieu de 56 (le bandeau du tunnel était trop réduit).

## v0.18.3 · 21/12/2026

Ce qui change l'apparence
- Question intro : `helpText`, `helpActionLabel`, `onHelp`, un bloc d'aide pour contacter le service. Dans le tunnel, il remplace les repères « 8 questions », « Environ 3 min » et « Enregistré au fur et à mesure ».

## v0.18.2 · 21/12/2026

Ce qui change l'apparence
- Question intro : plus d'ombre, bouton sous le texte, tuile de l'illustration calée en haut à gauche à égale distance des deux bords.

## v0.18.1 · 21/12/2026

Ce qui change l'apparence
- Question block : les repères (« Le véhicule · question 1 sur 5 », « Pré-rempli, à vérifier ») n'ont plus de point.

## v0.18.0 · 21/12/2026

Tunnel de questions (prototypes 8 et 9)
- Introduction refaite : bloc blanc avec ombre, illustration sur une tuile, titre, repères (« 8 questions », « Environ 3 min ») et bouton de dépôt. Plus de pointillé.
- Rail : fond du bloc allégé (3 %), traits plus contrastés, bloc à la largeur des traits au repos (les traits s'allongent hors du bloc au survol).
- Bandeau moins haut (56 au lieu de 108 sur ordinateur).
- Un filet entre la question précédente et la question en cours, et moins d'écart entre les deux.

Composants
- Question intro (nouveau, à l'essai). Header / Brand : `compact`.

## v0.17.1 · 21/12/2026

Tunnel de questions (prototypes 8 et 9)
- Le séparateur de catégorie (« Le conducteur ») n'apparaît qu'à la première question d'une catégorie, pour marquer le changement.
- Question en cours sans avatar Giva : la question et la réponse s'alignent au bord gauche.
- Question précédente : l'avatar est remplacé par l'état de la question (coche si répondue, cercle vide sinon, « ? » si passée, « ! » si à vérifier).

Composants
- Question block et Question bubble : `showAvatar`. Question bubble : `statusSlot`. `QuestionStatusDot` exporté.

## v0.17.0 · 21/12/2026

Tunnel de questions (prototypes 8 et 9)
- Introduction : sur ordinateur, un bloc compact au-dessus de la première question ; sur mobile, un écran d'introduction avec un bouton « Commencer ». Les deux proposent de déposer le contrat pour aller plus vite.
- Modale de dépôt : zone de téléversement, puis réponses préremplies à vérifier. Sur mobile, elle monte depuis le bas.
- Pastille d'enregistrement alignée à gauche sur les questions.

Composants
- Deposit card : `illustration` (une illustration de marque à la place de la miniature, à l'essai) et `actionType`.
- Question rail : `framed`, le rail dans un bloc arrondi à fond léger (à l'essai).
- Journey action bar : `fullWidth`.

## v0.16.2 · 21/12/2026

Ce qui change l'apparence
- Detail list : `divided`, un filet entre les lignes. Avec `layout="inline"`, le libellé est à gauche et la valeur à droite sur la même ligne, comme dans les réglages d'un téléphone. Employé dans le Drawer de « Ma situation ».

## v0.16.1 · 21/12/2026

Ce qui change l'apparence
- Header / Brand : `backText`, le retour peut afficher un libellé à côté de la flèche. Dans le tunnel sur ordinateur : « Mes contrats ».

## v0.16.0 · 21/12/2026

Nouveaux composants (en cours)
- Question transition : la question validée part vers le haut, la suivante arrive du bas.
- Deposit card : l'invitation à déposer son contrat, en bas du sommaire.
- Question rail : les traits de navigation dans la marge droite, avec loupe et aperçu au survol.
- Header / Brand : `context` et `HeaderContext`, pour rappeler le contrat (avatar de l'assureur et type de contrat) à la place du logo.

Prototypes 8 et 9
- Bandeau sans logo Giva, avec l'avatar AXA et « Contrat auto ».
- « Déposer mon contrat » préremplit quatre réponses, marquées « à vérifier » en orange dans le sommaire, le rail et la question, jusqu'à leur confirmation.

## v0.15.1 · 21/12/2026

Ce qui change l'apparence
- Formats de saisie : une lettre tapée là où il faut un chiffre (ou l'inverse) affiche une alerte sous le champ, « Saisissez des chiffres ici (exemple : AB-123-CD). ». Elle disparaît à la frappe valable suivante ou quand on quitte le champ.

## v0.15.0 · 21/12/2026

Nouveau
- Formats de saisie : `FormattedInput` et `INPUT_FORMATS` (plaque, date, date de naissance, mois et année, téléphone, code postal, SIRET, nombre entier). Les séparateurs se posent tout seuls, les caractères inattendus sont ignorés, une saisie complète mais impossible passe en erreur.
- Tunnel de questions : l'immatriculation, les kilomètres et la date de naissance utilisent ces formats.

## v0.14.1 · 21/12/2026

Ce qui change l'apparence
- Milestone : bouton de l'étape en cours plus petit (Md sur ordinateur, Sm sur mobile, au lieu de Lg et Md).
- Action banner : mascotte agrandie (80 au lieu de 64), mot clé sur pastille en graisse 600 pour paraître du même poids que le titre, bouton calé en bas sur ordinateur au lieu d'être centré.

## v0.14.0 · 21/12/2026

Nouveaux composants (en cours, Figma ❌)
- Option, Question bubble, Save status.
- Question block, Question summary, Header / Brand, Journey action bar.

Prototypes
- 8 · Compléter un contrat (ordinateur) et 9 · (mobile) : le tunnel de questions, avec sommaire, question précédente, aide dépliable, « Je ne sais pas, passer », enregistrement automatique et écran de fin.
- Le tunnel s'ouvre aussi depuis « 2 · Mes contrats » (bouton « Compléter ce contrat ») et depuis « 3 · Mes contrats (mobile) » (bouton « Répondre aux questions »).

## v0.13.0 · 21/12/2026

Nouveaux composants (en cours, Figma ❌)
- Situation card (et sa carte d'ajout), Detail list.
- Tab bar (onglets soulignés), Top bar, Surface header.
- Drawer : Overlay ou Inline, desktop ou mobile.

Prototypes
- 6 · Ma situation (ordinateur) : onglets foyer et entreprises, détail en colonne, le menu se réduit.
- 7 · Ma situation (mobile) : le détail monte en feuille depuis le bas.

## v0.12.0 · 21/12/2026

Nouveaux composants (en cours, Figma ❌)
- Milestone : une étape du parcours (faite, en cours, à venir, prise en charge par Giva).
- Milestone list : la liste des étapes, Plain ou Outline, détaillée ou compacte, desktop et mobile.
- Help card : la carte d'aide, avec la photo exportée de Figma.

Ce qui change l'apparence
- Savings hero : l'illustration se masque quand l'encart est trop étroit.
- Action banner : passe en disposition mobile quand sa colonne est étroite.

Prototypes
- Accueil (ordinateur et mobile) : parcours et carte d'aide ajoutés ; « Ajouter un contrat » fait avancer la jauge, le montant et les étapes.

## v0.11.2 · 21/12/2026

Ce qui change l'apparence
- Contract card et Contract card compact, au survol : plus d'ombre ni de montée ; le fond passe en gris léger (`surface/subtle`) et le contour prend la teinte au-dessus (`border/subtle-strong`).

## v0.11.1 · 21/12/2026

Ce qui change l'apparence
- Progress / Dial (et donc Savings hero) : l'avancée de la jauge est animée, le bout de l'arc est arrondi, les points s'allument en douceur, et une gerbe de confettis part quand la jauge passe à 6. Propriété `celebrate` (true par défaut). Tout est coupé si l'utilisateur a demandé moins d'animations.

## v0.11.0 · 21/12/2026

Nouveaux composants (en cours, Figma ❌)
- Savings hero : bandeau d'économies de l'accueil, desktop et mobile.
- Action banner : bandeau d'action de l'accueil, desktop et mobile.

Prototypes
- 4 · Accueil (ordinateur) et 5 · Accueil (mobile) : le bouton du bandeau simule l'ajout d'un contrat, la jauge et le montant suivent.

## v0.10.2 · 21/12/2026

Ce qui change l'apparence
- Side menu : le compteur d'une entrée est posé sur un bloc blanc de 24, il ne flotte plus sur le fond teinté.

## v0.10.1 · 18/12/2026

Ce qui change l'apparence
- Space switcher (md) : même marge sur les quatre côtés, hauteur 56, bloc carré quand le menu est réduit ; étiquette et chevron calés à droite ; chevron de la couleur du prénom.
- Side menu : une seule version, la neutre ; l'icône de l'entrée active prend la couleur du libellé ; même marge à gauche et à droite, en déplié comme en réduit. La propriété `variant` est retirée.
- App layout : la gouttière entre le menu et le contenu est portée par le menu.
- Icon button : l'icône rétrécit tant que le bouton est enfoncé.

## v0.10.0 · 18/12/2026

- **Prototypes** (nouvelle rubrique du Storybook) : des écrans complets et cliquables, montés uniquement avec les composants du DS, pour les tester en situation : 1 · Connexion, 2 · Mes contrats (ordinateur), 3 · Mes contrats et dépôt d'un contrat (mobile).
- **Upload zone** (repos, survol, téléversement, déposé, erreur), **Contract card** (dépôt ou mandat ; complété), **Bottom nav** (Filled, Ghost), **Mobile screen** (gabarit mobile). En cours, non validés dans Figma.
- Space switcher : taille `sm` pour l'en-tête mobile.
- **Correctif des jetons** : un bloc qui porte un mode (typographie mobile, marque, forme) placé dans un écran sombre ou Zilo revenait aux couleurs par défaut. Les modes du parent s'appliquent maintenant aux blocs imbriqués (le cadre de téléphone du Storybook en profitait aussi).

## v0.9.0 · 18/12/2026

Le premier écran complet de l'espace client, **en cours** (non validé dans Figma).

- **Side menu** rétractable : Ghost ou Filled, se réduit en rail d'icônes de 72, libellés en infobulle.
- **Space switcher** (flottant, Perso ou Pro, version avatar seul pour le menu réduit).
- **Contract card compact** : à compléter ou complété, sélectionnée, survol (ombre, montée de 2) et focus.
- **App layout** et **AppSurface** : gabarit Light (fond teinté, blocs blancs, gouttière de 16), détail en troisième colonne qui réduit le menu. Démonstration « Mes contrats ». Pas de gabarit desktop dans Figma : à dessiner.

## v0.8.0 · 18/12/2026

- **Connexion (Auth)**, repris du DS Koovea aux variables Giva : `AuthPanel` (colonne de marque sur le dégradé de la marque), `CodeInput` (code à 6 chiffres : validation animée, secousse si le code est faux, renvoi du code), `PasswordStrength`. Écran de connexion complet en démonstration. **Pas encore dans Figma** : à dessiner pour valider.

## v0.7.0 · 18/12/2026

Premières molécules, **en cours** (non validées dans Figma).

- **Switch field** : interrupteur avec libellé et description.
- **Breadcrumb** : fil d'Ariane de 2 à 4 niveaux.
- **Attachment** (télécharger ou retirer), **Address chip**, **Thread notice** : briques du fil de communication du CRM.
- Storybook : le niveau s'appelle « Molecules » dans le menu (sans accent, sinon les liens vers les pages cassent).

## v0.6.0 · 18/12/2026

Derniers atomes, toujours **en cours** (non validés dans Figma).

- **Illustrations** : fond blanc retiré sur 7 dessins (essence, remorque, chasse, parc-attraction, identite-recto, monnaie, autre), corrigé dans Figma puis réexporté.
- **Insurer icon** : pastille d'identité (Allianz, AXA, MMA, Swiss Life, document, dossier, personne, entreprise, Giva, inconnu), avec ou sans filet.
- **Partner logo** (marque blanche) et **Contract thumbnail**.

## v0.5.0 · 18/12/2026

Fin des atomes simples et premiers visuels, toujours **en cours** (non validés dans Figma).

- **Illustration** : les 59 illustrations de marque, exportées de Figma (`npm run illustrations`), aux couleurs `illustration/ink` et `illustration/paper`. Catalogue dans Storybook. Elles se posent dans l'**Avatar**.
- **Logo** Giva (symbole et mot), exporté de Figma, 3 hauteurs.
- **Date input** : date en trois cases, passage automatique à la case suivante, `isValidDate`.
- **ScrollArea** (Figma « Scrollbar ») : zone qui défile avec la barre discrète du DS.
- **Brand loader** : symbole Giva qui se remplit, en boucle ou selon `value`.
- Écarts Figma ajoutés : hauteur du Date input, illustrations en sombre et fonds blancs.

## v0.4.0 · 18/12/2026

Deuxième lot d'atomes, toujours **en cours** (non validés dans Figma, bandeau sur chaque page).

- **Avatar** : photo, illustration, initiales, icône ; 8 tailles (24 à 96), 4 tons, rond ou carré arrondi.
- **Divider** : trait seul, avec libellé (« OU »), vertical à la hauteur des contrôles.
- **Spinner** : 3 tailles, 3 tons, annoncé « Chargement », ralenti si l'utilisateur limite les animations.
- **Choice chip** : pastille de choix court (un nombre, « 5 + »).
- **Progress** : `ProgressBar` (0 à 100), `ProgressSegmented` (3 à 5 segments), `ProgressDial` (demi-cercle à six points, couleurs « complet » à six).
- Adresse du Storybook en ligne ajoutée au README et à la page Pour les développeurs.
- Trois écarts Figma de plus dans `docs/ECARTS-FIGMA.md` (Spinner Inverse, Dial en sombre, description de la barre).

## v0.3.0 · 18/12/2026

Premier lot d'atomes, codés **en cours** : aucun n'est encore validé (✅) dans Figma, chaque page l'affiche en bandeau. Le rendu peut encore changer à la validation.

- **Button** et **Icon button** : 8 types, 4 tailles, pastille d'icône (`iconChip`), icônes de tête et de fin, pleine largeur.
- **Badge** (10 statuts × Outline / Soft / Solid, 5 tailles), **Tag** (5 tons, sélection, suppression), **Marker** (libellé ou icône ronde, remplace la marque « obligatoire »).
- **Input** (Text, Date) et **Select**, **Textarea** (aide et compteur), **Switch** (Primary / Success), **Choice** (case, radio, coche ronde).
- Noms de propriétés Figma (`type="primary"`, `size="md"`) ; anciens noms de `@giva/ui` acceptés avec un avertissement en développement (`variant="brand"`, `width="full"`, `dot`, `tone="peach"`, `Checkbox shape="round"`…). Tableau complet : page Correspondance.
- Une fiche développeur par composant dans `docs/composants/`.
- Deux écarts relevés sur capture, notés dans `docs/ECARTS-FIGMA.md` : Tag Neutral sélectionné illisible en sombre ; Zilo ne change pas le bleu en sombre.

## v0.2.0 · 18/12/2026

- **Icônes** : les 80 icônes de Figma (page « 🎨 Atomes / Icons », Hugeicons Rounded), exportées directement depuis Figma : au trait, `duotone/*` (entrée active du menu), `solid/*` (en-tête teinté de la Thread card), plus Google (multicolore) et le logo Giva.
- Composant **`Icon`** (`name`, `size` 16 · 20 · 24 sur les jetons de taille, `label` pour les lecteurs d'écran, sinon décorative) ; couleur héritée du texte (`currentColor`).
- Page **Atomes / Icon** : catalogue cherchable, tailles et couleurs. Régénération : `npm run icons`.

## v0.1.0 · 18/12/2026

- **Premier Storybook** : fondations générées depuis Figma (« Design Syteme Giva »).
  - **Jetons** : les 6 collections Figma (primitives, sémantique Light / Dark, marque Giva / Zilo, typographie Desktop / Mobile, forme Rond / Anguleux, ton d'icône), soit 1 571 variables CSS, plus 5 ombres, 6 dégradés et 26 styles de texte (classes `type-*`, mêmes noms que giva-front).
  - **Noms de variables** identiques à giva-front : chemin Figma avec des tirets (`surface/page` → `--surface-page`).
  - **Preset Tailwind 3** (`tailwind.preset.js`) : `bg-surface-subtle`, `text-text-secondary`, `rounded-card`, `shadow-ds-sm`…
  - **Modes** : `data-theme="dark"`, `data-brand="zilo"`, `data-shape="angular"`, typographie Mobile sous 768 px ou `data-typography="mobile"`.
  - **Pages** : Couleurs, Marque blanche, Typographie, Espacements et tailles, Rayons, Ombres et dégradés, Mouvement ; Pour les développeurs ; correspondance des propriétés Figma ↔ code.
- Barre d'outils : thème, marque, forme, support Web / Mobile (cadre de téléphone de 390).
- 11 jetons Figma dont le nom donne la même variable CSS qu'un autre : listés dans `docs/ECARTS-FIGMA.md`, à corriger dans Figma.
- Pas encore de composant : aucun n'est validé (✅) dans Figma au 18/12.
