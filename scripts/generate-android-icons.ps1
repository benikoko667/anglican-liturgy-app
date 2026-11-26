<#
  Génère les icônes Android (launcher + adaptive) à partir du logo officiel.
  Usage : powershell -File scripts/generate-android-icons.ps1  (depuis la racine du projet)
#>
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$sourcePath = Join-Path $root 'assets\icons\logo EAC Goma.png'
$resDir = Join-Path $root 'android\app\src\main\res'

if (-not (Test-Path $sourcePath)) {
  throw "Logo source introuvable : $sourcePath"
}
if (-not (Test-Path $resDir)) {
  throw "Projet Android introuvable : lancez d'abord 'npx cap add android'"
}

$densities = @(
  @{ Folder = 'mipmap-mdpi'; Legacy = 48; Foreground = 108 },
  @{ Folder = 'mipmap-hdpi'; Legacy = 72; Foreground = 162 },
  @{ Folder = 'mipmap-xhdpi'; Legacy = 96; Foreground = 216 },
  @{ Folder = 'mipmap-xxhdpi'; Legacy = 144; Foreground = 324 },
  @{ Folder = 'mipmap-xxxhdpi'; Legacy = 192; Foreground = 432 }
)

$source = [System.Drawing.Image]::FromFile($sourcePath)
try {
  foreach ($density in $densities) {
    $folder = Join-Path $resDir $density.Folder
    if (-not (Test-Path $folder)) {
      New-Item -ItemType Directory -Path $folder | Out-Null
    }

    $targets = @(
      @{ Name = 'ic_launcher.png'; Size = $density.Legacy; Ratio = 0.82; Round = $false },
      @{ Name = 'ic_launcher_round.png'; Size = $density.Legacy; Ratio = 0.78; Round = $true },
      @{ Name = 'ic_launcher_foreground.png'; Size = $density.Foreground; Ratio = 0.66; Round = $false }
    )

    foreach ($target in $targets) {
      $size = [int]$target.Size
      $canvas = New-Object System.Drawing.Bitmap($size, $size)
      $graphics = [System.Drawing.Graphics]::FromImage($canvas)

      try {
        $graphics.Clear([System.Drawing.Color]::Transparent)
        $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
        $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
        $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

        if ($target.Round) {
          $clip = New-Object System.Drawing.Drawing2D.GraphicsPath
          $clip.AddEllipse(0, 0, $size, $size)
          $graphics.SetClip($clip)
        }

        $box = [int]($size * $target.Ratio)
        $scale = [Math]::Min($box / $source.Width, $box / $source.Height)
        $width = [int]($source.Width * $scale)
        $height = [int]($source.Height * $scale)
        $x = [int](($size - $width) / 2)
        $y = [int](($size - $height) / 2)

        $graphics.DrawImage($source, (New-Object System.Drawing.Rectangle($x, $y, $width, $height)))
        $canvas.Save((Join-Path $folder $target.Name), [System.Drawing.Imaging.ImageFormat]::Png)
        Write-Output ("{0}/{1} générée ({2}x{2})" -f $density.Folder, $target.Name, $size)
      } finally {
        $graphics.Dispose()
        $canvas.Dispose()
      }
    }
  }
} finally {
  $source.Dispose()
}
