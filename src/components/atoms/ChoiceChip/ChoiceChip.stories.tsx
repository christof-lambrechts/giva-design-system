import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Grid, Page, Section, figmaDoc } from '../../../stories/helpers';
import { ChoiceChip } from './ChoiceChip';

const meta: Meta<typeof ChoiceChip> = {
  title: 'Atomes/Choice chip',
  component: ChoiceChip,
  args: { children: '2', size: 'md', selected: false },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  parameters: { docs: { description: { component: figmaDoc({ page: '✏️ Atomes / Choice chip', set: '16273:21', texte: 'Pastille de choix court, posée en rangée : un nombre, « 5 + ». Ronde pour un caractère, en pilule au-delà. Même hauteur que les contrôles.' }) } } }
};
export default meta;
type Story = StoryObj<typeof ChoiceChip>;

export const Default: Story = {};

const Rangee = () => {
  const [v, setV] = useState('2');
  return (
    <div role="group" aria-label="Nombre de personnes au foyer" style={{ display: 'flex', gap: 12 }}>
      {['1', '2', '3', '4', '5 +'].map((n) => <ChoiceChip key={n} selected={v === n} onClick={() => setV(n)}>{n}</ChoiceChip>)}
    </div>
  );
};

export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Choice chip" intro="Défaut, sélectionné, désactivé.">
      <EnCours page="✏️ Atomes / Choice chip" set="16273:21" />
      <Section title="Tailles × états">
        <Grid rows={(['sm', 'md', 'lg'] as const).map((s) => [s, <><ChoiceChip size={s}>2</ChoiceChip><ChoiceChip size={s} selected>2</ChoiceChip><ChoiceChip size={s} disabled>2</ChoiceChip><ChoiceChip size={s}>5 +</ChoiceChip></>])} />
      </Section>
      <Section title="En contexte" hint="Combien de personnes vivent dans votre foyer ?">
        <Rangee />
      </Section>
    </Page>
  )
};
