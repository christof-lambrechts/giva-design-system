// Transforme les illustrations et le logo exportés de Figma (figma/illustrations/<type>.svg : variantes du set
// « Illustration » de la page « 🎨 Atomes / Illustrations » ; figma/logos/giva.svg : composant « Logo ») en registres TypeScript.
// Les couleurs Figma deviennent des variables du DS : trait illustration/ink, aplats illustration/paper ; le logo suit le texte (currentColor).
// Lancer : npm run illustrations
import { mkdirSync, readdirSync, readFileSync, writeFileSync } from 'node:fs';

const inner = (svg) => svg.replace(/^[\s\S]*?<svg[^>]*>/, '').replace(/<\/svg>\s*$/, '').replace(/\s+/g, ' ').replace(/> </g, '><').trim();
const INK = new Set(['#111111', 'black']);
const PAPER = new Set(['white']);
const dir = new URL('../figma/illustrations/', import.meta.url);
const out = {};
const autres = {};
for (const f of readdirSync(dir).filter((x) => x.endsWith('.svg')).sort()) {
  const name = f.replace(/\.svg$/, '');
  out[name] = inner(readFileSync(new URL(f, dir), 'utf8')).replace(/\s(fill|stroke)="([^"]*)"/g, (m, attr, c) => {
    if (INK.has(c)) return ` ${attr}="var(--illustration-ink)"`;
    if (PAPER.has(c)) return ` ${attr}="var(--illustration-paper)"`;
    if (c !== 'none' && !c.startsWith('url(')) (autres[name] ??= new Set()).add(c);
    return m;
  });
}
const names = Object.keys(out);
const target = new URL('../src/components/atoms/Illustration/', import.meta.url);
mkdirSync(target, { recursive: true });
writeFileSync(
  new URL('illustrations.generated.ts', target),
  `// Fichier généré par scripts/build-illustrations.mjs depuis Figma (set « Illustration », 16705:5213). Ne pas modifier à la main.
// ${names.length} illustrations dessinées en 64 × 64.
export const ILLUSTRATIONS = ${JSON.stringify(out, null, 1)} as const;

export type IllustrationType = keyof typeof ILLUSTRATIONS;
export const ILLUSTRATION_TYPES = Object.keys(ILLUSTRATIONS) as IllustrationType[];
`
);
const logo = readFileSync(new URL('../figma/logos/giva.svg', import.meta.url), 'utf8');
const box = logo.match(/viewBox="([^"]*)"/)[1];
const logoDir = new URL('../src/components/atoms/Logo/', import.meta.url);
mkdirSync(logoDir, { recursive: true });
writeFileSync(
  new URL('logo.generated.ts', logoDir),
  `// Fichier généré par scripts/build-illustrations.mjs depuis Figma (composant « Logo », 244:2511). Ne pas modifier à la main.
export const LOGO_VIEWBOX = ${JSON.stringify(box)};
export const LOGO = ${JSON.stringify(inner(logo).replace(/\s(fill|stroke)="(?!none)[^"]*"/g, ' $1="currentColor"'))};
`
);
// Pastilles d'identité (set « Insurer icon », 195:1054) : logos d'assureurs en PNG (figma/insurers/<type>.png, export × 3),
// pictogrammes génériques en SVG aux variables du DS.
const insDir = new URL('../figma/insurers/', import.meta.url);
const COLORS = { '#F7F7F7': 'var(--surface-subtle)', '#111111': 'var(--text-body)', '#3D4754': 'var(--text-body)', '#5271FF': 'var(--decorative-decorative-2, var(--color-blue-500))', '#E6E8F0': 'var(--border-subtle)' };
const images = {};
const glyphs = {};
for (const f of readdirSync(insDir).sort()) {
  const name = f.replace(/\.(png|svg)$/, '');
  if (f.endsWith('.png')) images[name] = `data:image/png;base64,${readFileSync(new URL(f, insDir)).toString('base64')}`;
  else glyphs[name] = inner(readFileSync(new URL(f, insDir), 'utf8')).replace(/\s(fill|stroke)="([^"]*)"/g, (m, attr, c) => (COLORS[c] ? ` ${attr}="${COLORS[c]}"` : m));
}
const insTarget = new URL('../src/components/atoms/InsurerIcon/', import.meta.url);
mkdirSync(insTarget, { recursive: true });
writeFileSync(
  new URL('insurers.generated.ts', insTarget),
  `// Fichier généré par scripts/build-illustrations.mjs depuis Figma (set « Insurer icon », 195:1054). Ne pas modifier à la main.
export const INSURER_IMAGES = ${JSON.stringify(images, null, 1)} as const;
export const INSURER_GLYPHS = ${JSON.stringify(glyphs, null, 1)} as const;

export type InsurerIconType = keyof typeof INSURER_IMAGES | keyof typeof INSURER_GLYPHS;
export const INSURER_ICON_TYPES = [...Object.keys(INSURER_IMAGES), ...Object.keys(INSURER_GLYPHS)] as InsurerIconType[];
`
);
console.log(`insurers.generated.ts : ${Object.keys(images).length} logos, ${Object.keys(glyphs).length} pictogrammes`);
console.log(`illustrations.generated.ts : ${names.length} illustrations ; logo.generated.ts`);
for (const [k, v] of Object.entries(autres)) console.log(`  couleur hors jeton dans ${k} : ${[...v].join(', ')}`);
