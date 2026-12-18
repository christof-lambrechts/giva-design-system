// Anciens noms de @giva/ui acceptés en alias (décision du 18/12, option 1) :
// un avertissement en développement, une seule fois par nom, puis le nom Figma est employé.
declare const process: { env: Record<string, string | undefined> };

const isDev = (() => {
  try {
    return process.env.NODE_ENV !== 'production';
  } catch {
    return false;
  }
})();

const warned = new Set<string>();

/** Traduit un ancien nom en nom Figma ; prévient en développement. */
export function legacy<T extends string>(component: string, prop: string, value: string | undefined, map: Record<string, T>): T | undefined {
  if (value === undefined || !(value in map)) return undefined;
  const next = map[value];
  const key = `${component}.${prop}=${value}`;
  if (isDev && !warned.has(key)) {
    warned.add(key);
    console.warn(`[@giva/design-system] ${component} : ${prop}="${value}" est un ancien nom de @giva/ui. Employer le nom Figma « ${next} ». Voir docs/CORRESPONDANCE.md.`);
  }
  return next;
}

/** Prévient qu'une ancienne prop est employée (sans valeur à traduire). */
export function legacyProp(component: string, oldProp: string, newProp: string) {
  const key = `${component}.${oldProp}`;
  if (isDev && !warned.has(key)) {
    warned.add(key);
    console.warn(`[@giva/design-system] ${component} : la prop « ${oldProp} » est un ancien nom de @giva/ui. Employer « ${newProp} ».`);
  }
}
