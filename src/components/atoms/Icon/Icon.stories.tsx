import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { Page, Section, mono, row } from '../../../stories/helpers';
import { ICON_NAMES } from './icons.generated';
import { Icon } from './Icon';

const meta: Meta<typeof Icon> = {
  title: 'Atomes/Icon',
  component: Icon,
  args: { name: 'search', size: 24 },
  argTypes: {
    name: { control: 'select', options: ICON_NAMES },
    size: { control: 'inline-radio', options: [16, 20, 24] }
  },
  parameters: {
    docs: {
      description: {
        component:
          "Les 80 icônes du DS, exportées de Figma (page « 🎨 Atomes / Icons », Hugeicons Rounded) : au trait, `duotone/*` (entrée active du menu) et `solid/*` (en-tête teinté de la Thread card). La couleur suit le texte (`currentColor`). Sans `label`, l'icône est décorative. Régénérer : `npm run icons` après un export Figma."
      }
    }
  }
};
export default meta;
type Story = StoryObj<typeof Icon>;

export const Default: Story = {};

export const Catalogue: Story = {
  parameters: { layout: 'padded' },
  render: () => {
    const [q, setQ] = useState('');
    const list = ICON_NAMES.filter((n) => n.includes(q.trim().toLowerCase()));
    return (
      <Page title="Icônes" intro={`${ICON_NAMES.length} icônes, grille de 24. Le nom est celui de Figma sans « icons/ » : c'est la valeur de name.`}>
        <input
          aria-label="Chercher une icône"
          className="type-body-14-regular"
          onChange={(e) => setQ(e.target.value)}
          placeholder="Chercher une icône"
          style={{ background: 'var(--field-bg)', border: '1px solid var(--field-border)', borderRadius: 'var(--radius-field-sm)', color: 'var(--field-text)', height: 'var(--size-control-height-sm)', marginBottom: 24, padding: '0 var(--space-field-sm-pad-x)', width: 320 }}
          value={q}
        />
        <div style={{ display: 'grid', gap: 8, gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))' }}>
          {list.map((n) => (
            <div key={n} style={{ alignItems: 'center', background: 'var(--surface-subtle)', borderRadius: 8, color: 'var(--text-body)', display: 'flex', flexDirection: 'column', gap: 8, height: 88, justifyContent: 'center' }}>
              <Icon name={n} />
              <span style={{ ...mono, fontSize: 10, textAlign: 'center' }}>{n}</span>
            </div>
          ))}
        </div>
      </Page>
    );
  }
};

export const TaillesEtCouleurs: Story = {
  name: 'Tailles et couleurs',
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Tailles et couleurs" intro="Trois tailles. La couleur se règle sur l'icône ou sur son parent ; le mode sombre et la marque suivent seuls.">
      <Section title="16 · 20 · 24">
        <div style={{ ...row, color: 'var(--text-body)', gap: 24 }}>
          {([16, 20, 24] as const).map((s) => <Icon key={s} name="contract-01" size={s} />)}
        </div>
      </Section>
      <Section title="Couleurs">
        <div style={{ ...row, gap: 24 }}>
          {['text-body', 'text-secondary', 'text-link', 'feedback-error-accent'].map((c) => (
            <span key={c} style={{ alignItems: 'center', color: `var(--${c})`, display: 'inline-flex', gap: 8 }}>
              <Icon name="notification" />
              <span style={mono}>--{c}</span>
            </span>
          ))}
        </div>
      </Section>
      <Section title="Au trait, duotone, plein">
        <div style={{ ...row, color: 'var(--text-link)', gap: 24 }}>
          <Icon name="home-02" /><Icon name="duotone/home-02" /><Icon name="mail" /><Icon name="solid/mail" />
        </div>
      </Section>
    </Page>
  )
};
