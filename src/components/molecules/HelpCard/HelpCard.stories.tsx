import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Page, Section } from '../../../stories/helpers';
import { HelpCard } from './HelpCard';

const meta: Meta<typeof HelpCard> = {
  title: 'Molecules/Help card',
  component: HelpCard,
  decorators: [(S) => <div style={{ width: 400 }}><S /></div>]
};
export default meta;
type Story = StoryObj<typeof HelpCard>;

export const Default: Story = {};

export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  decorators: [(S) => <S />],
  render: () => (
    <Page title="Help card" intro="Carte d'aide : chaque raccourci est un bouton, la pastille ouvre le contact quand une action lui est donnée.">
      <EnCours page="💬 Molécules / Help card" set="16452:176" />
      <Section title="Lg, Md, Sm">
        <div style={{ alignItems: 'flex-start', display: 'flex', flexWrap: 'wrap', gap: 24 }}>
          <div style={{ width: 400 }}><HelpCard onContact={() => undefined} /></div>
          <div style={{ width: 353 }}><HelpCard size="md" /></div>
          <div style={{ width: 320 }}><HelpCard size="sm" /></div>
        </div>
      </Section>
      <Section title="Sans photo, sans description">
        <div style={{ width: 353 }}><HelpCard size="md" image={null} description="" /></div>
      </Section>
    </Page>
  )
};
