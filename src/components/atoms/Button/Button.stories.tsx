import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Grid, Page, Section, figmaDoc } from '../../../stories/helpers';
import { ICON_NAMES } from '../Icon';
import { Button, type ButtonSize, type ButtonType } from './Button';

const TYPES: ButtonType[] = ['primary', 'secondary', 'tertiary', 'black', 'white', 'ghost', 'success', 'danger'];
const SIZES: ButtonSize[] = ['xs', 'sm', 'md', 'lg'];

const meta: Meta<typeof Button> = {
  title: 'Atomes/Button',
  component: Button,
  args: { children: 'Continuer', type: 'primary', size: 'md', iconChip: false, disabled: false },
  argTypes: {
    type: { control: 'select', options: TYPES },
    size: { control: 'inline-radio', options: SIZES },
    leadingIcon: { control: 'select', options: [undefined, ...ICON_NAMES] },
    trailingIcon: { control: 'select', options: [undefined, ...ICON_NAMES] },
    iconChip: { control: 'boolean' }
  },
  parameters: {
    docs: {
      description: {
        component: figmaDoc({
          page: '🎯 Atomes / Button',
          set: '34:110',
          texte:
            "Action d'un écran. Primary pour l'action principale (une seule par écran), Secondary à côté, Tertiary pour une action discrète. Pour naviguer vers une page, employer un lien. Anciens noms de @giva/ui acceptés : `variant=\"brand…\"`, `size=\"brand…\"`, `width=\"full\"`."
        })
      }
    }
  }
};
export default meta;
type Story = StoryObj<typeof Button>;

export const Default: Story = {};

export const Types: Story = {
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Button" intro="Huit types, quatre tailles, la pastille d'icône. Survolez pour voir l'état Hover (150 ms).">
      <EnCours page="🎯 Atomes / Button" set="34:110" />
      <Section title="Types · Default et Disabled">
        <Grid rows={TYPES.map((t) => [t, <><Button type={t}>Libellé</Button><Button type={t} iconChip>Libellé</Button><Button type={t} disabled>Libellé</Button><Button type={t} iconChip disabled>Libellé</Button></>])} />
      </Section>
      <Section title="Tailles">
        <Grid rows={SIZES.map((s) => [s, <><Button size={s}>Libellé</Button><Button size={s} type="secondary" leadingIcon="plus">Ajouter</Button><Button size={s} iconChip>Continuer</Button><Button size={s} type="tertiary" trailingIcon="arrow-right">Voir le détail</Button></>])} />
      </Section>
      <Section title="Pleine largeur (mobile)">
        <div style={{ width: 358 }}><Button fullWidth iconChip size="lg">Compléter mes contrats</Button></div>
      </Section>
    </Page>
  )
};

export const EnContexte: Story = {
  name: 'En contexte',
  parameters: { layout: 'padded' },
  render: () => (
    <div style={{ background: 'var(--surface-raised)', borderRadius: 'var(--radius-surface)', display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 560, padding: 'var(--space-surface-pad)' }}>
      <h2 className="type-h4" style={{ color: 'var(--text-heading)', margin: 0 }}>Votre contrat habitation</h2>
      <p className="type-body-16-regular" style={{ color: 'var(--text-secondary)', margin: 0 }}>Déposez votre contrat ou répondez à quelques questions : Giva s'occupe du reste.</p>
      <div style={{ display: 'flex', gap: 12, justifyContent: 'flex-end' }}>
        <Button type="secondary">Plus tard</Button>
        <Button iconChip>Déposer mon contrat</Button>
      </div>
    </div>
  )
};
