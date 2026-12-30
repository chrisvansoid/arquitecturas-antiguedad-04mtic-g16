import type { CaptionLine, ChapterMarker } from "../components/EduMotionKit";

export const CHAPTERS_B1: ChapterMarker[] = [
  { label: "1. Origen", startSec: 0, endSec: 55 },
  { label: "2. Paleolítico → Neolítico", startSec: 55, endSec: 115 },
  { label: "3. El Dolmen", startSec: 115, endSec: 190 },
  { label: "4. Ingeniería y Excavación", startSec: 190, endSec: 250 },
  { label: "5. Legado 3D", startSec: 250, endSec: 300 },
];

export const CAPTIONS_B1: CaptionLine[] = [
  // Acto 1 (0–55s)
  { startSec: 0.5, endSec: 7.5, text: "Imagina que despiertas hace miles de años: no existen ciudades, carreteras ni edificios modernos.", highlight: "hace miles de años" },
  { startSec: 7.8, endSec: 15.5, text: "La naturaleza lo ocupa todo y los seres humanos viven en pequeños grupos que dependen de su entorno.", highlight: "pequeños grupos" },
  { startSec: 15.8, endSec: 24.0, text: "Sin embargo, nuestros antepasados no solo buscaron refugio y alimento: también sintieron necesidad de expresarse.", highlight: "expresarse" },
  { startSec: 24.3, endSec: 32.5, text: "Quisieron recordar a sus seres queridos y dejar una huella duradera en el paisaje.", highlight: "huella duradera" },
  { startSec: 32.8, endSec: 41.5, text: "Hoy iniciamos un viaje por diez grandes monumentos del pasado para hacernos una gran pregunta:", highlight: "diez grandes monumentos" },
  { startSec: 41.8, endSec: 49.0, text: "¿Qué historias esconden las construcciones de la Antigüedad sobre las personas que las crearon?", highlight: "historias" },
  { startSec: 49.2, endSec: 54.6, text: "En este primer bloque exploraremos el nacimiento del arte en la Prehistoria y la arquitectura monumental.", highlight: "Prehistoria" },

  // Acto 2 (55–110s)
  { startSec: 55.4, endSec: 63.0, text: "Antes de levantar monumentos de piedra, las comunidades prehistóricas ya creaban arte.", highlight: "creaban arte" },
  { startSec: 63.3, endSec: 72.0, text: "Durante el Paleolítico, siendo nómadas de caza y recolección, pintaron bisontes, caballos y manos en las cuevas.", highlight: "Paleolítico" },
  { startSec: 72.3, endSec: 80.5, text: "Usaban pigmentos naturales como carbón, tierra y grasa animal, y tallaron pequeñas esculturas en hueso o piedra.", highlight: "pequeñas esculturas" },
  { startSec: 80.8, endSec: 89.0, text: "Pero hace unos diez mil años llegó una transformación decisiva: la revolución del Neolítico.", highlight: "Neolítico" },
  { startSec: 89.3, endSec: 98.0, text: "Con la agricultura y la ganadería, dejaron de desplazarse continuamente y levantaron las primeras aldeas estables.", highlight: "aldeas estables" },
  { startSec: 98.3, endSec: 109.5, text: "Organizar el trabajo en grupo y arraigarse a la tierra dio origen a una revolución constructiva: el megalitismo.", highlight: "megalitismo" },

  // Pausa Edpuzzle #1 (110–115s) -> Sin subtítulos encima de la tarjeta

  // Acto 3 (115–185s)
  { startSec: 115.6, endSec: 124.0, text: "La palabra «megalito» procede del griego y significa literalmente «piedra grande».", highlight: "piedra grande" },
  { startSec: 124.3, endSec: 133.5, text: "Hace casi seis mil años, comunidades neolíticas de Europa levantaron enormes construcciones con bloques de varias toneladas.", highlight: "varias toneladas" },
  { startSec: 133.8, endSec: 143.5, text: "Uno de los ejemplos más célebres es el Dolmen de Poulnabrone, en una meseta de roca caliza en Irlanda.", highlight: "Dolmen de Poulnabrone" },
  { startSec: 143.8, endSec: 154.0, text: "Construido hace unos 5.800 años, varias losas verticales clavadas en el suelo —los ortostatos— sostienen una enorme losa horizontal.", highlight: "ortostatos" },
  { startSec: 154.3, endSec: 164.0, text: "A este sistema de piezas horizontales sobre soportes verticales lo llamamos arquitectura adintelada o arquitrabada.", highlight: "arquitectura adintelada" },
  { startSec: 164.3, endSec: 174.5, text: "Lo más sorprendente es que está levantado completamente en seco, sin cemento ni mortero alguno.", highlight: "completamente en seco" },
  { startSec: 174.8, endSec: 184.5, text: "Todo permanece en pie gracias al equilibrio, la precisión del encaje y el peso descomunal de la piedra.", highlight: "equilibrio" },

  // Pausa Edpuzzle #2 (185–190s)

  // Acto 4 (190–245s)
  { startSec: 190.6, endSec: 199.5, text: "Surge una pregunta inevitable: ¿cómo movieron bloques de varias toneladas sin grúas ni maquinaria moderna?", highlight: "sin grúas" },
  { startSec: 199.8, endSec: 209.5, text: "La respuesta combina ingenio físico y cooperación comunitaria: palancas de madera, cuerdas y troncos rodantes.", highlight: "cooperación comunitaria" },
  { startSec: 209.8, endSec: 220.0, text: "Construían grandes rampas de tierra para arrastrar la losa superior sobre los ortostatos y luego retiraban la tierra.", highlight: "rampas de tierra" },
  { startSec: 220.3, endSec: 230.5, text: "En 1986, la arqueóloga Ann Lynch excavó Poulnabrone y confirmó su función funeraria y ceremonial.", highlight: "Ann Lynch" },
  { startSec: 230.8, endSec: 244.5, text: "Bajo la cámara halló restos de más de 30 personas con puntas de flecha y colgantes: era una tumba colectiva y símbolo de identidad.", highlight: "más de 30 personas" },

  // Pausa Edpuzzle #3 (245–250s)

  // Acto 5 (250–295s)
  { startSec: 250.6, endSec: 260.0, text: "Los dólmenes enseñan una gran lección: la arquitectura monumental nació mucho antes que los imperios o la escritura.", highlight: "antes que los imperios" },
  { startSec: 260.3, endSec: 270.0, text: "Demuestran que, cuando una comunidad planifica y coopera, transforma el paisaje para recordar a sus antepasados.", highlight: "planifica y coopera" },
  { startSec: 270.3, endSec: 280.5, text: "Después de casi seis mil años, Poulnabrone sigue en pie como testigo silencioso de nuestra historia compartida.", highlight: "historia compartida" },
  { startSec: 280.8, endSec: 294.5, text: "Explora ahora el modelo 3D del dolmen en nuestra web, observa los ortostatos y prepara tu respuesta para el aula invertida.", highlight: "modelo 3D" },
  // Pausa Edpuzzle #4 (295–300s)
];
