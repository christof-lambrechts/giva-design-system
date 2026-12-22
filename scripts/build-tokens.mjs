// Transforme l'export Figma (figma/*) en jetons :
//   src/tokens/tokens.css   variables CSS consommées par les composants et par l'application
//   tokens/tokens.json      format W3C Design Tokens (DTCG), pour les outils
//   tailwind.preset.js      preset Tailwind 3 (couleurs, rayons, ombres, espacements, classes type-*)
// Lancer : npm run tokens   ·   Vérifier que tout est à jour : npm run tokens:check
//
// Modes Figma → sélecteurs CSS :
//   2. Semantic  Light (défaut) · Dark      → [data-theme='dark']
//   0. Marque    Giva (défaut)  · Zilo      → [data-brand='zilo']
//   3. Typography Desktop (défaut) · Mobile → @media (max-width: 767px) et [data-typography='mobile']
//   4. Forme     Rond (défaut)  · Anguleux  → [data-shape='angular']
//   5. Icône · ton Texte (défaut) · Lien    → [data-icon-tone='link']
import { mkdirSync, readFileSync, writeFileSync } from 'node:fs';

const root = new URL('..', import.meta.url);
const read = (p) => readFileSync(new URL(p, root), 'utf8');
const coll = JSON.parse(read('figma/primitives.json'));
const lines = (p) => read(p).split('\n').filter(Boolean).map((l) => l.split('|'));

// Nom CSS : chemin Figma, « / » et espaces → « - » (même règle que giva-front : surface/page → --surface-page).
const num = (v) => +(+v).toFixed(2);
const fmt = (v, type, name = '') => {
  if (typeof v === 'string' && v.startsWith('@')) return `var(${cssName(v.slice(1))})`;
  if (type === 'F') {
    if (name.startsWith('motion/duration')) return `${num(v)}ms`;
    if (name.startsWith('font/weight')) return `${num(v)}`;
    return `${num(v)}px`;
  }
  if (type === 'S') return name.startsWith('motion/easing') ? v : `'${v}'`;
  return v;
};
const isAlias = (v) => typeof v === 'string' && v.startsWith('@');

// Collections à un ou deux modes : [nom, type, défaut, autre?]
const prim = coll['1. Primitives'].vars.map(([n, t, v]) => [n, t, v]);
const typo = coll['3. Typography'].vars.map(([n, t, d, m]) => [n, t, d, m]);
const shape = coll['4. Forme'].vars.map(([n, t, d, a]) => [n, t, d, a]);
const brand = coll['0. Marque'].vars.map(([n, t, g, z]) => [n, t, g, z]);
const iconTone = coll['5. Icône · ton'].vars.map(([n, t, a, b]) => [n, t, a, b]);
const sem = lines('figma/semantic.txt').map(([n, t, l, d]) => [n, t, l, d ?? l]);

// Familles de polices : la pile de repli suit chaque famille.
const fallback = { Phudu: 'system-ui, sans-serif', Geist: "'Geist Sans', system-ui, sans-serif", 'Geist Mono': 'ui-monospace, monospace' };
const typoVal = (n, t, v) => (n.startsWith('font/family/') ? `'${v}', ${fallback[v]}` : fmt(v, t, n));

// Contrôle : deux chemins Figma peuvent donner la même variable CSS
// (size/avatar-illustration/xs et size/avatar/illustration/xs). Le sémantique l'emporte sur la
// primitive, et dans une même collection le jeton le plus récent l'emporte. Le perdant garde
// une variable distincte, écrite avec « -- » entre les segments (--size--avatar-illustration--xs),
// et l'écart est listé dans docs/ECARTS-FIGMA.md pour être corrigé dans Figma.
const ordered = [
  ...prim.map((r) => [r[0], 0]), ...typo.map((r) => [r[0], 1]), ...shape.map((r) => [r[0], 2]),
  ...brand.map((r) => [r[0], 3]), ...iconTone.map((r) => [r[0], 4]), ...sem.map((r) => [r[0], 5]),
];
const winner = new Map();
for (const [n] of ordered) winner.set(baseName(n), n); // le dernier (plus prioritaire ou plus récent) gagne
const collisions = [];
for (const [n] of ordered) {
  const w = winner.get(baseName(n));
  if (w !== n) collisions.push([n, w]);
}
const losers = new Set(collisions.map(([n]) => n));
function baseName(n) {
  return '--' + n.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}
function cssName(n) {
  if (!losers.has(n)) return baseName(n);
  return '--' + n.toLowerCase().split('/').map((s) => s.replace(/[^a-z0-9]+/g, '-')).join('--');
}
const block = (sel, decl, extra = '') => `${sel} {\n${extra}${decl.map((l) => `  ${l}`).join('\n')}\n}\n`;
const decl = (n, v) => `${cssName(n)}: ${v};`;

// Valeurs brutes (ne dépendent d'aucun mode) : posées une fois sur :root.
// Alias (var(...)) : redéclarés sur chaque élément qui porte un mode, pour que l'alias se
// recalcule dans un bloc en Zilo, en sombre ou en anguleux posé au milieu d'une page.
const raw = [];
const alias = [];
const push = (n, v, isA) => (isA ? alias : raw).push(decl(n, v));
for (const [n, t, v] of prim) push(n, fmt(v, t, n), isAlias(v));
for (const [n, t, d] of typo) push(n, typoVal(n, t, d), isAlias(d));
for (const [n, t, d] of shape) push(n, fmt(d, t, n), isAlias(d));
for (const [n, t, g] of brand) push(n, fmt(g, t, n), isAlias(g));
for (const [n, t, a] of iconTone) push(n, fmt(a, t, n), isAlias(a));
for (const [n, t, l] of sem) push(n, fmt(l, t, n), isAlias(l));

const mobile = typo.filter(([, , d, m]) => d !== m).map(([n, t, , m]) => decl(n, typoVal(n, t, m)));
const dark = sem.filter(([, , l, d]) => l !== d).map(([n, t, , d]) => decl(n, fmt(d, t, n)));
const zilo = brand.map(([n, t, , z]) => decl(n, fmt(z, t, n)));
const angular = shape.filter(([, , d, a]) => d !== a).map(([n, t, , a]) => decl(n, fmt(a, t, n)));
const linkTone = iconTone.map(([n, t, , b]) => decl(n, fmt(b, t, n)));

// Ombres
const shadows = lines('figma/styles-effects.txt').map(([name, v]) => {
  const [x, y, b, s, c] = v.split(' ');
  return decl(name, `${x}px ${y}px ${b}px ${s}px ${c}`);
});
// Dégradés (styles de remplissage)
const gradients = lines('figma/styles-gradients.txt').map(([name, angle, stops]) => {
  const st = stops.split(',').map((s) => {
    const [ref, pos] = s.split(' ');
    return `${fmt(ref)} ${pos}`;
  });
  return decl(name, `linear-gradient(${angle}, ${st.join(', ')})`);
});

// Styles de texte → classes type-* (mêmes noms que giva-front : type-h1, type-body-16-regular…)
const weights = { Regular: 400, Medium: 500, SemiBold: 600, Bold: 700 };
const families = { Phudu: 'var(--font-family-display)', Geist: 'var(--font-family-body)', 'Geist Mono': 'var(--font-family-mono)' };
const typeClass = (name) =>
  'type-' +
  name
    .replace(/^Heading\//, '')
    .replace(/^Other\//, '')
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-|-$/g, '');
const textStyles = lines('figma/styles-text.txt').map(([name, family, style, size, lh, track, textCase]) => {
  const parts = [
    `font-family: ${families[family]}`,
    `font-weight: ${weights[style]}`,
    `font-size: var(${cssName(size)})`,
    `line-height: var(${cssName(lh)})`,
    `letter-spacing: var(${cssName(track)})`,
  ];
  if (textCase === 'UPPER') parts.push('text-transform: uppercase');
  return { name, cls: typeClass(name), css: `.${typeClass(name)} { ${parts.join('; ')}; }` };
});

// Un mode posé sur un parent vaut aussi pour ses descendants qui portent un autre mode (les alias y sont redéclarés) :
// sans cela, un bloc data-typography ou data-brand placé dans un écran sombre ou Zilo reviendrait aux valeurs par défaut.
const MODES = ['theme', 'brand', 'shape', 'icon-tone', 'typography'];
const nested = (sel, own) => [sel, ...MODES.filter((m) => m !== own).map((m) => `${sel} [data-${m}]`)].join(',\n');
const modeSel = ":root,\n[data-theme],\n[data-brand],\n[data-shape],\n[data-icon-tone],\n[data-typography]";
const css = `/* Fichier généré par scripts/build-tokens.mjs depuis l'export Figma (figma/*). Ne pas modifier à la main. */
/* Source : Figma « Design Syteme Giva » (gOrPOysyDyVDvPoKQkBiox). */
/* ${prim.length} primitives · ${typo.length} typographie · ${shape.length} forme · ${brand.length} marque · ${sem.length} sémantiques · ${shadows.length} ombres · ${gradients.length} dégradés · ${textStyles.length} styles de texte */

/* Valeurs brutes, communes à tous les modes. */
${block(':root', raw)}
/* Alias : Light, Giva, Desktop, Rond par défaut. Redéclarés sur chaque élément qui porte un mode. */
${block(modeSel, alias, '  color-scheme: light;\n')}
/* 3. Typographie · Mobile, sous 768 px (même seuil que giva-front, « md »). */
@media (max-width: 767px) {
${block('  :root', mobile).replace(/^ {2}(--)/gm, '    $1').replace(/\n}\n$/, '\n  }\n')}}

/* 3. Typographie · Mobile forcée sur un bloc (cadre de téléphone de Storybook, aperçu mobile dans une page large). */
${block("[data-typography='mobile']", mobile)}
/* 0. Marque · Zilo (marque blanche) : poser data-brand="zilo" sur l'écran ou un bloc. */
${block(nested("[data-brand='zilo']", 'brand'), zilo)}
/* 4. Forme · Anguleux : data-shape="angular". */
${block(nested("[data-shape='angular']", 'shape'), angular)}
/* 5. Icône · ton · Lien : data-icon-tone="link". */
${block(nested("[data-icon-tone='link']", 'icon-tone'), linkTone)}
/* 2. Sémantique · Dark : data-theme="dark" (seules les valeurs qui changent). */
${block(nested("[data-theme='dark']", 'theme'), dark, '  color-scheme: dark;\n')}
/* Ombres (styles d'effet Figma) et dégradés (styles de remplissage). */
${block(':root', [...shadows, ...gradients])}
/* Styles de texte (classes prêtes à l'emploi) */
${textStyles.map((t) => t.css).join('\n')}
`;

// DTCG
const dtcg = {};
const ref = (v) => (isAlias(v) ? `{${v.slice(1).replace(/\//g, '.')}}` : v);
const typeOf = (t, n) => (t === 'C' ? 'color' : t === 'S' ? (n.startsWith('font/family') ? 'fontFamily' : 'string') : n.startsWith('motion/duration') ? 'duration' : 'dimension');
const val = (t, v, n) => (t === 'F' && typeof v === 'number' ? (n.startsWith('motion/duration') ? `${v}ms` : `${v}px`) : ref(v));
const put = (n, t, v, modes) => {
  const path = n.split('/');
  let node = dtcg;
  for (const k of path.slice(0, -1)) node = node[k] ??= {};
  node[path.at(-1)] = {
    $type: typeOf(t, n),
    $value: val(t, v, n),
    ...(modes ? { $extensions: { 'fr.giva.modes': Object.fromEntries(Object.entries(modes).map(([k, x]) => [k, val(t, x, n)])) } } : {}),
  };
};
for (const [n, t, v] of prim) put(n, t, v);
for (const [n, t, d, m] of typo) put(n, t, d, d !== m ? { Desktop: d, Mobile: m } : null);
for (const [n, t, d, a] of shape) put(n, t, d, d !== a ? { Rond: d, Anguleux: a } : null);
for (const [n, t, g, z] of brand) put(n, t, g, { Giva: g, Zilo: z });
for (const [n, t, a, b] of iconTone) put(n, t, a, { Texte: a, Lien: b });
for (const [n, t, l, d] of sem) put(n, t, l, l !== d ? { Light: l, Dark: d } : null);
const json = JSON.stringify(dtcg, null, 2) + '\n';

// Preset Tailwind 3 : couleurs sémantiques (bg-surface-subtle, text-text-secondary…), rayons,
// ombres, dégradés. Les primitives n'y sont pas : un écran ne les emploie jamais.
const v = (n) => `var(${cssName(n)})`;
const key = (n) => cssName(n).slice(2);
const colors = Object.fromEntries(sem.filter(([, t]) => t === 'C').map(([n]) => [key(n), v(n)]));
const radius = Object.fromEntries([...prim, ...sem].filter(([n]) => n.startsWith('radius/')).map(([n]) => [key(n).replace(/^radius-/, ''), v(n)]));
const boxShadow = Object.fromEntries(lines('figma/styles-effects.txt').map(([n]) => [key(n).replace(/^shadow-/, 'ds-'), v(n)]));
const backgroundImage = Object.fromEntries(lines('figma/styles-gradients.txt').map(([n]) => [key(n).replace(/^gradient-/, 'gradient-'), v(n)]));
const fontFamily = { display: v('font/family/display'), body: v('font/family/body'), mono: v('font/family/mono') };
const preset = `// Fichier généré par scripts/build-tokens.mjs. Ne pas modifier à la main.
// Preset Tailwind 3 du design system Giva : à ajouter dans presets: [] du tailwind.config de l'application.
// Les valeurs sont des variables CSS : importer aussi @giva/design-system/tokens.css.
/** @type {import('tailwindcss').Config} */
export default {
  theme: {
    extend: {
      colors: ${JSON.stringify(colors, null, 6).replace(/\n}/, '\n      }')},
      borderRadius: ${JSON.stringify(radius, null, 6).replace(/\n}/, '\n      }')},
      boxShadow: ${JSON.stringify(boxShadow, null, 6).replace(/\n}/, '\n      }')},
      backgroundImage: ${JSON.stringify(backgroundImage, null, 6).replace(/\n}/, '\n      }')},
      fontFamily: ${JSON.stringify(fontFamily, null, 6).replace(/\n}/, '\n      }')}
    }
  }
};
`;

// Catalogue pour les pages Fondations de Storybook (noms, types, valeurs par mode).
const catalog = {
  semantic: sem.map(([n, t, l, d]) => ({ name: n, type: t, css: cssName(n), light: l, dark: d })),
  primitives: prim.map(([n, t, value]) => ({ name: n, type: t, css: cssName(n), value })),
  brand: brand.map(([n, , giva, zilo]) => ({ name: n, css: cssName(n), giva, zilo })),
  typography: typo.map(([n, t, desktop, mobile]) => ({ name: n, type: t, css: cssName(n), desktop, mobile })),
  shape: shape.map(([n, , rond, anguleux]) => ({ name: n, css: cssName(n), rond, anguleux })),
  textStyles: textStyles.map(({ name, cls }) => ({ name, cls })),
  shadows: lines('figma/styles-effects.txt').map(([n]) => ({ name: n, css: cssName(n) })),
  gradients: lines('figma/styles-gradients.txt').map(([n]) => ({ name: n, css: cssName(n) })),
};
const catalogTs = `// Fichier généré par scripts/build-tokens.mjs. Ne pas modifier à la main.\nexport const TOKENS = ${JSON.stringify(catalog)} as const;\n`;

const bt = '`';
const ecartRows = collisions.map(([n, w]) => `| ${bt}${w}${bt} | ${bt}${n}${bt} | ${bt}${cssName(n)}${bt} |`).join('\n');
const ecarts = [
  '# Écarts relevés dans Figma par la génération des jetons',
  '',
  "Fichier généré par scripts/build-tokens.mjs. Chaque ligne est à corriger dans Figma (renommer ou supprimer un des deux jetons), puis relancer l'export.",
  '',
  '## Noms qui donnent la même variable CSS',
  '',
  '| Jeton gardé | Jeton en conflit | Variable du jeton en conflit |',
  '| --- | --- | --- |',
  ecartRows,
  '',
  '## Relevés à la main (contrôle sur capture)',
  '',
  '- 18/12 · Tag Neutral sélectionné en sombre : `feedback/neutral/accent` et `text/on-accent` valent tous deux blanc en Dark, le libellé disparaît.',
  '- 18/12 · Marque Zilo en sombre : la collection 0. Marque n\'est branchée que sur le mode Light de 2. Semantic ; en Dark, `action/primary/*` reste bleu.',
  '- 18/12 · Spinner Inverse : piste et arc de la même couleur (`text/on-inverse`), l\'anneau est plein.',
  '- 18/12 · Progress / Dial en sombre : les points éteints (`surface/accent-blue`) se confondent avec la piste (`surface/soft-blue`).',
  '- 18/12 · Progress / Bar : la description parle de cinq tons, le set en a trois (Primary, Black, White).',
  '- 18/12 · Date input : cases de 25 de haut (hauteur non liée à `size/control/height`), codées à la hauteur des contrôles.',
  '- 18/12 · Illustration : `illustration/ink` sans valeur claire en Dark (corrigé le 21/12 : blanc en Dark, `illustration/paper` en bleu nuit) ; `habitation` non liée aux jetons (noir et #F8F5EF en dur).',
  '- 18/12 · Corrigé dans Figma : fond blanc des cadres d\'import retiré dans essence, remorque, chasse, parc-attraction, identite-recto, monnaie, autre.',
  '- 18/12 · Insurer icon : `decorative/decorative-2` absent de l\'export des variables ; trait en dur (#3D4754) dans « nothing » ; pas de jeton de taille. Contract thumbnail : hauteur 62 sans jeton. Divider type Logo : hauteurs du logo (16, 18, 20) sans jeton.',
  '- 18/12 · Address chip Invalid en sombre : adresse peu lisible (rouge sur rouge foncé).',
  '- 18/12 · Space switcher Floating Md : 52 de haut (10 au-dessus de l\'avatar, 12 sur les côtés), 56 x 52 en réduit ; codé à 56 avec 12 partout. Écart avatar-texte de 10 sans jeton.',
  '- 18/12 · Side menu : marge droite à 0 (`space/menu/pad-right`), le rail réduit touche le bord ; codé avec la même marge des deux côtés. Icon button : pas de jeton pour l\'échelle de l\'icône au clic (0,82).',
  '- 21/12 · Tab Surface = Tinted : compteur en `surface/subtle`, presque invisible sur le fond teinté du menu ; codé en bloc blanc (`surface/raised`).',
  '- 21/12 · Savings hero et Action banner en sombre : dégradé du Savings hero clair en Dark, illustrations invisibles sur l\'encart (`illustration/ink`), bouton noir peu visible sur la carte. Halo de l\'Action banner : flou et opacité sans jeton.',
  '- 21/12 · Progress / Dial : bout de l\'arc arrondi, animation d\'avancée et confettis à 6 codés à la demande de Christof ; dans Figma le bout est droit et il n\'y a ni jeton de durée longue ni couleurs de confettis.',
  '- 21/12 · Contract card, survol : Figma prévoit Shadow/SM, une montée de 2 et un fond blanc (`surface/contract-card/hover`) ; codé sans ombre, fond `surface/subtle` et contour `border/subtle-strong`, à la demande de Christof. En sombre, `border/subtle-strong` vaut `border/subtle` : le contour ne fonce pas.',
  '- 21/12 · Help card : fond en `color/orange/100` sans jeton sémantique (titre illisible en sombre) ; pastille de 44 sans jeton. Milestone : pastille 32 / 28 et épaisseur du connecteur (1,8) sans jeton ; connecteur Current en `color/blue/400` direct (codé avec `control/task/line-active`).',
  '- 21/12 · Situation card Add en sombre : `surface/situation-card/add` vaut `color/blue/50` en Dark, la carte reste claire et son texte disparaît. Drawer : titre de section (11, capitales) sans style de texte ; pas de jeton de durée pour l\'entrée du panneau.',
  '- 21/12 · Tunnel de questions : « À vérifier » du sommaire en `color/orange/500` sans jeton sémantique ; fond de l\'aide ouverte de la Question bubble non relevé ; pas de survol dessiné pour Option.',
  '- 21/12 · Retours de Christof à reporter dans Figma : Milestone, bouton d\'action en Md (Figma : Lg) ; Action banner, mascotte à 80 (Figma : 64), mot clé en Phudu 600 (Figma : Heading/H4 en 700), bouton calé en bas (Figma : centré).',
  '- 21/12 · Tunnel, retours de Christof à reporter dans Figma : bandeau sans logo avec avatar de l\'assureur et type de contrat (Header / Brand n\'a pas cette option) ; transition entre questions sans jeton de durée ni de distance.',
  '- 21/12 · Detail list : version en ligne avec filets entre les lignes (codée, `divided`), absente de Figma. Header / Brand : retour avec libellé (« Mes contrats »), absent de Figma.',
  '- 21/12 · Tunnel, essais à trancher puis à reporter dans Figma : introduction (bloc sur ordinateur, écran sur mobile), modale de dépôt, illustration de marque dans la Deposit card, rail dans un bloc à fond léger (pas de jeton d\'encre à 2 %).',
  '- 21/12 · Tunnel, essai de Christof : question en cours sans avatar Giva, question précédente avec l\'état de la question à la place de l\'avatar ; séparateur de catégorie seulement au changement de catégorie. Figma garde l\'avatar et le séparateur partout.',
  '- 21/12 · Tunnel : bandeau à 56 de haut (Figma : 108) ; rail encadré avec fond à 3 % sans jeton ; Question intro sans composant Figma ; filet entre la question précédente et la question en cours.',
  '- 18/12 · Gradient/Journey en sombre : l\'arrêt bas (`brand/primary/100`) reste clair en Dark (vu sur la colonne de connexion).',
  '',
].join('\n');
const outputs = [
  ['docs/ECARTS-FIGMA.md', ecarts],
  ['src/tokens/tokens.css', css],
  ['tokens/tokens.json', json],
  ['tailwind.preset.js', preset],
  ['src/tokens/catalog.generated.ts', catalogTs],
];

if (process.argv.includes('--check')) {
  const stale = outputs.filter(([p, c]) => {
    try {
      return read(p) !== c;
    } catch {
      return true;
    }
  });
  if (stale.length) {
    console.error(`Jetons pas à jour (${stale.map(([p]) => p).join(', ')}) : lancer npm run tokens.`);
    process.exit(1);
  }
  console.log('Jetons à jour.');
} else {
  mkdirSync(new URL('src/tokens/', root), { recursive: true });
  mkdirSync(new URL('tokens/', root), { recursive: true });
  for (const [p, c] of outputs) writeFileSync(new URL(p, root), c);
  console.log(
    `tokens.css : ${raw.length} valeurs, ${alias.length} alias, ${dark.length} en sombre, ${zilo.length} Zilo, ${mobile.length} mobile, ${angular.length} anguleux, ${shadows.length} ombres, ${gradients.length} dégradés, ${textStyles.length} styles de texte`
  );
}
