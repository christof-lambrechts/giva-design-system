import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Grid, Page, Section, figmaDoc } from '../../../stories/helpers';
import { Logo } from './Logo';

const meta: Meta<typeof Logo> = {
  title: 'Atomes/Logo',
  component: Logo,
  args: { size: 'md' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  parameters: { docs: { description: { component: figmaDoc({ page: '🎨 Atomes / Logos', set: '244:2511', texte: 'Logo Giva complet (symbole et mot), exporté de Figma. La hauteur suit `size`, la largeur garde le rapport. Couleur : `text/heading`, ou celle passée par `style`.' }) } } }
};
export default meta;
type Story = StoryObj<typeof Logo>;

export const Default: Story = {};

export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Logo" intro="Trois hauteurs : 20, 24, 28.">
      <EnCours page="🎨 Atomes / Logos" set="244:2511" />
      <Section title="Tailles et couleurs">
        <Grid rows={[
          ['tailles', (['sm', 'md', 'lg'] as const).map((s) => <Logo key={s} size={s} />)],
          ['marque', <Logo key="b" size="lg" style={{ color: 'var(--action-primary-bg)' }} />],
          ['sur fond', <div key="f" style={{ background: 'var(--action-primary-bg)', borderRadius: 12, padding: 16 }}><Logo size="lg" style={{ color: 'var(--action-primary-fg)' }} /></div>]
        ]} />
      </Section>
    </Page>
  )
};
