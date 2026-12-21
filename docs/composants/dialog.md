# Dialog

Statut : en cours (Figma ❌). Figma : page « 🧩 Organismes / Dialog », set 17310:3431. Code : `src/components/organisms/Dialog`.

## À quoi il sert
Une tâche courte qui interrompt l'écran : déposer un contrat, ajouter une personne, confirmer un retrait. Posé sur un voile `surface/scrim`.

## Quand l'employer, quand ne pas

| Employer | Ne pas employer |
| --- | --- |
| Une saisie courte ou une confirmation | Consulter un détail en gardant la liste visible : Drawer |
| Une action qu'il faut finir ou annuler | Une aide ou une précision : Help panel, Callout |

## API
`eyebrow` (Figma `Eyebrow`), `title`, `description`, `requiredNote` (`Show required note`), enfants (contenu), `footer` (`Show footer` : Annuler en Secondary puis l'action principale), `onClose` (`Show close`), `size` sm 400 · md 520 · lg 640 · mobile (feuille du bas), `contained`.

## Comportement
- À l'ouverture, le focus entre dans la fenêtre (ou sur l'élément marqué `data-autofocus`) ; Tab tourne en boucle dedans ; Échap et le clic sur le voile ferment ; le focus revient à l'élément d'origine.
- Mobile : la feuille monte du bas, pied en colonne, action principale en haut.
- La monter seulement quand elle est ouverte.

## Jetons
`surface/raised`, `surface/scrim`, `radius/dialog`, `space/dialog/pad`, `gap`, `header-gap`, `actions-gap`, `size/dialog/width/*`, `Shadow/LG`. Titre Heading H4.

## Ce qui reste ouvert
Le défilement de la page derrière n'est pas bloqué par le composant.
