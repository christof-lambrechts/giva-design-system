import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Page, Section } from '../../../stories/helpers';
import { NumberPicker, type NumberPickerProps } from './NumberPicker';

const Demo = (p: Partial<NumberPickerProps> & { initial?: number }) => { const [v, setV] = useState<number | undefined>(p.initial); return <NumberPicker label="Nombre de pièces" unit="pièce" {...p} value={v} onValueChange={setV} />; };

const meta: Meta<typeof NumberPicker> = {
  title: 'Molecules/Number picker',
  component: NumberPicker,
  args: { label: 'Nombre de pièces', unit: 'pièce', display: 'segments', size: 'md' },
  render: (a) => <Demo {...a} />
};
export default meta;
type Story = StoryObj<typeof NumberPicker>;

export const Default: Story = {};

const col = { display: 'flex', flexDirection: 'column', gap: 24 } as const;
export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Number picker" intro="Une seule donnée, trois façons de la poser. Segments quand la plupart des réponses tiennent entre 1 et 5 : un appui suffit. Cliquez « 5 et + » : un champ s'ouvre avec 5, pour saisir davantage.">
      <EnCours page="✏️ Molécules / Number picker" set="16275:11320" />
      <Section title="Segments : rien de choisi, 3 choisi, 5 et + (le champ s'ouvre)">
        <div style={col}><Demo /><Demo initial={3} /><Demo initial={5} /><Demo initial={7} caption="pièces, hors cuisine et salle de bain" /></div>
      </Section>
      <Section title="Segments avec le nom courant : survolez ou choisissez (Studio, T2, T3…)">
        <div style={col}><Demo hints={{ 1: 'Studio', 2: 'T2', 3: 'T3', 4: 'T4', 5: 'T5' }} /><Demo initial={3} hints={{ 1: 'Studio', 2: 'T2', 3: 'T3', 4: 'T4', 5: 'T5' }} /></div>
      </Section>
      <Section title="Segments : tailles Sm, Md, Lg, six pastilles, désactivé">
        <div style={col}><Demo size="sm" initial={2} /><Demo size="md" initial={2} /><Demo size="lg" initial={2} /><Demo segments={6} initial={2} label="Personnes au foyer" unit="personne" caption="personnes au foyer" captionPosition="right" /><Demo initial={2} disabled /></div>
      </Section>
      <Section title="Compteur (stepper) : minimum, valeur, tailles">
        <div style={col}><Demo display="stepper" /><Demo display="stepper" initial={4} caption="pièces de plus de 40 m²" /><Demo display="stepper" size="sm" initial={2} /><Demo display="stepper" size="lg" initial={2} /><Demo display="stepper" initial={2} disabled /></div>
      </Section>
      <Section title="Champ (field) : quand le nombre peut dépasser la dizaine">
        <div style={col}><Demo display="field" initial={12} /><Demo display="field" size="sm" initial={2} /><Demo display="field" size="lg" initial={2} /></div>
      </Section>
    </Page>
  )
};
