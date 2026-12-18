import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Grid, Page, Section, figmaDoc } from '../../../stories/helpers';
import { Spinner } from './Spinner';

const meta: Meta<typeof Spinner> = {
  title: 'Atomes/Spinner',
  component: Spinner,
  args: { size: 'md', tone: 'primary' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, tone: { control: 'inline-radio', options: ['primary', 'neutral', 'inverse'] } },
  parameters: { docs: { description: { component: figmaDoc({ page: '💬 Atomes / Spinner', set: '299:30', texte: "Chargement sans durée connue. Sm dans un bloc, Md dans une zone, Lg pour une page entière. Annoncé « Chargement » aux lecteurs d'écran ; ralenti si l'utilisateur a demandé moins d'animations." }) } } }
};
export default meta;
type Story = StoryObj<typeof Spinner>;

export const Default: Story = {};

export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Spinner" intro="Un anneau de trois quarts qui tourne sur sa piste.">
      <EnCours page="💬 Atomes / Spinner" set="299:30" />
      <Section title="Tons × tailles">
        <Grid
          rows={[
            ['primary', (['sm', 'md', 'lg'] as const).map((s) => <Spinner key={s} size={s} />)],
            ['neutral', (['sm', 'md', 'lg'] as const).map((s) => <Spinner key={s} size={s} tone="neutral" />)],
            ['inverse', <div key="i" style={{ alignItems: 'center', background: 'var(--surface-inverse)', borderRadius: 16, display: 'flex', gap: 12, padding: 16 }}>{(['sm', 'md', 'lg'] as const).map((s) => <Spinner key={s} size={s} tone="inverse" />)}</div>]
          ]}
        />
      </Section>
    </Page>
  )
};
