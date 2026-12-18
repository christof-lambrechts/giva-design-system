// Point d'entrée du paquet @giva/design-system.
//   import '@giva/design-system/tokens.css';                      variables CSS (thème, marque, forme, typographie)
//   presets: [givaPreset] (import de '@giva/design-system/tailwind.preset')   classes Tailwind sur les jetons
export { TOKENS } from './tokens/catalog.generated';
export { Icon, ICON_NAMES, type IconName, type IconProps, type IconSize } from './components/atoms/Icon';
