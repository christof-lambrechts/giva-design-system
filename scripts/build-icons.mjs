// Transforme les icônes exportées de Figma (figma/icons/<nom>.svg, calque « forme » de chaque
// composant icons/* de la page « 🎨 Atomes / Icons ») en un registre
// src/components/atoms/Icon/icons.generated.ts : formes en currentColor, grille 24 × 24.
// Les sous-dossiers Figma (icons/duotone/x, icons/solid/x) sont écrits « duotone__x » dans le nom du fichier.
// figma/icons/offsets.json donne la position d'une forme plus petite que 24 (Google, logo Giva…).
// Les icônes multicolores (MULTICOLOR) gardent leurs couleurs.
// Lancer : npm run icons
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const dir = new URL('../figma/icons/', import.meta.url);
const offsets = existsSync(new URL('offsets.json', dir)) ? JSON.parse(readFileSync(new URL('offsets.json', dir), 'utf8')) : {};
const MULTICOLOR = new Set(['google']);
const files = readdirSync(dir).filter((f) => f.endsWith('.svg')).sort();
const icons = {};
for (const f of files) {
  const file = f.replace(/\.svg$/, '');
  const name = file.replace(/__/g, '/');
  const svg = readFileSync(new URL(f, dir), 'utf8');
  let inner = svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  inner = inner.replace(/\sid="[^"]*"/g, '');
  // Les identifiants de clipPath doivent rester uniques dans une page : on les préfixe par l'icône.
  inner = inner.replace(/clip0_[0-9_]+/g, `clip-${file}`);
  if (!MULTICOLOR.has(name)) inner = inner.replace(/\s(fill|stroke)="(?!none|white|url)[^"]*"/g, ' $1="currentColor"');
  const [dx, dy] = offsets[name] ?? [0, 0];
  if (dx || dy) inner = `<g transform="translate(${dx} ${dy})">${inner}</g>`;
  icons[name] = inner.replace(/\s+/g, ' ').replace(/> </g, '><').trim();
}
const names = Object.keys(icons);
const out = `// Fichier généré par scripts/build-icons.mjs depuis Figma (page « 🎨 Atomes / Icons »). Ne pas modifier à la main.
// ${names.length} icônes (Hugeicons Rounded : au trait, duotone/*, solid/*), grille 24 × 24.
export const ICONS = ${JSON.stringify(icons, null, 1)} as const;

export type IconName = keyof typeof ICONS;
export const ICON_NAMES = Object.keys(ICONS) as IconName[];
`;
mkdirSync(new URL('../src/components/atoms/Icon/', import.meta.url), { recursive: true });
writeFileSync(new URL('../src/components/atoms/Icon/icons.generated.ts', import.meta.url), out);
console.log(`icons.generated.ts : ${names.length} icônes`);
