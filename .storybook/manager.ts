import { addons } from 'storybook/manager-api';
import { create } from 'storybook/theming';

addons.setConfig({
  theme: create({
    base: 'light',
    brandTitle: 'Giva · Design system',
    colorPrimary: '#5271ff',
    colorSecondary: '#5271ff',
    fontBase: "'Geist Sans', system-ui, sans-serif"
  })
});
