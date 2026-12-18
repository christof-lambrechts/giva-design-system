import type { Meta, StoryObj } from '@storybook/react-vite';
import { useState } from 'react';

import { EnCours, Grid, Page, Section, figmaDoc } from '../../../stories/helpers';
import { Tag, type TagSize, type TagTone } from './Tag';

const TONES: TagTone[] = ['neutral', 'blue', 'green', 'orange', 'red'];
const SIZES: TagSize[] = ['xs', 'sm', 'md', 'lg'];

const meta: Meta<typeof Tag> = {
  title: 'Atomes/Tag',
  component: Tag,
  args: { children: 'Habitation', tone: 'blue', size: 'sm', selected: false, disabled: false, showDot: true },
  argTypes: { tone: { control: 'select', options: TONES }, size: { control: 'inline-radio', options: SIZES } },
  parameters: {
    docs: {
      description: {
        component: figmaDoc({
          page: '💬 Atomes / Tag',
          set: '48:236',
          texte: "Élément interactif : filtre, sélection, suppression. Au repos : contour du ton. Sélectionné : aplat du ton et coche ; la croix (`onRemove`) n'existe qu'à l'état sélectionné. Si ça ne se clique pas : Badge ou Marker. Anciens tons de @giva/ui (`peach`, `dark`, `outline`) rapprochés de `orange` et `neutral`."
        })
      }
    }
  }
};
export default meta;
type Story = StoryObj<typeof Tag>;

export const Default: Story = {};

export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  render: () => {
    const [on, setOn] = useState<string[]>(['Habitation']);
    const toggle = (l: string) => setOn((x) => (x.includes(l) ? x.filter((y) => y !== l) : [...x, l]));
    return (
      <Page title="Tag" intro="Cinq tons, trois états, quatre tailles. Cliquez les filtres pour les sélectionner.">
        <EnCours page="💬 Atomes / Tag" set="48:236" />
        <Section title="Ton × état">
          <Grid rows={TONES.map((t) => [t, <><Tag tone={t}>Étiquette</Tag><Tag tone={t} selected onRemove={() => {}}>Étiquette</Tag><Tag tone={t} disabled>Étiquette</Tag></>])} />
        </Section>
        <Section title="Tailles">
          <Grid rows={SIZES.map((s) => [s, <><Tag size={s} tone="blue">Auto</Tag><Tag size={s} tone="blue" selected>Habitation</Tag></>])} />
        </Section>
        <Section title="Filtres (en contexte)">
          <div style={{ display: 'flex', gap: 8 }}>
            {['Habitation', 'Auto', 'Santé', 'Prévoyance'].map((l) => (
              <Tag key={l} tone="blue" size="md" selected={on.includes(l)} onClick={() => toggle(l)}>{l}</Tag>
            ))}
          </div>
        </Section>
      </Page>
    );
  }
};
