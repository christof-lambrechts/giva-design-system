import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Page, Section, figmaDoc, mono } from '../../../stories/helpers';
import { Avatar } from '../Avatar';
import { Illustration } from './Illustration';
import { ILLUSTRATION_TYPES } from './illustrations.generated';

const meta: Meta<typeof Illustration> = {
  title: 'Atomes/Illustration',
  component: Illustration,
  args: { type: 'habitation', size: 64 },
  argTypes: { type: { control: 'select', options: ILLUSTRATION_TYPES } },
  parameters: { docs: { description: { component: figmaDoc({ page: '🎨 Atomes / Illustrations', set: '16705:5213', texte: 'Les 59 illustrations de marque, exportées de Figma (régénération : `npm run illustrations`). Dessinées en 64, trait `illustration/ink`, aplats `illustration/paper`. Se posent seules ou dans un Avatar.' }) } } }
};
export default meta;
type Story = StoryObj<typeof Illustration>;

export const Default: Story = {};

export const Catalogue: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Illustration" intro="Le nom sous chaque dessin est la valeur de la propriété type.">
      <EnCours page="🎨 Atomes / Illustrations" set="16705:5213" />
      <Section title={`${ILLUSTRATION_TYPES.length} illustrations`}>
        <div style={{ display: 'grid', gap: 8, gridTemplateColumns: 'repeat(auto-fill, minmax(120px, 1fr))' }}>
          {ILLUSTRATION_TYPES.map((t) => (
            <div key={t} style={{ alignItems: 'center', background: 'var(--surface-soft-beige)', borderRadius: 8, display: 'flex', flexDirection: 'column', gap: 8, padding: '16px 8px' }}>
              <Illustration type={t} />
              <span style={{ ...mono, fontSize: 10, textAlign: 'center' }}>{t}</span>
            </div>
          ))}
        </div>
      </Section>
      <Section title="Dans un Avatar">
        <div style={{ display: 'flex', gap: 12 }}>
          <Avatar size="lg" tone="beige" shape="rounded" label="Habitation"><Illustration type="habitation" /></Avatar>
          <Avatar size="lg" tone="blue" label="Auto"><Illustration type="voiture" /></Avatar>
          <Avatar size="xl" tone="neutral" label="Conjointe"><Illustration type="foyer-femme" /></Avatar>
          <Avatar size="xxl" tone="white" shape="rounded" label="Santé"><Illustration type="sante" /></Avatar>
        </div>
      </Section>
    </Page>
  )
};
