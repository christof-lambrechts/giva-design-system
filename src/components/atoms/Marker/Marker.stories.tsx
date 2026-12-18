import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Grid, Page, Section, figmaDoc } from '../../../stories/helpers';
import { Marker, type MarkerSize, type MarkerTone } from './Marker';

const TONES: MarkerTone[] = ['blue', 'neutral', 'orange', 'red'];
const SIZES: MarkerSize[] = ['xxs', 'xs', 'sm', 'md', 'lg'];

const meta: Meta<typeof Marker> = {
  title: 'Atomes/Marker',
  component: Marker,
  args: { children: 'Question 3 sur 9', tone: 'blue', size: 'sm', content: 'label', showDot: true },
  argTypes: { tone: { control: 'select', options: TONES }, size: { control: 'inline-radio', options: SIZES }, content: { control: 'inline-radio', options: ['label', 'icon'] } },
  parameters: {
    docs: {
      description: {
        component: figmaDoc({
          page: '💬 Atomes / Marker',
          set: '17000:453',
          texte: 'Repère de contexte non cliquable, toujours doux, en pilule. En `content="icon"`, rond avec une icône (astérisque par défaut) : il remplace l\'astérisque d\'obligation à côté d\'un libellé de champ ; `label` (« Obligatoire ») est alors obligatoire.'
        })
      }
    }
  }
};
export default meta;
type Story = StoryObj<typeof Marker>;

export const Default: Story = {};

export const Tons: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Marker" intro="Quatre tons, cinq tailles, libellé ou icône.">
      <EnCours page="💬 Atomes / Marker" set="17000:453" />
      <Section title="Tons">
        <Grid rows={TONES.map((t) => [t, <><Marker tone={t}>Pré-rempli, à vérifier</Marker><Marker tone={t} showDot={false}>Question 3 sur 9</Marker><Marker tone={t} content="icon" label="Obligatoire" /></>])} />
      </Section>
      <Section title="Tailles">
        <Grid rows={SIZES.map((s) => [s, <><Marker size={s}>Obligatoire</Marker><Marker size={s} content="icon" label="Obligatoire" /></>])} />
      </Section>
    </Page>
  )
};
