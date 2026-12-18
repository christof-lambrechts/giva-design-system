import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Grid, Page, Section, figmaDoc } from '../../../stories/helpers';
import { Button } from '../Button';
import { Input, Select } from './Input';

const meta: Meta<typeof Input> = {
  title: 'Atomes/Input',
  component: Input,
  args: { label: 'Adresse e-mail', placeholder: 'prenom.nom@exemple.fr', size: 'md', help: '', invalid: false, disabled: false },
  argTypes: { size: { control: 'inline-radio', options: ['sm', 'md', 'lg'] }, type: { control: 'inline-radio', options: ['text', 'date', 'email', 'tel'] } },
  parameters: {
    docs: {
      description: {
        component: figmaDoc({
          page: '✏️ Atomes / Input',
          set: '56:402',
          texte:
            "Champ de saisie : libellé au-dessus, boîte, aide ou message d'erreur dessous. Type Text, Date (icône calendrier, saisie jj/mm/aaaa) ; Type Select : composant `Select`. La boîte a exactement la hauteur du Button de même taille. Le libellé est toujours fourni (`showLabel={false}` le masque à l'écran)."
        })
      }
    }
  }
};
export default meta;
type Story = StoryObj<typeof Input>;

export const Default: Story = {};

export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  render: () => (
    <Page title="Input" intro="Survolez et cliquez dans un champ pour voir le survol et le focus (contour 2 en border/focus).">
      <EnCours page="✏️ Atomes / Input" set="56:402" />
      <Section title="États">
        <div style={{ display: 'grid', gap: 24, gridTemplateColumns: 'repeat(3, 300px)' }}>
          <Input label="Libellé du champ" placeholder="Votre adresse e-mail" leadingIcon="search" />
          <Input label="Libellé du champ" defaultValue="claire.martin@exemple.fr" help="Nous vous écrivons à cette adresse." />
          <Input label="Libellé du champ" defaultValue="claire.martin@" invalid errorMessage="Ce champ est obligatoire." />
          <Input label="Libellé du champ" placeholder="Votre adresse e-mail" disabled />
          <Input label="Date de naissance" type="date" help="jj/mm/aaaa" />
          <Select label="Forme juridique" placeholder="Choisir"><option>SASU</option><option>SARL</option><option>EI</option></Select>
        </div>
      </Section>
      <Section title="Tailles, alignées sur le Button">
        <Grid rows={(['sm', 'md', 'lg'] as const).map((s) => [s, <div key={s} style={{ alignItems: 'flex-end', display: 'flex', gap: 12 }}><Input size={s} label="Recherche" showLabel={false} placeholder="Chercher un contrat" leadingIcon="search" /><Button size={s}>Rechercher</Button></div>])} />
      </Section>
    </Page>
  )
};
