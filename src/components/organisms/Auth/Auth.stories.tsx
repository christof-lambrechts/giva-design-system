import { useEffect, useState } from 'react';
import type { Meta, StoryObj } from '@storybook/react-vite';

import { col } from '../../../stories/helpers';
import { Button } from '../../atoms/Button';
import { Divider } from '../../atoms/Divider';
import { Illustration } from '../../atoms/Illustration';
import { Input } from '../../atoms/Input';
import { AuthPanel, CodeInput, PasswordStrength } from './Auth';

const meta: Meta<typeof CodeInput> = {
  title: 'Organismes/Connexion (Auth)',
  component: CodeInput,
  parameters: {
    docs: {
      description: {
        component: [
          "Écrans de connexion et de vérification, repris du DS Koovea aux variables Giva. **AuthPanel** donne la colonne de marque ; à côté : bouton Google, Divider « ou », champs, **PasswordStrength** et **CodeInput**.",
          '',
          "**Animation de validation du code** : les cases passent à la couleur de marque une par une (60 ms d'écart), se rejoignent au centre, puis laissent place à une coche sur un rond qui rebondit légèrement ; ensuite `onVerified` (environ 1,2 s). Code faux : les cases secouent (0,4 s) et le message s'affiche. Tout est raccourci si l'utilisateur a demandé moins d'animations.",
          '',
          "**Figma** : ce composant n'existe pas encore dans le DS Giva. **En cours** : à dessiner dans Figma pour le valider."
        ].join('\n')
      }
    }
  }
};
export default meta;
type Story = StoryObj;

const GOOD = '481927';
const Note = ({ children }: { children: string }) => <p className="type-body-14-regular" style={{ color: 'var(--text-secondary)', margin: 0 }}>{children}</p>;

export const CodeValide: Story = {
  name: 'Code validé (animation)',
  render: () => {
    const [v, setV] = useState('');
    const [next, setNext] = useState(false);
    if (next) return <div style={col}><Note>Page suivante : votre espace Giva.</Note><Button type="secondary" onClick={() => { setNext(false); setV(''); }}>Rejouer</Button></div>;
    return (
      <div style={{ ...col, alignItems: 'flex-start' }}>
        <Note>Tapez 481927, ou collez-le.</Note>
        <CodeInput autoFocus countdown={30} value={v} onChange={setV} onResend={() => {}} onVerified={() => setNext(true)} status={v === GOOD ? 'success' : undefined} />
        <Button type="secondary" size="sm" onClick={() => setV(GOOD)}>Remplir avec le bon code</Button>
      </div>
    );
  }
};

export const CodeIncorrect: Story = {
  name: 'Code incorrect (secousse)',
  render: () => {
    const [v, setV] = useState('');
    const [tries, setTries] = useState(0);
    const wrong = v.length === 6 && v !== GOOD;
    useEffect(() => { if (wrong) setTries((t) => t + 1); }, [wrong, v]);
    return (
      <div style={{ ...col, alignItems: 'flex-start' }}>
        <Note>Tapez un code faux, par exemple 123456.</Note>
        <CodeInput autoFocus countdown={30} value={v} onChange={setV} onResend={() => {}} error={wrong ? 'Code incorrect. Vérifiez le dernier e-mail reçu ou renvoyez un code.' : undefined} errorKey={tries} />
        <Button type="secondary" size="sm" onClick={() => setV(v === '123456' ? '654321' : '123456')}>Saisir un code faux</Button>
      </div>
    );
  }
};

export const MotDePasse: Story = {
  name: 'Force du mot de passe',
  render: () => {
    const [p, setP] = useState('');
    const rules = [{ label: '12 caractères minimum', ok: p.length >= 12 }, { label: 'Au moins un chiffre', ok: /\d/.test(p) }, { label: 'Au moins une majuscule', ok: /[A-Z]/.test(p) }];
    const n = rules.filter((r) => r.ok).length;
    const level = n <= 0 ? 'weak' : n === 1 ? 'medium' : n === 2 ? 'good' : 'excellent';
    return (
      <div style={{ display: 'grid', gap: 12, width: 360 }}>
        <Input label="Nouveau mot de passe" type="password" placeholder="Tapez pour voir la jauge" value={p} onChange={(e) => setP(e.target.value)} />
        <PasswordStrength level={level} rules={rules} />
      </div>
    );
  }
};

/** Parcours complet : e-mail, code reçu par e-mail, validation animée, arrivée. */
export const EcranDeConnexion: Story = {
  name: 'Écran de connexion (parcours)',
  parameters: { layout: 'fullscreen' },
  render: () => {
    const [step, setStep] = useState<'email' | 'code' | 'done'>('email');
    const [mail, setMail] = useState('claire.martin@exemple.fr');
    const [v, setV] = useState('');
    const [tries, setTries] = useState(0);
    const wrong = v.length === 6 && v !== GOOD;
    useEffect(() => { if (wrong) setTries((t) => t + 1); }, [wrong, v]);
    const h1 = { color: 'var(--text-heading)', margin: 0 };
    return (
      <div style={{ background: 'var(--surface-raised)', display: 'grid', gridTemplateColumns: 'minmax(420px, 46%) 1fr', height: '100vh', minHeight: 760 }}>
        <AuthPanel illustration={<Illustration type="mascotte-point-haut" size={220} />} />
        <div style={{ alignContent: 'center', display: 'grid', justifyItems: 'center', padding: 32 }}>
          <div style={{ display: 'grid', gap: 16, width: 400 }}>
            {step === 'email' && (
              <>
                <h1 className="type-h4" style={h1}>Se connecter</h1>
                <Button type="secondary" leadingIcon="google" fullWidth>Continuer avec Google</Button>
                <Divider label="OU" />
                <Input label="Adresse e-mail" type="email" placeholder="vous@exemple.fr" value={mail} onChange={(e) => setMail(e.target.value)} />
                <Button size="lg" fullWidth iconChip onClick={() => setStep('code')}>Recevoir un code</Button>
                <Button type="tertiary">Se connecter avec un mot de passe</Button>
              </>
            )}
            {step === 'code' && (
              <>
                <h1 className="type-h4" style={h1}>Vérifiez votre e-mail</h1>
                <p className="type-body-14-regular" style={{ color: 'var(--text-secondary)', margin: 0 }}>Nous avons envoyé un code à 6 chiffres à <strong style={{ color: 'var(--text-heading)' }}>{mail}</strong>. (Démo : 481927.)</p>
                <CodeInput autoFocus countdown={30} value={v} onChange={setV} onResend={() => {}} onVerified={() => setStep('done')} status={v === GOOD ? 'success' : undefined} error={wrong ? 'Code incorrect. Vérifiez le dernier e-mail reçu ou renvoyez un code.' : undefined} errorKey={tries} />
                <Button type="tertiary" onClick={() => { setStep('email'); setV(''); }}>Modifier l'adresse e-mail</Button>
              </>
            )}
            {step === 'done' && (
              <>
                <h1 className="type-h4" style={h1}>Bienvenue, Claire</h1>
                <p className="type-body-14-regular" style={{ color: 'var(--text-secondary)', margin: 0 }}>Vous êtes connectée. (Ici, votre espace Giva s'ouvre sur l'accueil.)</p>
                <Button type="secondary" onClick={() => { setStep('email'); setV(''); }}>Rejouer la démo</Button>
              </>
            )}
          </div>
        </div>
      </div>
    );
  }
};
