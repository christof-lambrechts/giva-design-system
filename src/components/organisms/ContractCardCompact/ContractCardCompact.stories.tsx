import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Page, Section } from '../../../stories/helpers';
import { Avatar } from '../../atoms/Avatar';
import { Illustration } from '../../atoms/Illustration';
import { InsurerIcon } from '../../atoms/InsurerIcon';
import { ContractCardCompact } from './ContractCardCompact';

const meta: Meta<typeof ContractCardCompact> = {
  title: 'Organismes/Contract card compact',
  component: ContractCardCompact,
  args: { title: 'Assurance habitation', subtitle: 'Habitation · n° 123 456', state: 'incomplete' },
  decorators: [(S) => <div style={{ width: 352 }}><S /></div>]
};
export default meta;
type Story = StoryObj<typeof ContractCardCompact>;

export const Default: Story = { args: { visual: <InsurerIcon type="axa" /> } };

const w = { width: 352 };
export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
  decorators: [(S) => <S />],
  render: () => (
    <Page title="Contract card compact" intro="Survolez une carte : fond gris léger et contour un ton plus foncé, sans ombre. Tabulation : anneau de focus.">
      <EnCours page="🧱 Organismes / Contract card compact" set="394:598" />
      <Section title="État × sélection">
        <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(2, 352px)' }}>
          <ContractCardCompact title="Assurance habitation" subtitle="Habitation · n° 123 456" visual={<InsurerIcon type="axa" />} />
          <ContractCardCompact title="Assurance habitation" subtitle="Habitation · n° 123 456" selected visual={<InsurerIcon type="axa" />} />
          <ContractCardCompact title="Assurance auto" subtitle="Auto · n° 987 654" state="complete" saving="≈ 120 €/an" visual={<InsurerIcon type="allianz" />} />
          <ContractCardCompact title="Assurance auto" subtitle="Auto · n° 987 654" state="complete" selected saving="≈ 120 €/an" visual={<InsurerIcon type="allianz" />} />
        </div>
      </Section>
      <Section title="Visuels, mobile, sans pied">
        <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(2, 352px)' }}>
          <ContractCardCompact title="Santé" subtitle="Assureur à préciser" visual={<Avatar size="sm" shape="rounded" tone="beige"><Illustration type="sante" /></Avatar>} />
          <ContractCardCompact size="mobile" title="Prévoyance" subtitle="MMA · n° 456 789" visual={<InsurerIcon type="mma" />} />
          <div style={w}><ContractCardCompact title="Sans pied" subtitle="Show footer = non" showFooter={false} visual={<InsurerIcon type="document" />} /></div>
        </div>
      </Section>
    </Page>
  )
};
