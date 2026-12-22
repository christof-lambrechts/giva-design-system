// Polices du DS, auto-hébergées (paquets @fontsource), sans appel à Google Fonts.
// Phudu (titres), Geist (texte, paquet « Geist Sans »), Geist Mono (étiquettes).
// Dans giva-front, les polices sont déjà chargées par l'index.html de chaque app : cet import est
// pour Storybook et pour une app qui ne les charge pas.
import '@fontsource/phudu/600.css';
import '@fontsource/phudu/700.css';
// Geist en version variable (une seule police, toutes les graisses, dont 450 pour les boutons).
import './geist-variable.css';
import '@fontsource/geist-mono/500.css';
import '@fontsource/geist-mono/700.css';
