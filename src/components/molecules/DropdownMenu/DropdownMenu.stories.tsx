import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../../atoms/Button';
import { EnCours, Page, Section } from '../../../stories/helpers';
import { Autocomplete } from '../Autocomplete';
import { DropdownItem, DropdownMenu } from './DropdownMenu';

const meta: Meta<typeof DropdownMenu> = { title: 'Molecules/Dropdown menu', component: DropdownMenu, parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj<typeof DropdownMenu>;

const ADRESSES = [
  { id: 'a1', label: '12 rue des Lilas', subtitle: '34000 Montpellier' },
  { id: 'a2', label: '12 rue des Lilas', subtitle: '34970 Lattes' },
  { id: 'a3', label: '12 rue des Lavandes', subtitle: '34170 Castelnau-le-Lez' },
  { id: 'a4', label: '120 avenue de Lodève', subtitle: '34070 Montpellier' }
];
const Champ = () => { const [v, setV] = useState(''); return <div style={{ height: 340, width: 420 }}><Autocomplete label="Adresse du logement" placeholder="Tapez le début de l’adresse" title="Adresses suggérées" value={v} onValueChange={setV} suggestions={ADRESSES.filter((a) => a.label.toLowerCase().includes(v.trim().toLowerCase()))} onSelect={(a) => setV(`${a.label}, ${a.subtitle}`)} footer={<Button type="ghost" size="sm">Saisir mon adresse manuellement</Button>} /></div>; };

export const Etats: Story = {
  name: 'États',
  render: () => (
    <Page title="Dropdown menu" intro="Le panneau d'une liste de choix ou de suggestions, et le champ avec suggestions qui l'emploie. Le composant affiche ce qu'on lui donne : la recherche reste dans l'application.">
      <EnCours page="✏️ Molécules / Dropdown menu" set="17059:29660" />
      <Section title="Suggestions (Type = Search) : en-tête, partie tapée en gras, précision, ligne survolée, pied">
        <div style={{ width: 360 }}>
          <DropdownMenu label="Adresses suggérées" title="Adresses suggérées" footer={<Button type="ghost" size="sm">Saisir mon adresse manuellement</Button>}>
            <DropdownItem icon="location" match="12 rue des L" label="ilas" subtitle="34000 Montpellier" active />
            <DropdownItem icon="location" match="12 rue des L" label="ilas" subtitle="34970 Lattes" />
            <DropdownItem icon="location" match="12 rue des L" label="avandes" subtitle="34170 Castelnau-le-Lez" />
          </DropdownMenu>
        </div>
      </Section>
      <Section title="Liste (Type = List) : choix en cours coché, ligne désactivée, tailles Sm et Lg">
        <div style={{ alignItems: 'flex-start', display: 'flex', gap: 24 }}>
          <div style={{ width: 280 }}><DropdownMenu label="Assureur"><DropdownItem label="Allianz" /><DropdownItem label="AXA" selected /><DropdownItem label="MMA" /><DropdownItem label="Swiss Life" disabled /></DropdownMenu></div>
          <div style={{ width: 240 }}><DropdownMenu size="sm" label="Assureur"><DropdownItem size="sm" label="Allianz" /><DropdownItem size="sm" label="AXA" selected /></DropdownMenu></div>
          <div style={{ width: 300 }}><DropdownMenu size="lg" label="Assureur"><DropdownItem size="lg" label="Allianz" /><DropdownItem size="lg" label="AXA" selected /></DropdownMenu></div>
        </div>
      </Section>
      <Section title="En contexte : champ avec suggestions. Tapez « 12 rue », puis flèches et Entrée"><Champ /></Section>
    </Page>
  )
};
