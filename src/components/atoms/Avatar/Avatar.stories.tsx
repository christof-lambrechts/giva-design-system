import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Grid, Page, Section, figmaDoc } from '../../../stories/helpers';
import { Icon } from '../Icon';
import { Avatar } from './Avatar';

const SIZES = ['xxs', 'xs', 'sm', 'md', 'lg', 'xl', 'xxl', 'xxxl'] as const;
const meta: Meta<typeof Avatar> = {
  title: 'Atomes/Avatar',
  component: Avatar,
  args: { initials: 'CM', size: 'md', tone: 'blue', shape: 'circle', label: 'Claire Martin' },
  argTypes: { size: { control: 'select', options: SIZES }, tone: { control: 'inline-radio', options: ['blue', 'beige', 'neutral', 'white'] }, shape: { control: 'inline-radio', options: ['circle', 'rounded'] } },
  parameters: { docs: { description: { component: figmaDoc({ page: '🎨 Atomes / Avatar', set: '61:454', texte: 'Représente une personne (rond) ou un objet, un contrat (carré arrondi). Quatre contenus : photo, illustration, initiales, icône. Huit tailles, de 24 à 96.' }) } } }
};
export default meta;
type Story = StoryObj<typeof Avatar>;

export const Default: Story = {};

export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Avatar" intro="Rond pour une personne, carré arrondi pour un objet. Les initiales sont toujours sur fond bleu.">
      <EnCours page="🎨 Atomes / Avatar" set="61:454" />
      <Section title="Tailles">
        <Grid
          rows={[
            ['initials', SIZES.map((s) => <Avatar key={s} size={s} initials="CM" label="Claire Martin" />)],
            ['icon', SIZES.map((s) => <Avatar key={s} size={s} />)],
            ['rounded', SIZES.map((s) => <Avatar key={s} size={s} shape="rounded" icon="document" tone="beige" />)]
          ]}
        />
      </Section>
      <Section title="Tons (icône et illustration)">
        <Grid rows={(['blue', 'beige', 'neutral', 'white'] as const).map((t) => [t, <><Avatar tone={t} /><Avatar tone={t} shape="rounded" icon="home-02" /><Avatar tone={t} type="illustration"><Icon name="giva-star" style={{ color: 'var(--text-link)' }} /></Avatar></>])} />
      </Section>
    </Page>
  )
};
