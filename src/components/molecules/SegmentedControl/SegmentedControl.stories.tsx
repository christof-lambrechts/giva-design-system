import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Page, Section } from '../../../stories/helpers';
import { SegmentedControl, type SegmentedControlProps } from './SegmentedControl';

const Demo = (p: Partial<SegmentedControlProps>) => { const items = p.items ?? [{ id: 'an', label: 'par an' }, { id: 'mois', label: 'par mois' }]; const [v, setV] = useState(items[0].id); return <SegmentedControl label="Période" {...p} items={items} value={v} onValueChange={setV} />; };
const meta: Meta<typeof SegmentedControl> = { title: 'Molecules/Segmented control', component: SegmentedControl, parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj<typeof SegmentedControl>;

const trois = [{ id: 'a', label: 'À compléter · 5' }, { id: 'b', label: 'Complétés · 2' }, { id: 'c', label: 'Tous · 7' }];
export const Etats: Story = {
  name: 'États',
  render: () => (
    <Page title="Segmented control" intro="Basculer entre deux à quatre vues ou unités d'une même donnée. Flèches gauche et droite au clavier.">
      <EnCours page="✏️ Molécules / Segmented control" set="17307:66" />
      <Section title="Deux segments, Sm et Md"><div style={{ alignItems: 'center', display: 'flex', gap: 24 }}><Demo /><Demo size="md" /></div></Section>
      <Section title="Trois segments, un segment désactivé, pleine largeur">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, width: 420 }}><Demo items={trois} /><Demo items={[...trois.slice(0, 2), { ...trois[2], disabled: true }]} /><Demo items={trois} width="fill" /></div>
      </Section>
    </Page>
  )
};
