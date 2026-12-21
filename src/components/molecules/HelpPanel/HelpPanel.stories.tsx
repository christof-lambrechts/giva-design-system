import type { Meta, StoryObj } from '@storybook/react-vite';

import { Button } from '../../atoms/Button';
import { EnCours, Page, Section } from '../../../stories/helpers';
import { HelpPanel } from './HelpPanel';

const meta: Meta<typeof HelpPanel> = { title: 'Molecules/Help panel', component: HelpPanel, parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj<typeof HelpPanel>;

const texte = 'Il figure sur votre avis d’échéance ou sur vos conditions particulières, en haut de la première page.';
export const Etats: Story = {
  name: 'États',
  render: () => (
    <Page title="Help panel" intro="L'aide d'une question. Sur ordinateur, un encart de 240 dans la colonne d'aide, ouvert au clic. Sur mobile, une feuille qui monte du bas.">
      <EnCours page="💬 Molécules / Help panel" set="17043:349" />
      <Section title="Desktop : simple, avec fermeture, avec actions">
        <div style={{ alignItems: 'flex-start', display: 'flex', gap: 24 }}>
          <HelpPanel title="Où trouver cette information ?">{texte}</HelpPanel>
          <HelpPanel title="Comment l’estimer ?" onClose={() => {}}>{texte}</HelpPanel>
          <HelpPanel title="Où trouver cette information ?" onClose={() => {}} actions={<><Button type="secondary" size="sm" fullWidth>Voir un exemple</Button><Button type="tertiary" size="sm">Être rappelé</Button></>}>{texte}</HelpPanel>
        </div>
      </Section>
      <Section title="Mobile : feuille avec poignée">
        <div style={{ width: 390 }}><HelpPanel size="mobile" title="Où trouver cette information ?" onClose={() => {}} actions={<Button type="secondary" size="md" fullWidth>Voir un exemple</Button>}>{texte}</HelpPanel></div>
      </Section>
    </Page>
  )
};
