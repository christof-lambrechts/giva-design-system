import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Avatar } from '../../atoms/Avatar';
import { Badge } from '../../atoms/Badge';
import { Button } from '../../atoms/Button';
import { EmptyIllustration, type EmptyIllustrationType } from '../../atoms/EmptyIllustration';
import { Tag } from '../../atoms/Tag';
import { TooltipPanel } from '../../organisms/TooltipPanel';
import { EnCours, Page, Section, row } from '../../../stories/helpers';
import { AddRow } from '../AddRow';
import { ButtonGroup } from '../ButtonGroup';
import { ListRow } from '../ListRow';
import { OptionGroup } from '../OptionGroup';
import { ProgressLabelled } from '../ProgressLabelled';
import { Tab } from '../Tab';
import { Toast } from '../Toast';
import { Card } from './Card';

const meta: Meta<typeof Card> = { title: 'Molecules/Card', component: Card, parameters: { layout: 'padded' } };
export default meta;
type Story = StoryObj<typeof Card>;

const pied = (s: 'sm' | 'md' | 'lg') => <><Button type="secondary" size={s}>Voir le détail</Button><Button size={s}>Compléter</Button></>;
const VIDES: EmptyIllustrationType[] = ['fil', 'documents', 'taches', 'notifications', 'recherche', 'agenda'];
const Liste = ({ background }: { background: 'neutral' | 'grey' | 'white' | 'gradient' }) => {
  const [sel, setSel] = useState(['b']);
  const fond = { neutral: 'var(--surface-raised)', grey: 'var(--surface-subtle)', white: 'var(--surface-raised)', gradient: 'var(--gradient-jaune)' }[background];
  return (
    <div style={{ background: fond, borderRadius: 16, maxWidth: 520, overflow: 'hidden', padding: background === 'gradient' ? 12 : 0 }}>
      <ListRow background={background} title="Contrat auto · Claire Martin" subtitle="Souscrit le 12 mars 2026" visual={<Avatar size="md" type="initials" initials="CM" />} status={<Badge size="md" status="success" appearance="soft" showDot={false}>Actif</Badge>} onClick={() => {}} />
      {(['a', 'b'] as const).map((k) => <ListRow key={k} usage="selection" background={background} title={k === 'a' ? 'Habitation · Montpellier' : 'Santé · complémentaire'} subtitle="Échéance le 1er avril" visual={<Avatar size="md" type="initials" initials={k === 'a' ? 'HM' : 'SC'} />} selected={sel.includes(k)} onSelectedChange={(v) => setSel(v ? [...sel, k] : sel.filter((x) => x !== k))} />)}
    </div>
  );
};
const Onglets = ({ variant, surface }: { variant: 'underline' | 'filled' | 'ghost'; surface?: 'page' | 'tinted' }) => {
  const [a, setA] = useState('souscriptions');
  return (
    <div style={{ background: surface === 'tinted' ? 'var(--surface-app)' : 'var(--surface-raised)', borderRadius: 12, display: 'flex', flexDirection: variant === 'underline' ? 'row' : 'column', gap: 4, maxWidth: variant === 'underline' ? undefined : 260, padding: 8 }}>
      {[['souscriptions', 'Souscriptions', 'contract-01', 3], ['sinistres', 'Sinistres', 'shield', 0], ['documents', 'Documents', 'document', 0]].map(([id, l, ic, n]) => (
        <Tab key={id as string} variant={variant} surface={surface} label={l as string} icon={ic as 'document'} counter={(n as number) || undefined} active={a === id} onClick={() => setA(id as string)} />
      ))}
      <Tab variant={variant} surface={surface} label="Archives" icon="file" disabled />
    </div>
  );
};
const Choix = ({ direction }: { direction?: 'horizontal' | 'vertical' }) => { const [v, setV] = useState('perso'); return <div style={{ maxWidth: 480 }}><OptionGroup direction={direction} label="Que souhaitez-vous ajouter ?" value={v} onValueChange={setV} options={[{ value: 'perso', label: 'Un contrat personnel' }, { value: 'pro', label: 'Un contrat professionnel', description: 'Pour votre entreprise ou votre activité.' }]} /></div>; };

export const Etats: Story = {
  name: 'États',
  render: () => (
    <Page title="Card, List row, Tab, Button group, Toast, Tooltip panel, Option group, Progress labelled, Add row, Empty illustration" intro="Les pièces de base du lot E, utilisées dans la plupart des écrans.">
      <EnCours page="🧱 Molécules / Card" set="88:173" />
      <Section title="Card : les cinq styles (Md)">
        <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fill, minmax(320px, 1fr))', background: 'var(--surface-app)', padding: 16, borderRadius: 16 }}>
          {(['accent', 'neutral', 'outline', 'plain'] as const).map((v) => <Card key={v} variant={v} icon="info" title="Contrat multirisque" tag={<Tag size="md" tone="blue">Habitation</Tag>} footer={pied('md')}>Garantie habitation et responsabilité civile, échéance le 1er avril.</Card>)}
          <Card variant="add" addLabel="Ajouter une entreprise" addDescription="Aucune entreprise pour l’instant." onAdd={() => {}} />
        </div>
      </Section>
      <Section title="Card : Sm, Md, Lg"><div style={{ ...row, alignItems: 'flex-start' }}>{(['sm', 'md', 'lg'] as const).map((s) => <Card key={s} size={s} variant="outline" icon="info" title="Contrat multirisque" footer={pied(s)} style={{ width: { sm: 320, md: 380, lg: 440 }[s] }}>Garantie habitation et responsabilité civile.</Card>)}</div></Section>
      <Section title="List row : usage status et selection, sur les quatre fonds" hint="Au survol, le fond change selon le fond de la liste. Sur un dégradé, la ligne reste blanche et prend une ombre.">
        <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fill, minmax(420px, 1fr))' }}>{(['neutral', 'grey', 'white', 'gradient'] as const).map((b) => <Liste key={b} background={b} />)}</div>
      </Section>
      <Section title="List row : tailles et navigation">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16, maxWidth: 520 }}>
          {(['sm', 'md', 'lg'] as const).map((s) => <ListRow key={s} size={s} title="Contrat auto · Claire Martin" subtitle="Souscrit le 12 mars 2026" visual={<Avatar size={({ sm: 'xs', md: 'md', lg: 'xl' } as const)[s]} type="initials" initials="CM" />} status={<Badge size={s} status="success" appearance="soft" showDot={false}>Actif</Badge>} onClick={() => {}} />)}
          <div style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
            <ListRow usage="navigation" active title="Mes contrats" subtitle="6 contrats" visual={<Avatar size="md" type="icon" icon="contract-01" shape="rounded" />} status={<Badge size="xs" status="neutral" appearance="soft" showDot={false}>4</Badge>} onClick={() => {}} />
            <ListRow usage="navigation" title="Ma situation" subtitle="Foyer et biens" visual={<Avatar size="md" type="icon" icon="multi-user" shape="rounded" />} onClick={() => {}} />
          </div>
        </div>
      </Section>
      <Section title="Tab : underline, filled (page et teinté), ghost (teinté)">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Onglets variant="underline" />
          <div style={{ ...row, alignItems: 'flex-start', gap: 24 }}><Onglets variant="filled" /><Onglets variant="filled" surface="tinted" /><Onglets variant="ghost" surface="tinted" /></div>
          <div style={row}>{(['sm', 'md', 'lg'] as const).map((s) => <Tab key={s} size={s} variant="filled" label="Souscriptions" icon="home-02" activeIcon="duotone/home-02" counter={3} active />)}</div>
        </div>
      </Section>
      <Section title="Button group : horizontal Md et Sm, avec « Plus d’options », vertical">
        <div style={{ ...row, alignItems: 'flex-start', gap: 24 }}>
          <ButtonGroup label="Actions sur le dossier" items={[{ id: 's', label: 'Signaler', icon: 'flag' }, { id: 'a', label: 'Assigner à Karim' }, { id: 'r', label: 'Archiver' }]} onMore={() => {}} />
          <ButtonGroup size="sm" label="Affichage" items={[{ id: 'g', label: 'Grille', icon: 'grid-view', iconOnly: true }, { id: 'l', label: 'Liste', icon: 'list-view', iconOnly: true }, { id: 'f', label: 'Filtrer', icon: 'filter' }]} />
          <ButtonGroup orientation="vertical" label="Actions" items={[{ id: 's', label: 'Signaler', icon: 'flag' }, { id: 'd', label: 'Télécharger', icon: 'download' }, { id: 'x', label: 'Supprimer', icon: 'trash', disabled: true }]} />
        </div>
      </Section>
      <Section title="Toast : info, success, error, loading">
        <div style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
          <Toast tone="success" title="Vos réponses sont enregistrées" message="Vous pouvez reprendre votre saisie à tout moment." onUndo={() => {}} onClose={() => {}} />
          <Toast tone="info" title="Un document a été ajouté" message="Attestation habitation, 212 Ko." action={{ label: 'Voir le document', onClick: () => {} }} onClose={() => {}} />
          <Toast tone="error" title="L’envoi a échoué" message="Vérifiez votre connexion puis réessayez." action={{ label: 'Réessayer', onClick: () => {} }} onClose={() => {}} />
          <Toast tone="loading" title="Analyse de votre contrat en cours" />
          <Toast size="sm" tone="success" title="Contrat ajouté" onClose={() => {}} />
        </div>
      </Section>
      <Section title="Tooltip panel : Sm, Md, Lg, flèche en haut ou en bas">
        <div style={{ ...row, alignItems: 'flex-start', gap: 24, background: 'var(--surface-app)', padding: 24, borderRadius: 16 }}>
          <TooltipPanel size="sm" title="Franchise" onClose={() => {}}>Somme qui reste à votre charge après un sinistre.</TooltipPanel>
          <TooltipPanel title="Couverture moyenne" onClose={() => {}} tags={<><Tag size="sm" tone="neutral">Habitation</Tag><Tag size="sm" tone="neutral">Responsabilité civile</Tag></>} footer={<Button type="tertiary" size="sm">En savoir plus</Button>}>La couverture prend en charge l’essentiel des dommages courants, avec une franchise standard.</TooltipPanel>
          <TooltipPanel size="lg" direction="bottom" title="Valeur à neuf">Vos biens sont remboursés au prix d’un objet neuf équivalent, sans tenir compte de l’usure.</TooltipPanel>
        </div>
      </Section>
      <Section title="Option group : vertical et horizontal"><div style={{ ...row, alignItems: 'flex-start', gap: 32 }}><Choix /><Choix direction="horizontal" /></div></Section>
      <Section title="Progress labelled : tailles et tons">
        <div style={{ ...row, alignItems: 'flex-start', gap: 24 }}>
          {(['sm', 'md', 'lg'] as const).map((s) => <div key={s} style={{ width: 280 }}><ProgressLabelled size={s} label="Avancement du dossier" value={60} /></div>)}
          <div style={{ width: 280 }}><ProgressLabelled tone="black" label="Contrats complétés" value={33} valueLabel="2 sur 6" /></div>
          <div style={{ width: 280, background: 'var(--surface-inverse)', padding: 16, borderRadius: 12 }}><ProgressLabelled tone="white" label="Avancement" value={80} /></div>
        </div>
      </Section>
      <Section title="Add row : solid et dashed, Sm à Lg, désactivé">
        <div style={{ display: 'grid', gap: 12, gridTemplateColumns: 'repeat(auto-fill, minmax(340px, 1fr))' }}>
          {(['sm', 'md', 'lg'] as const).map((s) => <AddRow key={s} size={s} label="Ajouter un espace professionnel" description="Vos contrats d’entreprise, séparés des vôtres." onClick={() => {}} />)}
          {(['sm', 'md', 'lg'] as const).map((s) => <AddRow key={'d' + s} size={s} variant="dashed" label="Ajouter un contrat" onClick={() => {}} />)}
          <AddRow variant="dashed" label="Ajouter un contrat" description="Six contrats au plus." disabled />
        </div>
      </Section>
      <Section title="Empty illustration : les six types">
        <div style={row}>{VIDES.map((t) => <div key={t} style={{ alignItems: 'center', display: 'flex', flexDirection: 'column', gap: 4 }}><EmptyIllustration type={t} /><span className="type-body-12-regular text-text-secondary">{t}</span></div>)}</div>
      </Section>
    </Page>
  )
};

/** Un tableau de bord d'espace client, pour voir les pièces ensemble. */
export const EnContexte: Story = {
  name: 'En contexte',
  render: () => {
    const [onglet, setOnglet] = useState('contrats');
    const [toast, setToast] = useState(true);
    return (
      <div style={{ background: 'var(--surface-app)', borderRadius: 16, display: 'grid', gap: 16, gridTemplateColumns: '1fr 320px', padding: '16px 16px 112px', position: 'relative' }}>
        <div style={{ background: 'var(--surface-raised)', borderRadius: 24, display: 'flex', flexDirection: 'column', gap: 16, padding: 24 }}>
          <div role="tablist" aria-label="Mon dossier" style={{ borderBottom: '1px solid var(--border-subtle)', display: 'flex' }}>
            {[['contrats', 'Mes contrats'], ['documents', 'Documents'], ['messages', 'Messages']].map(([id, l]) => <Tab key={id} role="tab" aria-selected={onglet === id} label={l} active={onglet === id} onClick={() => setOnglet(id)} />)}
          </div>
          {onglet === 'contrats' ? (
            <>
              <ListRow title="Assurance tous risques" subtitle="Auto · Peugeot 208" visual={<Avatar size="md" type="icon" icon="contract-01" shape="rounded" />} status={<Badge size="md" status="warning" appearance="soft" showDot={false}>À compléter</Badge>} onClick={() => {}} />
              <ListRow title="Habitation" subtitle="Résidence principale" visual={<Avatar size="md" type="icon" icon="home-02" shape="rounded" />} status={<Badge size="md" status="success" appearance="soft" showDot={false}>Complété</Badge>} onClick={() => {}} />
              <AddRow variant="dashed" label="Ajouter un contrat" description="Déposez-le ou répondez aux questions." onClick={() => setToast(true)} />
            </>
          ) : (
            <div style={{ alignItems: 'center', display: 'flex', flexDirection: 'column', gap: 12, padding: 40, textAlign: 'center' }}>
              <EmptyIllustration type={onglet === 'documents' ? 'documents' : 'fil'} size={80} />
              <span className="type-body-16-semibold text-text-heading">{onglet === 'documents' ? 'Aucun document pour l’instant' : 'Aucun message'}</span>
              <span className="type-body-14-regular text-text-secondary">Ils apparaîtront ici dès qu’ils seront ajoutés.</span>
            </div>
          )}
        </div>
        <div style={{ display: 'flex', flexDirection: 'column', gap: 16 }}>
          <Card variant="neutral" title="Votre dossier" size="sm"><ProgressLabelled label="Avancement" value={40} size="sm" /></Card>
          <Card variant="accent" icon="help-circle" title="Besoin d’aide ?" size="sm" footer={<Button size="sm" type="secondary">Être rappelé</Button>}>Un conseiller Giva vous répond du lundi au vendredi.</Card>
        </div>
        {toast && <div style={{ bottom: 16, left: '50%', position: 'absolute', transform: 'translateX(-50%)' }}><Toast tone="success" title="Contrat ajouté" message="Giva l’analyse, vous serez prévenu." onClose={() => setToast(false)} /></div>}
      </div>
    );
  }
};
