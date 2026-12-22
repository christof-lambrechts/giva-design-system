# Toast

Statut : en cours (Figma ❌). Figma : page « 💬 Molécules / Toast », set 16816:204. Code : `src/components/molecules/Toast`.

Message bref qui confirme une action ou signale un problème.

## API
`tone` info · success · error · loading, `title`, `message`, `action`, `secondaryAction`, `onUndo`, `onClose`, `size` sm · md · lg (343 · 400 · 480).

## Quand ne pas l'employer
Une information durable dans la page : Callout.

## Jetons
`radius/toast`, ombre Shadow/MD, `space/stack/sm|md`, `space/toast/title-offset/*`, pastille `feedback/*/bg` et `feedback/*/accent`. La page place le toast et gère sa durée.
