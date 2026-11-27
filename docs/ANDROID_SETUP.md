# Build Android sans Android Studio

Android Studio n’est **pas obligatoire**. Le code s’édit dans VS Code ; la compilation utilise le wrapper Gradle fourni dans `android/`.

Ce qui est réellement requis :

- **JDK 17**
- **Android SDK** en ligne de commande :
  - `platform-tools` (fournit `adb`)
  - `platforms;android-35`
  - `build-tools;35.0.0`
  - licences acceptées
- Node et npm (déjà présents)

Android Studio reste utile pour le debugger visuel, mais n’est plus nécessaire pour générer l’APK.

## 1. Installer le SDK sans Android Studio

Télécharger les **Android SDK Command-line Tools** depuis le site Android, puis les décompresser dans :

```text
%LOCALAPPDATA%\Android\Sdk\cmdline-tools\latest\
```

## 2. Configurer l’environnement (PowerShell)

```powershell
$env:JAVA_HOME = "C:\Program Files\Java\jdk-17"
$env:ANDROID_HOME = "$env:LOCALAPPDATA\Android\Sdk"
$env:Path += ";$env:JAVA_HOME\bin;$env:ANDROID_HOME\cmdline-tools\latest\bin;$env:ANDROID_HOME\platform-tools"
```

Pour rendre ces variables permanentes pour l’utilisateur :

```powershell
[Environment]::SetEnvironmentVariable("JAVA_HOME", "C:\Program Files\Java\jdk-17", "User")
[Environment]::SetEnvironmentVariable("ANDROID_HOME", "$env:LOCALAPPDATA\Android\Sdk", "User")
```

## 3. Accepter les licences et installer les paquets

```powershell
sdkmanager --licenses
sdkmanager "platform-tools" "platforms;android-35" "build-tools;35.0.0"
```

Vérifier :

```powershell
java -version
adb --version
sdkmanager --list_installed
```

## 4. Compiler depuis VS Code

Dans le terminal intégré, à la racine du projet :

```bash
npm test
npm run android:build
```

Le wrapper Gradle (`gradle-8.11.1`) est téléchargé automatiquement au premier lancement.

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
| `JAVA_HOME is not set` | Définir `JAVA_HOME` vers le JDK 17. |
| `SDK location not found` | Définir `ANDROID_HOME` vers `AppData\Local\Android\Sdk`. |
| `adb n’est pas reconnu` | Ajouter `%ANDROID_HOME%\platform-tools` au `Path`. |
| Échec de licence SDK | Relancer `sdkmanager --licenses` et accepter toutes les licences. |
| Premier build très long | Normal : Gradle 8.11.1 est téléchargé une seule fois. |
| L’appareil n’apparaît pas | Vérifier le câble, le mode développeur et `adb devices`. |

## Liens utiles

- [Capacitor — Android platform](https://capacitorjs.com/docs/android)
- [Capacitor — Workflow](https://capacitorjs.com/docs/basics/workflow)
