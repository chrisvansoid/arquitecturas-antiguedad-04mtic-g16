import type { CaptionLine, ChapterMarker } from "../components/EduMotionKit";

export const CHAPTERS_B3: ChapterMarker[] = [
  { label: "1. Polis y Armonía", startSec: 0, endSec: 55 },
  { label: "2. Orden Dórico", startSec: 55, endSec: 125 },
  { label: "3. Orden Jónico", startSec: 125, endSec: 190 },
  { label: "4. Orden Corintio", startSec: 190, endSec: 255 },
  { label: "5. Raíces Hoy", startSec: 255, endSec: 300 },
];

export const CAPTIONS_B3: CaptionLine[] = [
  // Acto 1 (0–55s)
  { startSec: 0.5, endSec: 9.5, text: "Observa el Partenón de Atenas: parece trazado con líneas totalmente rectas… pero casi ninguna lo es.", highlight: "casi ninguna lo es" },
  { startSec: 9.8, endSec: 19.5, text: "Ictino y Calícrates curvaron las plataformas e inclinaron ligeramente las columnas hacia adentro para corregir ilusiones ópticas.", highlight: "ilusiones ópticas" },
  { startSec: 19.8, endSec: 29.5, text: "Viajamos a las polis del mar Egeo y a la Atenas democrática del siglo V a. C., obsesionada con la proporción y la belleza.", highlight: "proporción y la belleza" },
  { startSec: 29.8, endSec: 41.0, text: "Frente al colosalismo egipcio, la arquitectura griega buscó la medida humana y la armonía visual en sus templos.", highlight: "medida humana" },
  { startSec: 41.3, endSec: 54.5, text: "Bajo un sistema adintelado crearon tres grandes estilos llamados órdenes arquitectónicos: dórico, jónico y corintio.", highlight: "órdenes arquitectónicos" },

  // Acto 2 (55–120s)
  { startSec: 55.5, endSec: 65.5, text: "Subimos a la Acrópolis de Atenas para contemplar el Partenón, dedicado a Atenea, diosa protectora de la ciudad.", highlight: "Partenón" },
  { startSec: 65.8, endSec: 75.5, text: "Es la obra cumbre del orden dórico: el más antiguo, sobrio y robusto de los tres estilos griegos.", highlight: "orden dórico" },
  { startSec: 75.8, endSec: 86.5, text: "Primera pista infalible: mira hacia abajo. La columna dórica no tiene basa y apoya su fuste estriado directo sobre los escalones.", highlight: "no tiene basa" },
  { startSec: 86.8, endSec: 98.5, text: "Segunda pista: mira el capitel. Es sencillo y geométrico, formado por dos piezas: el equino redondeado y el ábaco cuadrado.", highlight: "equino y el ábaco" },
  { startSec: 98.8, endSec: 109.5, text: "Encima descansa el entablamento con un friso que alterna triglifos y metopas esculpidas.", highlight: "triglifos y metopas" },
  { startSec: 109.8, endSec: 119.5, text: "El conjunto transmite solidez, equilibrio y serenidad clásica, convirtiendo al templo en orgullo cívico de la polis.", highlight: "equilibrio" },

  // Pausa Edpuzzle #1 (120–125s)

  // Acto 3 (125–185s)
  { startSec: 125.6, endSec: 136.0, text: "Cruzamos ahora el mar Egeo hasta Éfeso, donde se levantó el gigantesco Templo de Artemisa, diosa de la naturaleza y la caza.", highlight: "Templo de Artemisa" },
  { startSec: 136.3, endSec: 146.5, text: "Considerado una de las Siete Maravillas del Mundo Antiguo, simboliza todo el esplendor del orden jónico.", highlight: "orden jónico" },
  { startSec: 146.8, endSec: 157.5, text: "Sus columnas son más altas, finas y estilizadas que las dóricas, y descansan sobre una basa circular moldurada.", highlight: "basa circular" },
  { startSec: 157.8, endSec: 170.0, text: "Pero su firma inconfundible está en lo alto: un capitel decorado con dos elegantes espirales llamadas volutas.", highlight: "volutas" },
  { startSec: 170.3, endSec: 184.5, text: "El orden jónico demostró que un gran templo podía transmitir ligereza, proporción y elegancia al mismo tiempo.", highlight: "ligereza" },

  // Pausa Edpuzzle #2 (185–190s)

  // Acto 4 (190–250s)
  { startSec: 190.6, endSec: 201.0, text: "Llegamos al tercer orden, el más lujoso y ornamentado de la Antigüedad: el orden corintio.", highlight: "orden corintio" },
  { startSec: 201.3, endSec: 213.0, text: "Vitruvio narró la leyenda del escultor Calímaco, inspirado al ver hojas de acanto rodeando una cesta sobre una tumba en Corinto.", highlight: "hojas de acanto" },
  { startSec: 213.3, endSec: 225.5, text: "Su ejemplo más colosal en Grecia es el Templo de Zeus Olímpico en Atenas: tardó más de seiscientos años en concluirse bajo Adriano.", highlight: "seiscientos años" },
  { startSec: 225.8, endSec: 238.0, text: "Sus altísimas columnas descansan sobre una basa elaborada y culminan en un capitel envuelto en coronas de hojas de acanto.", highlight: "capitel" },
  { startSec: 238.3, endSec: 249.5, text: "Compara nuestros tres capiteles 3D: geométrico y sin basa en el dórico, volutas en el jónico y acanto en el corintio.", highlight: "tres capiteles 3D" },

  // Pausa Edpuzzle #3 (250–255s)

  // Acto 5 (255–295s)
  { startSec: 255.6, endSec: 266.5, text: "El mayor triunfo de los arquitectos griegos es que sus ideas siguen vivas hoy en toda Europa y América.", highlight: "siguen vivas hoy" },
  { startSec: 266.8, endSec: 279.0, text: "Roma adoptó los tres órdenes y el Renacimiento y el Neoclasicismo los recuperaron en museos, parlamentos y bibliotecas.", highlight: "museos, parlamentos" },
  { startSec: 279.3, endSec: 294.5, text: "La próxima vez que veas un edificio con columnas, observa su capitel y su base: estarás reconociendo una herencia de Grecia.", highlight: "herencia de Grecia" },
  // Pausa Edpuzzle #4 (295–300s)
];
