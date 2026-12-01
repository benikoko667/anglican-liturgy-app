# Politique de traduction — Liturgie Anglicane du Diocèse de Goma

## Principe fondamental

Le français et l'anglais sont les **langues sources canoniques** de cette application.
Le swahili est une **traduction de travail**, jamais une source.

1. **Ne jamais traduire mot à mot** d'une langue vers l'autre. Une traduction
   littérale produit des formules que l'Église n'emploie pas.
2. **Interdiction absolue : le swahili n'alimente jamais le français ou
   l'anglais.** Aucun champ `fr` ou `en` ne doit être réécrit à partir d'un
   texte `sw`. Le swahili est saisi uniquement comme version de travail ou pour
   une étape absente des deux livres.
3. **Recopier le livre diocésain tel quel.** Si une prière existe dans le
   livre FR ou EN, on la copie mot pour mot ; on ne la modernise pas, on ne
   l'harmonise pas et on ne l'invente pas. Les tournures anciennes sont
   conservées **lorsqu'elles figurent dans le livre**.
4. **Conserver les deux colonnes séparément.** Les textes FR et EN du livre ne
   sont pas des traductions l'un de l'autre : ils ont leurs propres formules
   (par exemple le Gloria). L'application les garde telles qu'imprimées, sans
   les aligner artificiellement.
5. **Ne traduire qu'une étape absente** des éditions FR et EN.
6. **Signaler l'incertitude** plutôt que de masquer une lacune : un texte
   rédigé pour combler un vide porte `provenance: 'provisoire'`.

## Sources retenues

Le livre du Diocèse de Goma reste la source locale utilisée quotidiennement.
Les anciennes versions fournies restent des références de l'EAC et ne le
remplacent pas. Quand une formule est absente du livret Goma, elle est prise
dans :

- **Book of Common Prayer 2006** (anglais, EAC) ;
- **Livre de la Prière Commune 2016** (français, EAC).

Règle de version : pour les formules A, B, C…, la **version A** est toujours
considérée en premier. La Grande Prière d'action de grâce utilise donc la
Prière eucharistique A.

Aucune prière ni récitation retenue n'est abrégée : un texte avec «...» n'est
pas une formule complète et ne doit pas être employé comme texte récité.

Toutes les prières canoniques FR/EN sont centralisées dans
`js/data/canonical-prayers.js`. Les fichiers de culte importent ce module ; ils
ne réécrivent pas ces textes.

Livre local de référence : **« Culte Bilingue — Service of the Word et Sainte
Cène, Diocèse de Goma, 2022 »** (`Sources/Culte Bilingue, Service of the Word et
Sainte Cene, 2022.pdf`).

| Clé dans `CANONICAL_PRAYERS` | Prière | Référence dans le livre |
| --- | --- | --- |
| `confessionInvitation` | Invitation à la confession | p. 5 (EN) / p. 14 (FR) |
| `confessionPeople` | Confession de l'assemblée | p. 5 (EN) / p. 14 (FR) |
| `absolutionPriest` | Absolution par le prêtre | p. 5 (EN) / p. 14 (FR) |
| `absolutionLay` | Absolution par un diacre ou un laïc | p. 5 (EN) / p. 14 (FR) |
| `gloria` | Cantique de louange | p. 5 (EN) / p. 15 (FR) |
| `apostlesCreed` | Symbole des Apôtres | p. 7 (EN) / p. 16 (FR) |
| `lordsPrayer` | Prière du Seigneur | p. 4 (EN) / p. 17 (FR) |
| `niceneCreed` | Symbole de Nicée-Constantinople | p. 24 (EN) / p. 34 (FR) |

Notes de transcription :

- Pour l'absolution laïque, le livre prescrit explicitement de remplacer
  « vous » par « nous » et « vos » par « nos » en français ; la version EN est
  la formule propre imprimée en p. 5. Ce n'est pas une traduction.
- Le Gloria anglais du livre (p. 5) est une doxologie courte, tandis que le
  Gloria français (p. 15) est le *Gloria in excelsis*. Les deux sont conservés
  séparément, sans chercher à les faire correspondre.
- Correction signalée : le livre imprimé porte « Il précède du Père et du Fils »
  (p. 34). La forme canonique « Il procède du Père et du Fils » est utilisée
  dans `niceneCreed.fr` et documentée dans le module.

## Provenance des données

Chaque objet localisé peut porter un champ `provenance` :

| Valeur | Signification |
| --- | --- |
| `canonique` (implicite) | Texte recopié du livre de prière FR ou EN, forme originale conservée. |
| `provisoire` | Brouillon rédigé pour rendre l'application utilisable en attendant le livre complet. À remplacer dès réception des ouvrages. |

### État actuel

- **Canoniques et centralisés** : `js/data/canonical-prayers.js` fournit les
  prières du tableau ci-dessus. `morning-worship.js`, `holy-communion.js` et
  `daily-offices.js` les consomment par `import`.
- **Canoniques complets (version A)** : `morning-worship.js` et
  `holy-communion.js` contiennent les formules FR/EN complètes du culte
  ordinaire et de la Sainte Cène, recopiées du livret Goma ou des livres EAC
  quand le livret local est silencieux. Aucune prière récitée n'y est tronquée.
- **Provisoires** : les extraits du lectionnaire triennal
  (`js/data/calendar-data.js`). Les références suivent le *Revised Common
  Lectionary*, mais les formulations FR/EN ont été rédigées pour l'aperçu et
  doivent être remplacées par les textes officiels des livres fournis en v2.
  Elles sont toutes marquées `provenance: 'provisoire'`.

## Procédure de remplacement (v2)

1. Copier le texte officiel **tel quel** dans `js/data/canonical-prayers.js`,
   en renseignant `source` et `reference` (numéro de page).
2. Mettre à jour les imports dans les fichiers de culte concernés ; ne jamais
   recopier le texte directement dans un fichier de service.
3. Ne rédiger la version `sw` que si l'étape n'existe dans aucun des deux livres.
4. Remplacer `provenance: 'provisoire'` par `provenance: 'canonique'` (ou
   supprimer le champ) quand le livre v2 est disponible.
5. Adapter les tests de non-régression qui vérifient les formes canoniques.
6. Incrémenter `APP_VERSION` dans `sw.js` pour que le nouveau texte soit
   effectivement visible sur les appareils déjà installés.

## Contrôle automatique

`tests/smoke-test.mjs` vérifie que :

- les prières canoniques du livre diocésain sont bien présentes dans les
  services et dans `canonical-prayers.js` ;
- le module canonique est traçable (source + page) et ne contient aucun
  champ `sw` ;
- les anciennes reformulations ne réapparaissent pas ;
- toute lecture du lectionnaire non encore remplacée reste identifiée comme
  `provisoire` ;
- chaque objet localisé contient bien `fr`, `en` et `sw`.

`scripts/audit-canonical.mjs` contrôle la traçabilité des textes FR/EN des deux
cultes principaux : 59 formules uniques, toutes présentes dans au moins une
source officielle et dans les deux langues. Deux ajustements documentés sont
appliqués avant comparaison : la coquille imprimée « Il précède » est lue
« Il procède », et l'absolution laïque FR utilise la substitution « nous »
prescrite par le livre.
