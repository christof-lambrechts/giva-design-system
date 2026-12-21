import { useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { Avatar } from '../../atoms/Avatar';
import { Badge } from '../../atoms/Badge';
import { Button } from '../../atoms/Button';
import { IconButton } from '../../atoms/IconButton';
import { Illustration } from '../../atoms/Illustration';
import { InsurerIcon, type InsurerIconType } from '../../atoms/InsurerIcon';
import { ProgressSegmented } from '../../atoms/Progress';
import { SpaceSwitcher } from '../../molecules/SpaceSwitcher';
import { ContractCardCompact } from '../../organisms/ContractCardCompact';
import { SideMenu, type SideMenuItem } from '../../organisms/SideMenu';
import { SaisieContrat } from '../../../prototypes/SaisieContrat';
import { AppLayout, AppSurface } from './AppLayout';

const MENU: SideMenuItem[] = [
  { id: 'accueil', label: 'Accueil', icon: 'home-02', activeIcon: 'duotone/home-02' },
  { id: 'situation', label: 'Ma situation', icon: 'multi-user', activeIcon: 'duotone/multi-user' },
  { id: 'contrats', label: 'Mes contrats', icon: 'contract-01', activeIcon: 'duotone/contract-01', counter: 4 },
  { id: 'proposition', label: 'Ma proposition', icon: 'new-releases', activeIcon: 'duotone/new-releases' }
];
const CONTRATS: Array<{ id: string; title: string; subtitle: string; insurer: InsurerIconType; done?: boolean; saving?: string }> = [
  { id: 'hab', title: 'Assurance habitation', subtitle: 'AXA · n° 123 456', insurer: 'axa' },
  { id: 'auto', title: 'Assurance auto', subtitle: 'Allianz · n° 987 654', insurer: 'allianz', done: true, saving: '≈ 120 €/an' },
  { id: 'sante', title: 'Complémentaire santé', subtitle: 'MMA · n° 456 789', insurer: 'mma' },
  { id: 'prev', title: 'Prévoyance', subtitle: 'Swiss Life · n° 321 654', insurer: 'swiss-life', done: true, saving: '≈ 85 €/an' },
  { id: 'emp', title: 'Assurance emprunteur', subtitle: 'Assureur à préciser', insurer: 'document' },
  { id: 'jur', title: 'Protection juridique', subtitle: 'Assureur à préciser', insurer: 'document' }
];

const meta: Meta<typeof AppLayout> = {
  title: 'Gabarits/App layout',
  component: AppLayout,
  parameters: {
    layout: 'fullscreen',
    docs: { description: { component: "Gabarit de l'espace client en style Light : fond teinté, menu posé dessus, blocs blancs, gouttière de 16. **Menu rétractable** : le chevron du pied le réduit en rail. **Détail en 3e colonne** : cliquer sur un contrat ouvre son détail à droite (480) et réduit le menu, sans voile ; fermer le détail redéplie le menu.\n\n**Figma** : pas de gabarit desktop dans le DS (seul « Mobile screen » existe) ; structure reprise des écrans Light des parcours. **En cours**." } }
  }
};
export default meta;
type Story = StoryObj;

export const MesContrats: Story = {
  name: 'Mes contrats (menu rétractable, détail en 3e colonne)',
  render: () => {
    const [page, setPage] = useState('contrats');
    const [open, setOpen] = useState<string | null>(null);
    const [collapsed, setCollapsed] = useState(false);
    const [saisie, setSaisie] = useState(false);
    const c = CONTRATS.find((x) => x.id === open);
    const select = (id: string | null) => { setOpen(id); setCollapsed(id !== null); };
    if (saisie) return <SaisieContrat onExit={() => setSaisie(false)} />;
    return (
      <AppLayout
        style={{ height: '100vh', minHeight: 720 }}
        menu={<SideMenu items={MENU} activeId={page} onSelect={setPage} collapsed={collapsed} onCollapsedChange={setCollapsed} header={(k) => <SpaceSwitcher name="Claire" compact={k} />} />}
        asideWidth={c ? 480 : 360}
        aside={
          c ? (
            <AppSurface fill>
              <div style={{ alignItems: 'flex-start', display: 'flex', gap: 16, justifyContent: 'space-between' }}>
                <div style={{ alignItems: 'center', display: 'flex', gap: 12 }}>
                  <InsurerIcon type={c.insurer} size={48} />
                  <div>
                    <h2 className="type-h5" style={{ color: 'var(--text-heading)', margin: 0 }}>{c.title}</h2>
                    <p className="type-body-14-regular" style={{ color: 'var(--text-secondary)', margin: 0 }}>{c.subtitle}</p>
                  </div>
                </div>
                <IconButton type="tertiary" icon="close" label="Fermer le détail" onClick={() => select(null)} />
              </div>
              <div style={{ display: 'grid', gap: 16, marginTop: 24 }}>
                <Badge status={c.done ? 'success' : 'todo'} appearance={c.done ? 'soft' : 'solid'} showDot={false} style={{ justifySelf: 'start' }}>{c.done ? 'Complété' : 'À compléter'}</Badge>
                <p className="type-body-14-regular" style={{ color: 'var(--text-body)', margin: 0 }}>{c.done ? 'Giva a analysé ce contrat et négocie pour vous.' : 'Déposez ce contrat, ou laissez Giva le récupérer auprès de votre assureur.'}</p>
                {!c.done && <Button iconChip fullWidth onClick={() => setSaisie(true)}>Compléter ce contrat</Button>}
              </div>
            </AppSurface>
          ) : (
            <AppSurface>
              <div style={{ alignItems: 'center', display: 'flex', gap: 12 }}>
                <Avatar size="lg" tone="beige" shape="rounded"><Illustration type="objectif" /></Avatar>
                <div>
                  <h2 className="type-body-16-semibold" style={{ color: 'var(--text-heading)', margin: 0 }}>2 contrats sur 6 complétés</h2>
                  <p className="type-body-12-regular" style={{ color: 'var(--text-secondary)', margin: 0 }}>Plus vous en ajoutez, plus Giva peut négocier.</p>
                </div>
              </div>
              <div style={{ marginTop: 16 }}><ProgressSegmented filled={2} segments={5} label="Contrats complétés" /></div>
            </AppSurface>
          )
        }
      >
        <AppSurface fill>
          <div style={{ alignItems: 'center', display: 'flex', justifyContent: 'space-between', marginBottom: 24 }}>
            <div>
              <h1 className="type-h4" style={{ color: 'var(--text-heading)', margin: 0 }}>Mes contrats</h1>
              <p className="type-body-14-regular" style={{ color: 'var(--text-secondary)', margin: '4px 0 0' }}>4 contrats à compléter sur 6</p>
            </div>
            <Button size="sm" leadingIcon="plus">Ajouter un contrat</Button>
          </div>
          <div style={{ display: 'grid', gap: 16, gridTemplateColumns: 'repeat(auto-fill, minmax(280px, 1fr))' }}>
            {CONTRATS.map((k) => (
              <ContractCardCompact key={k.id} title={k.title} subtitle={k.subtitle} state={k.done ? 'complete' : 'incomplete'} saving={k.saving} selected={open === k.id} visual={<InsurerIcon type={k.insurer} />} onClick={() => select(open === k.id ? null : k.id)} />
            ))}
          </div>
        </AppSurface>
      </AppLayout>
    );
  }
};
