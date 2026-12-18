// Point d'entrée du paquet @giva/design-system.
// v0.1.0 : jetons seulement. Les composants arrivent par lots, dès qu'ils sont validés (✅) dans Figma.
//   import '@giva/design-system/tokens.css';            variables CSS (thème, marque, forme, typographie)
//   presets: [require('@giva/design-system/tailwind.preset')]   classes Tailwind sur les jetons
export { TOKENS } from './tokens/catalog.generated';
