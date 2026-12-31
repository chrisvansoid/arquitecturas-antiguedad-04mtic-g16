# Mezcla instantanea (sin re-renderizar video) de tus 4 locuciones de ElevenLabs sobre los MP4 ya renderizados.
# Coloca tus 4 audios en:
#   public\audio\voz_bloque_01.mp3
#   public\audio\voz_bloque_02.mp3
#   public\audio\voz_bloque_03.mp3
#   public\audio\voz_bloque_04.mp3
# Luego ejecuta: powershell -ExecutionPolicy Bypass -File .\mix_elevenlabs_voices.ps1

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

$items = @(
  @{ Video = "out\bloque_01_prehistoria_04mtic.mp4";    Music = "public\audio\bed_01_5min.mp3"; Voice = "public\audio\voz_bloque_01.mp3"; Out = "out\bloque_01_prehistoria_04mtic_con_voz.mp4" },
  @{ Video = "out\bloque_02_fluviales_04mtic.mp4";      Music = "public\audio\bed_02_5min.mp3"; Voice = "public\audio\voz_bloque_02.mp3"; Out = "out\bloque_02_fluviales_04mtic_con_voz.mp4" },
  @{ Video = "out\bloque_03_grecia_04mtic.mp4";         Music = "public\audio\bed_03_5min.mp3"; Voice = "public\audio\voz_bloque_03.mp3"; Out = "out\bloque_03_grecia_04mtic_con_voz.mp4" },
  @{ Video = "out\bloque_04_roma_patrimonio_04mtic.mp4"; Music = "public\audio\bed_04_5min.mp3"; Voice = "public\audio\voz_bloque_04.mp3"; Out = "out\bloque_04_roma_patrimonio_04mtic_con_voz.mp4" }
)

foreach ($it in $items) {
  if (-not (Test-Path $it.Voice)) {
    Write-Host "Omitiendo $($it.Out): falta $($it.Voice)"
    continue
  }
  ffmpeg -y -i $it.Video -i $it.Music -i $it.Voice `
    -filter_complex "[1:a]volume=0.14,afade=t=in:st=0:d=1.2,afade=t=out:st=297.5:d=2.5[m];[2:a]volume=1.0[v];[m][v]amix=inputs=2:duration=first:dropout_transition=2[aout]" `
    -map 0:v:0 -map "[aout]" -c:v copy -c:a aac -b:a 192k -movflags +faststart $it.Out
  Write-Host "Mezclado con voz: $($it.Out)"
}
