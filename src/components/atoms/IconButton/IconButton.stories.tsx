import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Grid, Page, Section, figmaDoc } from '../../../stories/helpers';
import { ICON_NAMES } from '../Icon';
import { IconButton, type IconButtonSize, type IconButtonType } from './IconButton';

const TYPES: IconButtonType[] = ['primary', 'secondary', 'tertiary', 'ghost', 'success', 'danger'];
const SIZES: IconButtonSize[] = ['xs', 'sm', 'md', 'lg'];

const meta: Meta<typeof IconButton> = {
  title: 'Atomes/Icon button',
  component: IconButton,
  args: { icon: 'plus', label: 'Ajouter', type: 'primary', size: 'md' },
  argTypes: { icon: { control: 'select', options: ICON_NAMES }, type: { control: 'select', options: TYPES }, size: { control: 'inline-radio', options: SIZES } },
  parameters: {
    docs: {
      description: {
        component: figmaDoc({
          page: '🎯 Atomes / Icon button',
          set: '41:247',
          texte: 'Bouton carré à icône seule, même hauteur que le Button de même taille. `label` est obligatoire (lu par les lecteurs d\'écran). Remplace `Button size="brandIcon…"` de @giva/ui.'
        })
      }
    }
  }
};
export default meta;
type Story = StoryObj<typeof IconButton>;

export const Default: Story = {};

export const Types: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Icon button" intro="Six types, quatre tailles (Xs réservé au desktop dense).">
      <EnCours page="🎯 Atomes / Icon button" set="41:247" />
      <Section title="Types · Default et Disabled">
        <Grid rows={TYPES.map((t) => [t, <><IconButton type={t} icon="plus" label="Ajouter" /><IconButton type={t} icon="close" label="Fermer" /><IconButton type={t} icon="plus" label="Ajouter" disabled /></>])} />
      </Section>
      <Section title="Tailles">
        <Grid rows={SIZES.map((s) => [s, <><IconButton size={s} icon="arrow-left" label="Retour" type="secondary" /><IconButton size={s} icon="help-circle" label="Aide" type="ghost" /><IconButton size={s} icon="send" label="Envoyer" /></>])} />
      </Section>
    </Page>
  )
};
