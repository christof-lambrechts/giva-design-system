import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { INPUT_FORMATS, type InputFormatName } from '../../../lib/formats';
import { EnCours, Page, Section } from '../../../stories/helpers';
import { FormattedInput } from './FormattedInput';

const meta: Meta<typeof FormattedInput> = { title: 'Atomes/Input/Formats de saisie', component: FormattedInput, parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj<typeof FormattedInput>;

const LIBELLES: Record<InputFormatName, string> = { plate: 'Immatriculation', date: 'Date', birthdate: 'Date de naissance', month: 'Date du permis (mois et année)', phone: 'Téléphone', postal: 'Code postal', siret: 'SIRET', integer: 'Kilomètres par an' };
const Champ = ({ format }: { format: InputFormatName }) => {
  const [v, setV] = useState('');
  const [ok, setOk] = useState(false);
  return <FormattedInput format={format} label={`${LIBELLES[format]}${ok ? ' · complet' : ''}`} value={v} onValueChange={(val, valid) => { setV(val); setOk(valid); }} />;
};

export const Default: Story = { render: () => <div style={{ width: 360 }}><Champ format="plate" /></div> };

export const Formats: Story = {
  name: 'Tous les formats',
  render: () => (
    <Page title="Formats de saisie" intro="Quand la forme d'une réponse est toujours la même, le champ pose lui-même les séparateurs. Tapez sans tirets ni espaces : « ab123cd », « 12031988 », « 0612345678 ».">
      <EnCours page="✏️ Atomes / Input (comportement ajouté dans le code, même apparence)" set="56:402" />
      <Section title="Les huit formats" hint="Le libellé affiche « complet » quand la saisie est entière et plausible. Essayez « 31022020 » dans une date.">
        <div style={{ display: 'grid', gap: 24, gridTemplateColumns: 'repeat(2, 360px)' }}>
          {(Object.keys(INPUT_FORMATS) as InputFormatName[]).map((f) => <Champ key={f} format={f} />)}
        </div>
      </Section>
    </Page>
  )
};
