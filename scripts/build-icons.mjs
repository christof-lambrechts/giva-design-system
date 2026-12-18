// Transforme les icônes exportées de Figma (figma/icons/<nom>.svg, page « 🎨 Atomes / Icons ») en un
// registre src/components/atoms/Icon/icons.generated.ts : formes en currentColor, sans le masque Figma.
// Lancer : npm run icons
import { existsSync, mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const dir = new URL('../figma/icons/', import.meta.url);
const files = existsSync(dir) ? readdirSync(dir).filter((f) => f.endsWith('.svg')).sort() : [];
const icons = {};
for (const f of files) {
  const name = f.replace(/\.svg$/, '').replace(/__/g, '/');
  const svg = readFileSync(new URL(f, dir), 'utf8');
  // Figma exporte l'icône comme un masque (la forme) appliqué à un rectangle de couleur : on garde la forme.
  const mask = svg.match(/<mask[^>]*>([\s\S]*?)<\/mask>/);
  let inner = mask ? mask[1] : svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '');
  if (mask) inner = inner.replace(/\s(fill|stroke)="(?!none)[^"]*"/g, ' $1="currentColor"');
  icons[name] = inner.replace(/\s+/g, ' ').trim();
}
const out = `// Fichier généré par scripts/build-icons.mjs depuis Figma (page « 🎨 Atomes / Icons »). Ne pas modifier à la main.
// ${files.length} icônes, grille 24 × 24.
export const ICONS = ${JSON.stringify(icons, null, 1)} as const;

export type IconName = keyof typeof ICONS;
export const ICON_NAMES = Object.keys(ICONS) as IconName[];
`;
mkdirSync(new URL('../src/components/atoms/Icon/', import.meta.url), { recursive: true });
writeFileSync(new URL('../src/components/atoms/Icon/icons.generated.ts', import.meta.url), out);
console.log(`icons.generated.ts : ${files.length} icônes`);
