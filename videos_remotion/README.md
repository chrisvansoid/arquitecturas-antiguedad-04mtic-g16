# Vídeos Explicativos (~5 min c/u) · Remotion Studio (`04MTIC`)

Cuatro composiciones programáticas en **Remotion** (`1920×1080`, `24 fps`, `300 s` = `7.200 frames` cada una) diseñadas para la modalidad **Flipped Classroom** de 1.º ESO (Geografía e Historia) e integración directa en **Edpuzzle** (Álvaro y Henry).

## Composiciones disponibles (`04MTIC-Videos-5min`)
1. `Bloque01Prehistoria` — *Prehistoria y Megalitismo: el Dolmen de Poulnabrone* (`5:00 min`)
2. `Bloque02Fluviales` — *Civilizaciones Fluviales: Mesopotamia y Antiguo Egipto* (`5:00 min`)
3. `Bloque03Grecia` — *Antigua Grecia: belleza, proporción y los tres órdenes* (`5:00 min`)
4. `Bloque04RomaPatrimonio` — *Roma, Hispania y Somos Guardianes del Patrimonio* (`5:00 min`)

## Cómo añadir las locuciones definitivas (ElevenLabs *Salva*)
1. Copia el texto limpio de `guiones_elevenlabs/bloque_01_prehistoria.txt` (y bloques `02`, `03`, `04`) en ElevenLabs.
2. Guarda los 4 archivos `.mp3` en `public/audio/` (por ejemplo: `public/audio/voz_bloque_01.mp3`).
3. En Remotion Studio (panel de Props de cada composición) indica `voiceSrc: "audio/voz_bloque_01.mp3"`.

## Previsualización y renderizado
```bash
npm run dev
# Renderizar MP4 final de un bloque:
npx remotion render Bloque01Prehistoria out/bloque_01_prehistoria_04mtic.mp4
```
