import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Grid, Page, Section, figmaDoc } from '../../../stories/helpers';
import { BrandLoader } from './BrandLoader';

const meta: Meta<typeof BrandLoader> = {
  title: 'Atomes/Brand loader',
  component: BrandLoader,
  args: { size: 'md' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, value: { control: { type: 'range', min: 0, max: 100, step: 5 } } },
  parameters: { docs: { description: { component: figmaDoc({ page: '💬 Atomes / Brand loader', set: '371:6491', texte: "Chargeur de marque : un secteur part de midi et révèle le symbole Giva. Réservé aux attentes en pleine page ; ailleurs, Spinner. Sans `value`, il tourne en boucle ; avec `value` (0 à 100), il montre l'avancement." }) } } }
};
export default meta;
type Story = StoryObj<typeof BrandLoader>;

export const Default: Story = {};

export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Brand loader" intro="Les cinq pas de Figma, puis la boucle.">
      <EnCours page="💬 Atomes / Brand loader" set="371:6491" />
      <Section title="Avancement (value)">
        <Grid rows={(['sm', 'md', 'lg'] as const).map((s) => [s, [0, 25, 50, 75, 100].map((v) => <BrandLoader key={v} size={s} value={v} />)])} />
      </Section>
      <Section title="En boucle (sans value)">
        <BrandLoader />
      </Section>
    </Page>
  )
};
