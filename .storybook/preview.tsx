import type { Decorator, Preview } from '@storybook/react-vite';
import { useEffect } from 'react';

import '../src/tokens/fonts';
import '../src/tokens/tokens.css';
import './preview.css';

// Les modes Figma se règlent dans la barre d'outils : thème (Light / Dark), marque (Giva / Zilo),
// forme (Rond / Anguleux) et support (Web / Mobile, dans un cadre de téléphone de 390).
const withModes: Decorator = (Story, context) => {
  const { theme, brand, shape, support } = context.globals;
  useEffect(() => {
    const html = document.documentElement;
    html.setAttribute('data-theme', theme === 'dark' ? 'dark' : 'light');
    html.setAttribute('data-brand', brand === 'zilo' ? 'zilo' : 'giva');
    html.setAttribute('data-shape', shape === 'angular' ? 'angular' : 'round');
  }, [theme, brand, shape]);
  if (support === 'mobile' && context.viewMode === 'story') {
    return (
      <div className="giva-phone" data-typography="mobile">
        <div className="giva-phone__bar"><span>9:41</span><span aria-hidden>●●● ▮</span></div>
        <div className="giva-phone__content"><Story /></div>
      </div>
    );
  }
  return <Story />;
};

const preview: Preview = {
  decorators: [withModes],
  globalTypes: {
    theme: {
      description: 'Thème (2. Semantic)',
      toolbar: { title: 'Thème', icon: 'contrast', dynamicTitle: true, items: [{ value: 'light', title: 'Clair' }, { value: 'dark', title: 'Sombre' }] }
    },
    brand: {
      description: 'Marque (0. Marque)',
      toolbar: { title: 'Marque', icon: 'paintbrush', dynamicTitle: true, items: [{ value: 'giva', title: 'Giva' }, { value: 'zilo', title: 'Zilo' }] }
    },
    shape: {
      description: 'Forme (4. Forme)',
      toolbar: { title: 'Forme', icon: 'circlehollow', dynamicTitle: true, items: [{ value: 'round', title: 'Rond' }, { value: 'angular', title: 'Anguleux' }] }
    },
    support: {
      description: 'Support : Web ou Mobile (cadre de téléphone 390, typographie Mobile)',
      toolbar: { title: 'Support', icon: 'mobile', dynamicTitle: true, items: [{ value: 'web', title: 'Web' }, { value: 'mobile', title: 'Mobile' }] }
    }
  },
  initialGlobals: { theme: 'light', brand: 'giva', shape: 'round', support: 'web' },
  parameters: {
    backgrounds: { disable: true },
    controls: { expanded: true, sort: 'requiredFirst' },
    layout: 'centered',
    options: {
      storySort: {
        order: ['Introduction', 'Pour les développeurs', 'Correspondance Figma ↔ code', 'Journal des versions', 'Fondations', ['Couleurs', 'Marque blanche', 'Typographie', 'Espacements et tailles', 'Rayons', 'Ombres et dégradés', 'Mouvement'], 'Atomes', 'Molecules', 'Organismes', 'Gabarits', 'Prototypes']
      }
    }
  },
  tags: ['autodocs']
};
export default preview;
