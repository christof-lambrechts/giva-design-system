# Question bubble

Statut : en cours (Figma ❌). Figma : page « 💬 Molécules / Question bubble », set 16787:259. Code : `src/components/molecules/QuestionBubble/`.

## À quoi il sert
La question posée par Giva, avec son avatar. `current` : la question en focus et son aide dépliable. `previous` : la question précédente, estompée, avec la réponse donnée.

## Propriétés
`question`, `state` current · previous, `answer`, `help` et `helpLabel` (`Show help`, `Help = Open`), `size` lg · sm, `as`, `questionId`.

## Jetons
`size/avatar/dim/sm · xs`, `space/stack/sm · xs · md`, `shape/xs`, `surface/subtle`, `text/link`.

## Accessibilité
Le lien d'aide est un bouton qui annonce s'il est ouvert. La réponse précédente est lue « Votre réponse : … ».

## Ce qui reste ouvert
L'état Past (message d'information) et l'encadré « Où trouver cette information ? » (Show how-to) ne sont pas codés. Le fond de l'aide ouverte est choisi à l'œil.

## Mise à jour v0.17.1

- `showAvatar` (true par défaut) : `false` retire l'avatar Giva de la question en cours.
- `statusSlot` : en état previous, remplace l'avatar par un repère d'état (`QuestionStatusDot` : coche, cercle vide, « ? », « ! »). La coche devant la réponse disparaît alors.
- Essai demandé par Christof le 21/12 ; Figma garde l'avatar partout.
