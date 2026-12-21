# Recipient field

Statut : en cours (Figma ❌). Figma : page « ✏️ Molécules / Recipient field », set 17615:1326. Code : `src/components/molecules/RecipientField`.

Champ des destinataires d'un mail. Chaque adresse devient une pastille (Address chip), le champ grandit à la ligne.

## API
`label` (Figma `Label` : À, Cc, Cci), `value` et `onValueChange` (liste d'adresses), `placeholder` (`Placeholder`, `Show placeholder`), `size` sm · md. Entrée, virgule, point-virgule ou espace pose l'adresse ; Retour arrière sur un champ vide retire la dernière ; une adresse mal formée reste, en erreur.

## Quand ne pas l'employer
Une seule adresse (connexion, création de compte) : Input.

## Jetons
`space/recipient-field/gap`, `space/recipient-field/{taille}/pad-y`, `space/field/{taille}/pad-x`, `radius/field/{taille}`, `size/control/height/{taille}`, `size/recipient-field/label`, couleurs `field/*`.
