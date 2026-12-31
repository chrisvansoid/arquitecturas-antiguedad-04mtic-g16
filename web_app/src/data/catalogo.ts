// Catálogo didáctico 100 % original para 04MTIC (B-Learning & Flipped Classroom · 1.º ESO).
// Adaptado exclusivamente a los contenidos del Drive de Constanza.
// Sin modelos 3D, sin ARCore/QR y sin personajes/activos heredados de 03MTIC.

export type EraKey = "prehistoria" | "fluviales" | "grecia" | "roma";

export interface FlippedPhase {
  id: string;
  numero: string;
  momento: "Antes de clase · Asíncrono (Casa)" | "Puente de repaso · Asíncrono / Inicio" | "En el aula · Presencial Activo";
  titulo: string;
  subtitulo: string;
  duracion: string;
  herramienta: string;
  responsables: string;
  cuadrante: string;
  rolDocente: string;
  descripcion: string;
  ruta: string;
  cta: string;
}

export interface VideoAct {
  tiempo: string;
  titulo: string;
  resumen: string;
}

export interface EdpuzzlePause {
  numero: number;
  tiempo: string;
  tipo: "Opción múltiple" | "Pregunta abierta" | "Diagnóstico visual";
  pregunta: string;
}

export interface VideoBlock04 {
  id: string;
  numero: number;
  era: EraKey;
  apartadosConstanza: string;
  apartadosSlugs: string[];
  titulo: string;
  subtitulo: string;
  duracionObjetivo: string;
  palabrasAprox: number;
  objetivoPedagogico: string;
  posterUrl: string;
  actos: VideoAct[];
  pausasEdpuzzle: EdpuzzlePause[];
}

export interface TimelineStop {
  id: string;
  parada: number;
  fecha: string;
  civilizacion: string;
  lugar: string;
  era: EraKey;
  apartadoSlug: string;
  monumentos: string[];
  titular: string;
  resumen: string;
  datoCurioso: string;
  retoPregunta: string;
  retoOpciones: string[];
  retoCorrecta: number;
  retoFeedback: string;
}

export interface QuizQuestion {
  id: number;
  apartadoSlug: string;
  era: EraKey;
  pregunta: string;
  opciones: string[];
  correcta: number;
  explicacion: string;
}

export const ERA_META: Record<
  EraKey,
  { label: string; shortLabel: string; accent: string; softBg: string; range: string }
> = {
  prehistoria: {
    label: "Prehistoria y Megalitismo",
    shortLabel: "Prehistoria",
    accent: "#147d6f",
    softBg: "rgba(20, 125, 111, 0.13)",
    range: "c. 4200–2900 a. C.",
  },
  fluviales: {
    label: "Mesopotamia y Antiguo Egipto",
    shortLabel: "Civilizaciones Fluviales",
    accent: "#b67610",
    softBg: "rgba(182, 118, 16, 0.14)",
    range: "c. 2570–550 a. C.",
  },
  grecia: {
    label: "Antigua Grecia y Órdenes Clásicos",
    shortLabel: "Antigua Grecia",
    accent: "#235789",
    softBg: "rgba(35, 87, 137, 0.14)",
    range: "s. VI a. C.–II d. C.",
  },
  roma: {
    label: "Roma, Hispania y Patrimonio Vivo",
    shortLabel: "Roma e Hispania",
    accent: "#e04a14",
    softBg: "rgba(224, 74, 20, 0.14)",
    range: "s. I–IV d. C. → Hoy",
  },
};

export const FLIPPED_PHASES: FlippedPhase[] = [
  {
    id: "fase_1_cuaderno",
    numero: "01",
    momento: "Antes de clase · Asíncrono (Casa)",
    titulo: "Cuaderno Interactivo y Laboratorios 2D",
    subtitulo: "8 apartados de Constanza + 6 talleres interactivos SVG",
    duracion: "15 min",
    herramienta: "Web EVA (GitHub Pages + Laboratorios SVG + Clío)",
    responsables: "Constanza (Contenidos) y Chris (EVA Web y Laboratorios)",
    cuadrante: "Cuadrante NO (Estructurado)",
    rolDocente: "Formador · Curador de contenidos",
    descripcion:
      "Recorre los 8 apartados ilustrados en acuarela, manipula simuladores de rampas megalíticas, órdenes griegos, arcos y gravedad hidráulica, y sigue los consejos de Clío.",
    ruta: "cuaderno",
    cta: "Abrir Cuaderno Interactivo",
  },
  {
    id: "fase_2_videos",
    numero: "02",
    momento: "Antes de clase · Asíncrono (Casa)",
    titulo: "4 Vídeos Explicativos + Edpuzzle",
    subtitulo: "4 bloques temáticos (~5 min c/u) con 16 paradas activas",
    duracion: "20 min",
    herramienta: "Remotion (vídeo documental) + Edpuzzle (preguntas)",
    responsables: "Chris (Remotion) · Álvaro y Henry (Edpuzzle)",
    cuadrante: "Cuadrante NO → NE",
    rolDocente: "Entrenador · Analítica Small Data",
    descripcion:
      "Profundiza con cuatro cápsulas audiovisuales programadas en Remotion con subtítulos DUA y responde las preguntas interactivas de comprobación en Edpuzzle.",
    ruta: "videos",
    cta: "Ir a Videoteca y Edpuzzle",
  },
  {
    id: "fase_3_genially",
    numero: "03",
    momento: "Puente de repaso · Asíncrono / Inicio",
    titulo: "Juego Línea de Tiempo · Genially Pro",
    subtitulo: "Misión «Crononautas del Patrimonio» (10 min + curiosidades)",
    duracion: "10 min",
    herramienta: "Genially Pro (Licencia institucional VIU)",
    responsables: "Chris sobre secuencia cronológica de Constanza",
    cuadrante: "Cuadrante NE → SO",
    rolDocente: "Guía · Mediador gamificado",
    descripcion:
      "Ordena los 10 monumentos en una aventura interactiva cronológica, abre cápsulas de «¿Sabías qué...?» y supera los retos hasta conseguir tu sello.",
    ruta: "genially",
    cta: "Jugar Línea de Tiempo",
  },
  {
    id: "fase_4_wayground",
    numero: "04",
    momento: "En el aula · Presencial Activo",
    titulo: "Desafío Wayground + Taller Presencial",
    subtitulo: "Análisis comparado, debate patrimonial y cierre gamificado",
    duracion: "55 min (en clase)",
    herramienta: "Wayground + Dinámica cooperativa presencial",
    responsables: "Rita y Maritza (Wayground) + Docente en aula",
    cuadrante: "Cuadrante SO → SE",
    rolDocente: "Facilitador · Retroalimentación en vivo",
    descripcion:
      "Resolvemos las dudas detectadas en Edpuzzle, comparamos sistemas constructivos en equipo, debatimos como Guardianes del Patrimonio y cerramos con Wayground.",
    ruta: "wayground",
    cta: "Abrir Fase 4 y Aula",
  },
];

export const VIDEO_BLOCKS_04: VideoBlock04[] = [
  {
    id: "bloque_01_prehistoria",
    numero: 1,
    era: "prehistoria",
    apartadosConstanza: "Apartados 1 y 2 · Portada y Prehistoria",
    apartadosSlugs: ["portada", "prehistoria"],
    titulo: "Prehistoria: el nacimiento del arte y el megalitismo",
    subtitulo: "Pintura rupestre, escultura prehistórica y el Dolmen de Poulnabrone",
    duracionObjetivo: "5:00 min",
    palabrasAprox: 675,
    objetivoPedagogico:
      "Comprender el origen del arte prehistórico, el tránsito hacia la vida sedentaria del Neolítico y la construcción adintelada en seco del megalitismo.",
    posterUrl: "./media/art04/sec02_prehistoria_dolmen.jpg",
    actos: [
      { tiempo: "0:00 – 0:55", titulo: "Acto 1 · Viaje al origen", resumen: "Pregunta detonante de Clío y presentación del itinerario por 10 monumentos." },
      { tiempo: "0:55 – 1:50", titulo: "Acto 2 · Paleolítico → Neolítico", resumen: "Pintura rupestre en cuevas, pequeñas esculturas, agricultura y primeras aldeas." },
      { tiempo: "1:55 – 3:05", titulo: "Acto 3 · Anatomía del Dolmen", resumen: "Ortostatos verticales, losa horizontal y arquitectura adintelada en seco." },
      { tiempo: "3:10 – 4:05", titulo: "Acto 4 · Ingeniería colectiva y hallazgos", resumen: "Rampas de tierra, rodillos de madera y enterramientos colectivos neolíticos." },
      { tiempo: "4:10 – 5:00", titulo: "Acto 5 · Legado y laboratorio", resumen: "Memoria colectiva, práctica en el simulador megalítico y reto para el aula." },
    ],
    pausasEdpuzzle: [
      { numero: 1, tiempo: "1:50", tipo: "Opción múltiple", pregunta: "¿Qué transformación del Neolítico permitió que las comunidades se organizaran para levantar grandes monumentos de piedra?" },
      { numero: 2, tiempo: "3:05", tipo: "Opción múltiple", pregunta: "¿Cómo se sostienen las enormes piedras del Dolmen de Poulnabrone si no se usaba cemento ni mortero?" },
      { numero: 3, tiempo: "4:05", tipo: "Opción múltiple", pregunta: "¿Qué demostraron las excavaciones arqueológicas en Poulnabrone sobre la función principal de este monumento?" },
      { numero: 4, tiempo: "4:55", tipo: "Pregunta abierta", pregunta: "¿Por qué crees que estas construcciones prehistóricas nos ayudan a entender cómo pensaban las primeras sociedades humanas?" },
    ],
  },
  {
    id: "bloque_02_fluviales",
    numero: 2,
    era: "fluviales",
    apartadosConstanza: "Apartados 3 y 4 · Mesopotamia y Egipto",
    apartadosSlugs: ["mesopotamia", "egipto"],
    titulo: "Civilizaciones Fluviales: Mesopotamia y Antiguo Egipto",
    subtitulo: "Zigurat Etemenanki, Mastaba de Mereruka y Pirámides de Guiza",
    duracionObjetivo: "5:00 min",
    palabrasAprox: 690,
    objetivoPedagogico:
      "Relacionar los grandes ríos (Tigris, Éufrates y Nilo) con los materiales locales, la sociedad jerarquizada y la arquitectura monumental como símbolo de poder.",
    posterUrl: "./media/art04/sec03_mesopotamia_zigurat.jpg",
    actos: [
      { tiempo: "0:00 – 0:55", titulo: "Acto 1 · Ciudades junto a los grandes ríos", resumen: "Gancho visual y mapa animado del Creciente Fértil y el valle del Nilo." },
      { tiempo: "0:55 – 2:00", titulo: "Acto 2 · Mesopotamia y Etemenanki", resumen: "Adobe, ladrillo cocido y vidriado azul, terrazas escalonadas y templo de Marduk." },
      { tiempo: "2:05 – 3:10", titulo: "Acto 3 · Egipto y Mastaba de Mereruka", resumen: "Vida eterna, muros inclinados en talud y relieves de escenas cotidianas." },
      { tiempo: "3:15 – 4:15", titulo: "Acto 4 · Pirámides de Guiza", resumen: "Evolución desde la mastaba a Guiza, millones de bloques y caliza blanca pulida." },
      { tiempo: "4:20 – 5:00", titulo: "Acto 5 · Comparativa fluvial", resumen: "Mesopotamia vs. Egipto: geografía, creencias, materiales y puente al aula." },
    ],
    pausasEdpuzzle: [
      { numero: 1, tiempo: "2:00", tipo: "Opción múltiple", pregunta: "¿Por qué en Mesopotamia construyeron los zigurats con adobe y ladrillo en lugar de grandes bloques de piedra?" },
      { numero: 2, tiempo: "3:10", tipo: "Opción múltiple", pregunta: "¿Qué información histórica valiosa aportan los relieves interiores de la Mastaba de Mereruka?" },
      { numero: 3, tiempo: "4:15", tipo: "Opción múltiple", pregunta: "¿Cuál es la diferencia principal en forma y función social entre una mastaba y las pirámides de Guiza?" },
      { numero: 4, tiempo: "4:55", tipo: "Pregunta abierta", pregunta: "¿Qué tienen más en común un zigurat y una pirámide: su forma arquitectónica o su significado político y religioso? Justifica tu respuesta." },
    ],
  },
  {
    id: "bloque_03_grecia",
    numero: 3,
    era: "grecia",
    apartadosConstanza: "Apartado 5 · Antigua Grecia",
    apartadosSlugs: ["grecia"],
    titulo: "Antigua Grecia: belleza, proporción y los tres órdenes",
    subtitulo: "Partenón (Dórico), Templo de Artemisa (Jónico) y Zeus Olímpico (Corintio)",
    duracionObjetivo: "5:00 min",
    palabrasAprox: 690,
    objetivoPedagogico:
      "Distinguir visualmente los órdenes dórico, jónico y corintio por sus basas y capiteles, reconociendo las raíces clásicas de nuestra arquitectura.",
    posterUrl: "./media/art04/sec05_grecia_ordenes.jpg",
    actos: [
      { tiempo: "0:00 – 0:55", titulo: "Acto 1 · Armonía y proporción griega", resumen: "La búsqueda de la belleza a medida humana, las polis y el sistema adintelado." },
      { tiempo: "0:55 – 2:00", titulo: "Acto 2 · Orden Dórico (Partenón)", resumen: "Sin basa, fuste robusto, equino y ábaco en la Acrópolis de Atenas." },
      { tiempo: "2:05 – 3:05", titulo: "Acto 3 · Orden Jónico (Artemisa en Éfeso)", resumen: "Una de las 7 Maravillas, columnas esbeltas con basa y volutas en espiral." },
      { tiempo: "3:10 – 4:10", titulo: "Acto 4 · Orden Corintio (Zeus Olímpico)", resumen: "El orden más ornamentado, hojas de acanto talladas y truco diagnóstico." },
      { tiempo: "4:15 – 5:00", titulo: "Acto 5 · Herencia clásica en tu ciudad", resumen: "Cómo entrenar tu «ojo de arquitecto» en fachadas, museos y edificios públicos." },
    ],
    pausasEdpuzzle: [
      { numero: 1, tiempo: "2:00", tipo: "Opción múltiple", pregunta: "¿Cuál es la pista clave en la base de una columna para reconocer el orden dórico?" },
      { numero: 2, tiempo: "3:05", tipo: "Opción múltiple", pregunta: "¿Cómo se llaman las dos espirales características que coronan el capitel jónico?" },
      { numero: 3, tiempo: "4:10", tipo: "Diagnóstico visual", pregunta: "Al observar el esquema comparativo de los tres capiteles, ¿qué motivo vegetal identifica al orden corintio?" },
      { numero: 4, tiempo: "4:55", tipo: "Pregunta abierta", pregunta: "¿En qué edificio público o monumento actual de tu entorno crees que podrías encontrar columnas inspiradas en Grecia?" },
    ],
  },
  {
    id: "bloque_04_roma_patrimonio",
    numero: 4,
    era: "roma",
    apartadosConstanza: "Apartados 6, 7 y 8 · Roma, Hispania y Patrimonio",
    apartadosSlugs: ["roma", "hispania", "patrimonio"],
    titulo: "Roma, Hispania y Somos Guardianes del Patrimonio",
    subtitulo: "Coliseo, Basílica de Majencio, Acueducto de Segovia y conservación patrimonial",
    duracionObjetivo: "5:00 min",
    palabrasAprox: 700,
    objetivoPedagogico:
      "Comprender la revolución técnica romana (arco de medio punto, bóvedas, hormigón y acueductos en Hispania) y asumir el compromiso cívico con el patrimonio.",
    posterUrl: "./media/art04/sec07_hispania_segovia.jpg",
    actos: [
      { tiempo: "0:00 – 0:55", titulo: "Acto 1 · De la línea recta a la curva", resumen: "Ingeniería práctica al servicio de las ciudades y el hormigón romano." },
      { tiempo: "0:55 – 2:00", titulo: "Acto 2 · Coliseo y arco de medio punto", resumen: "Dovelas en cuña, piedra clave y reparto de fuerzas hacia los pilares." },
      { tiempo: "2:05 – 3:00", titulo: "Acto 3 · Basílica de Majencio y bóvedas", resumen: "Bóveda de cañón, bóveda de arista y casetones que aligeran el peso." },
      { tiempo: "3:05 – 4:05", titulo: "Acto 4 · Hispania y Acueducto de Segovia", resumen: "Obras públicas en la península ibérica, doble arquería y agua por gravedad." },
      { tiempo: "4:10 – 5:00", titulo: "Acto 5 · Guardianes del Patrimonio", resumen: "Amenazas al patrimonio, 5 compromisos cívicos y puente hacia Genially y Wayground." },
    ],
    pausasEdpuzzle: [
      { numero: 1, tiempo: "2:00", tipo: "Opción múltiple", pregunta: "¿Cómo se llaman las piezas en cuña de un arco de medio punto y qué ventaja estructural aportan?" },
      { numero: 2, tiempo: "3:00", tipo: "Opción múltiple", pregunta: "¿Qué diferencia existe entre una bóveda de cañón y una bóveda de arista?" },
      { numero: 3, tiempo: "4:05", tipo: "Opción múltiple", pregunta: "¿Qué principio físico permitía al Acueducto de Segovia transportar agua limpia kilómetros enteros sin bombas eléctricas?" },
      { numero: 4, tiempo: "4:55", tipo: "Pregunta abierta", pregunta: "Señala una amenaza real contra el patrimonio arquitectónico y una acción concreta que puedes asumir como guardián del patrimonio." },
    ],
  },
];

export const TIMELINE_STOPS: TimelineStop[] = [
  {
    id: "stop_1",
    parada: 1,
    fecha: "c. 4200 – 2900 a. C.",
    civilizacion: "Prehistoria · Neolítico",
    lugar: "El Burren, Irlanda",
    era: "prehistoria",
    apartadoSlug: "prehistoria",
    monumentos: ["Dolmen de Poulnabrone"],
    titular: "Cuando las piedras se convirtieron en monumentos",
    resumen:
      "Mucho antes de las grandes ciudades, las comunidades neolíticas levantaron tumbas megalíticas en seco usando rampas de tierra, palancas y cooperación colectiva.",
    datoCurioso:
      "Bajo la cámara de Poulnabrone los arqueólogos hallaron restos de más de 30 personas —adultos y niños— enterradas durante seis siglos junto a puntas de flecha, hachas pulimentadas y colgantes.",
    retoPregunta: "¿Qué nombre reciben las grandes piedras verticales que sostienen la losa superior de un dolmen?",
    retoOpciones: ["Dovelas", "Ortostatos", "Volutas"],
    retoCorrecta: 1,
    retoFeedback: "¡Correcto! Los ortostatos sostienen en seco y por equilibrio la enorme losa horizontal superior.",
  },
  {
    id: "stop_2",
    parada: 2,
    fecha: "c. 2570 – 2340 a. C.",
    civilizacion: "Antiguo Egipto · Imperio Antiguo",
    lugar: "Guiza y Saqqara (Valle del Nilo)",
    era: "fluviales",
    apartadoSlug: "egipto",
    monumentos: ["Mastaba de Mereruka", "Pirámides de Guiza"],
    titular: "Construir para la eternidad a orillas del Nilo",
    resumen:
      "La creencia en la vida después de la muerte impulsó las mastabas de altos funcionarios y las monumentales pirámides de Keops, Kefrén y Micerinos.",
    datoCurioso:
      "La Mastaba de Mereruka conserva más de 30 salas con relieves de pesca, agricultura y artesanía; las pirámides brillaban originalmente con un revestimiento liso de caliza blanca de Tura.",
    retoPregunta: "¿Cómo eran los muros exteriores de una mastaba egipcia para reforzar su estabilidad?",
    retoOpciones: ["Ligeramente inclinados en talud", "Formados por arcos de medio punto", "Sostenidos por columnas jónicas"],
    retoCorrecta: 0,
    retoFeedback: "¡Exacto! Planta rectangular, cubierta plana y muros inclinados en talud sobre la cámara subterránea.",
  },
  {
    id: "stop_3",
    parada: 3,
    fecha: "s. VI a. C. (reconstrucción)",
    civilizacion: "Mesopotamia · Babilonia",
    lugar: "Entre los ríos Tigris y Éufrates",
    era: "fluviales",
    apartadoSlug: "mesopotamia",
    monumentos: ["Zigurat Etemenanki"],
    titular: "Templos escalonados que se elevaban hacia el cielo",
    resumen:
      "Entre el Tigris y el Éufrates, los babilonios dominaron el adobe y el ladrillo cocido para levantar torres escalonadas dedicadas a sus dioses como Marduk.",
    datoCurioso:
      "Etemenanki significa «casa del fundamento del cielo y la tierra». Superaba los 90 metros de altura, remataba en ladrillo vidriado azul e inspiró el relato de la Torre de Babel.",
    retoPregunta: "¿En qué se diferenciaba un zigurat mesopotámico de un templo actual?",
    retoOpciones: [
      "Era una estructura escalonada y maciza con escalinatas exteriores, sin una gran sala interior abierta",
      "Se construía únicamente con granito cortado a hueso",
      "Su función principal era transportar agua potable",
    ],
    retoCorrecta: 0,
    retoFeedback: "¡Muy bien! Era una torre escalonada de plataformas decrecientes coronada por un santuario elevado.",
  },
  {
    id: "stop_4",
    parada: 4,
    fecha: "s. VI a. C. – s. II d. C.",
    civilizacion: "Antigua Grecia · Clásica y Helenística",
    lugar: "Atenas y Éfeso (Mar Egeo)",
    era: "grecia",
    apartadoSlug: "grecia",
    monumentos: ["Partenón (Dórico)", "Templo de Artemisa (Jónico)", "Templo de Zeus Olímpico (Corintio)"],
    titular: "La búsqueda de la armonía: los tres órdenes griegos",
    resumen:
      "Grecia perfeccionó el sistema adintelado buscando proporción y equilibrio mediante tres órdenes reconocibles al instante observando su basa y su capitel.",
    datoCurioso:
      "El Partenón incorpora ligeras curvas ópticas para parecer perfectamente recto; el Templo de Artemisa fue una de las 7 Maravillas y el de Zeus Olímpico tardó más de 600 años en culminarse.",
    retoPregunta: "¿Qué emparejamiento identifica correctamente a los tres órdenes griegos?",
    retoOpciones: [
      "Dórico = sin basa · Jónico = volutas · Corintio = hojas de acanto",
      "Dórico = hojas de acanto · Jónico = sin basa · Corintio = volutas",
      "Dórico = bóveda de cañón · Jónico = ladrillo azul · Corintio = talud",
    ],
    retoCorrecta: 0,
    retoFeedback: "¡Ojo de arquitecto! Dórico (sin basa, sobrio), Jónico (basa + volutas) y Corintio (hojas de acanto).",
  },
  {
    id: "stop_5",
    parada: 5,
    fecha: "70 – 312 d. C.",
    civilizacion: "Antigua Roma · Imperio",
    lugar: "Roma (Península itálica)",
    era: "roma",
    apartadoSlug: "roma",
    monumentos: ["Coliseo Romano", "Basílica de Majencio y Constantino"],
    titular: "La revolución de la curva: arcos, bóvedas y hormigón",
    resumen:
      "Roma aplicó la ingeniería a grandes edificios públicos para el ocio, la justicia y el comercio, dominando el arco de medio punto, la bóveda de cañón y la de arista.",
    datoCurioso:
      "Los 80 accesos en arco del Coliseo permitían evacuar a 50.000 personas en unos 15 minutos; la Basílica de Majencio empleó casetones rehundidos para aligerar el peso de sus enormes bóvedas.",
    retoPregunta: "¿Qué cubierta nace al prolongar un arco de medio punto a lo largo de una nave?",
    retoOpciones: ["Un sistema adintelado", "Una bóveda de cañón", "Una mastaba"],
    retoCorrecta: 1,
    retoFeedback: "¡Exacto! Prolongar un arco forma una bóveda de cañón, y cruzar dos perpendicularmente crea la bóveda de arista.",
  },
  {
    id: "stop_6",
    parada: 6,
    fecha: "Finales s. I d. C. → Presente",
    civilizacion: "Hispania Romana y Patrimonio Vivo",
    lugar: "Segovia (Península ibérica) y tu entorno",
    era: "roma",
    apartadoSlug: "hispania",
    monumentos: ["Acueducto de Segovia", "Guardianes del Patrimonio"],
    titular: "Ingeniería hidráulica en Hispania y nuestra memoria común",
    resumen:
      "Roma transformó Hispania con obras públicas pensadas para el bienestar diario. Hoy el legado de la Antigüedad sigue vivo en nuestras ciudades y nos toca protegerlo.",
    datoCurioso:
      "El Acueducto de Segovia superpone dos pisos de arcos con más de 20.000 sillares de granito sin argamasa para conducir agua limpia por pura gravedad a lo largo de 15 kilómetros.",
    retoPregunta: "¿Qué actitud representa mejor a un verdadero «Guardián del Patrimonio»?",
    retoOpciones: [
      "Grabar sus iniciales en un monumento antiguo como recuerdo",
      "Respetar las normas de visita, no dañar ni ensuciar y divulgar su valor histórico",
      "Dejar su cuidado únicamente en manos de los arqueólogos",
    ],
    retoCorrecta: 1,
    retoFeedback: "¡Insignia desbloqueada! Conservar el patrimonio garantiza que futuras generaciones también lo disfruten.",
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    apartadoSlug: "prehistoria",
    era: "prehistoria",
    pregunta: "¿Cómo se sostienen en pie las enormes piedras del Dolmen de Poulnabrone sin mortero?",
    opciones: [
      "Con hormigón romano mezclado con arena",
      "Por equilibrio y peso propio en seco (arquitectura adintelada)",
      "Mediante arcos de medio punto y piedra clave",
      "Con estructuras metálicas ocultas bajo tierra",
    ],
    correcta: 1,
    explicacion:
      "El megalitismo neolítico utiliza arquitectura adintelada en seco: los ortostatos verticales sostienen por equilibrio la gran losa superior.",
  },
  {
    id: 2,
    apartadoSlug: "mesopotamia",
    era: "fluviales",
    pregunta: "¿Por qué en Mesopotamia levantaron zigurats como Etemenanki con adobe y ladrillo en lugar de piedra?",
    opciones: [
      "Porque prohibían el uso de piedra por ley",
      "Porque entre el Tigris y el Éufrates abundaba el barro fluvial y escaseaba la piedra",
      "Porque querían edificios temporales desmontables",
      "Porque todavía no existían ciudades",
    ],
    correcta: 1,
    explicacion:
      "El medio geográfico condicionó los materiales: aprovecharon la abundante arcilla fluvial para fabricar adobes y ladrillos cocidos y vidriados.",
  },
  {
    id: 3,
    apartadoSlug: "egipto",
    era: "fluviales",
    pregunta: "¿Qué valor histórico especial tiene la Mastaba de Mereruka en Saqqara?",
    opciones: [
      "Es un acueducto construido por los romanos",
      "Muestra la evolución funeraria egipcia y sus relieves retratan la vida cotidiana, la agricultura y los oficios",
      "Fue el primer teatro al aire libre de Egipto",
      "Sirvió como puerto marítimo en el Mediterráneo",
    ],
    correcta: 1,
    explicacion:
      "Además de anteceder a las pirámides, las salas de la mastaba de Mereruka conservan valiosos relieves sobre la sociedad y costumbres egipcias.",
  },
  {
    id: 4,
    apartadoSlug: "egipto",
    era: "fluviales",
    pregunta: "¿Cuál era la función principal de las Pirámides de Guiza (Keops, Kefrén y Micerinos)?",
    opciones: [
      "Servir como plazas de mercado cubiertas",
      "Actuar como tumbas monumentales de los faraones ligadas a la vida eterna y al poder real",
      "Alojar espectáculos de gladiadores",
      "Almacenar agua de lluvia para el desierto",
    ],
    correcta: 1,
    explicacion:
      "Las pirámides simbolizan el poder político y religioso del faraón y materializan la creencia egipcia en la eternidad.",
  },
  {
    id: 5,
    apartadoSlug: "grecia",
    era: "grecia",
    pregunta: "¿Qué pista rápida permite reconocer una columna del orden dórico como las del Partenón?",
    opciones: [
      "Capitel repleto de hojas de acanto",
      "No tiene basa y su capitel es sencillo y geométrico (equino y ábaco)",
      "Dos espirales laterales llamadas volutas",
      "Uso exclusivo de ladrillo azul vidriado",
    ],
    correcta: 1,
    explicacion:
      "El orden dórico es el más robusto y sobrio: el fuste apoya directamente en el basamento sin basa.",
  },
  {
    id: 6,
    apartadoSlug: "grecia",
    era: "grecia",
    pregunta: "¿Qué detalle del capitel distingue al orden jónico del Templo de Artemisa en Éfeso?",
    opciones: [
      "Dos volutas en espiral sobre columnas más esbeltas con basa",
      "Una losa rectangular lisa sin adornos",
      "Dos coronas de hojas vegetales de acanto",
      "Un arco semicircular formado por dovelas",
    ],
    correcta: 0,
    explicacion:
      "El orden jónico introduce basa moldurada, proporciones más ligeras y las inconfundibles volutas en espiral.",
  },
  {
    id: 7,
    apartadoSlug: "grecia",
    era: "grecia",
    pregunta: "¿Qué planta mediterránea inspiró el capitel del orden corintio en el Templo de Zeus Olímpico?",
    opciones: [
      "Ramas de olivo",
      "Hojas de acanto talladas",
      "Espigas de trigo",
      "Flores de loto del Nilo",
    ],
    correcta: 1,
    explicacion:
      "El orden corintio es el más ornamentado de los tres órdenes griegos, caracterizado por sus hojas de acanto esculpidas.",
  },
  {
    id: 8,
    apartadoSlug: "roma",
    era: "roma",
    pregunta: "¿Cómo se llama la pieza central superior que cierra y bloquea un arco de medio punto?",
    opciones: ["Estilóbato", "Voluta", "Piedra clave", "Ortostato"],
    correcta: 2,
    explicacion:
      "Las dovelas en cuña se bloquean arriba mediante la piedra clave, desviando las cargas hacia los pilares laterales.",
  },
  {
    id: 9,
    apartadoSlug: "roma",
    era: "roma",
    pregunta: "¿Cómo nace una bóveda de arista como las empleadas en la Basílica de Majencio?",
    opciones: [
      "Apilando dos mastabas egipcias",
      "Al cruzarse perpendicularmente dos bóvedas de cañón",
      "Colocando una losa horizontal sobre dos ortostatos",
      "Tallando hojas de acanto en un pilar",
    ],
    correcta: 1,
    explicacion:
      "Prolongar un arco crea la bóveda de cañón; cruzar dos bóvedas de cañón perpendicularmente genera la bóveda de arista.",
  },
  {
    id: 10,
    apartadoSlug: "hispania",
    era: "roma",
    pregunta: "¿Qué principio de ingeniería permitía al Acueducto de Segovia llevar agua hasta la ciudad romana?",
    opciones: [
      "Bombas de vapor instaladas en los arcos",
      "Mantener una pendiente exacta gracias a su doble arquería para transportar agua por gravedad",
      "Tuberías subterráneas de acero",
      "Norias de madera movidas por el viento",
    ],
    correcta: 1,
    explicacion:
      "Los ingenieros romanos calcularon una suave pendiente continua en el canal superior (specus) sostenido por dos pisos de arcos de medio punto.",
  },
];

export const COOMEY_STEPHENSON_QUADRANTS = [
  {
    id: "NO",
    label: "Noroeste (NO)",
    control: "Docente controla contenidos/tareas y proceso",
    rolDocente: "Formador",
    enNuestroProyecto:
      "Fase 1 · Cuaderno EVA Web: presentación estructurada de los 8 apartados de Constanza, 9 ilustraciones originales, guía de Clío y 6 laboratorios interactivos 2D/SVG.",
  },
  {
    id: "NE",
    label: "Noreste (NE)",
    control: "Docente define tareas; estudiante gestiona su proceso y ritmo",
    rolDocente: "Entrenador",
    enNuestroProyecto:
      "Fase 2 · 4 Vídeos Remotion + Edpuzzle: visionado autónomo con pausas, subtítulos DUA y 16 preguntas de comprobación formativa que generan Small Data.",
  },
  {
    id: "SO",
    label: "Suroeste (SO)",
    control: "Estudiante decide rutas y exploración; docente estructura el entorno",
    rolDocente: "Guía",
    enNuestroProyecto:
      "Fase 3 · Genially Pro «Crononautas del Patrimonio» (~10 min): exploración lúdica cronológica, cápsulas de curiosidades y retos de desbloqueo.",
  },
  {
    id: "SE",
    label: "Sureste (SE)",
    control: "Máxima autonomía colaborativa y construcción significativa",
    rolDocente: "Facilitador",
    enNuestroProyecto:
      "Fase 4 · Aula Presencial Activa + Wayground: taller comparado en equipos, resolución de dudas reales detectadas en Edpuzzle, debate patrimonial y cierre gamificado.",
  },
];

export const PRESENCIAL_VS_BLEARNING = [
  {
    dimension: "Tiempo en el aula presencial",
    presencial: "El 80 % se destina a explicación magistral unidireccional; apenas queda tiempo para debatir o practicar.",
    blearning: "La teoría pasa a cápsulas de 5 min y laboratorios interactivos en casa; el 100 % del aula se invierte en taller comparado, debate y Wayground.",
  },
  {
    dimension: "Comprensión arquitectónica activa",
    presencial: "Imágenes planas e inmóviles en el libro de texto donde cuesta visualizar empujes, taludes o pendientes hidráulicas.",
    blearning: "6 laboratorios interactivos 2D/SVG (rampa megalítica, cortes fluviales, órdenes griegos, fuerzas del arco y gravedad en Segovia) e ilustraciones originales.",
  },
  {
    dimension: "Atención a la diversidad (DUA)",
    presencial: "Ritmo único para toda la clase y un solo canal expositivo.",
    blearning: "Pausa/repetición en vídeos con subtítulos DUA, ajuste tipográfico A+/A-, modo oscuro, lectura en voz alta de Clío y microcontenidos guiados.",
  },
  {
    dimension: "Evaluación y analítica (Small Data)",
    presencial: "Los errores se detectan tarde, al corregir el examen escrito final.",
    blearning: "Edpuzzle y Wayground proporcionan Small Data previos y en vivo para ajustar la intervención docente antes de que el error se consolide.",
  },
  {
    dimension: "Rol docente y compromiso patrimonial",
    presencial: "Docente transmisor único; memorización descontextualizada de nombres y fechas.",
    blearning: "Docente evoluciona de Formador/Entrenador a Guía y Facilitador (Coomey & Stephenson); el alumnado asume su credencial de Guardián del Patrimonio.",
  },
];

export const TEAM_ROLES_04MTIC = [
  {
    nombre: "Constanza",
    rol: "Diseño curricular y narrativa didáctica",
    aporte:
      "Redacción y validación histórica de los 8 apartados curriculares, textos de los 10 monumentos, saberes básicos de 1.º ESO y enfoque patrimonial.",
  },
  {
    nombre: "Chris",
    rol: "Arquitectura EVA Web, Vídeos Remotion, Genially Pro y fundamentación",
    aporte:
      "Desarrollo y publicación en GitHub Pages del EVA original con 6 laboratorios interactivos SVG, mentor Clío e ilustraciones originales; programación en Remotion de los 4 vídeos (~5 min); juego cronológico en Genially Pro (~10 min); y documento de fundamentación pedagógica.",
  },
  {
    nombre: "Álvaro y Henry",
    rol: "Curación audiovisual e interactividad en Edpuzzle",
    aporte:
      "Mejora y complementación de recursos audiovisuales e integración de los bloques en Edpuzzle con 16 preguntas de comprensión y analítica Small Data.",
  },
  {
    nombre: "Rita y Maritza",
    rol: "Evaluación gamificada en Wayground",
    aporte:
      "Diseño, configuración y dinamización del desafío evaluativo final en Wayground alineado con los criterios de evaluación de Geografía e Historia de 1.º ESO.",
  },
];
