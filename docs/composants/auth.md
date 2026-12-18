---
nom: Connexion (Auth)
niveau: organisme
statut: en cours (pas encore dans Figma)
figma: à dessiner
code: src/components/organisms/Auth/Auth.tsx
depend_de: [Icon, Logo, Button, Divider, Input]
---

# Connexion (Auth)

## À quoi il sert
Les briques des écrans de connexion, reprises du DS Koovea aux variables Giva : `AuthPanel` (colonne de marque), `CodeInput` (code de vérification à 6 chiffres, avec son animation), `PasswordStrength` (force du mot de passe). Le bouton Google est un `Button` secondary avec l'icône `google`.

## API
- `CodeInput` : `value`, `onChange`, `length` (6), `error`, `errorKey`, `countdown`, `onResend`, `status="success"`, `onVerified`, `autoFocus`, `labels`.
- `PasswordStrength` : `level` (weak · medium · good · excellent), `rules`.
- `AuthPanel` : `title`, `subtitle`, `illustration`.

## Animation
Code juste (`status="success"`) : les cases passent à la couleur de marque une par une (60 ms d'écart), se rejoignent au centre (0,3 s), puis une coche sur un rond apparaît avec un léger rebond ; `onVerified` est appelé après 1,2 s environ. Code faux : secousse de 0,4 s, message d'erreur, retour à la première case. Si l'utilisateur limite les animations : coche directe, pas de secousse.

## Jetons
Cases : size/control/height/md (largeur), size/control/height/lg (hauteur), radius/field/md, space/8, field/*, action/primary/bg, surface/soft-blue, text/link. Coche : action/primary/bg, action/primary/fg, Shadow/MD. Jauge : size/gauge/height/sm, feedback/error | warning | success (accent et text). Colonne : Gradient/Journey (suit la marque), space/64, space/32.

## Accessibilité
Groupe nommé, chaque case nommée (« Chiffre 1 »…), `one-time-code` pour la saisie automatique, collage réparti, erreur annoncée, « Code vérifié » annoncé.

## Ce qui reste ouvert
- **Pas dans Figma** : à dessiner et valider (écran de connexion desktop et mobile, code, mot de passe).
- Les durées d'animation sont écrites dans le code : le DS n'a qu'un jeton de durée (motion/duration/fast).
- En sombre, le dégradé de la colonne finit clair (`brand/primary/100` n'est pas rebranché en Dark).
- Textes de la colonne de marque à valider.
