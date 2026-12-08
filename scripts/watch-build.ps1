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

function Get-LatestStamp {
    $latest = [datetime]::MinValue
    foreach ($dir in $watchedDirs) {
        if (Test-Path -LiteralPath $dir) {
            Get-ChildItem -LiteralPath $dir -Recurse -File -ErrorAction SilentlyContinue | ForEach-Object {
                if ($_.LastWriteTime -gt $latest) { $latest = $_.LastWriteTime }
            }
        }
    }
    foreach ($file in $watchedFiles) {
        if (Test-Path -LiteralPath $file) {
            $stamp = (Get-Item -LiteralPath $file).LastWriteTime
            if ($stamp -gt $latest) { $latest = $stamp }
        }
    }
    return $latest
}

function Invoke-Build {
    $sourceApk = Join-Path $root 'android\app\build\outputs\apk\debug\app-debug.apk'
    $targetApk = Join-Path $env:USERPROFILE 'Downloads\Liturgie-Goma-0.0.1-debug.apk'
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
$lastSeen = Get-LatestStamp
$dirty = $false
$lastChangeAt = Get-Date

while ($true) {
    Start-Sleep -Seconds 10
    $stamp = Get-LatestStamp

    if ($stamp -gt $lastSeen) {
        $lastSeen = $stamp
        $dirty = $true
        $lastChangeAt = Get-Date
        Write-Log "Changement detecte ($($stamp.ToString('HH:mm:ss')))"
    }

    if ($dirty -and ((Get-Date) - $lastChangeAt).TotalSeconds -ge 30) {
        $dirty = $false
        $stampBeforeBuild = Get-LatestStamp
        Invoke-Build
        $stampAfterBuild = Get-LatestStamp

        # Une modification survenue pendant le build doit relancer un build.
        if ($stampAfterBuild -gt $stampBeforeBuild) {
            $dirty = $true
            $lastChangeAt = Get-Date
        }
        $lastSeen = $stampAfterBuild
    }
}
