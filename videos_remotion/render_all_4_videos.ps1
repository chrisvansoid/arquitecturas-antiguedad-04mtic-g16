# Renderiza los 4 vídeos explicativos (~5 min c/u) de 04MTIC usando Remotion + FFmpeg del sistema.
# Uso: powershell -ExecutionPolicy Bypass -File .\render_all_4_videos.ps1

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$jobs = @(
  @{ Comp = "Bloque01Prehistoria";    Audio = "public\audio\bed_01_5min.mp3"; Out = "out\bloque_01_prehistoria_04mtic.mp4";    Seq = "out\_seq_b1" },
  @{ Comp = "Bloque02Fluviales";      Audio = "public\audio\bed_02_5min.mp3"; Out = "out\bloque_02_fluviales_04mtic.mp4";      Seq = "out\_seq_b2" },
  @{ Comp = "Bloque03Grecia";         Audio = "public\audio\bed_03_5min.mp3"; Out = "out\bloque_03_grecia_04mtic.mp4";         Seq = "out\_seq_b3" },
  @{ Comp = "Bloque04RomaPatrimonio"; Audio = "public\audio\bed_04_5min.mp3"; Out = "out\bloque_04_roma_patrimonio_04mtic.mp4"; Seq = "out\_seq_b4" }
)

foreach ($j in $jobs) {
  Write-Host "=== Renderizando $($j.Comp) (7200 frames = 5:00 min) ==="
  npx.cmd remotion render $j.Comp $j.Seq --sequence --image-format=jpeg --jpeg-quality=86 --concurrency=8 --overwrite
  if ($LASTEXITCODE -ne 0) { throw "Error renderizando $($j.Comp)" }

  # Detecta el padding de digitos generado por Remotion (para 7200 frames es %04d: element-0000.jpeg)
  $first = Get-ChildItem $j.Seq -Filter "element-*.jpeg" | Select-Object -First 1
  if (-not $first) { throw "No se encontraron fotogramas en $($j.Seq)" }
  $digits = ($first.BaseName -replace "element-","").Length
  $pattern = "$($j.Seq)\element-%0${digits}d.jpeg"

  Write-Host "=== Codificando MP4 H.264 + AAC faststart: $($j.Out) ==="
  ffmpeg -y -framerate 24 -start_number 0 -i $pattern -i $j.Audio `
    -filter_complex "[1:a]volume=0.22,afade=t=in:st=0:d=1.2,afade=t=out:st=297.5:d=2.5[aout]" `
    -map 0:v:0 -map "[aout]" -c:v libx264 -preset fast -crf 21 -pix_fmt yuv420p `
    -c:a aac -b:a 192k -movflags +faststart -shortest $j.Out
  if ($LASTEXITCODE -ne 0) { throw "Error FFmpeg en $($j.Out)" }

  Remove-Item -Recurse -Force $j.Seq -ErrorAction SilentlyContinue
  $info = Get-Item $j.Out
  Write-Host ("OK: {0} ({1:N2} MB)" -f $info.Name, ($info.Length / 1MB))
}
Write-Host "=== TODOS LOS 4 VIDEOS DE 5 MINUTOS RENDERIZADOS CON EXITO ==="
