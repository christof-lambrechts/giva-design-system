# Message bubble

Statut : en cours (Figma ❌). Figma : page « 💬 Molécules / Message bubble », set 17531:446. Code : `src/components/molecules/MessageBubble`.

Bulle d'un message court (SMS) dans le fil d'un dossier. Le client est à gauche sur fond clair, Giva à droite sur le fond de marque.

## API
`side` client · giva (Figma `Side`), enfants (`Message`), `author` (`Author`, `Show author`), `time` (`Time`), `showAvatar` (`Show avatar`, la place reste réservée), `initials`, `sent` (`Show status`, côté Giva).

## Quand ne pas l'employer
Un mail ou un appel : Thread card. Une question du tunnel : Question bubble. La bulle ne s'aligne pas seule : c'est le fil qui la place à gauche ou à droite.

## Jetons
`space/message-bubble/gap`, `inner-gap`, `pad-x`, `pad-y`, `radius/message-bubble` et `radius/message-bubble/tail` (coin côté avatar), `size/message-bubble/max-width`, `surface/message-bubble/client|giva`, `text/message-bubble/client|giva|meta`. En sombre, les deux fonds sont bleus et se distinguent peu : à revoir dans Figma.
