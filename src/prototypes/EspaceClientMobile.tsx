import { useState } from 'react';

import { Button } from '../components/atoms/Button';
import { Divider } from '../components/atoms/Divider';
import { IconButton } from '../components/atoms/IconButton';
import { InsurerIcon, type InsurerIconType } from '../components/atoms/InsurerIcon';
import { ProgressSegmented } from '../components/atoms/Progress';
import { SpaceSwitcher } from '../components/molecules/SpaceSwitcher';
import { BottomNav, type BottomNavItem } from '../components/organisms/BottomNav';
import { ContractCardCompact } from '../components/organisms/ContractCardCompact';
import { MobileScreen } from '../components/templates/MobileScreen';
import { SaisieContrat } from './SaisieContrat';
import { Depot } from '../components/organisms/ContractCard/ContractCard.stories';

const NAV: BottomNavItem[] = [
  { id: 'accueil', label: 'Accueil', icon: 'home-02', activeIcon: 'duotone/home-02' },
  { id: 'situation', label: 'Ma situation', icon: 'multi-user', activeIcon: 'duotone/multi-user' },
  { id: 'contrats', label: 'Mes contrats', icon: 'contract-01', activeIcon: 'duotone/contract-01' },
  { id: 'proposition', label: 'Ma proposition', icon: 'new-releases', activeIcon: 'duotone/new-releases' }
];
const CONTRATS: Array<{ id: string; title: string; subtitle: string; insurer: InsurerIconType; done?: boolean; saving?: string }> = [
  { id: 'hab', title: 'Assurance habitation', subtitle: 'AXA · n° 123 456', insurer: 'axa' },
  { id: 'auto', title: 'Assurance auto', subtitle: 'Allianz · n° 987 654', insurer: 'allianz', done: true, saving: '≈ 120 €/an' },
  { id: 'sante', title: 'Complémentaire santé', subtitle: 'MMA · n° 456 789', insurer: 'mma' },
  { id: 'prev', title: 'Prévoyance', subtitle: 'Swiss Life · n° 321 654', insurer: 'swiss-life', done: true, saving: '≈ 85 €/an' }
];

/** Prototype mobile : liste des contrats, puis dépôt d'un contrat. */
export function EspaceClientMobile({ variant = 'filled' as 'filled' | 'ghost' }) {
  const [page, setPage] = useState('contrats');
  const [open, setOpen] = useState<string | null>(null);
  const [saisie, setSaisie] = useState(false);
  const h1 = { color: 'var(--text-heading)', margin: 0 };
  if (saisie) return <SaisieContrat mobile onExit={() => setSaisie(false)} />;
  return (
    <MobileScreen
      style={{ height: '100%' }}
      header={<SpaceSwitcher size="sm" name="Claire" />}
      action={<IconButton type="secondary" icon="help-circle" label="Aide" />}
      bottomNav={<BottomNav items={NAV} activeId={page} onSelect={(id) => { setPage(id); setOpen(null); }} variant={variant} />}
    >
      {open ? (
        <div style={{ display: 'grid', gap: 16 }}>
          <Button type="tertiary" size="sm" leadingIcon="arrow-left" onClick={() => setOpen(null)} style={{ justifySelf: 'start' }}>Mes contrats</Button>
          <Depot size="mobile" />
          <Divider type="label" size="sm" label="ou" />
          <Button type="secondary" fullWidth onClick={() => setSaisie(true)}>Répondre aux questions</Button>
        </div>
      ) : (
        <div style={{ display: 'grid', gap: 16 }}>
          <div>
            <h1 className="type-h4" style={h1}>Mes contrats</h1>
            <p className="type-body-14-regular" style={{ color: 'var(--text-secondary)', margin: '4px 0 12px' }}>2 contrats à compléter sur 4</p>
            <ProgressSegmented filled={2} segments={4} label="Contrats complétés" />
          </div>
          {CONTRATS.map((k) => (
            <ContractCardCompact key={k.id} size="mobile" title={k.title} subtitle={k.subtitle} state={k.done ? 'complete' : 'incomplete'} saving={k.saving} visual={<InsurerIcon type={k.insurer} />} onClick={() => !k.done && setOpen(k.id)} />
          ))}
        </div>
      )}
    </MobileScreen>
  );
}
