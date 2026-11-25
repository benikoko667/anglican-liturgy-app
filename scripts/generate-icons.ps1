<#
  Génère les icônes carrées (favicon + PWA) à partir du logo officiel.
  Usage : powershell -File scripts/generate-icons.ps1  (depuis la racine du projet)
#>
Add-Type -AssemblyName System.Drawing

$root = Split-Path -Parent $PSScriptRoot
$sourcePath = Join-Path $root 'assets\icons\logo EAC Goma.png'
$iconsDir = Join-Path $root 'assets\icons'

if (-not (Test-Path $sourcePath)) {
  throw "Logo source introuvable : $sourcePath"
}

$targets = @(
  @{ Name = 'favicon.png';  Size = 64 },
  @{ Name = 'icon-192.png'; Size = 192 },
  @{ Name = 'icon-512.png'; Size = 512 }
)

$source = [System.Drawing.Image]::FromFile($sourcePath)
try {
  foreach ($target in $targets) {
    $size = $target.Size
    $canvas = New-Object System.Drawing.Bitmap($size, $size)
    $graphics = [System.Drawing.Graphics]::FromImage($canvas)
    $graphics.Clear([System.Drawing.Color]::Transparent)
    $graphics.InterpolationMode = [System.Drawing.Drawing2D.InterpolationMode]::HighQualityBicubic
    $graphics.SmoothingMode = [System.Drawing.Drawing2D.SmoothingMode]::HighQuality
    $graphics.PixelOffsetMode = [System.Drawing.Drawing2D.PixelOffsetMode]::HighQuality

    $box = [int]($size * 0.82)
    $scale = [Math]::Min($box / $source.Width, $box / $source.Height)
    $width = [int]($source.Width * $scale)
    $height = [int]($source.Height * $scale)
    $x = [int](($size - $width) / 2)
    $y = [int](($size - $height) / 2)

    $graphics.DrawImage($source, (New-Object System.Drawing.Rectangle($x, $y, $width, $height)))
    $canvas.Save((Join-Path $iconsDir $target.Name), [System.Drawing.Imaging.ImageFormat]::Png)
    Write-Output ("{0} générée ({1}x{1})" -f $target.Name, $size)

    $graphics.Dispose()
    $canvas.Dispose()
  }
} finally {
  $source.Dispose()
}
