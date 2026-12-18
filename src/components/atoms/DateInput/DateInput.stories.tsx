import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Grid, Page, Section, figmaDoc } from '../../../stories/helpers';
import { DateInput } from './DateInput';

const meta: Meta<typeof DateInput> = {
  title: 'Atomes/Date input',
  component: DateInput,
  args: { label: 'Date de naissance', size: 'md', help: 'Par exemple : 14 03 1987.' },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  parameters: { docs: { description: { component: figmaDoc({ page: '✏️ Atomes / Date input', set: '17308:1255', texte: "Date connue (naissance, effet d'un contrat), saisie au clavier en trois cases : plus rapide qu'un calendrier. Le curseur passe seul à la case suivante ; Retour arrière dans une case vide revient à la précédente." }) } } }
};
export default meta;
type Story = StoryObj<typeof DateInput>;

export const Default: Story = {};

export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Date input" intro="Tapez une date dans la première ligne pour voir le passage automatique.">
      <EnCours page="✏️ Atomes / Date input" set="17308:1255" />
      <Section title="États">
        <div style={{ display: 'grid', gap: 24, gridTemplateColumns: 'repeat(3, 280px)' }}>
          <DateInput label="Date de naissance" help="Par exemple : 14 03 1987." birthday />
          <DateInput label="Date de naissance" defaultValue={{ day: '14', month: '03', year: '1987' }} />
          <DateInput label="Date de naissance" defaultValue={{ day: '31', month: '02', year: '1987' }} invalid errorMessage="Cette date n'existe pas." />
          <DateInput label="Date de naissance" disabled />
        </div>
      </Section>
      <Section title="Tailles">
        <Grid rows={(['sm', 'md', 'lg'] as const).map((s) => [s, <DateInput key={s} size={s} label="Date d'effet" showLabel={false} />])} />
      </Section>
    </Page>
  )
};
