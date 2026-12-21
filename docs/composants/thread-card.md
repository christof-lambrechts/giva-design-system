# Thread card

Statut : en cours (Figma ❌). Figma : page « 💬 Molécules / Thread card », set 17531:731. Code : `src/components/molecules/ThreadCard`.

Carte d'un mail ou d'un appel dans le fil d'un dossier. Un mail s'ouvre replié sur deux lignes, un appel montre son compte rendu.

## API
`type` mail-received · mail-sent · call-incoming · call-outgoing (Figma `Type`), `header` tinted · plain (`Header`), `time`, `meta`, `subject` (`Subject`, `Show subject`), `body` (`Body`), `attachments` (`Show attachments`), `summary` (`Summary`, une ligne par point), `aiNote` (`Show AI note`), `defaultExpanded` (`State`).

## Quand ne pas l'employer
Un SMS : Message bubble. Un repère du fil (début de copie, erreur) : Thread notice. Pas de bouton Répondre dans la carte.

## Jetons
`radius/thread-card`, `size/thread-card/max-width`, `surface/thread-card/bg`, `border/thread-card`, `space/thread-card/pad`, `gap`, `inner-gap`, `header/pad-y`, `type-gap`, `surface/thread-card/mail|call/tint`, `text/thread-card/mail|call/on-tint`, `text/thread-card/ai-note`. Le libellé « Réduire » du mail déplié n'est pas dans Figma.
