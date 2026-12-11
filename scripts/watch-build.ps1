# Surveille les sources de l'application et reconstruit l'APK automatiquement.
#
# - Delai anti-rafale : 30 s apres la derniere modification detectee.
# - Le build (npm run android:build, environ 6 min) est lance en serie : jamais
#   deux builds en parallele. Une modification survenue pendant un build
#   declenche un nouveau build apres celui en cours.
# - L'APK final est copie dans le dossier Telechargements de l'utilisateur.
# - Journal : %LOCALAPPDATA%\LiturgieGoma\watch-build.log
# - Instance unique grace a un mutex global.

$ErrorActionPreference = 'Stop'

$root = Split-Path -Parent $PSScriptRoot
$logDir = Join-Path $env:LOCALAPPDATA 'LiturgieGoma'
New-Item -ItemType Directory -Force -Path $logDir | Out-Null
$logFile = Join-Path $logDir 'watch-build.log'

function Write-Log {
    param([string]$Message)
    $line = '{0} {1}' -f (Get-Date -Format 'yyyy-MM-dd HH:mm:ss'), $Message
    Add-Content -LiteralPath $logFile -Value $line -Encoding UTF8
}

$mutex = New-Object System.Threading.Mutex($false, 'Global\LiturgieGomaBuildWatcher')
if (-not $mutex.WaitOne(0)) {
    Write-Log 'Watcher deja actif, sortie de cette instance.'
    exit 0
}

$env:JAVA_HOME = Join-Path $env:LOCALAPPDATA 'Java\jdk-21'
$env:ANDROID_HOME = Join-Path $env:LOCALAPPDATA 'Android\Sdk'
$env:ANDROID_SDK_ROOT = $env:ANDROID_HOME
$env:Path = "$($env:JAVA_HOME)\bin;$($env:ANDROID_HOME)\platform-tools;$($env:ANDROID_HOME)\cmdline-tools\latest\bin;$env:Path"

# Sources surveillees (les dossiers generes www/, android/app/build/ et
# android/app/src/main/assets/public/ sont volontairement exclus).
$watchedDirs = @(
    (Join-Path $root 'js'),
    (Join-Path $root 'css'),
    (Join-Path $root 'assets'),
    (Join-Path $root 'android\app\src\main\res')
)

$watchedFiles = @(
    (Join-Path $root 'index.html'),
    (Join-Path $root 'manifest.json'),
    (Join-Path $root 'sw.js'),
    (Join-Path $root 'capacitor.config.json'),
    (Join-Path $root 'package.json'),
    (Join-Path $root 'android\app\build.gradle'),
    (Join-Path $root 'android\variables.gradle'),
    (Join-Path $root 'android\app\src\main\AndroidManifest.xml')
)

# Empreinte des sources : pour chaque fichier surveille, on retient son chemin,
# sa taille et son horodatage UTC. Un simple changement de l'un de ces champs
# modifie l'empreinte. On compare par egalite (et non par ordre), ce qui reste
# fiable meme si un fichier porte une date dans le futur (horloge corrigee,
# copie depuis une autre machine, etc.).
function Get-SourceSignature {
    $entries = New-Object System.Collections.Generic.List[string]
    foreach ($dir in $watchedDirs) {
        if (Test-Path -LiteralPath $dir) {
            Get-ChildItem -LiteralPath $dir -Recurse -File -ErrorAction SilentlyContinue | ForEach-Object {
                $entries.Add(('{0}|{1}|{2}' -f $_.FullName, $_.Length, $_.LastWriteTimeUtc.Ticks))
            }
        }
    }
    foreach ($file in $watchedFiles) {
        if (Test-Path -LiteralPath $file) {
            $item = Get-Item -LiteralPath $file
            $entries.Add(('{0}|{1}|{2}' -f $item.FullName, $item.Length, $item.LastWriteTimeUtc.Ticks))
        }
    }
    $entries.Sort([System.StringComparer]::Ordinal)
    return ($entries -join "`n")
}

function Invoke-Build {
    $sourceApk = Join-Path $root 'android\app\build\outputs\apk\debug\app-debug.apk'
    # Le nom du fichier copié suit la version déclarée dans package.json.
    $packageJson = Get-Content -LiteralPath (Join-Path $root 'package.json') -Raw | ConvertFrom-Json
    $targetApk = Join-Path $env:USERPROFILE ('Downloads\Liturgie-Goma-{0}-debug.apk' -f $packageJson.version)
    $startedAt = Get-Date

    Write-Log '=== Build APK demarre ==='
    Push-Location $root
    try {
        $output = & cmd /c 'npm run android:build 2>&1'
        $exitCode = $LASTEXITCODE
        foreach ($line in $output) {
            Add-Content -LiteralPath $logFile -Value $line -Encoding UTF8
        }

        if ($exitCode -ne 0) {
            Write-Log "Build ECHEC (code $exitCode) apres $([int]((Get-Date) - $startedAt).TotalSeconds)s"
            return
        }
        if (-not (Test-Path -LiteralPath $sourceApk)) {
            Write-Log "Build termine mais APK introuvable : $sourceApk"
            return
        }

        Copy-Item -LiteralPath $sourceApk -Destination $targetApk -Force
        $hash = (Get-FileHash -LiteralPath $targetApk -Algorithm SHA256).Hash
        Write-Log "Build OK en $([int]((Get-Date) - $startedAt).TotalSeconds)s"
        Write-Log "APK copie : $targetApk"
        Write-Log "SHA256 : $hash"
    } catch {
        Write-Log "Erreur pendant le build : $($_.Exception.Message)"
    } finally {
        Pop-Location
    }
}

Write-Log "Watcher demarre (racine : $root)"
$lastSignature = Get-SourceSignature
$dirty = $false
$lastChangeAt = Get-Date

while ($true) {
    Start-Sleep -Seconds 10
    $signature = Get-SourceSignature

    if ($signature -ne $lastSignature) {
        $lastSignature = $signature
        $dirty = $true
        $lastChangeAt = Get-Date
        Write-Log 'Changement detecte'
    }

    if ($dirty -and ((Get-Date) - $lastChangeAt).TotalSeconds -ge 30) {
        $dirty = $false
        $signatureBeforeBuild = Get-SourceSignature
        Invoke-Build
        $signatureAfterBuild = Get-SourceSignature

        # Une modification survenue pendant le build doit relancer un build.
        if ($signatureAfterBuild -ne $signatureBeforeBuild) {
            $dirty = $true
            $lastChangeAt = Get-Date
        }
        $lastSignature = $signatureAfterBuild
    }
}
