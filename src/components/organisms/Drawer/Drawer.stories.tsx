import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Page, Section } from '../../../stories/helpers';
import { Button } from '../../atoms/Button';
import { InsurerIcon } from '../../atoms/InsurerIcon';
import { DetailList } from '../../molecules/DetailList';
import { ContractCardCompact } from '../ContractCardCompact';
import { Drawer, DrawerSection } from './Drawer';

const INFOS = [{ label: 'Lien avec vous', value: 'Conjointe' }, { label: 'Date de naissance', value: '12 mars 1988' }, { label: 'E-mail', value: 'claire.lefevre@email.fr' }];
const corps = (
  <>
    <DrawerSection title="Informations"><DetailList layout="inline" divided items={INFOS} /></DrawerSection>
    <DrawerSection title="Contrats rattachés · 1"><ContractCardCompact title="Complémentaire santé" subtitle="Santé · MMA" state="complete" saving="≈ 120 €/an" visual={<InsurerIcon type="mma" />} /></DrawerSection>
  </>
);
const pied = <><Button type="secondary">Retirer du foyer</Button><Button>Modifier la fiche</Button></>;

const meta: Meta<typeof Drawer> = { title: 'Organismes/Drawer', component: Drawer, parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj<typeof Drawer>;

const Ouvrir = ({ mobile = false }: { mobile?: boolean }) => {
  const [open, setOpen] = useState(false);
  return (
    <div style={{ background: 'var(--surface-app)', borderRadius: 16, height: 620, overflow: 'hidden', position: 'relative', width: mobile ? 390 : 760 }}>
      <div style={{ padding: 24 }}><Button onClick={() => setOpen(true)}>Ouvrir le panneau</Button></div>
      {open && <Drawer contained size={mobile ? 'mobile' : 'desktop'} title="Claire Lefèvre" description="Conjointe" onClose={() => setOpen(false)} footer={pied}>{corps}</Drawer>}
    </div>
  );
};

export const Default: Story = { render: () => <Ouvrir /> };

export const Etats: Story = {
  name: 'États',
  render: () => (
    <Page title="Drawer" intro="Panneau de détail. Overlay : sur un voile, Échap ou clic sur le voile pour fermer. Inline : posé en colonne dans la page.">
      <EnCours page="🧩 Organismes / Drawer" set="17335:251" />
      <Section title="Overlay desktop et mobile" hint="Cliquez sur « Ouvrir le panneau »."><div style={{ display: 'flex', flexWrap: 'wrap', gap: 24 }}><Ouvrir /><Ouvrir mobile /></div></Section>
      <Section title="Inline"><div style={{ background: 'var(--surface-app)', borderRadius: 16, height: 620, padding: 16, width: 512 }}><Drawer placement="inline" title="Claire Lefèvre" description="Conjointe" onClose={() => undefined} footer={pied}>{corps}</Drawer></div></Section>
    </Page>
  )
};
