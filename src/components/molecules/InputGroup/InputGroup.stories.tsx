import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Flag } from '../../atoms/Flag';
import { EnCours, Page, Section } from '../../../stories/helpers';
import { PhoneField } from '../PhoneField';
import { InputGroup } from './InputGroup';

const meta: Meta<typeof InputGroup> = { title: 'Molecules/Input group', component: InputGroup, parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj<typeof InputGroup>;

const Tel = (p: { size?: 'sm' | 'md'; invalid?: boolean; disabled?: boolean; initial?: string; variant?: 'divider' | 'badge' }) => { const [v, setV] = useState(p.initial ?? ''); const [c, setC] = useState<'fr' | 'be' | 'ch' | 'lu'>('fr'); return <PhoneField label="Téléphone mobile" help="Pour vous rappeler au sujet de votre dossier." errorMessage="Il manque des chiffres." variant={p.variant} size={p.size} invalid={p.invalid} disabled={p.disabled} value={v} country={c} onValueChange={(val, pays) => { setV(val); setC(pays); }} />; };
const col = { display: 'grid', gap: 24, gridTemplateColumns: 'repeat(2, 320px)' } as const;
export const Etats: Story = {
  name: 'États',
  render: () => (
    <Page title="Input group" intro="Un champ avec des éléments accolés dans le même cadre : icône, préfixe, suffixe, bouton collé à droite. Et le téléphone avec son indicatif : cliquez le drapeau pour changer de pays, les espaces se posent tout seuls.">
      <EnCours page="✏️ Molécules / Input group" set="16871:19183" />
      <Section title="Suffixe, préfixe, icône, bouton">
        <div style={col}>
          <InputGroup label="Prix du contrat" suffix="€" placeholder="Ex. : 450" />
          <InputGroup label="Surface" suffix="m²" defaultValue="92" />
          <InputGroup label="Franchise" prefix="€" defaultValue="150" />
          <InputGroup label="Recherche" icon="search" placeholder="Nom, contrat…" buttonIcon="close" buttonLabel="Effacer" />
        </div>
      </Section>
      <Section title="Erreur, désactivé, taille Sm">
        <div style={col}>
          <InputGroup label="Prix du contrat" suffix="€" defaultValue="0" invalid errorMessage="Indiquez un montant supérieur à 0." />
          <InputGroup label="Prix du contrat" suffix="€" defaultValue="450" disabled />
          <InputGroup size="sm" label="Kilomètres par an" suffix="km" defaultValue="12 000" buttonIcon="flag" buttonLabel="Signaler" />
        </div>
      </Section>
      <Section title="Téléphone (Phone field) : vide, rempli, erreur, désactivé, Sm">
        <div style={{ ...col, paddingBottom: 200 }}><Tel /><Tel initial="06 12 34 56 78" /><Tel initial="06 12" invalid /><Tel initial="06 12 34 56 78" disabled /><Tel size="sm" /></div>
      </Section>
      <Section title="Téléphone, essai : mini pastille « +33 » sans filet, le pays dans la liste">
        <div style={{ ...col, paddingBottom: 200 }}><Tel variant="badge" /><Tel variant="badge" initial="06 12 34 56 78" /><Tel variant="badge" initial="06 12" invalid /><Tel variant="badge" size="sm" initial="06 12 34 56 78" /></div>
      </Section>
      <Section title="Drapeaux disponibles">
        <div style={{ alignItems: 'center', display: 'flex', gap: 16 }}><Flag country="fr" labelled /><Flag country="be" labelled /><Flag country="ch" labelled /><Flag country="lu" labelled /><Flag country="fr" size={40} /></div>
      </Section>
    </Page>
  )
};
