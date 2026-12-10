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
- Affichage mobile statique au 1:1, sans zoom automatique : en-tête réorganisé, zones tactiles de 44 px, encoches et barre gestuelle prises en compte.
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
| Régénérer les icônes Android | `powershell -ExecutionPolicy Bypass -File scripts/generate-android-icons.ps1` |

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

### En ligne (GitHub Pages)

L’application web est publiée automatiquement à chaque push sur `main` par le
workflow [`.github/workflows/pages.yml`](.github/workflows/pages.yml) :

**https://benikoko667.github.io/anglican-liturgy-app/**

Le workflow assemble le dossier `www/` avec `scripts/prepare-web.mjs`, puis
déploie l’artefact sur GitHub Pages. Aucune dépendance npm n’est nécessaire.

### APK Android

Le dernier APK signé (debug) est attaché aux releases GitHub :

**https://github.com/benikoko667/anglican-liturgy-app/releases/latest**

### Hébergement statique manuel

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

## Android (Capacitor)

La version **0.0.1** cible un APK Android autonome : les fichiers web sont embarqués dans l’application, qui fonctionne hors ligne sans serveur.

### Prérequis

- JDK 21
- SDK Android en ligne de commande (35+) — **Android Studio est facultatif**, voir [`docs/ANDROID_SETUP.md`](docs/ANDROID_SETUP.md)
- Node et npm (déjà disponibles dans l’environnement de développement)

### Commandes

```bash
npm run android:build    # synchronise puis génère l’APK debug
npm run android:install  # installe l’APK sur l’appareil branché
npm run android:run      # build + install + lancement via adb
```

Le projet natif se trouve dans `android/`. L’APK debug est généré dans :

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

Android Studio n’est pas nécessaire. Si vous l’avez installé, `npm run cap:open` ouvre tout de même le projet dans l’IDE.

### Configuration

| Fichier | Rôle |
| --- | --- |
| `capacitor.config.json` | `appId` = `org.anglican.goma.liturgie`, `appName` = `Liturgie Goma`, `webDir` = `www` |
| `scripts/prepare-web.mjs` | Copie uniquement les fichiers servis dans `www/` |
| `android/app/build.gradle` | `versionCode 1`, `versionName "0.0.1"` |
| `js/app.js` | Branche le bouton retour matériel Android sur l’historique de l’application |
| `scripts/generate-android-icons.ps1` | Génère les icônes launcher et adaptatives depuis le logo officiel |

Le dossier `www/` est généré et ignoré par Git. Les PDF de `Sources/`, les tests et `node_modules/` ne sont pas embarqués dans l’APK.

### Écran de démarrage animé

Le splash natif Android (`Theme.SplashScreen`) reste une **image statique** du logo. Pour animer le démarrage, l’application superpose un calque web (`css/splash.css` + `js/splash.js`) :

1. déposer le GIF dans `assets/splash.gif` ;
2. `npm run cap:sync` puis reconstruire l’APK.

Le GIF est joué automatiquement. S’il est absent, ou si le système demande une réduction des animations, le logo officiel « respire » à la place. Le calque se retire dès le premier rendu (800 ms minimum, 3,5 s maximum). En développement, `?nosplash=1` le désactive.

### Automatisation Git et APK

- **Auto-push** : le hook `.githooks/post-commit` pousse chaque commit vers `origin`. Il est activé par `git config core.hooksPath .githooks` (déjà fait sur ce poste). Journal : `.git/auto-push.log`.
- **Rebuild automatique** : `scripts/watch-build.ps1` surveille `js/`, `css/`, `assets/`, `android/app/src/main/res/` et les fichiers de configuration Android. Après 30 s sans modification, il lance `npm run android:build`, copie l’APK dans `%USERPROFILE%\Downloads\Liturgie-Goma-0.0.1-debug.apk` et journalise dans `%LOCALAPPDATA%\LiturgieGoma\watch-build.log`.
- Le watcher démarre à l’ouverture de session via `HKCU\Software\Microsoft\Windows\CurrentVersion\Run` (valeur `LiturgieGomaBuildWatcher`).
- Lancement manuel : `npm run watch:build`.
- Arrêt :
  ```powershell
  Get-CimInstance Win32_Process |
    Where-Object { $_.CommandLine -like '*watch-build.ps1*' } |
    ForEach-Object { Stop-Process -Id $_.ProcessId -Force }
  ```

Le build dure environ 6 minutes ; il est lancé en série (jamais deux à la fois). Une modification faite pendant un build déclenche un nouveau build ensuite.

### Mises à jour

Toute modification des fichiers web doit être suivie de :

1. `npm run cap:sync` ;
2. un incrément de `APP_VERSION` dans `sw.js` ;
3. un incrément de `versionCode` dans `android/app/build.gradle` avant de distribuer un nouvel APK.

> Pour un hors-ligne complet lors de la première ouverture, les polices Google et Font Awesome devront être embarquées localement plutôt que chargées depuis leur CDN.

## Utilisation

1. Ouvrir l’application (web ou APK Android).
2. Choisir la langue : **FR**, **EN** ou **SW**.
3. Choisir le rôle : **Pasteur / Officiant** ou **Assemblée / Fidèle**.
4. Depuis l’accueil, ouvrir un culte (ex. *Service de la Parole*, *Sainte Cène*), les offices quotidiens, le calendrier ou le rite du mariage.
5. Dans un culte, naviguer par étapes avec **Précédent/Suivant** ou activer le mode continu.
6. Dans le calendrier, la date du jour est utilisée par défaut ; une date peut être simulée pour consultation.
7. Dans le rite du mariage, renseigner les noms/options puis appuyer sur **Compiler le rite**.
8. Pour une ancienne version affichée en PWA, utiliser **Forcer la mise à jour** ou ouvrir `reset-cache.html`.

Documentation technique complète : [`AppInfo.md`](AppInfo.md). Guide Android : [`docs/ANDROID_SETUP.md`](docs/ANDROID_SETUP.md).
