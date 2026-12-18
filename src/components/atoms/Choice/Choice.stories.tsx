import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Grid, Page, Section, figmaDoc } from '../../../stories/helpers';
import { Choice } from './Choice';

const meta: Meta<typeof Choice> = {
  title: 'Atomes/Choice',
  component: Choice,
  args: { children: "J'accepte que Giva analyse mes contrats", type: 'checkbox', size: 'md' },
  argTypes: { type: { control: 'inline-radio', options: ['checkbox', 'radio', 'check'] }, size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] } },
  parameters: {
    docs: {
      description: {
        component: figmaDoc({
          page: '✏️ Atomes / Choice',
          set: '82:26',
          texte: 'Case à cocher (checkbox), bouton radio (radio) ou coche ronde (check). Un vrai input natif sous le dessin : clavier, formulaires et lecteurs d\'écran fonctionnent. Les radios d\'un même groupe partagent un `name`.'
        })
      }
    }
  }
};
export default meta;
type Story = StoryObj<typeof Choice>;

export const Default: Story = {};

export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Choice" intro="Trois formes, trois tailles, trois états.">
      <EnCours page="✏️ Atomes / Choice" set="82:26" />
      <Section title="Forme × état">
        <Grid rows={(['checkbox', 'radio', 'check'] as const).map((t) => [t, <><Choice type={t} name={`d-${t}`} aria-label="Défaut" /><Choice type={t} name={`s-${t}`} defaultChecked aria-label="Sélectionné" /><Choice type={t} disabled aria-label="Désactivé" /><Choice type={t} disabled defaultChecked aria-label="Désactivé sélectionné" /></>])} />
      </Section>
      <Section title="Tailles avec libellé">
        <Grid rows={(['sm', 'md', 'lg'] as const).map((s) => [s, <><Choice size={s} defaultChecked>Habitation</Choice><Choice size={s} type="radio" name={`r-${s}`} defaultChecked>Conjoint</Choice><Choice size={s} type="radio" name={`r-${s}`}>Enfant</Choice></>])} />
      </Section>
    </Page>
  )
};
