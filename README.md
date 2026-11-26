# Anglican Liturgy App — Diocèse de Goma

Application web **trilingue** (Français / English / Kiswahili) pour la Paroisse de la Trinité du Diocèse Anglican de Goma.

C’est une application **statique** : aucun framework, aucun build, modules ES natifs. Elle fonctionne comme PWA, y compris hors ligne après la première ouverture.

## Fonctionnalités

- Culte du Matin et Sainte Cène, en mode étape ou en mode continu.
- Offices quotidiens (matin / soir) et litanies nationales.
- Calendrier liturgique : Pâques (algorithme de Meeus), Avent, Carême, Pentecôte, Trinité, cycle de lectures A/B/C.
- Contenu adapté au rôle : prêtre / officiant ou assemblée / fidèle.
- Rite du mariage avec symboles coutumiers congolais.
- Thème clair / sanctuaire nocturne et trois tailles de police.
- Liturgie calculée à partir de la **date de l’appareil**, avec suivi du minuit et du retour d’onglet.
- Liens profonds : la vue, le culte, l’étape et la date sont reflétés dans l’URL.
- PWA installable : cache versionné, mise à jour automatique et page de réinitialisation dédiée.

## Langues et textes liturgiques

Les textes **français et anglais** sont les textes sources. Ils sont recopiés mot pour mot du livre du Diocèse :

> *Culte Bilingue — Service of the Word et Sainte Cène*, Diocèse de Goma, 2022.

Ils sont centralisés dans `js/data/canonical-prayers.js` avec leur référence de page : confession, absolution du prêtre et du laïc, Gloria, Symbole des Apôtres, Symbole de Nicée et Prière du Seigneur.

- **Le swahili n’est jamais une source** : aucune prière FR/EN n’est traduite depuis le swahili.
- Les colonnes FR et EN du livre sont conservées séparément, sans harmonisation ni traduction littérale.
- Le swahili sert de version de travail ou complète une étape absente des deux livres.
- Les extraits du lectionnaire non encore remplacés portent `provenance: 'provisoire'` et seront mis à jour quand les livres complets v2 seront disponibles.

Règles détaillées et table des pages : [`docs/TRANSLATION_POLICY.md`](docs/TRANSLATION_POLICY.md).

## Démarrer en local

Aucune installation de dépendances n’est nécessaire pour utiliser l’application. Les modules ES ne fonctionnent pas en `file://` : il faut un serveur statique.

```bash
python -m http.server 8000
```

Puis ouvrir : <http://localhost:8000>.

> Le port du projet est **8000**. Si un serveur tourne sur un autre port, il ne sert pas forcément ce dossier.

## Commandes utiles

| Action | Commande |
| --- | --- |
| Lancer le serveur local | `python -m http.server 8000` |
| Lancer les tests | `npm test` |
| Régénérer les icônes carrées | `powershell -ExecutionPolicy Bypass -File scripts/generate-icons.ps1` |

La suite de tests vérifie notamment le rendu des vues dans les trois langues, les prières canoniques, le routage, le calcul des dates, l’accessibilité, les icônes Font Awesome et le cycle de mise à jour PWA.

## Architecture

```text
index.html                    Structure et contrôles permanents
reset-cache.html              Réinitialisation PWA autonome
manifest.json / sw.js         Installation et cache PWA
js/app.js                     Événements, état, rendu, enregistrement du SW
js/state.js                   État global et persistance localStorage
js/liturgical-engine.js       Dates, saisons et cycles liturgiques
js/ui-renderer.js             Rendu des vues
js/data/canonical-prayers.js  Source canonique unique FR / EN
js/data/*.js                  Cultes, offices, mariage, calendrier
css/                          Design system, composants, responsive
assets/icons/                 Logo officiel et icônes PWA
Sources/                      PDF diocésains de travail (non déployés)
docs/                         Politique de traduction et guide de design
```

## Navigation

La vue courante est conservée dans l’URL. Un rafraîchissement garde la section ; le bouton retour restaure l’état précédent.

```text
index.html#view=calendar
index.html#view=service_viewer&service=holy_communion&step=0
index.html#view=daily_offices&service=office_morning
index.html#view=calendar&date=2026-09-20
```

## Personnalisation

Polices, tailles, couleurs clair/sombre, valeurs en dur et logo : voir [`docs/DESIGN_TOKENS.md`](docs/DESIGN_TOKENS.md).

Le logo officiel `assets/icons/logo EAC Goma.png` sert de favicon, d’icône installable et d’emblème d’en-tête. Toutes les icônes d’interface utilisent Font Awesome avec `aria-hidden="true"`.

## Déploiement

Copier sur un hébergement statique (HTTPS recommandé pour la PWA) :

```text
index.html
reset-cache.html
manifest.json
sw.js
css/
js/
assets/
```

Ne pas déployer `Sources/`, les PDF ni les documents de travail.

## PWA et mises à jour

La version du cache est définie par `APP_VERSION` dans `sw.js`. Toute modification des fichiers servis doit être accompagnée d’un incrément de cette version pour être visible sur les appareils déjà installés.

Le service worker utilise `updateViaCache: 'none'` et vérifie les mises à jour au chargement, au focus, au retour d’onglet et toutes les 60 secondes. Les fichiers de l’application sont récupérés avec `{ cache: 'reload' }`.

### Si une modification n’apparaît pas

1. Vérifier que le serveur sert bien ce dossier et que l’URL ouverte est `http://localhost:8000`.
2. Ouvrir <http://localhost:8000/reset-cache.html> : cette page vide caches et service workers sans charger le JavaScript de l’application, puis redirige avec un paramètre anti-cache.
3. Dans l’application, utiliser le bouton « Forcer la mise à jour » dans l’en-tête.
4. En dernier recours, faire un rechargement forcé (`Ctrl + Maj + R`) ou fermer et rouvrir l’application installée.

Si l’application ouverte pointe vers une copie déployée, il faut d’abord redéployer les fichiers modifiés : aucun réglage de cache ne peut afficher une version absente du serveur.

## Tests

```bash
npm test
```

Les tests couvrent la structure des données, le rendu dans les trois langues et pour les deux rôles, le lectionnaire, les prières canoniques, l’accessibilité, le routage, le suivi de date et la PWA.

## Usage

Contenus liturgiques destinés à l’usage pastoral du Diocèse Anglican de Goma.
