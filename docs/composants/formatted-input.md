# Formats de saisie (FormattedInput)

Statut : en cours. Même apparence que Input (Figma : page « ✏️ Atomes / Input », set 56:402). Le comportement est ajouté dans le code, il n'y a rien à dessiner de plus. Code : `src/components/atoms/Input/FormattedInput.tsx`, formats dans `src/lib/formats.ts`.

## À quoi il sert
Quand la forme d'une réponse est toujours la même, le champ pose lui-même les séparateurs et ignore les caractères inattendus. La personne tape « ab123cd », le champ affiche « AB-123-CD ».

## Formats
| Nom | Forme | Exemple | Contrôle |
| --- | --- | --- | --- |
| `plate` | deux lettres, trois chiffres, deux lettres | AB-123-CD | longueur |
| `date` | jour / mois / année | 12 / 03 / 1988 | la date existe |
| `birthdate` | jour / mois / année | 12 / 03 / 1988 | la date existe et n'est pas dans le futur |
| `month` | mois / année | 06 / 2012 | mois de 1 à 12 |
| `phone` | cinq paires de chiffres | 06 12 34 56 78 | commence par 0 |
| `postal` | cinq chiffres | 34000 | longueur |
| `siret` | 3, 3, 3 puis 5 chiffres | 812 345 678 00019 | longueur |
| `integer` | nombre entier groupé par milliers | 12 000 | non vide |

## Propriétés
Celles de Input, plus `format`, `value` (valeur mise en forme) et `onValueChange(valeur, valide)`. `help`, `errorMessage` et `placeholder` ont une valeur par défaut par format et restent modifiables.

## Règles
- Un séparateur n'apparaît que lorsqu'un caractère valable vient derrière : pas de tiret en attente au bout du champ.
- Une lettre tapée là où il faut un chiffre est ignorée, et inversement. Une alerte le dit sous le champ au moment de la frappe : « Saisissez des chiffres ici (exemple : AB-123-CD). » ou « Saisissez des lettres ici… ». Elle est en `feedback/warning/text`, annoncée aux lecteurs d'écran, et s'efface à la frappe valable suivante ou à la sortie du champ. Le champ ne passe pas en rouge : ce n'est pas une erreur, la frappe a seulement été refusée.
- Quand la saisie a toute sa longueur mais n'est pas plausible (31 / 02 / 2020), le champ passe en erreur avec le message du format.
- Le curseur reste à sa place quand on corrige au milieu.
- Sur mobile, le clavier proposé suit le format (chiffres, téléphone, texte).

## Ajouter un format
Une ligne dans `INPUT_FORMATS` : un masque où `A` est une lettre et `9` un chiffre, un exemple, le clavier, et au besoin un contrôle.

## Ce qui reste ouvert
- Supprimer un caractère au milieu d'une plaque fait tomber ce qui suit s'il ne tient plus dans la forme (les lettres de fin ne peuvent pas glisser à la place d'un chiffre).
- Les anciennes plaques (1234 AB 34) et les numéros étrangers ne sont pas gérés.
- L'atome Date input (trois cases) reste disponible ; le tunnel utilise maintenant le champ unique.
