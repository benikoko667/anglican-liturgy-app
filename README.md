# Anglican Liturgy App — Diocèse de Goma

Application liturgique anglicane **trilingue** (Français / English / Kiswahili) pour la Paroisse de la Trinité, Diocèse Anglican de Goma.

## Fonctionnalités

- Culte du dimanche (mode étape / mode continu), Sainte Cène, offices quotidiens
- Calendrier canonique : Pâques (algorithme de Meeus), Avent, Carême, Pentecôte, Trinité, cycle A/B/C
- Adaptation du contenu selon le rôle : prêtre / officiant vs fidèle / assemblée
- Rite du mariage avec symboles coutumiers congolais
- PWA : fonctionnement hors-ligne, thème jour / sanctuaire nocturne, 3 tailles de police

## Politique de traduction

Les textes **français et anglais** sont reproduits dans leur forme canonique issue des livres de prière : aucune traduction mot à mot et aucune modernisation des formes anciennes (*which art*, *thy*, *Notre Père qui es aux cieux*…). Le **swahili** n'est rédigé que pour les étapes absentes des éditions FR et EN. Les extraits du lectionnaire encore provisoires sont marqués `provenance: 'provisoire'` et seront remplacés par les ouvrages complets livrés en v2. Règles détaillées : `docs/TRANSLATION_POLICY.md`.

## Personnalisation visuelle

Polices, tailles, couleurs clair/sombre, valeurs en dur et logo : guide complet dans `docs/DESIGN_TOKENS.md`. Le logo officiel `assets/icons/logo EAC Goma.png` sert de favicon, d'icône installable et d'emblème ; les versions carrées sont régénérées avec `scripts/generate-icons.ps1`.

## Architecture

Application **statique**, sans framework ni build : modules ES natifs.

```
index.html                  Structure et contrôles permanents
sw.js / manifest.json       PWA (service worker, installation)
js/app.js                   Orchestrateur : événements, état, rendu
js/state.js                 État global + persistance localStorage
js/liturgical-engine.js     Calcul des dates et saisons liturgiques
js/ui-renderer.js           Rendu des vues
js/data/*.js                Textes liturgiques FR / EN / SW
css/                        Design system, composants, responsive
```

## Lancement

Aucune installation requise. Servir le dossier avec un serveur statique (les modules ES ne fonctionnent pas en `file://`) :

```bash
# Avec Python 3
python -m http.server 8000
```

Puis ouvrir `http://localhost:8000`.

### Liens profonds

La vue courante est reflétée dans l'URL et dans l'historique : un rafraîchissement conserve la section, et le bouton retour revient à la vue précédente.

```
index.html#view=calendar
index.html#view=service_viewer&service=holy_communion&step=0
index.html#view=daily_offices&service=office_morning
index.html#view=calendar&date=2026-09-20
```

## Déploiement

Copier les fichiers suivants sur un hébergement statique (HTTPS recommandé pour la PWA) :

`index.html`, `manifest.json`, `sw.js`, `css/`, `js/`, `assets/`.

Les dossiers `Sources/`, les PDF et PPTX sont des documents de travail et ne doivent pas être déployés.

## État du projet

Voir `Audit-Anglican-Liturgy-App-2026-11-10.pdf` pour l'audit technique du 10 novembre 2026. Les corrections sont appliquées par sprints successifs ; voir l'historique des commits et le journal des changements ci-dessous.

### Journal des changements

- **2026-11-23** — Copie de sécurité créée, `.gitignore` et README ajoutés (avant correction des P0).
- **2026-11-23** — P0-1 corrigé : bloc final de la Sainte Cène restructuré (`content: {fr,en,sw}`) + garde-fou anti-vide dans le renderer. Smoke test ajouté (`tests/smoke-test.mjs`, 5 tests).
- **2026-11-23** — P0-2 corrigé : `onStateChange()` appelé au démarrage, `html lang` synchronisé, aria-label du thème mis à jour.
- **2026-11-23** — P0-4 corrigé : cache PWA versionné, navigation network-first, CDN mis en cache, message de mise à jour proposé à l'utilisateur.
- **2026-11-23** — Quick wins : noms du mariage échappés (XSS), libellés du rite traduits FR/EN/SW, Bootstrap supprimé, icône Mariage remplacée (`fa-ring`). 9 tests au vert.
- **2026-11-23** — P1-8 corrigé : Sainte Trinité classée (`TRINITE`, blanc/or), Pentecôte et sa semaine distinguées, Épiphanie terminée au Baptême du Seigneur, numérotation Hatua corrigée, date ISO au format local (plus de décalage UTC+2). 13 tests au vert.
- **2026-11-23** — P1-7 corrigé : plus de re-rendu pour un changement de thème/police, scroll conservé sauf vrai changement de vue, formulaire de mariage et rite compilé restaurés. 16 tests au vert.
- **2026-11-23** — P1-10 corrigé : contrastes AA (or texte, --text-light), cibles tactiles 44 px, boutons radio ARIA, aria-live dédié, transfert de focus et annonces lecteur d'écran. 18 tests au vert.
- **2026-11-23** — P1-9 corrigé : vrai lectionnaire triennal A/B/C × 7 saisons (FR/EN/SW), sélecteur `getLectionaryReading()` avec repli sûr, accueil et calendrier affichent les lectures du cycle courant. 22 tests au vert.
- **2026-11-23** — P2-15 corrigé : routage par hash (`#view=…&service=…&step=…`), lien profond appliqué au démarrage, `pushState` sur Navigation (avec repli `file://`), `popstate`/`hashchange` pour le bouton retour Android. 25 tests au vert.
- **2026-11-23** — P0-3 corrigé : dépôt Git initialisé sur `main`, premier commit de l'état stabilisé, `.gitignore` en place (PDF et dossier `Sources/` exclus).
- **2026-11-24** — Politique de traduction documentée (`docs/TRANSLATION_POLICY.md`) : formes canoniques FR/EN préservées, SW seulement si absent, extraits du lectionnaire marqués `provisoire` en attente des livres v2.
- **2026-11-24** — Mises à jour visibles sur les appareils installés : service worker v3 puis v4, ressources de l'app servies en `network-first`, anciens caches supprimés à l'activation.
- **2026-11-24** — Date de l'appareil suivie en temps réel (minuit local, retour d'onglet, reprise après veille) sans écraser une date simulée.
- **2026-11-24** — Toutes les icônes d'interface (emoji, flèches, coches, pastilles) remplacées par des icônes Font Awesome 6 (`fa-solid`, `aria-hidden="true"`). Cache PWA en v4 pour diffusion immédiate.
- **2026-11-25** — Logo officiel du Diocèse (`logo EAC Goma.png`) utilisé comme favicon, icône installable (192/512) et emblème d'en-tête. Génération des versions carrées via `scripts/generate-icons.ps1`. Cache PWA v5.
- **2026-11-25** — Placement du logo affiné : `padding: 6px` et centrage explicite pour retrouver l'empreinte de l'ancienne icône (~30 px sur desktop, ~22 px sur mobile). Ancien `font-size` responsive retiré. Cache PWA v6.
- **2026-11-25** — Guide complet de personnalisation visuelle : `docs/DESIGN_TOKENS.md` (polices, tailles, couleurs clair/sombre, valeurs en dur, procédure de modification).

## Licence / usage

Contenus liturgiques destinés à l'usage pastoral du Diocèse Anglican de Goma.
