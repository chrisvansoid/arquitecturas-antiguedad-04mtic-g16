# Renderiza los 4 vídeos explicativos dinámicos de 04MTIC con sincronía exacta por acto
# (Remotion --sequence + FFprobe + FFmpeg mezcla de voz Clío + música suave).
# Uso: powershell -ExecutionPolicy Bypass -File .\render_all_4_videos.ps1 [-Only "b1"]

param(
  [string]$Only = ""
)

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$jobs = @(
  @{ Key = "b1"; Comp = "Bloque01Prehistoria";    Music = "public\audio\bed_01_5min.mp3"; Out = "out\bloque_01_prehistoria_04mtic.mp4";    Seq = "out\_seq_b1"; Prefix = "b1" },
  @{ Key = "b2"; Comp = "Bloque02Fluviales";      Music = "public\audio\bed_02_5min.mp3"; Out = "out\bloque_02_fluviales_04mtic.mp4";      Seq = "out\_seq_b2"; Prefix = "b2" },
  @{ Key = "b3"; Comp = "Bloque03Grecia";         Music = "public\audio\bed_03_5min.mp3"; Out = "out\bloque_03_grecia_04mtic.mp4";         Seq = "out\_seq_b3"; Prefix = "b3" },
  @{ Key = "b4"; Comp = "Bloque04RomaPatrimonio"; Music = "public\audio\bed_04_5min.mp3"; Out = "out\bloque_04_roma_patrimonio_04mtic.mp4"; Seq = "out\_seq_b4"; Prefix = "b4" }
)

if ($Only -ne "") {
  $jobs = $jobs | Where-Object { $_.Key -eq $Only }
}

foreach ($j in $jobs) {
  Write-Host "`n============================================================"
  Write-Host "=== PROCESANDO $($j.Comp) ==="

  # 1. Medir duración exacta de los 5 actos de voz (ElevenLabs) con ffprobe
  $voicePaths = @()
  $durs = @()
  $allExist = $true
  for ($a = 1; $a -le 5; $a++) {
    $vp = "public\audio\voices\$($j.Prefix)_acto$a.mp3"
    if (Test-Path $vp) {
      $durStr = & ffprobe -v error -show_entries format=duration -of default=noprint_wrappers=1:nokey=1 $vp
      $durVal = [Math]::Round([double]::Parse($durStr.Trim(), [System.Globalization.CultureInfo]::InvariantCulture), 2)
      $voicePaths += $vp
      $durs += $durVal
      Write-Host ("  Acto {0}: {1}s ({2})" -f $a, $durVal, $vp)
    } else {
      $allExist = $false
      Write-Host ("  AVISO: falta {0}" -f $vp)
    }
  }

  if (-not $allExist) {
    throw "Faltan archivos de voz para $($j.Comp). Genera primero las locuciones en public\audio\voices\."
  }

  # Calcular offsets exactos (mismo cálculo que buildActTimings en src/utils/timing.ts)
  $cursor = 0.4
  $breathGap = 0.45
  $offsetsMs = @()
  foreach ($d in $durs) {
    $offsetsMs += [int][Math]::Round($cursor * 1000)
    $cursor = $cursor + $d + $breathGap
  }
  $totalSec = [Math]::Round($cursor + 0.6, 2)
  $fadeOutStart = [Math]::Max(0, [Math]::Round($totalSec - 2.5, 2))
  Write-Host ("  Duración total sincronizada: {0}s ({1:mm\:ss})" -f $totalSec, [TimeSpan]::FromSeconds($totalSec))

  # 2. Escribir JSON de props temporales con actDurationsSec exactos (sin voiceFiles dentro de Remotion para evitar bug de ffmpeg interno)
  $propsPath = "out\_props_$($j.Key).json"
  @{ actDurationsSec = $durs; voiceFiles = @() } | ConvertTo-Json -Compress | Set-Content -Path $propsPath -Encoding ASCII

  # 3. Renderizar fotogramas con Remotion (--sequence)
  Write-Host "=== Renderizando fotogramas JPEG con Remotion ==="
  npx.cmd remotion render $j.Comp $j.Seq --props=$propsPath --sequence --image-format=jpeg --jpeg-quality=86 --concurrency=8 --overwrite
  if ($LASTEXITCODE -ne 0) { throw "Error renderizando $($j.Comp)" }

  $first = Get-ChildItem $j.Seq -Filter "element-*.jpeg" | Select-Object -First 1
  if (-not $first) { throw "No se encontraron fotogramas en $($j.Seq)" }
  $digits = ($first.BaseName -replace "element-","").Length
  $pattern = "$($j.Seq)\element-%0${digits}d.jpeg"

  # 4. Mezclar 5 actos de voz a sus offsets exactos + cama musical suave + codificar H.264/AAC faststart
  Write-Host "=== Mezclando voz de Clío + música y codificando $($j.Out) ==="
  $fc = "[1:a]atrim=0:$totalSec,volume=0.14,afade=t=in:st=0:d=1.2,afade=t=out:st=${fadeOutStart}:d=2.5[mus];"
  $fc += "[2:a]adelay=$($offsetsMs[0])|$($offsetsMs[0]),volume=1.18[v1];"
  $fc += "[3:a]adelay=$($offsetsMs[1])|$($offsetsMs[1]),volume=1.18[v2];"
  $fc += "[4:a]adelay=$($offsetsMs[2])|$($offsetsMs[2]),volume=1.18[v3];"
  $fc += "[5:a]adelay=$($offsetsMs[3])|$($offsetsMs[3]),volume=1.18[v4];"
  $fc += "[6:a]adelay=$($offsetsMs[4])|$($offsetsMs[4]),volume=1.18[v5];"
  $fc += "[v1][v2][v3][v4][v5]amix=inputs=5:duration=longest:dropout_transition=0:normalize=0[vox];"
  $fc += "[mus][vox]amix=inputs=2:duration=first:dropout_transition=0:normalize=0,alimiter=limit=0.95[aout]"

  & ffmpeg -y -framerate 24 -start_number 0 -i $pattern `
    -i $j.Music `
    -i $voicePaths[0] -i $voicePaths[1] -i $voicePaths[2] -i $voicePaths[3] -i $voicePaths[4] `
    -filter_complex $fc `
    -map 0:v:0 -map "[aout]" `
    -c:v libx264 -preset fast -crf 20 -pix_fmt yuv420p `
    -c:a aac -b:a 192k -movflags +faststart -shortest $j.Out
  if ($LASTEXITCODE -ne 0) { throw "Error FFmpeg en $($j.Out)" }

  Remove-Item -Recurse -Force $j.Seq -ErrorAction SilentlyContinue
  Remove-Item -Force $propsPath -ErrorAction SilentlyContinue
  $info = Get-Item $j.Out
  Write-Host ("OK: {0} ({1:N2} MB · {2}s)" -f $info.Name, ($info.Length / 1MB), $totalSec)
}

Write-Host "`n=== RENDERIZADO COMPLETADO CON EXITO ==="
