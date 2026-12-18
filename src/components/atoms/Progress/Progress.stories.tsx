import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Grid, Page, Section, figmaDoc } from '../../../stories/helpers';
import { ProgressBar, ProgressDial, ProgressSegmented } from './Progress';

const meta: Meta<typeof ProgressBar> = {
  title: 'Atomes/Progress',
  component: ProgressBar,
  args: { value: 40, size: 'md', tone: 'primary', label: 'Dossier complété' },
  argTypes: { value: { control: { type: 'range', min: 0, max: 100, step: 10 } }, size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, tone: { control: 'inline-radio', options: ['primary', 'black', 'white'] } },
  parameters: { docs: { description: { component: figmaDoc({ page: '📊 Atomes / Progress bar', set: '82:51', texte: 'Trois jauges : `ProgressBar` (barre continue, 0 à 100), `ProgressSegmented` (un segment par contrat attendu, 3 à 5) et `ProgressDial` (demi-cercle à six points). Sans libellé ni valeur visibles : `label` dit aux lecteurs d\'écran ce qui est mesuré.' }) } } }
};
export default meta;
type Story = StoryObj<typeof ProgressBar>;

export const Default: Story = { decorators: [(S) => <div style={{ width: 240 }}><S /></div>] };

const sombre = { background: 'var(--surface-black)', borderRadius: 12, padding: 16 };
const S = ['sm', 'md', 'lg'] as const;

export const Bar: Story = {
  name: 'Bar',
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Progress / Bar" intro="Barre continue. Black reste neutre à côté d'une action bleue ; White se pose sur un fond sombre ou coloré.">
      <EnCours page="📊 Atomes / Progress bar" set="82:51" />
      <Section title="Tons × tailles (40 %)">
        <Grid rows={[
          ['primary', S.map((s) => <div key={s} style={{ width: 200 }}><ProgressBar value={40} size={s} label="Dossier complété" /></div>)],
          ['black', S.map((s) => <div key={s} style={{ width: 200 }}><ProgressBar value={40} size={s} tone="black" label="Dossier complété" /></div>)],
          ['white', <div key="w" style={{ ...sombre, display: 'flex', gap: 12 }}>{S.map((s) => <div key={s} style={{ width: 176 }}><ProgressBar value={40} size={s} tone="white" label="Dossier complété" /></div>)}</div>]
        ]} />
      </Section>
      <Section title="Valeurs">
        <Grid rows={[0, 10, 50, 100].map((v) => [`${v}`, <div key={v} style={{ width: 240 }}><ProgressBar value={v} label="Dossier complété" /></div>])} />
      </Section>
    </Page>
  )
};

export const Segmented: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Progress / Segmented" intro="Un segment par contrat attendu ; chaque contrat renseigné allume un segment.">
      <EnCours page="📊 Atomes / Progress segmented" set="282:111" />
      <Section title="Tons × tailles (2 sur 5)">
        <Grid rows={[
          ['primary', S.map((s) => <div key={s} style={{ width: 200 }}><ProgressSegmented filled={2} size={s} label="Contrats renseignés" /></div>)],
          ['black', S.map((s) => <div key={s} style={{ width: 200 }}><ProgressSegmented filled={2} size={s} tone="black" label="Contrats renseignés" /></div>)],
          ['white', <div key="w" style={{ ...sombre, display: 'flex', gap: 12 }}>{S.map((s) => <div key={s} style={{ width: 176 }}><ProgressSegmented filled={2} size={s} tone="white" label="Contrats renseignés" /></div>)}</div>]
        ]} />
      </Section>
      <Section title="Nombre de segments">
        <Grid rows={([3, 4, 5] as const).map((n) => [`${n}`, <div key={n} style={{ width: 320 }}><ProgressSegmented filled={n - 1} segments={n} label="Contrats renseignés" /></div>])} />
      </Section>
    </Page>
  )
};

export const Dial: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Progress / Dial" intro="Demi-cercle à six points, un par contrat. À six, la jauge passe aux couleurs « complet ».">
      <EnCours page="📊 Atomes / Progress / Dial" set="16445:221" />
      <Section title="Contrats renseignés (Sm)">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}>
          {[0, 1, 2, 3, 4, 5, 6].map((f) => <ProgressDial key={f} filled={f} size="sm" label={`${f} contrats renseignés sur 6`} />)}
        </div>
      </Section>
      <Section title="Tailles × épaisseur (2 sur 6)">
        <Grid rows={(['regular', 'bold'] as const).map((w) => [w, S.map((s) => <ProgressDial key={s} filled={2} size={s} weight={w} label="2 contrats renseignés sur 6" />)])} />
      </Section>
    </Page>
  )
};
