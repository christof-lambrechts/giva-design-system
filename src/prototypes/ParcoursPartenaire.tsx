import { useEffect, useState } from 'react';

import { Button } from '../components/atoms/Button';
import { Callout } from '../components/molecules/Callout';
import { JourneyHeader } from '../components/molecules/JourneyHeader';
import { OptionCard } from '../components/molecules/OptionCard';
import { SwitchField } from '../components/molecules/SwitchField';
import { UploadZone } from '../components/molecules/UploadZone';
import { HeaderBrand } from '../components/organisms/HeaderBrand';
import { JourneyActionBar } from '../components/organisms/JourneyActionBar';
import { JourneyCard } from '../components/organisms/JourneyCard';
import { JourneyScreen } from '../components/templates/JourneyScreen';

// Parcours d'un client arrivé par un partenaire (marque blanche) : installation, dépôt du contrat, analyse, verdict, accord.
// Textes et étapes d'essai, d'après la trame du parcours Zilo (installation, dépôt, verdict, accord). À valider.
const INSTALLATIONS = [
  { id: 'solaire', titre: 'Panneaux solaires', texte: 'Sur le toit ou au sol.', illustration: 'habitation' },
  { id: 'pac', titre: 'Pompe à chaleur', texte: 'Air, eau ou géothermie.', illustration: 'secure' },
  { id: 'borne', titre: 'Borne de recharge', texte: 'Pour un véhicule électrique.', illustration: 'voiture' }
] as const;

export function ParcoursPartenaire({ mobile = false }: { mobile?: boolean }) {
  const [etape, setEtape] = useState(0);
  const [installation, setInstallation] = useState<string | null>(null);
  const [fichier, setFichier] = useState<string | null>(null);
  const [analyse, setAnalyse] = useState(0);
  const [accord, setAccord] = useState(false);
  const [fini, setFini] = useState(false);
  useEffect(() => {
    if (etape !== 2) return undefined;
    setAnalyse(0);
    const t = setInterval(() => setAnalyse((a) => { if (a >= 100) { clearInterval(t); setEtape(3); return 100; } return a + 5; }), 140);
    return () => clearInterval(t);
  }, [etape]);
  const s = mobile ? 'sm' : 'md';
  const col = { display: 'flex', flexDirection: 'column', gap: 'var(--space-stack-sm)' } as const;
  const ecrans = [
    <>
      <JourneyHeader size={s} tag="Étape 1 sur 4" title="Quelle installation venez-vous de faire poser ?" intro="Nous vérifions que votre assurance habitation la couvre bien." />
      <div role="radiogroup" aria-label="Votre installation" style={col}>
        {INSTALLATIONS.map((i) => <OptionCard key={i.id} role="radio" size={mobile ? 'sm' : 'md'} illustration={i.illustration} title={i.titre} description={i.texte} selected={installation === i.id} onClick={() => setInstallation(i.id)} />)}
      </div>
    </>,
    <>
      <JourneyHeader size={s} tag="Étape 2 sur 4" title="Déposez votre contrat habitation" intro="Giva le lit et vérifie vos garanties. Cela prend moins d’une minute." />
      <UploadZone size={mobile ? 'sm' : 'md'} state={fichier ? 'dropped' : 'idle'} fileName={fichier ?? undefined} onFiles={(f) => setFichier(f[0].name)} />
      {!fichier && <Button type="tertiary" size="sm" onClick={() => setFichier('contrat-habitation.pdf')} style={{ alignSelf: 'flex-start' }}>Essayer avec un contrat d’exemple</Button>}
      <Callout tone="blue" icon="lock">Votre contrat sert uniquement à cette vérification.</Callout>
    </>,
    <JourneyHeader size={s} align="center" loading={analyse} title="Nous lisons votre contrat" intro="Nous cherchons la garantie qui couvre votre installation." />,
    <>
      <JourneyHeader size={s} align="center" illustration="confiance" tag="Étape 3 sur 4" title="Votre installation est bien couverte" intro="Votre contrat habitation la protège contre le vol, la casse et les dégâts électriques." />
      <Callout tone="peach" icon="badge-info" size="lg" action={<Button type="tertiary" size="sm" onClick={() => setEtape(4)}>Regrouper mes contrats</Button>}>Regroupez vos contrats chez Giva : nous comparons vos garanties et négocions pour vous, sans frais.</Callout>
    </>,
    <>
      <JourneyHeader size={s} tag="Étape 4 sur 4" title="Votre accord" intro="Pour ouvrir votre espace Giva et y retrouver votre contrat." />
      <SwitchField size="md" checked={accord} onCheckedChange={setAccord} label="J’accepte que Giva analyse mes contrats d’assurance" description="Vos données ne sont ni vendues ni transmises sans votre accord." />
    </>
  ];
  const peut = [installation !== null, fichier !== null, false, true, accord][etape];
  // Mobile : libellés courts, pour tenir à côté de « Retour ».
  const libelle = (mobile ? ['Continuer', 'Analyser', '', 'Continuer', 'Ouvrir mon espace'] : ['Continuer', 'Analyser mon contrat', '', 'Continuer', 'Entrer dans mon espace Giva'])[etape];
  if (fini) {
    return (
      <JourneyScreen format={mobile ? 'mobile' : 'desktop'} valign="center" header={<HeaderBrand size={mobile ? 'sm' : 'lg'} compact surface={mobile ? 'transparent' : 'raised'} showBorder={!mobile} />}>
        <JourneyCard size={mobile ? 'mobile' : 'desktop'}>
          <JourneyHeader size={s} align="center" illustration="objectif-atteint" title="Bienvenue chez Giva" intro="Votre contrat habitation est dans votre espace. Ajoutez les autres quand vous voulez." />
          <Button iconChip fullWidth={mobile} onClick={() => { setFini(false); setEtape(0); setInstallation(null); setFichier(null); setAccord(false); }} style={{ alignSelf: 'center' }}>Recommencer la démonstration</Button>
        </JourneyCard>
      </JourneyScreen>
    );
  }
  return (
    <JourneyScreen format={mobile ? 'mobile' : 'desktop'} valign={etape === 2 ? 'center' : 'top'}
      header={<HeaderBrand size={mobile ? 'sm' : 'lg'} compact surface={mobile ? 'transparent' : 'raised'} showBorder={!mobile} />}
      bar={etape === 2 ? undefined : <JourneyActionBar size={mobile ? 'sm' : 'lg'} buttonSize={mobile ? 'md' : undefined} progress={(etape >= 3 ? etape : etape + 1) * 25 - 12} onBack={etape > 0 ? () => setEtape(etape === 3 ? 1 : etape - 1) : undefined} backLabel="Retour" continueLabel={libelle} continueDisabled={!peut} onContinue={() => (etape === 4 ? setFini(true) : setEtape(etape + 1))} />}>
      <JourneyCard size={mobile ? 'mobile' : 'desktop'} key={etape}>{ecrans[etape]}</JourneyCard>
    </JourneyScreen>
  );
}
