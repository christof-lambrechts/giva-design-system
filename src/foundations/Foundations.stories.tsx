import type { Meta, StoryObj } from '@storybook/react-vite';
import { useEffect, useRef, useState } from 'react';

import { Page, Section, col, mono, row } from '../stories/helpers';
import { TOKENS } from '../tokens/catalog.generated';

const meta: Meta = {
  title: 'Fondations',
  parameters: { layout: 'padded', docs: { disable: true } },
  tags: ['!autodocs']
};
export default meta;
type Story = StoryObj;

/** Valeur calculée d'une variable CSS sur un élément (suit le thème, la marque et la forme). */
const useComputed = (css: string, deps: unknown[] = []) => {
  const ref = useRef<HTMLDivElement>(null);
  const [value, setValue] = useState('');
  useEffect(() => {
    if (ref.current) setValue(getComputedStyle(ref.current).getPropertyValue(css).trim());
  });
  return [ref, value] as const;
};

const Swatch = ({ name, css, alias }: { name: string; css: string; alias?: string }) => {
  const [ref, value] = useComputed(css);
  return (
    <div ref={ref} style={{ display: 'flex', gap: 12, alignItems: 'center', width: 340 }}>
      <div style={{ background: `var(${css})`, border: '1px solid var(--border-subtle)', borderRadius: 12, flexShrink: 0, height: 48, width: 48 }} />
      <div style={{ minWidth: 0 }}>
        <div className="type-body-14-semibold" style={{ color: 'var(--text-body)' }}>{name}</div>
        <div style={mono}>{css}</div>
        <div style={{ ...mono, color: 'var(--text-muted)' }}>{value}{alias ? ` · ${alias.replace('@', '→ ')}` : ''}</div>
      </div>
    </div>
  );
};

const groupOf = (n: string) => {
  const parts = n.split('/');
  if (['surface', 'text', 'border', 'icon'].includes(parts[0]) && parts.length === 2) return parts[0];
  if (['action', 'feedback', 'accent'].includes(parts[0]) && parts.length === 3) return `${parts[0]}/${parts[1]}`;
  return null;
};

export const Couleurs: Story = {
  name: 'Couleurs',
  render: () => {
    const colors = TOKENS.semantic.filter((t) => t.type === 'C');
    const groups = new Map<string, typeof colors>();
    for (const t of colors) {
      const g = groupOf(t.name);
      if (!g) continue;
      groups.set(g, [...(groups.get(g) ?? []), t]);
    }
    const perComponent = colors.length - [...groups.values()].flat().length;
    return (
      <Page
        title="Couleurs"
        intro={`Les ${colors.length} couleurs sémantiques de Figma (collection « 2. Semantic »). Un écran n'emploie que celles-ci, jamais une primitive. Le thème, la marque et la forme se changent dans la barre d'outils : les valeurs affichées suivent.`}
      >
        {[...groups.entries()].map(([g, list]) => (
          <Section key={g} title={g}>
            <div style={{ ...row, gap: 20 }}>
              {list.map((t) => <Swatch key={t.name} name={t.name} css={t.css} alias={t.light.startsWith('@') ? t.light : undefined} />)}
            </div>
          </Section>
        ))}
        <Section title="Couleurs propres à un composant" hint={`${perComponent} autres couleurs portent le nom d'un composant (surface/thread-card/…, tag/blue/…). Elles ne servent qu'à ce composant et sont documentées sur sa page.`}>
          <span />
        </Section>
      </Page>
    );
  }
};

export const MarqueBlanche: Story = {
  name: 'Marque blanche',
  render: () => {
    const sample = ['action/primary/bg', 'action/primary/fg', 'text/link', 'text/heading', 'surface/app', 'surface/soft-blue', 'border/focus', 'border/active'];
    return (
      <Page
        title="Marque blanche"
        intro="La collection « 0. Marque » porte les couleurs du partenaire. Un seul réglage suffit pour passer un écran ou un bloc aux couleurs de Zilo : data-brand=&quot;zilo&quot;. Les jetons sémantiques suivent seuls."
      >
        <div style={{ ...row, alignItems: 'flex-start', gap: 32 }}>
          {(['giva', 'zilo'] as const).map((b) => (
            <div key={b} data-brand={b} style={{ ...col, background: 'var(--surface-app)', borderRadius: 24, padding: 24, width: 380 }}>
              <h2 className="type-h4" style={{ color: 'var(--text-heading)', margin: 0 }}>{b === 'giva' ? 'Giva' : 'Zilo'}</h2>
              {sample.map((n) => {
                const t = TOKENS.semantic.find((x) => x.name === n)!;
                return <Swatch key={n} name={n} css={t.css} />;
              })}
            </div>
          ))}
        </div>
        <Section title="Jetons de marque" hint="Valeurs Giva et Zilo de chaque jeton brand/*.">
          <table className="type-body-14-regular" style={{ borderCollapse: 'collapse', color: 'var(--text-body)' }}>
            <thead><tr>{['Jeton', 'Giva', 'Zilo'].map((h) => <th key={h} style={{ borderBottom: '1px solid var(--border-subtle)', padding: '8px 16px 8px 0', textAlign: 'left' }}>{h}</th>)}</tr></thead>
            <tbody>
              {TOKENS.brand.map((t) => (
                <tr key={t.name}>
                  <td style={{ ...mono, padding: '6px 16px 6px 0' }}>{t.name}</td>
                  {(['giva', 'zilo'] as const).map((b) => (
                    <td key={b} data-brand={b} style={{ padding: '6px 16px 6px 0' }}>
                      <span style={{ alignItems: 'center', display: 'inline-flex', gap: 8 }}>
                        <span style={{ background: `var(${t.css})`, border: '1px solid var(--border-subtle)', borderRadius: 6, display: 'inline-block', height: 20, width: 20 }} />
                        <span style={mono}>{String(t[b]).replace('@', '→ ')}</span>
                      </span>
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        </Section>
      </Page>
    );
  }
};

export const Typographie: Story = {
  name: 'Typographie',
  render: () => (
    <Page
      title="Typographie"
      intro="Les styles de texte de Figma, en classes prêtes à l'emploi (mêmes noms que dans giva-front : type-h1, type-body-16-regular…). Titres en Phudu, texte en Geist, étiquettes en Geist Mono. Les tailles passent en Mobile sous 768 px, ou dans le cadre de téléphone (Support = Mobile)."
    >
      <div style={{ ...col, gap: 20 }}>
        {TOKENS.textStyles.map((t) => (
          <div key={t.cls} style={{ alignItems: 'baseline', borderBottom: '1px solid var(--border-subtle)', display: 'flex', flexWrap: 'wrap', gap: '8px 24px', paddingBottom: 16 }}>
            <div style={{ width: 220 }}>
              <div className="type-body-14-semibold" style={{ color: 'var(--text-body)' }}>{t.name}</div>
              <div style={mono}>.{t.cls}</div>
            </div>
            <div className={t.cls} style={{ flex: '1 1 260px', color: t.cls.match(/^type-h\d/) ? 'var(--text-heading)' : 'var(--text-body)' }}>
              {t.cls.match(/^type-h\d/) ? 'Vos contrats, au meilleur prix' : 'Déposez votre contrat, Giva s\'occupe du reste.'}
            </div>
          </div>
        ))}
      </div>
    </Page>
  )
};

const Bar = ({ name, css }: { name: string; css: string }) => {
  const [ref, value] = useComputed(css);
  return (
    <div ref={ref} style={{ alignItems: 'center', display: 'grid', gap: 16, gridTemplateColumns: '220px 80px 1fr' }}>
      <span style={mono}>{name}</span>
      <span style={mono}>{value}</span>
      <span style={{ background: 'var(--action-primary-bg)', borderRadius: 4, display: 'block', height: 12, width: `var(${css})` }} />
    </div>
  );
};

export const Espacements: Story = {
  name: 'Espacements et tailles',
  render: () => {
    const scale = TOKENS.primitives.filter((t) => /^space\/\d+$/.test(t.name)).sort((a, b) => Number(a.value) - Number(b.value));
    const stack = TOKENS.semantic.filter((t) => /^space\/(stack|card|layout|app|surface)\//.test(t.name));
    const controls = TOKENS.semantic.filter((t) => /^size\/control\/height\//.test(t.name));
    return (
      <Page title="Espacements et tailles" intro="Échelle en pas de 4. Un écran emploie les jetons d'écran (space/stack/*, space/app/gutter, space/surface/pad) ; un composant emploie sa propre famille (space/button/*, space/tag/*…).">
        <Section title="Échelle (primitives)"><div style={{ ...col, gap: 8 }}>{scale.map((t) => <Bar key={t.name} name={t.name} css={t.css} />)}</div></Section>
        <Section title="Jetons d'écran"><div style={{ ...col, gap: 8 }}>{stack.map((t) => <Bar key={t.name} name={t.name} css={t.css} />)}</div></Section>
        <Section title="Hauteur des contrôles" hint="À taille égale, bouton, champ, liste déroulante et recherche ont exactement la même hauteur.">
          <div style={{ ...col, gap: 8 }}>{controls.map((t) => <Bar key={t.name} name={t.name} css={t.css} />)}</div>
        </Section>
      </Page>
    );
  }
};

const RadiusBox = ({ name, css }: { name: string; css: string }) => {
  const [ref, value] = useComputed(css);
  return (
    <div ref={ref} style={{ ...col, alignItems: 'center', gap: 8, width: 130 }}>
      <div style={{ background: 'var(--surface-soft-blue)', border: '2px solid var(--border-active)', borderRadius: `var(${css})`, height: 88, width: 88 }} />
      <span style={{ ...mono, textAlign: 'center' }}>{name}</span>
      <span style={{ ...mono, color: 'var(--text-muted)' }}>{value}</span>
    </div>
  );
};

export const Rayons: Story = {
  name: 'Rayons',
  render: () => {
    const scale = TOKENS.primitives.filter((t) => t.name.startsWith('radius/'));
    const roles = TOKENS.semantic.filter((t) => /^radius\/(control|tag|toast|card|surface|hero|field\/\w+|badge\/\w+|marker)$/.test(t.name));
    return (
      <Page title="Rayons" intro="La collection « 4. Forme » a deux modes : Rond (défaut) et Anguleux (data-shape=&quot;angular&quot;, à essayer dans la barre d'outils). Les composants emploient les rayons par rôle.">
        <Section title="Échelle"><div style={{ ...row, gap: 16 }}>{scale.map((t) => <RadiusBox key={t.name} name={t.name} css={t.css} />)}</div></Section>
        <Section title="Rayons par rôle"><div style={{ ...row, gap: 16 }}>{roles.map((t) => <RadiusBox key={t.name} name={t.name} css={t.css} />)}</div></Section>
      </Page>
    );
  }
};

export const Ombres: Story = {
  name: 'Ombres et dégradés',
  render: () => (
    <Page title="Ombres et dégradés" intro="Styles d'effet et de remplissage de Figma. Les dégradés sont liés aux jetons : Gradient/Journey suit la marque.">
      <Section title="Ombres">
        <div style={{ ...row, gap: 32 }}>
          {TOKENS.shadows.map((t) => (
            <div key={t.name} style={{ ...col, alignItems: 'center', gap: 12 }}>
              <div style={{ background: 'var(--surface-raised)', borderRadius: 16, boxShadow: `var(${t.css})`, height: 96, width: 140 }} />
              <span style={mono}>{t.name}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Dégradés">
        <div style={{ ...row, gap: 24 }}>
          {TOKENS.gradients.map((t) => (
            <div key={t.name} style={{ ...col, gap: 8 }}>
              <div style={{ background: `var(${t.css})`, borderRadius: 16, height: 96, width: 220 }} />
              <span style={mono}>{t.name}</span>
            </div>
          ))}
        </div>
      </Section>
    </Page>
  )
};

export const Mouvement: Story = {
  name: 'Mouvement',
  render: () => {
    const [lifted, setLifted] = useState(false);
    return (
      <Page title="Mouvement" intro="motion/duration/fast (150 ms) et motion/easing/standard pour les transitions de survol et de focus ; motion/lift/hover (2) pour la montée d'une carte au survol. Sans montée si l'utilisateur a demandé moins d'animations (prefers-reduced-motion).">
        <div
          onMouseEnter={() => setLifted(true)}
          onMouseLeave={() => setLifted(false)}
          style={{
            background: 'var(--surface-raised)',
            border: `1px solid ${lifted ? 'var(--border-subtle-strong)' : 'var(--border-subtle)'}`,
            borderRadius: 'var(--radius-card)',
            boxShadow: lifted ? 'var(--shadow-sm)' : 'none',
            padding: 24,
            transform: lifted ? 'translateY(calc(-1 * var(--motion-lift-hover)))' : 'none',
            transition: 'all var(--motion-duration-fast) var(--motion-easing-standard)',
            width: 320
          }}
        >
          <div className="type-h5" style={{ color: 'var(--text-heading)' }}>Survolez cette carte</div>
          <div className="type-body-14-regular" style={{ color: 'var(--text-secondary)' }}>Contour, ombre et montée de 2 en 150 ms.</div>
        </div>
      </Page>
    );
  }
};
