# AppInfo — Liturgie Goma

Document de référence sur la création et le fonctionnement technique de l’application.

## 1. Objet

**Liturgie Goma** est une application liturgique trilingue (Français / English / Kiswahili) pour la Paroisse de la Trinité du Diocèse Anglican de Goma.

Objectifs :

- fournir les textes liturgiques officiels sur mobile ;
- fonctionner hors ligne après la première ouverture ;
- respecter la date du calendrier de l’appareil ;
- permettre une utilisation simple en assemblée (pasteur/officiant ou fidèle).

## 2. Identité de version

- Version applicative : `1.0.0`
- Android `versionCode` : `2`
- Android `versionName` : `1.0.0`
- Package Android : `org.anglican.goma.liturgie`
- Nom affiché : `Liturgie Goma`
- Révision cache PWA : `APP_VERSION` dans `sw.js` (à incrémenter à chaque changement de fichier servi)

## 3. Stack technique

Application volontairement simple, sans framework :

- HTML statique : `index.html`, `reset-cache.html`
- CSS : `css/design-system.css`, `css/components.css`, `css/responsive.css`
- JavaScript modules ES natifs : `js/app.js`, `js/state.js`, `js/liturgical-engine.js`, `js/ui-renderer.js`, `js/data/*.js`
- PWA : `manifest.json` + `sw.js`
- Android : Capacitor 7 + projet natif `android/`
- Tests : Node.js (`node --test tests/smoke-test.mjs`)

Aucune étape de build n’est nécessaire pour la version web. Le build Android copie les fichiers servis dans `www/` puis compile l’APK.

## 4. Sources liturgiques

Règle principale : **FR/EN = textes sources officiels**, recopiés du livre du diocèse, jamais traduits depuis le swahili.

Source canonique :

> *Culte Bilingue — Service of the Word et Sainte Cène*, Diocèse de Goma, 2022.

Implémentation :

- `js/data/canonical-prayers.js` : source unique des prières FR/EN recopiées (confession, absolution, Gloria, Credo des Apôtres, Credo de Nicée, Notre Père), avec référence de page.
- Les colonnes FR et EN sont conservées séparément (pas d’harmonisation).
- Le swahili est une version de travail ou complète une étape absente des deux livres.
- Les extraits provisoires du lectionnaire portent `provenance: 'provisoire'`.
- Aucune prière/récitation affichée ne doit être tronquée (`...` interdit dans les textes retenus).

Politique détaillée : `docs/TRANSLATION_POLICY.md`.

## 5. Structure du projet

```text
index.html                    Interface principale
reset-cache.html              Réinitialisation PWA autonome
manifest.json                 Métadonnées PWA
sw.js                         Service worker / cache
capacitor.config.json         Configuration Capacitor
package.json                  Scripts npm / dépendances Capacitor

js/
  app.js                      Routage, événements, rendu, PWA, retour Android
  splash.js                   Calque de démarrage (GIF ou logo animé)
  state.js                    État global + localStorage
  liturgical-engine.js        Date du jour, saisons, cycles A/B/C
  ui-renderer.js              Rendu HTML des vues
  data/
    canonical-prayers.js      Prières canoniques FR/EN
    morning-worship.js        Culte du matin / service de la Parole
    holy-communion.js         Sainte Cène
    daily-offices.js          Offices quotidiens
    marriage-rite.js          Rite du mariage
    calendar-data.js          Calendrier / lectionnaire

css/
  design-system.css           Variables, thèmes, typographie
  components.css              Composants UI
  responsive.css              Adaptation mobile/tablette/desktop
  splash.css                  Styles du calque de démarrage

assets/icons/                 Logo officiel et icônes PWA
assets/splash.gif             (optionnel) animation de démarrage
android/                      Projet Android natif Capacitor
scripts/                      Préparation web, icônes, audit, watcher de build
.githooks/post-commit         Push automatique après chaque commit
tests/smoke-test.mjs          Tests de non-régression
docs/                         Guides Android, design, traduction
Sources/                      PDF de travail (non déployés)
```

## 6. Fonctionnement applicatif

### Routage

Navigation par hash, conservée au rafraîchissement :

```text
index.html#view=home
index.html#view=calendar
index.html#view=service_viewer&service=holy_communion&step=0
index.html#view=daily_offices&service=office_morning
index.html#view=calendar&date=2026-09-20
```

Le bouton retour matériel Android est branché sur l’historique de l’application.

### État

`js/state.js` persiste dans `localStorage` :

- thème (clair/sombre)
- taille de police
- langue
- rôle (prêtre/officiant ou assemblée)
- vue/cultes actifs

### Calendrier

`js/liturgical-engine.js` calcule la liturgie à partir de la date de l’appareil (Pâques Meeus, Avent, Carême, Pentecôte, Trinité, cycle A/B/C). L’app suit le changement de jour.

### Rendu

`js/ui-renderer.js` produit le HTML des vues. `js/app.js` écoute les actions (`data-action`, `data-view`, `data-lang`, `data-role`) et re-rend selon l’état.

## 7. Processus de création (résumé opérationnel)

1. **Cadrage** : PWA trilingue FR/EN/SW, textes FR/EN officiels Goma 2022, fonctionnement offline, date appareil.
2. **Structure statique** : mise en place HTML/CSS/JS sans framework pour simplicité et robustesse.
3. **Données liturgiques** : intégration des cultes/offices/calendrier ; centralisation des prières canoniques dans `js/data/canonical-prayers.js`.
4. **Moteur liturgique** : calcul des saisons/cycles depuis la date locale.
5. **UI/UX mobile** : mise en page statique, zones tactiles 44 px, safe-area, en-tête mobile réorganisé, police contrôlée.
6. **PWA** : manifest, icônes, service worker `network-first` pour les fichiers app, bouton de mise à jour, page `reset-cache.html`.
7. **Android** : ajout Capacitor, génération projet `android/`, préparation `www/` via `scripts/prepare-web.mjs`, icônes/splash depuis le logo officiel.
8. **Qualité** : tests `npm test` + audit des textes canoniques.
9. **Livraison** : build APK debug, installation sur appareil, vérification mobile réelle.

## 8. Lancer en local (web)

Prérequis : Python (ou tout serveur statique).

```bash
python -m http.server 8000
```

Ouvrir : <http://localhost:8000>

> Ne pas ouvrir en `file://` : les modules ES nécessitent un serveur.

## 9. PWA / mises à jour

- `APP_VERSION` dans `sw.js` = version du cache. L’incrémenter à chaque modification de fichier servi.
- Stratégie : fichiers app en `network-first` (`cache: 'reload'`), CDN en `stale-while-revalidate`.
- Vérification de mise à jour : chargement, focus, retour d’onglet, intervalle 60 s.
- Si une ancienne version persiste : ouvrir `http://localhost:8000/reset-cache.html` ou utiliser « Forcer la mise à jour ».

## 10. Android / Capacitor

### Prérequis

- JDK 21
- Android SDK command-line (`platform-tools`, `platforms;android-35`, `build-tools;35.0.0`)
- Node/npm

Android Studio n’est pas requis. Voir `docs/ANDROID_SETUP.md`.

### Variables d’environnement (PowerShell)

```powershell
$env:JAVA_HOME = "$env:LOCALAPPDATA\Java\jdk-21"
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
$env:ANDROID_SDK_ROOT = $env:ANDROID_HOME
$env:Path = "$env:JAVA_HOME\bin;$env:ANDROID_HOME\platform-tools;$env:ANDROID_HOME\cmdline-tools\latest\bin;$env:Path"
```

### Commandes

```bash
npm run cap:sync      # prépare www/ puis synchronise Android
npm run android:build # génère l’APK debug
npm run android:install
npm run android:run
```

APK debug :

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

### Installation sans fil (ADB)

```powershell
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" connect <ip:port>
& "$env:LOCALAPPDATA\Android\Sdk\platform-tools\adb.exe" install -r "$env:USERPROFILE\Downloads\Liturgie-Goma-1.0.0-debug.apk"
```

### Automatisation locale

- **Push automatique** : `core.hooksPath = .githooks` ; `.githooks/post-commit` pousse la branche courante après chaque commit (journal `.git/auto-push.log`).
- **Rebuild automatique** : `scripts/watch-build.ps1` reconstruit l’APK 30 s après la dernière modification des sources suivies, puis copie l’APK dans `Downloads` (journal `%LOCALAPPDATA%\LiturgieGoma\watch-build.log`).
- Démarrage à l’ouverture de session : valeur `LiturgieGomaBuildWatcher` dans `HKCU\Software\Microsoft\Windows\CurrentVersion\Run`.
- Commande manuelle : `npm run watch:build`.

## 11. Checklist avant livraison

- [ ] `npm test` passe.
- [ ] Textes FR/EN conformes à la source Goma (pas de traduction SW, pas de `...`).
- [ ] `APP_VERSION` incrémenté dans `sw.js` si un fichier servi a changé.
- [ ] `versionCode`/`versionName` cohérents pour une distribution Android.
- [ ] APK rebuildé après changement Android/web.
- [ ] Vérification sur appareil réel : affichage, navigation, compilation mariage, zoom/police, hors ligne.

## 12. Contraintes connues

- Les polices Google/Font Awesome sont chargées via CDN : pour un hors-ligne total dès la première ouverture, les embarquer localement.
- Les extraits `provenance: 'provisoire'` du lectionnaire doivent être remplacés quand les livres complets v2 sont disponibles.
- Le démarrage Android utilise une image statique du logo pour le splash natif (`Theme.SplashScreen`). Un GIF ne peut pas y être joué directement : il est pris en charge par le calque web `css/splash.css` + `js/splash.js` (`assets/splash.gif`), avec repli sur le logo animé.
- L’app respecte le zoom/accessibilité WebView ; la taille de texte peut aussi être influencée par les réglages système Android.
