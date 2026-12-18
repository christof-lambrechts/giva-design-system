import type { CSSProperties, ReactNode } from 'react';

// Petits gabarits de mise en page pour les histoires (pas des composants du DS).
export const row: CSSProperties = { alignItems: 'center', display: 'flex', flexWrap: 'wrap', gap: 12 };
export const col: CSSProperties = { display: 'flex', flexDirection: 'column', gap: 16 };
export const mono: CSSProperties = { color: 'var(--text-secondary)', fontFamily: 'var(--font-family-mono)', fontSize: 12 };

export const Section = ({ title, children, hint }: { title: string; children: ReactNode; hint?: ReactNode }) => (
  <section style={{ ...col, gap: 12, marginBottom: 40, width: '100%' }}>
    <h2 className="type-h5" style={{ color: 'var(--text-heading)', margin: 0 }}>{title}</h2>
    {hint && <p className="type-body-14-regular" style={{ color: 'var(--text-secondary)', margin: 0, maxWidth: 720 }}>{hint}</p>}
    {children}
  </section>
);

export const Page = ({ title, intro, children }: { title: string; intro: ReactNode; children: ReactNode }) => (
  <div style={{ maxWidth: 1120, padding: '8px 0', width: '100%' }}>
    <h1 className="type-h3" style={{ color: 'var(--text-heading)', margin: '0 0 8px' }}>{title}</h1>
    <p className="type-body-16-regular" style={{ color: 'var(--text-secondary)', margin: '0 0 32px', maxWidth: 760 }}>{intro}</p>
    {children}
  </div>
);

/** Texte de documentation commun : statut Figma et repères. */
export const figmaDoc = (o: { page: string; set: string; valide?: boolean; texte: string }) =>
  [
    o.texte,
    '',
    `**Figma** : page « ${o.page} ${o.valide ? '✅' : '❌'} », set \`${o.set}\`. ${o.valide ? 'Validé : définitif.' : '**En cours** : pas encore validé dans Figma, peut encore changer.'}`
  ].join('\n');
