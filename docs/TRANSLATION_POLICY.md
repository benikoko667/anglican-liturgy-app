# Politique de traduction — Liturgie Anglicane du Diocèse de Goma

## Principe fondamental

Le français et l'anglais sont les **langues sources canoniques** de cette application.
Le swahili est une **traduction de travail**, jamais une source.

1. **Ne jamais traduire mot à mot** d'une langue vers l'autre. Une traduction
   littérale produit des formules qui ne sont pas employées par l'Église.
2. **Respecter les formes originales** des textes présents dans les livres de
   prière (Notre Père, Symboles, Gloria, Kyrie, collectes, bénédictions,
   répons de l'assemblée…). Cela inclut les tournures anciennes :
   *which art*, *thy*, *thee*, *sitteth*, *the quick and the dead*,
   *Notre Père qui es aux cieux*, etc. **Ne pas les moderniser.**
3. **Ne traduire qu'une étape absente** des éditions FR et EN. Si un texte
   existe dans l'un des deux livres, on le recopie tel quel ; on ne le réécrit
   pas et on ne l'invente pas.
4. **Signaler l'incertitude** plutôt que de masquer une lacune : une collecte
   incomplète reste marquée `…` et un texte rédigé pour combler un vide porte
   `provenance: 'provisoire'`.

## Provenance des données

Chaque objet localisé peut porter un champ `provenance` :

| Valeur | Signification |
| --- | --- |
| `canonique` (implicite) | Texte recopié du livre de prière FR ou EN, forme originale conservée. |
| `provisoire` | Brouillon rédigé pour rendre l'application utilisable en attendant le livre complet. À remplacer dès réception des ouvrages. |

### État actuel

- **Préservés tels quels** : prières du dimanche, Sainte Cène, offices
  quotidiens, litanies nationales, rite de mariage (`js/data/*-service.js`,
  `daily-offices.js`, `marriage-rite.js`). Le *Notre Père*, le *Symbole des
  Apôtres* et le *Gloria* y conservent leurs formes traditionnelles FR/EN.
- **Provisoires** : les extraits du lectionnaire triennal
  (`js/data/calendar-data.js`). Les références suivent le *Revised Common
  Lectionary*, mais les formulations FR/EN ont été rédigées pour l'aperçu et
  doivent être remplacées par les textes officiels des livres fournis en v2.
  Elles sont toutes marquées `provenance: 'provisoire'`.

## Procédure de remplacement (v2)

1. Copier le texte officiel **tel quel** dans le champ `fr` (livre français)
   et dans le champ `en` (livre anglais) — sans harmonisation entre les deux.
2. Ne rédiger la version `sw` que si l'étape n'existe dans aucun des deux livres.
3. Remplacer `provenance: 'provisoire'` par `provenance: 'canonique'` (ou
   supprimer le champ).
4. Adapter les tests de non-régression qui vérifient les formes canoniques.
5. Incrémenter `APP_VERSION` dans `sw.js` pour que le nouveau texte soit
   effectivement visible sur les appareils déjà installés.

## Contrôle automatique

`tests/smoke-test.mjs` vérifie que :

- les formes canoniques FR/EN du *Notre Père*, du *Symbole des Apôtres* et du
  *Gloria* sont toujours présentes ;
- toute lecture du lectionnaire non encore remplacée reste identifiée comme
  `provisoire` ;
- chaque objet localisé contient bien `fr`, `en` et `sw`.
