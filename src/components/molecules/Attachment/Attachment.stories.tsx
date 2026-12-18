import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { EnCours, Page, Section } from '../../../stories/helpers';
import { AddressChip } from '../AddressChip';
import { ThreadNotice } from '../ThreadNotice';
import { Attachment } from './Attachment';

const meta: Meta = { title: 'Molecules/Attachment, Address chip, Thread notice' };
export default meta;
type Story = StoryObj;

const Destinataires = () => {
  const [a, setA] = useState(['claire.martin@exemple.fr', 'marc.martin@exemple.fr']);
  return (
    <div style={{ display: 'flex', flexWrap: 'wrap', gap: 4 }}>
      {a.map((x) => <AddressChip key={x} address={x} onRemove={() => setA(a.filter((y) => y !== x))} />)}
      <AddressChip address="claire.martin@exemple" invalid />
    </div>
  );
};

export const Etats: Story = {
  name: 'États',
  parameters: { layout: 'padded' },
    render: () => (
    <Page title="Fil de communication" intro="Pièce jointe, adresse en pastille, repère de fil.">
      <EnCours page="💬 Molécules / Attachment, Recipient field, Thread notice" set="17531:384, 17615:1919, 17531:386" />
      <Section title="Attachment" hint="Download : toute la pastille télécharge. Remove : seule la croix agit (brouillon de mail).">
        <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8 }}>
          <Attachment fileName="devis-habitation.pdf" fileSize="248 Ko" href="#" />
          <Attachment fileName="attestation.pdf" href="#" />
          <Attachment action="remove" fileName="devis-habitation.pdf" fileSize="248 Ko" />
        </div>
      </Section>
      <Section title="Address chip" hint="La croix retire l'adresse.">
        <Destinataires />
      </Section>
      <Section title="Thread notice">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <ThreadNotice>Les mails sont copiés depuis le 1er décembre 2026. Les plus anciens restent dans Outlook.</ThreadNotice>
          <ThreadNotice icon="mail">Aucun échange pour le moment.</ThreadNotice>
        </div>
      </Section>
    </Page>
  )
};
