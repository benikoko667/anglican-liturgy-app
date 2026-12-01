# Build Android sans Android Studio

Android Studio n’est **pas obligatoire**. Le code s’édit dans VS Code ; la compilation utilise le wrapper Gradle fourni dans `android/`.

Ce qui est réellement requis :

- **JDK 21** (Capacitor 7 compile ses modules avec `sourceCompatibility 21`)
- **Android SDK** en ligne de commande :
  - `platform-tools` (fournit `adb`)
  - `platforms;android-35`
  - `build-tools;35.0.0`
  - licences acceptées
- Node et npm (déjà présents)

Android Studio reste utile pour le debugger visuel, mais n’est plus nécessaire pour générer l’APK.

## 1. Installer le SDK sans Android Studio

`%LOCALAPPDATA%` n’est **pas un dossier à créer** : c’est une variable Windows qui pointe vers :

```text
C:\Users\Béni Ntibonera\AppData\Local
```

- Dans l’**Explorateur Windows**, taper `%LOCALAPPDATA%` dans la barre d’adresse puis Entrée.
- Dans **PowerShell**, utiliser `$env:LOCALAPPDATA`.
- Dans une boîte de dialogue d’extraction, utiliser le chemin complet ci-dessus.

Télécharger les **Android SDK Command-line Tools** (fichier `commandlinetools-win-...zip`), puis décompresser **sans conserver le dossier imbriqué**.

Résultat attendu :

```text
C:\Users\Béni Ntibonera\AppData\Local\Android\Sdk\cmdline-tools\latest\bin\sdkmanager.bat
C:\Users\Béni Ntibonera\AppData\Local\Android\Sdk\cmdline-tools\latest\bin\android.exe
```

Si vous obtenez `...\latest\cmdline-tools\bin\sdkmanager.bat`, il faut remonter le contenu d’un niveau. Depuis la version 23 des outils, `sdkmanager` est déprécié au profit de `android sdk` ; les deux binaries sont présents.

Commande PowerShell complète (remplacer le chemin du ZIP si nécessaire) :

```powershell
$zip = (Get-ChildItem "$env:USERPROFILE\Downloads" -Filter 'commandlinetools-win-*.zip' | Select-Object -First 1).FullName
$tmp = Join-Path $env:TEMP 'android-cmdline-tools'
$dest = Join-Path $env:LOCALAPPDATA 'Android\Sdk\cmdline-tools\latest'

Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue
Expand-Archive $zip -DestinationPath $tmp
New-Item -ItemType Directory -Force -Path $dest | Out-Null
$nested = Join-Path $tmp 'cmdline-tools'
if (Test-Path (Join-Path $nested 'bin\sdkmanager.bat')) {
  Get-ChildItem $nested -Force | Move-Item -Destination $dest -Force
} else {
  Get-ChildItem $tmp -Force | Move-Item -Destination $dest -Force
}

Test-Path "$dest\bin\sdkmanager.bat"
```

La dernière commande doit afficher `True`.

## 2. Configurer l’environnement (PowerShell)

Le JDK installé sur cette machine est dans `%LOCALAPPDATA%`, pas dans `Program Files` :

```powershell
$env:JAVA_HOME = "$env:LOCALAPPDATA\Java\jdk-21"
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
$env:Path = "$env:JAVA_HOME\bin;$env:ANDROID_HOME\cmdline-tools\latest\bin;$env:ANDROID_HOME\platform-tools;$env:Path"
```

Pour rendre ces variables permanentes pour l’utilisateur (à faire une seule fois) :

```powershell
$javaHome = "$env:LOCALAPPDATA\Java\jdk-21"
$sdk = "$env:LOCALAPPDATA\Android\Sdk"
[Environment]::SetEnvironmentVariable("JAVA_HOME", $javaHome, "User")
[Environment]::SetEnvironmentVariable("ANDROID_HOME", $sdk, "User")

$path = [Environment]::GetEnvironmentVariable("Path", "User")
foreach ($p in @("$javaHome\bin", "$sdk\cmdline-tools\latest\bin", "$sdk\platform-tools")) {
  if ($path -notlike "*$p*") { $path = "$path;$p" }
}
[Environment]::SetEnvironmentVariable("Path", $path, "User")
```

> Capacitor 7 exige Java 21. Gradle 8.11.1 / AGP 8.7.2 **ne supportent pas Java 27**. Si plusieurs JDK sont installés, `JAVA_HOME` doit pointer vers le 21.

## 3. Installer les paquets SDK

Les licences sont acceptées automatiquement lors de la première installation. Avec la version 23 des Command-line Tools, utiliser le nouveau CLI `android` :

```powershell
$android = "$env:ANDROID_HOME\cmdline-tools\latest\bin\android.exe"
& $android --no-metrics sdk install "platform-tools"
& $android --no-metrics sdk install "platforms;android-35"
& $android --no-metrics sdk install "build-tools;35.0.0"
```

Vérifier :

```powershell
java -version
adb --version
& "$env:ANDROID_HOME\cmdline-tools\latest\bin\android.exe" --no-metrics sdk list --installed
```

## 4. Compiler depuis VS Code

Dans le terminal intégré, à la racine du projet :

```bash
npm test
npm run android:build
```

Le wrapper Gradle (`gradle-8.11.1`) est téléchargé automatiquement au premier lancement. Le délai réseau du wrapper a été porté à 120 s dans `android/gradle/wrapper/gradle-wrapper.properties` pour les connexions lentes.

Le dossier utilisateur contient un `é` (`Béni`). AGP refuse normalement un chemin non ASCII sur Windows ; `android/gradle.properties` contient donc `android.overridePathCheck=true`. La même configuration force IPv4 pour Gradle (`-Djava.net.preferIPv4Stack=true`), car la résolution IPv6 de `dl.google.com` peut échouer selon le réseau.

APK généré :

```text
android/app/build/outputs/apk/debug/app-debug.apk
```

## 5. Installer sur un appareil ou émulateur

Brancher l’appareil avec le mode développeur actif, puis :

```bash
adb devices
npm run android:install
```

Pour compiler, installer et lancer en une seule commande :

```bash
npm run android:run
```

Pour voir les logs en direct :

```bash
adb logcat
```

## Dépannage rapide

| Symptôme | Action |
| --- | --- |
| `JAVA_HOME is not set` | Définir `JAVA_HOME` vers `%LOCALAPPDATA%\Java\jdk-21`, pas vers un JDK 27. |
| `SDK location not found` | Définir `ANDROID_HOME` vers `AppData\Local\Android\Sdk`. |
| `adb n’est pas reconnu` | Ajouter `%ANDROID_HOME%\platform-tools` au `Path`. |
| `sdkmanager` affiche un avertissement de dépréciation | Utiliser `android.exe --no-metrics sdk install ...`. |
| Timeout au téléchargement de Gradle | Le délai est déjà à 120 s ; vérifier le réseau ou pré-placer le ZIP dans `~/.gradle/wrapper/dists/gradle-8.11.1-all/`. |
| Premier build très long | Normal : Gradle et les dépendances Android sont téléchargés une seule fois. |
| `Your project path contains non-ASCII characters` | Vérifier `android.overridePathCheck=true` dans `android/gradle.properties`. |
| L’appareil n’apparaît pas | Vérifier le câble, le mode développeur et `adb devices`. |

## Liens utiles

- [Capacitor — Android platform](https://capacitorjs.com/docs/android)
- [Capacitor — Workflow](https://capacitorjs.com/docs/basics/workflow)
