/**
 * Formats de saisie : quand la forme d'une réponse est toujours la même (plaque, date, téléphone…),
 * le champ pose lui-même les séparateurs et refuse les caractères qui n'ont rien à faire là.
 * Un masque se lit caractère par caractère : A = une lettre, 9 = un chiffre, tout autre signe est un séparateur posé d'office.
 */
export interface InputFormat {
  /** Masque (« AA-999-AA »). Absent pour un nombre entier, groupé par milliers. */
  mask?: string;
  /** Exemple montré dans le champ vide. */
  placeholder: string;
  /** Clavier proposé sur mobile. */
  inputMode: 'text' | 'numeric' | 'tel';
  /** Aide par défaut sous le champ. */
  help?: string;
  /** Message quand la saisie est finie mais impossible (31 / 02 / 2020). */
  error?: string;
  /** Contrôle au-delà de la forme (date qui existe, par exemple). */
  check?: (formatted: string) => boolean;
  /** Suggestion de saisie automatique du navigateur. */
  autoComplete?: string;
}

const dateExiste = (v: string) => {
  const [d, m, y] = v.split(' / ').map(Number);
  const date = new Date(y, m - 1, d);
  return y >= 1900 && date.getFullYear() === y && date.getMonth() === m - 1 && date.getDate() === d;
};

export const INPUT_FORMATS = {
  /** Immatriculation française depuis 2009 : AB-123-CD. */
  plate: { mask: 'AA-999-AA', placeholder: 'AB-123-CD', inputMode: 'text', help: 'Les tirets se placent tout seuls.' },
  /** Date : JJ / MM / AAAA. */
  date: { mask: '99 / 99 / 9999', placeholder: 'JJ / MM / AAAA', inputMode: 'numeric', help: 'Format jour / mois / année.', error: 'Cette date n\u2019existe pas.', check: dateExiste },
  /** Date de naissance : même forme, pas dans le futur. */
  birthdate: { mask: '99 / 99 / 9999', placeholder: 'JJ / MM / AAAA', inputMode: 'numeric', help: 'Format jour / mois / année.', error: 'Vérifiez cette date de naissance.', autoComplete: 'bday', check: (v: string) => { if (!dateExiste(v)) return false; const [d, m, y] = v.split(' / ').map(Number); return new Date(y, m - 1, d) <= new Date(); } },
  /** Mois et année : MM / AAAA (date du permis, mise en circulation). */
  month: { mask: '99 / 9999', placeholder: 'MM / AAAA', inputMode: 'numeric', help: 'Format mois / année.', error: 'Ce mois n\u2019existe pas.', check: (v: string) => { const [m, y] = v.split(' / ').map(Number); return m >= 1 && m <= 12 && y >= 1900; } },
  /** Téléphone français : 06 12 34 56 78. */
  phone: { mask: '99 99 99 99 99', placeholder: '06 12 34 56 78', inputMode: 'tel', autoComplete: 'tel-national', error: 'Un numéro commence par 0.', check: (v: string) => v.startsWith('0') },
  /** Code postal : 34000. */
  postal: { mask: '99999', placeholder: '34000', inputMode: 'numeric', autoComplete: 'postal-code' },
  /** SIRET : 812 345 678 00019. */
  siret: { mask: '999 999 999 99999', placeholder: '812 345 678 00019', inputMode: 'numeric' },
  /** Nombre entier, groupé par milliers : 12 000. */
  integer: { placeholder: '12 000', inputMode: 'numeric' }
} satisfies Record<string, InputFormat>;

export type InputFormatName = keyof typeof INPUT_FORMATS;

const estLettre = (c: string) => /[a-zA-Z]/.test(c);
const estChiffre = (c: string) => /\d/.test(c);

/** Met en forme une saisie libre selon le format. Ne garde que les caractères attendus à chaque position. */
export function applyFormat(name: InputFormatName, input: string): string {
  const f: InputFormat = INPUT_FORMATS[name];
  if (!f.mask) {
    const n = input.replace(/\D/g, '').replace(/^0+(?=\d)/, '').slice(0, 9);
    return n.replace(/\B(?=(\d{3})+(?!\d))/g, ' ');
  }
  const brut = [...input].filter((c) => estLettre(c) || estChiffre(c));
  let out = '';
  let attente = ''; // séparateurs en attente : posés seulement quand un caractère valable vient derrière
  let i = 0;
  for (const m of f.mask) {
    if (m !== 'A' && m !== '9') { attente += m; continue; }
    // On ignore les caractères qui ne vont pas à cette position (une lettre là où il faut un chiffre).
    while (i < brut.length && !(m === 'A' ? estLettre(brut[i]) : estChiffre(brut[i]))) i++;
    if (i >= brut.length) break;
    out += attente + brut[i++].toUpperCase();
    attente = '';
  }
  return out;
}

/** La saisie a-t-elle toute sa longueur ? */
export function isFormatFilled(name: InputFormatName, formatted: string): boolean {
  const f: InputFormat = INPUT_FORMATS[name];
  return f.mask ? formatted.length === f.mask.length : formatted.length > 0;
}

/** La saisie est-elle complète et plausible ? */
export function isFormatValid(name: InputFormatName, formatted: string): boolean {
  const f: InputFormat = INPUT_FORMATS[name];
  return isFormatFilled(name, formatted) && (f.check ? f.check(formatted) : true);
}
