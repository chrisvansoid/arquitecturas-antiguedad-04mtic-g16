export type EraKey = "prehistoria" | "fluviales" | "grecia" | "roma";
export type ChapterKey = "prehistoria" | "mesopotamia" | "egipto" | "grecia" | "roma" | "hispania";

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

export interface ConstanzaSection {
  numero: string;
  slug: string;
  titulo: string;
  subtitulo: string;
  resumen: string;
  tipo: "portada" | "capitulo" | "cierre";
  chapterKey?: ChapterKey;
  era: EraKey;
  monumentosIds: string[];
  bloqueVideoId?: string;
}

export interface ChapterContext {
  key: ChapterKey;
  numero: string;
  apartadoConstanza: string;
  label: string;
  era: EraKey;
  subtitulo: string;
  titulo: string;
  intro: string;
  preguntaClave: string;
  cierre?: string;
  bloqueVideoId: string;
}

export interface ModelDetail {
  id: string;
  descripcion: string;
  glb: string;
  tamanoMb: number;
}

export interface StructureItem {
  id: string;
  orden: number;
  nombre: string;
  referenciaHistorica: string;
  civilizacion: string;
  era: EraKey;
  chapter: ChapterKey;
  cronologia: string;
  bloqueVideoId: string;
  datoCurioso: string;
  ficha: {
    preguntaMotora: string;
    relatoDidactico: string;
    queEs: string;
    funcion: string;
    tecnicaConstructiva: string;
    legado: string;
    elementosInspeccion: string[];
  };
  curriculo: {
    bloqueBocm: string;
    saberLiteral: string;
    competencias: string[];
    criterios: string[];
  };
  glb: string;
  tamanoGlbMb: number;
  poligonos: number;
  preview: string;
  detalle?: ModelDetail;
  rutaHash: string;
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
  titulo: string;
  subtitulo: string;
  duracionObjetivo: string;
  palabrasAprox: number;
  objetivoPedagogico: string;
  posterUrl: string;
  estructuras: string[];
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
  monumentos: string[];
  monumentosIds: string[];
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
  estructuraId: string;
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
    accent: "#168f7f",
    softBg: "rgba(22, 143, 127, 0.13)",
    range: "c. 4200–2900 a. C.",
  },
  fluviales: {
    label: "Mesopotamia y Egipto",
    shortLabel: "Mesopotamia y Egipto",
    accent: "#c48418",
    softBg: "rgba(196, 132, 24, 0.14)",
    range: "c. 2570–550 a. C.",
  },
  grecia: {
    label: "Antigua Grecia",
    shortLabel: "Grecia",
    accent: "#1d6fa5",
    softBg: "rgba(29, 111, 165, 0.14)",
    range: "s. VI a. C.–II d. C.",
  },
  roma: {
    label: "Roma, Hispania y Patrimonio",
    shortLabel: "Roma e Hispania",
    accent: "#c94218",
    softBg: "rgba(201, 66, 24, 0.14)",
    range: "s. I–IV d. C. → Hoy",
  },
};

export const FLIPPED_PHASES: FlippedPhase[] = [
  {
    id: "fase_1_web",
    numero: "01",
    momento: "Antes de clase · Asíncrono (Casa)",
    titulo: "Exploración Guiada y Modelos 3D",
    subtitulo: "8 apartados narrativos + 10 monumentos interactivos",
    duracion: "15 min",
    herramienta: "Web EVA (GitHub Pages + Visor 3D)",
    responsables: "Chris (Web 3D) y Constanza (Contenidos)",
    cuadrante: "Cuadrante NO (Estructurado)",
    rolDocente: "Formador · Curador de contenidos",
    descripcion:
      "Lee las explicaciones breves de cada civilización, gira los diez monumentos en 3D interactivo y escucha a nuestros cuatro guías históricos.",
    ruta: "#recorrido",
    cta: "Recorrer los 8 apartados",
  },
  {
    id: "fase_2_videos",
    numero: "02",
    momento: "Antes de clase · Asíncrono (Casa)",
    titulo: "4 Vídeos Explicativos + Edpuzzle",
    subtitulo: "4 bloques temáticos (~5 min c/u) con 16 paradas activas",
    duracion: "20 min",
    herramienta: "Remotion (vídeo) + Edpuzzle (preguntas)",
    responsables: "Chris (Remotion) · Álvaro y Henry (Edpuzzle)",
    cuadrante: "Cuadrante NO → NE",
    rolDocente: "Entrenador · Analítica Small Data",
    descripcion:
      "Profundiza con cuatro cápsulas audiovisuales de 5 minutos diseñadas con subtítulos DUA y responde las preguntas interactivas de Edpuzzle.",
    ruta: "#videos",
    cta: "Ir a Videoteca y Edpuzzle",
  },
  {
    id: "fase_3_genially",
    numero: "03",
    momento: "Puente de repaso · Asíncrono / Inicio",
    titulo: "Juego Línea de Tiempo · Genially Pro",
    subtitulo: "Misión «Crononautas del Patrimonio» (6 paradas + curiosidades)",
    duracion: "10 min",
    herramienta: "Genially Pro (Licencia VIU)",
    responsables: "Chris sobre guion cronológico de Constanza",
    cuadrante: "Cuadrante NE → SO",
    rolDocente: "Guía · Mediador gamificado",
    descripcion:
      "Conecta los 10 monumentos en una línea de tiempo jugable, descubre datos sorprendentes y desbloquea tu sello de Guardián del Patrimonio.",
    ruta: "#genially",
    cta: "Jugar Línea de Tiempo",
  },
  {
    id: "fase_4_wayground",
    numero: "04",
    momento: "En el aula · Presencial Activo",
    titulo: "Desafío Wayground + Taller Presencial",
    subtitulo: "Debate patrimonial, comparativa 3D y evaluación gamificada",
    duracion: "55 min (en clase)",
    herramienta: "Wayground + Dinámica presencial activa",
    responsables: "Rita y Maritza (Wayground) + Docente",
    cuadrante: "Cuadrante SO → SE",
    rolDocente: "Facilitador · Retroalimentación en vivo",
    descripcion:
      "Resolvemos dudas reales detectadas en Edpuzzle, comparamos ingeniería antigua en equipo y cerramos con el reto final en Wayground.",
    ruta: "#wayground",
    cta: "Abrir Fase 4 y Aula",
  },
];

export const SABERES_BASICOS_CONSTANZA: string[] = [
  "La Prehistoria y las primeras manifestaciones artísticas.",
  "La pintura y la escultura prehistóricas.",
  "El megalitismo y las construcciones funerarias.",
  "La relación entre las primeras comunidades y su entorno.",
  "Las civilizaciones fluviales (Mesopotamia y Egipto), organización social y arquitectura como imagen del poder.",
  "La Antigua Grecia, los tres órdenes arquitectónicos y las raíces clásicas de Europa.",
  "La ingeniería de Roma e Hispania romana y la conservación del patrimonio histórico-artístico.",
];

export const CONSTANZA_SECTIONS: ConstanzaSection[] = [
  {
    numero: "01",
    slug: "portada",
    titulo: "Portada: Un viaje por el patrimonio de la Antigüedad",
    subtitulo: "Presentación del recorrido y por qué conocer nuestro patrimonio",
    resumen:
      "Enmarca el itinerario Flipped Classroom de 1.º ESO: qué historias esconden los diez monumentos, qué saberes básicos trabajaremos y cómo usar cada fase.",
    tipo: "portada",
    era: "prehistoria",
    monumentosIds: [],
  },
  {
    numero: "02",
    slug: "prehistoria",
    titulo: "La Prehistoria: el nacimiento del arte y las primeras construcciones",
    subtitulo: "Pintura rupestre, escultura prehistórica y megalitismo",
    resumen:
      "De las cuevas paleolíticas a las grandes piedras del Neolítico: descubre el Dolmen de Poulnabrone en 3D y cómo se levantó en seco.",
    tipo: "capitulo",
    chapterKey: "prehistoria",
    era: "prehistoria",
    monumentosIds: ["id_01_dolmen"],
    bloqueVideoId: "bloque_01_prehistoria",
  },
  {
    numero: "03",
    slug: "mesopotamia",
    titulo: "Mesopotamia: las primeras ciudades entre dos ríos",
    subtitulo: "Civilizaciones fluviales, sociedad y arquitectura religiosa",
    resumen:
      "Entre el Tigris y el Éufrates nacieron las primeras urbes y torres escalonadas de adobe y ladrillo vidriado como el Zigurat Etemenanki.",
    tipo: "capitulo",
    chapterKey: "mesopotamia",
    era: "fluviales",
    monumentosIds: ["id_02_zigurat"],
    bloqueVideoId: "bloque_02_fluviales",
  },
  {
    numero: "04",
    slug: "egipto",
    titulo: "Egipto: construir para la eternidad",
    subtitulo: "Organización social, poder de los faraones y arquitectura funeraria",
    resumen:
      "A orillas del Nilo, la creencia en la vida eterna dio forma a la Mastaba de Mereruka y a las gigantescas Pirámides de Guiza.",
    tipo: "capitulo",
    chapterKey: "egipto",
    era: "fluviales",
    monumentosIds: ["id_03_mastaba", "id_04_piramide"],
    bloqueVideoId: "bloque_02_fluviales",
  },
  {
    numero: "05",
    slug: "grecia",
    titulo: "Grecia: la búsqueda de la belleza y la proporción",
    subtitulo: "Los templos y los tres órdenes arquitectónicos",
    resumen:
      "Aprende a distinguir al instante el orden dórico (Partenón), el jónico (Artemisa en Éfeso) y el corintio (Zeus Olímpico) con modelos y capiteles 3D.",
    tipo: "capitulo",
    chapterKey: "grecia",
    era: "grecia",
    monumentosIds: ["id_05_columna_dorica", "id_06_estructura_jonica", "id_07_arquitectura_corintia"],
    bloqueVideoId: "bloque_03_grecia",
  },
  {
    numero: "06",
    slug: "roma",
    titulo: "Roma: la arquitectura al servicio de una civilización",
    subtitulo: "Ingeniería, arcos, bóvedas y edificios públicos",
    resumen:
      "El arco de medio punto del Coliseo y las enormes bóvedas de cañón y arista de la Basílica de Majencio transformaron la ingeniería urbana.",
    tipo: "capitulo",
    chapterKey: "roma",
    era: "roma",
    monumentosIds: ["id_08_arco_medio_punto", "id_09_boveda_canon"],
    bloqueVideoId: "bloque_04_roma_patrimonio",
  },
  {
    numero: "07",
    slug: "hispania",
    titulo: "Hispania romana: Roma también construyó nuestra historia",
    subtitulo: "Urbanismo e infraestructuras en la península ibérica",
    resumen:
      "El Acueducto de Segovia demuestra cómo la ingeniería hidráulica y los arcos de medio punto abastecieron de agua a las ciudades de Hispania.",
    tipo: "capitulo",
    chapterKey: "hispania",
    era: "roma",
    monumentosIds: ["id_10_acueducto_romano"],
    bloqueVideoId: "bloque_04_roma_patrimonio",
  },
  {
    numero: "08",
    slug: "patrimonio",
    titulo: "El patrimonio es nuestra memoria · Guardianes del Patrimonio",
    subtitulo: "Conservación, protección y valoración del patrimonio histórico-artístico",
    resumen:
      "El legado de la Antigüedad sigue vivo en nuestras ciudades: descubre qué amenaza a los monumentos y asume tu compromiso como guardián del patrimonio.",
    tipo: "cierre",
    era: "roma",
    monumentosIds: [],
    bloqueVideoId: "bloque_04_roma_patrimonio",
  },
];

export const CHAPTER_CONTEXTS: ChapterContext[] = [
  {
    key: "prehistoria",
    numero: "02",
    apartadoConstanza: "Apartado 2",
    label: "Prehistoria",
    era: "prehistoria",
    subtitulo: "Primeras construcciones · Arquitectura megalítica",
    titulo: "Prehistoria: cuando las piedras se convirtieron en monumentos",
    intro:
      "Imagina que vives hace miles de años. No existen ciudades, carreteras ni edificios como los que conocemos hoy. Nuestros antepasados pintaron animales en las cuevas, tallaron pequeñas esculturas y comenzaron a levantar construcciones extraordinarias utilizando enormes bloques de piedra. ¡Así nació una de las primeras formas de arquitectura monumental!",
    preguntaClave: "¿Cómo pudieron levantar piedras tan grandes sin disponer de maquinaria?",
    bloqueVideoId: "bloque_01_prehistoria",
  },
  {
    key: "mesopotamia",
    numero: "03",
    apartadoConstanza: "Apartado 3",
    label: "Mesopotamia",
    era: "fluviales",
    subtitulo: "Civilizaciones fluviales · Arquitectura religiosa",
    titulo: "Mesopotamia: templos que se elevaban hacia el cielo",
    intro:
      "Viajamos hasta Mesopotamia, una región situada entre los ríos Tigris y Éufrates donde surgieron algunas de las primeras ciudades de la humanidad. Sus habitantes desarrollaron la agricultura, el comercio, la escritura y grandes templos escalonados construidos con adobe y ladrillo para honrar a sus dioses.",
    preguntaClave: "¿Por qué construirían edificios tan altos y qué significado tendría elevar un templo sobre una ciudad?",
    bloqueVideoId: "bloque_02_fluviales",
  },
  {
    key: "egipto",
    numero: "04",
    apartadoConstanza: "Apartado 4",
    label: "Egipto",
    era: "fluviales",
    subtitulo: "Civilización egipcia · Arquitectura funeraria",
    titulo: "Egipto: construir para la eternidad",
    intro:
      "A orillas del río Nilo floreció una de las civilizaciones más fascinantes de la Antigüedad. Los egipcios creían en la vida después de la muerte; por eso sus mastabas y pirámides reflejan sus creencias religiosas, el poder de los faraones y los conocimientos matemáticos y técnicos de sus arquitectos.",
    preguntaClave: "¿Cómo evolucionaron las tumbas egipcias desde las mastabas hasta las grandes pirámides de Guiza?",
    bloqueVideoId: "bloque_02_fluviales",
  },
  {
    key: "grecia",
    numero: "05",
    apartadoConstanza: "Apartado 5",
    label: "Grecia",
    era: "grecia",
    subtitulo: "Antigua Grecia · Arquitectura clásica",
    titulo: "Grecia: la arquitectura de la belleza y la proporción",
    intro:
      "Los griegos buscaban que sus edificios transmitieran armonía, equilibrio y belleza. Para conseguirlo desarrollaron los tres órdenes arquitectónicos clásicos —dórico, jónico y corintio—, que hoy puedes reconocer observando sus columnas, basas y capiteles.",
    preguntaClave: "¿Sabías que puedes reconocer un templo griego simplemente observando sus columnas y capiteles?",
    cierre:
      "La próxima vez que veas un edificio con columnas, observa su capitel: quizás estés contemplando una herencia directa de la Antigua Grecia.",
    bloqueVideoId: "bloque_03_grecia",
  },
  {
    key: "roma",
    numero: "06",
    apartadoConstanza: "Apartado 6",
    label: "Roma",
    era: "roma",
    subtitulo: "Antigua Roma · Arquitectura civil e ingeniería",
    titulo: "Roma: grandes construcciones para una gran civilización",
    intro:
      "Los romanos fueron grandes constructores e ingenieros. Aunque recibieron una importante influencia griega, desarrollaron técnicas propias —el arco de medio punto, las bóvedas y el hormigón romano— para levantar edificios públicos enormes, resistentes y funcionales.",
    preguntaClave: "¿Te imaginas una ciudad sin puentes, acueductos ni grandes espacios cubiertos para reunirse?",
    cierre:
      "El arco, las bóvedas y el hormigón romano marcaron un antes y un después en la historia de la construcción.",
    bloqueVideoId: "bloque_04_roma_patrimonio",
  },
  {
    key: "hispania",
    numero: "07",
    apartadoConstanza: "Apartado 7",
    label: "Hispania romana",
    era: "roma",
    subtitulo: "Península ibérica · Arquitectura civil e ingeniería hidráulica",
    titulo: "Hispania romana: cuando la arquitectura transformó las ciudades",
    intro:
      "Cuando Roma extendió su dominio por la península ibérica, desarrolló ciudades, caminos, puentes, teatros, termas y acueductos. No solo construían monumentos para admirar: creaban infraestructuras públicas para mejorar la vida cotidiana de la población.",
    preguntaClave: "¿Cómo lograron transportar agua limpia kilómetros enteros sin bombas eléctricas ni tuberías modernas?",
    bloqueVideoId: "bloque_04_roma_patrimonio",
  },
];

export const HERITAGE_CONTENT = {
  portadaTitulo: "¿Qué historias esconden los monumentos del pasado?",
  portadaIntro:
    "Desde las primeras comunidades prehistóricas hasta la civilización romana, los seres humanos han construido monumentos y edificios que reflejan sus creencias, conocimientos, formas de organización y maneras de entender el mundo. Un dolmen, un zigurat, una pirámide, un templo griego o un acueducto romano son testimonios de sociedades que dejaron una huella imborrable en nuestra historia.",
  portadaPregunta:
    "¿Qué nos cuentan las construcciones del pasado sobre las personas que las crearon y por qué debemos conservarlas?",
  legadoTitulo: "¡El legado de la Antigüedad sigue entre nosotros!",
  legadoTexto:
    "Si observas los edificios que te rodean, descubrirás que muchas ideas de la Antigüedad siguen presentes: las grandes columnas institucionales nos recuerdan a Grecia, los arcos en puentes y puertas monumentales nos hablan de Roma y las redes hidráulicas actuales responden a la misma necesidad urbana que ya resolvían los ingenieros romanos.",
  guardianesTitulo: "Somos guardianes del patrimonio: ¿por qué debemos protegerlo?",
  guardianesTexto:
    "Imagina que mañana desapareciera el Acueducto de Segovia, que las columnas del Partenón fueran destruidas o que las pirámides de Egipto dejaran de existir. No perderíamos solo piedras antiguas: perderíamos testimonios únicos de la historia humana. El patrimonio puede deteriorarse por el paso del tiempo, la contaminación, los conflictos, el abandono o las intervenciones inadecuadas.",
  compromisos: [
    "Respetar las normas y recorridos cuando visitamos monumentos y yacimientos.",
    "Evitar escribir, rayar o dañar paredes, columnas y superficies históricas.",
    "No arrojar basura ni residuos en entornos monumentales o arqueológicos.",
    "Valorar su importancia histórica, artística y técnica como herencia colectiva.",
    "Compartir con otras personas lo que aprendemos para que las futuras generaciones también puedan disfrutarlo.",
  ],
};

export const STRUCTURES: StructureItem[] = [
  {
    id: "id_01_dolmen",
    orden: 1,
    nombre: "Dolmen",
    referenciaHistorica: "Dolmen de Poulnabrone (Irlanda)",
    civilizacion: "Prehistoria / Megalitismo",
    era: "prehistoria",
    chapter: "prehistoria",
    cronologia: "Neolítico (c. 4200–2900 a. C.)",
    bloqueVideoId: "bloque_01_prehistoria",
    datoCurioso:
      "En 1986, la arqueóloga Ann Lynch excavó Poulnabrone y halló restos de más de 30 personas enterradas durante seis siglos junto a puntas de flecha y colgantes.",
    ficha: {
      preguntaMotora: "¿Cómo pudieron levantar piedras tan grandes sin disponer de maquinaria?",
      relatoDidactico:
        "Nos encontramos ante el dolmen de Poulnabrone, en Irlanda. Varias piedras verticales sostienen una enorme losa horizontal formando una cámara funeraria. Aunque parece sencilla, construirla exigía planificación, esfuerzo colectivo y conocimientos técnicos para mover enormes bloques de piedra.",
      queEs:
        "Construcción megalítica formada por grandes losas verticales de piedra (ortostatos) cubiertas por una losa horizontal de cubierta.",
      funcion:
        "Lugar de enterramiento colectivo y espacio vinculado a ceremonias, creencias e identidad territorial de las comunidades neolíticas.",
      tecnicaConstructiva:
        "Arquitectura adintelada (arquitrabada) en seco, sin cemento ni mortero, aprovechando el equilibrio, palancas, rampas de tierra y el gran peso de los megalitos.",
      legado:
        "Los dólmenes nos muestran que la arquitectura monumental existía mucho antes de las grandes civilizaciones y enseñan cómo las primeras comunidades transformaban el paisaje para recordar a sus antepasados.",
      elementosInspeccion: [
        "Ortostatos verticales de piedra caliza",
        "Losa de cubierta inclinada (dintel megalítico)",
        "Cámara funeraria interior abierta al frente",
      ],
    },
    curriculo: {
      bloqueBocm: "Bloque C. Prehistoria y Edad Antigua · Bloque D. Sociedades y territorios (Patrimonio)",
      saberLiteral:
        "Expresiones artísticas durante la prehistoria: pintura y escultura. El megalitismo. Objetos y artefactos como fuente histórica.",
      competencias: ["CE 1", "CE 3", "CE 7"],
      criterios: ["1.2", "3.5", "7.3"],
    },
    glb: "./media/modelos_glb/id_01_dolmen.glb",
    tamanoGlbMb: 5.88,
    poligonos: 49880,
    preview: "./media/previews/id_01_dolmen.webp",
    rutaHash: "#monumento/id_01_dolmen",
  },
  {
    id: "id_02_zigurat",
    orden: 2,
    nombre: "Zigurat",
    referenciaHistorica: "Etemenanki (Babilonia)",
    civilizacion: "Mesopotamia",
    era: "fluviales",
    chapter: "mesopotamia",
    cronologia: "Edad Antigua (reconstrucción neobabilónica, s. VI a. C.)",
    bloqueVideoId: "bloque_02_fluviales",
    datoCurioso:
      "Su nombre sumerio significa «la casa del fundamento del cielo y la tierra». Reconstruido por Nabucodonosor II, muchos historiadores lo vinculan con la Torre de Babel.",
    ficha: {
      preguntaMotora: "¿Por qué construirían edificios tan altos y qué significado tenía elevar un templo sobre la ciudad?",
      relatoDidactico:
        "El zigurat Etemenanki, situado en la antigua Babilonia y dedicado al dios Marduk, no tenía un interior abierto como una iglesia actual: era una gran torre escalonada de plataformas superpuestas con rampas y escaleras que representaba la conexión simbólica entre los seres humanos y sus divinidades.",
      queEs:
        "Gran construcción religiosa escalonada formada por plataformas superpuestas decrecientes coronadas por un santuario elevado.",
      funcion:
        "Espacio religioso de conexión simbólica entre el cielo y la tierra y reflejo monumental del poder de las autoridades en la ciudad.",
      tecnicaConstructiva:
        "Núcleo de ladrillos de adobe secados al sol y revestimiento de ladrillos cocidos y ladrillo azul vidriado, con escalinatas y rampas exteriores.",
      legado:
        "Nos muestran cómo las primeras ciudades desarrollaron una arquitectura monumental vinculada a la religión y al poder, dominando el uso del ladrillo en entornos sin piedra abundante.",
      elementosInspeccion: [
        "Terrazas escalonadas decrecientes",
        "Escalinatas frontales monumentales",
        "Santuario superior de ladrillo vidriado azul",
      ],
    },
    curriculo: {
      bloqueBocm: "Bloque C. Civilizaciones fluviales · Bloque D. Política y Religión",
      saberLiteral:
        "Condicionantes geográficos del surgimiento de las civilizaciones. Mesopotamia: babilonios, sociedad, economía y expresiones artísticas.",
      competencias: ["CE 3", "CE 5", "CE 6", "CE 7"],
      criterios: ["5.1", "6.1", "7.3"],
    },
    glb: "./media/modelos_glb/id_02_zigurat.glb",
    tamanoGlbMb: 6.27,
    poligonos: 39158,
    preview: "./media/previews/id_02_zigurat.webp",
    rutaHash: "#monumento/id_02_zigurat",
  },
  {
    id: "id_03_mastaba",
    orden: 3,
    nombre: "Mastaba",
    referenciaHistorica: "Mastaba de Mereruka (Saqqara)",
    civilizacion: "Antiguo Egipto",
    era: "fluviales",
    chapter: "egipto",
    cronologia: "Imperio Antiguo, Dinastía VI (c. 2340 a. C.)",
    bloqueVideoId: "bloque_02_fluviales",
    datoCurioso:
      "La Mastaba de Mereruka, visir del faraón Teti, escondía más de 30 salas con relieves de agricultura, pesca, artesanía y música. Apilando mastabas nació la pirámide escalonada.",
    ficha: {
      preguntaMotora: "¿Sabías que no todas las tumbas egipcias tenían forma de pirámide?",
      relatoDidactico:
        "Mereruka fue un importante funcionario de la sociedad egipcia. Su tumba en Saqqara guarda cámaras funerarias, capillas y relieves de escenas cotidianas, actividades agrícolas, artesanía y ceremonias que nos muestran tanto sus creencias sobre la muerte como cómo vivían y trabajaban.",
      queEs:
        "Construcción funeraria egipcia de planta rectangular, cubierta plana y muros exteriores ligeramente inclinados en talud.",
      funcion:
        "Tumba monumental para nobles, visires y altos funcionarios egipcios; antecedente directo de la pirámide.",
      tecnicaConstructiva:
        "Piedra caliza y ladrillos dispuestos con paredes inclinadas en talud para garantizar máxima estabilidad sobre la cámara funeraria subterránea.",
      legado:
        "Muestran cómo evolucionó la arquitectura funeraria egipcia y sus relieves son una valiosa fuente histórica sobre la sociedad, la economía y las costumbres del antiguo Egipto.",
      elementosInspeccion: [
        "Planta rectangular maciza con cubierta plana",
        "Muros exteriores inclinados en talud",
        "Portada de acceso y nichos arquitectónicos",
      ],
    },
    curriculo: {
      bloqueBocm: "Bloque C. Civilizaciones fluviales · Bloque D. Desigualdad social e imagen del poder",
      saberLiteral: "Egipto: organización política y económica. Manifestaciones artísticas y sociedad jerarquizada.",
      competencias: ["CE 5", "CE 6", "CE 7"],
      criterios: ["5.1", "6.1", "6.2", "7.3"],
    },
    glb: "./media/modelos_glb/id_03_mastaba.glb",
    tamanoGlbMb: 4.74,
    poligonos: 41150,
    preview: "./media/previews/id_03_mastaba.webp",
    rutaHash: "#monumento/id_03_mastaba",
  },
  {
    id: "id_04_piramide",
    orden: 4,
    nombre: "Pirámide egipcia",
    referenciaHistorica: "Pirámides de Guiza (Keops, Kefrén y Micerinos)",
    civilizacion: "Antiguo Egipto",
    era: "fluviales",
    chapter: "egipto",
    cronologia: "Imperio Antiguo, Dinastía IV (c. 2570–2500 a. C.)",
    bloqueVideoId: "bloque_02_fluviales",
    datoCurioso:
      "Hace 4.500 años brillaban como espejos blancos bajo el sol gracias a la caliza pulida de Tura; aún puedes ver el último resto de esa capa lisa en la cúspide de nuestro modelo 3D.",
    ficha: {
      preguntaMotora: "¿Qué conocimientos matemáticos y qué organización hicieron posibles las pirámides de Guiza?",
      relatoDidactico:
        "Las pirámides de Keops, Kefrén y Micerinos forman uno de los conjuntos monumentales más impresionantes de la humanidad. Tienen base cuadrada y cuatro caras triangulares unidas en un vértice, levantadas con millones de bloques de piedra como tumbas monumentales para los faraones.",
      queEs:
        "Monumento funerario de base cuadrada orientada a los puntos cardinales y cuatro caras triangulares convergentes en un vértice.",
      funcion:
        "Tumba real del faraón ligada a la creencia egipcia en la vida eterna y símbolo supremo de su poder político y religioso.",
      tecnicaConstructiva:
        "Más de dos millones de bloques de piedra caliza en hiladas regulares, originalmente revestidos de caliza blanca pulida de Tura.",
      legado:
        "Son una muestra extraordinaria de los conocimientos matemáticos, técnicos y organizativos de los egipcios y un símbolo universal de la arquitectura monumental.",
      elementosInspeccion: [
        "Base cuadrada orientada astronómicamente",
        "Hiladas escalonadas de bloques de caliza",
        "Casquete liso superior de caliza blanca de Tura",
      ],
    },
    curriculo: {
      bloqueBocm: "Bloque C. Civilizaciones fluviales · Bloque D. Política, Sociedad y Patrimonio",
      saberLiteral: "Egipto: organización política y económica. Manifestaciones artísticas e imagen del poder.",
      competencias: ["CE 5", "CE 6", "CE 7"],
      criterios: ["5.1", "6.1", "6.2", "7.3"],
    },
    glb: "./media/modelos_glb/id_04_piramide.glb",
    tamanoGlbMb: 4.95,
    poligonos: 47934,
    preview: "./media/previews/id_04_piramide.webp",
    rutaHash: "#monumento/id_04_piramide",
  },
  {
    id: "id_05_columna_dorica",
    orden: 5,
    nombre: "Orden dórico",
    referenciaHistorica: "Partenón de Atenas",
    civilizacion: "Antigua Grecia",
    era: "grecia",
    chapter: "grecia",
    cronologia: "Período Clásico (447–432 a. C.)",
    bloqueVideoId: "bloque_03_grecia",
    datoCurioso:
      "Ictino y Calícrates inclinaron ligeramente las columnas del Partenón hacia adentro y curvaron los escalones para corregir las ilusiones ópticas del ojo humano.",
    ficha: {
      preguntaMotora: "¿Cómo puedes reconocer al instante una columna del orden dórico en la Acrópolis?",
      relatoDidactico:
        "Frente al Partenón de Atenas, dedicado a la diosa Atenea, descubrimos la cumbre del orden dórico: columnas robustas sin basa y capiteles sencillos de dos piezas —el equino redondeado y el ábaco cuadrado— bajo un sistema adintelado.",
      queEs:
        "Orden arquitectónico griego más sobrio y robusto: columna sin basa, fuste acanalado y capitel geométrico de equino y ábaco.",
      funcion:
        "Elemento sustentante de templos clásicos como el Partenón, símbolo cívico y religioso de la Atenas democrática.",
      tecnicaConstructiva:
        "Sistema adintelado en mármol pentélico: piezas horizontales descansando directamente sobre columnas sin basa, con friso de triglifos y metopas.",
      legado:
        "Su sencillez, solidez y equilibrio influyeron en siglos posteriores; hoy seguimos reconociendo columnas dóricas en museos y edificios públicos.",
      elementosInspeccion: [
        "Ausencia de basa: apoyo directo sobre el estilóbato",
        "Capitel sencillo y geométrico (equino y ábaco)",
        "Friso superior con triglifos y metopas",
      ],
    },
    curriculo: {
      bloqueBocm: "Bloque C. La Antigua Grecia · Bloque D. Raíces clásicas · Bloque E. Compromiso cívico",
      saberLiteral: "El arte griego. La Atenas del siglo V a. C. y la cultura democrática como raíz de Europa.",
      competencias: ["CE 5", "CE 6", "CE 7"],
      criterios: ["5.2", "6.1", "7.1", "7.2", "7.3"],
    },
    glb: "./media/modelos_glb/id_05_columna_dorica.glb",
    tamanoGlbMb: 7.87,
    poligonos: 21765,
    preview: "./media/previews/id_05_columna_dorica.png",
    detalle: {
      id: "id_05_columna_dorica_detalle",
      descripcion: "Detalle de columna dórica sin basa + entablamento con triglifos",
      glb: "./media/modelos_glb/id_05_columna_dorica_detalle.glb",
      tamanoMb: 7.14,
    },
    rutaHash: "#monumento/id_05_columna_dorica",
  },
  {
    id: "id_06_estructura_jonica",
    orden: 6,
    nombre: "Orden jónico",
    referenciaHistorica: "Templo de Artemisa (Éfeso)",
    civilizacion: "Antigua Grecia",
    era: "grecia",
    chapter: "grecia",
    cronologia: "Época Arcaica y Clásica (s. VI–IV a. C.)",
    bloqueVideoId: "bloque_03_grecia",
    datoCurioso:
      "El colosal Templo de Artemisa en Éfeso fue una de las Siete Maravillas del Mundo Antiguo, célebre por sus altísimas columnas de mármol con volutas.",
    ficha: {
      preguntaMotora: "¿Qué detalle inconfundible debes observar en el capitel para reconocer el orden jónico?",
      relatoDidactico:
        "En Éfeso se alzaba el templo dedicado a Artemisa, diosa de la naturaleza y la caza. Sus columnas más esbeltas descansan sobre una basa y culminan en un capitel con dos espirales llamadas volutas, transmitiendo ligereza y armonía.",
      queEs:
        "Orden griego más esbelto y estilizado, inconfundible por su basa moldurada y su capitel decorado con dos volutas en espiral.",
      funcion:
        "Soporte y composición elegante de grandes santuarios griegos como el Templo de Artemisa en Éfeso.",
      tecnicaConstructiva:
        "Arquitectura adintelada en mármol con basa circular moldurada, fuste fino y entablamento con friso corrido.",
      legado:
        "Aportó una nueva manera de combinar proporción, elegancia y decoración; sus volutas fueron recuperadas siglos después y siguen visibles hoy.",
      elementosInspeccion: [
        "Basa circular moldurada bajo el fuste",
        "Fuste fino, alto y esbelto",
        "Capitel con dos volutas en espiral",
      ],
    },
    curriculo: {
      bloqueBocm: "Bloque C. La Antigua Grecia · Bloque D. Patrimonio y raíces clásicas",
      saberLiteral: "El arte griego y las raíces clásicas de la cultura occidental.",
      competencias: ["CE 6", "CE 7"],
      criterios: ["6.1", "7.1", "7.2", "7.3"],
    },
    glb: "./media/modelos_glb/id_06_estructura_jonica.glb",
    tamanoGlbMb: 11.26,
    poligonos: 76406,
    preview: "./media/previews/id_06_estructura_jonica.png",
    detalle: {
      id: "id_06_estructura_jonica_detalle",
      descripcion: "Detalle de pórtico jónico: basa moldurada y dobles volutas",
      glb: "./media/modelos_glb/id_06_estructura_jonica_detalle.glb",
      tamanoMb: 5.51,
    },
    rutaHash: "#monumento/id_06_estructura_jonica",
  },
  {
    id: "id_07_arquitectura_corintia",
    orden: 7,
    nombre: "Orden corintio",
    referenciaHistorica: "Templo de Zeus Olímpico (Atenas)",
    civilizacion: "Antigua Grecia",
    era: "grecia",
    chapter: "grecia",
    cronologia: "Iniciado s. VI a. C., culminado s. II a. C.–131 d. C.",
    bloqueVideoId: "bloque_03_grecia",
    datoCurioso:
      "Vitruvio contaba que Calímaco ideó este capitel al ver hojas de acanto rodeando una cesta en Corinto. El Templo de Zeus Olímpico tardó más de 600 años en concluirse.",
    ficha: {
      preguntaMotora: "¿Qué planta mediterránea inspiró el capitel más rico y ornamentado de Grecia?",
      relatoDidactico:
        "El Templo de Zeus Olímpico de Atenas destaca por sus altísimas columnas esbeltas y sus capiteles envueltos en hojas de acanto talladas. Es el orden más ornamentado y lujoso de los tres órdenes griegos.",
      queEs:
        "Orden clásico más esbelto y decorado, reconocible por su capitel vegetal con filas de hojas de acanto.",
      funcion:
        "Expresión de monumentalidad y riqueza decorativa en grandes templos griegos, helenísticos y romanos.",
      tecnicaConstructiva:
        "Sistema arquitrabado en mármol con basa moldurada alta, fuste estilizado y capitel en forma de cesta recubierto de hojas de acanto.",
      legado:
        "Adoptado ampliamente por los romanos y recuperado en el Renacimiento y el Neoclasicismo, hoy corona numerosos edificios institucionales y monumentos.",
      elementosInspeccion: [
        "Basa moldurada de gran altura",
        "Fuste muy alto y estilizado",
        "Capitel vegetal con hojas de acanto talladas",
      ],
    },
    curriculo: {
      bloqueBocm: "Bloque C. La Antigua Grecia · Bloque D. Patrimonio y cultura clásica",
      saberLiteral: "El arte griego y la cultura clásica como inspiración para Europa.",
      competencias: ["CE 6", "CE 7"],
      criterios: ["6.1", "7.1", "7.2", "7.3"],
    },
    glb: "./media/modelos_glb/id_07_arquitectura_corintia.glb",
    tamanoGlbMb: 10.79,
    poligonos: 86076,
    preview: "./media/previews/id_07_arquitectura_corintia.png",
    detalle: {
      id: "id_07_arquitectura_corintia_detalle",
      descripcion: "Detalle de columna y capitel corintio con hojas de acanto",
      glb: "./media/modelos_glb/id_07_arquitectura_corintia_detalle.glb",
      tamanoMb: 5.56,
    },
    rutaHash: "#monumento/id_07_arquitectura_corintia",
  },
  {
    id: "id_08_arco_medio_punto",
    orden: 8,
    nombre: "Arco de medio punto",
    referenciaHistorica: "Coliseo Romano (Anfiteatro Flavio)",
    civilizacion: "Antigua Roma",
    era: "roma",
    chapter: "roma",
    cronologia: "Imperio Romano (70–80 d. C.)",
    bloqueVideoId: "bloque_04_roma_patrimonio",
    datoCurioso:
      "Con 80 accesos en arco (vomitoria), los 50.000 espectadores del Coliseo podían salir en solo 15 minutos, resguardados del sol por el gigantesco toldo velarium.",
    ficha: {
      preguntaMotora: "¿Te has fijado en cómo los arcos permiten levantar fachadas tan altas y resistentes?",
      relatoDidactico:
        "El Coliseo es un anfiteatro ovalado destinado a espectáculos públicos para miles de personas. Su elemento clave es el arco de medio punto, formado por dovelas en cuña que distribuyen el peso hacia los pilares laterales, permitiendo superponer pisos de arcadas.",
      queEs:
        "Estructura curva semicircular compuesta por piezas en forma de cuña llamadas dovelas, cerradas por la piedra clave central.",
      funcion:
        "Abrir grandes accesos y repartir las cargas hacia los pilares para construir edificios monumentales más resistentes.",
      tecnicaConstructiva:
        "Arquitectura abovedada en piedra travertino y hormigón romano (opus caementicium) con tres pisos de arcadas superpuestas.",
      legado:
        "Su uso se extendió a puentes, acueductos, puertas monumentales e iglesias, manteniéndose vigente durante toda la arquitectura medieval y posterior.",
      elementosInspeccion: [
        "Semicírculo perfecto (medio punto) en tres niveles",
        "Dovelas radiales y piedra clave central",
        "Anillo exterior completo y grada interior (cávea)",
      ],
    },
    curriculo: {
      bloqueBocm: "Bloque C. La civilización romana · Bloque D. Vida cotidiana y ocio",
      saberLiteral: "El arte romano. La vida cotidiana y el uso del tiempo libre en la Antigüedad.",
      competencias: ["CE 5", "CE 7"],
      criterios: ["5.1", "7.1", "7.3"],
    },
    glb: "./media/modelos_glb/id_08_arco_medio_punto.glb",
    tamanoGlbMb: 8.95,
    poligonos: 76486,
    preview: "./media/previews/id_08_arco_medio_punto.png",
    rutaHash: "#monumento/id_08_arco_medio_punto",
  },
  {
    id: "id_09_boveda_canon",
    orden: 9,
    nombre: "Bóveda de cañón y de arista",
    referenciaHistorica: "Basílica de Majencio y Constantino (Roma)",
    civilizacion: "Antigua Roma",
    era: "roma",
    chapter: "roma",
    cronologia: "Bajo Imperio Romano (308–312 d. C.)",
    bloqueVideoId: "bloque_04_roma_patrimonio",
    datoCurioso:
      "Concluida por Constantino en el 312 d. C. —en pleno tránsito al Cristianismo—, sus casetones octogonales rehundidos aligeraban toneladas de peso de las bóvedas.",
    ficha: {
      preguntaMotora: "¿Cómo consiguieron los romanos cubrir espacios interiores enormes sin llenarlos de columnas?",
      relatoDidactico:
        "La Basílica de Majencio y Constantino albergaba actividades administrativas, judiciales y comerciales. Combinó la bóveda de cañón —al prolongar un arco de medio punto— con la bóveda de arista —intersección de dos bóvedas de cañón— logrando espacios monumentales.",
      queEs:
        "Cubierta semicilíndrica continua generada al prolongar un arco (bóveda de cañón), combinada con bóvedas de arista en la nave central.",
      funcion:
        "Cubrir amplios espacios interiores diáfanos para justicia, administración y comercio en el Foro Romano.",
      tecnicaConstructiva:
        "Hormigón romano y ladrillo sobre gruesos pilares, con casetones rehundidos en el techo para reducir el peso estructural.",
      legado:
        "Su influencia llegó directamente a iglesias, catedrales y edificios monumentales europeos de épocas posteriores.",
      elementosInspeccion: [
        "Corte didáctico mostrando las tres naves abovedadas",
        "Casetones octogonales rehundidos en el techo",
        "Gruesos contrafuertes y ventanales superiores",
      ],
    },
    curriculo: {
      bloqueBocm: "Bloque C. La civilización romana · Bloque D. Política, Religión y Patrimonio",
      saberLiteral: "El arte romano. Del paganismo al Cristianismo en el Imperio Romano.",
      competencias: ["CE 5", "CE 7"],
      criterios: ["5.1", "7.1", "7.3"],
    },
    glb: "./media/modelos_glb/id_09_boveda_canon.glb",
    tamanoGlbMb: 6.48,
    poligonos: 71552,
    preview: "./media/previews/id_09_boveda_canon.webp",
    rutaHash: "#monumento/id_09_boveda_canon",
  },
  {
    id: "id_10_acueducto_romano",
    orden: 10,
    nombre: "Acueducto romano",
    referenciaHistorica: "Acueducto de Segovia (Hispania)",
    civilizacion: "Hispania Romana",
    era: "roma",
    chapter: "hispania",
    cronologia: "Imperio Romano (finales s. I–época de Trajano, s. II d. C.)",
    bloqueVideoId: "bloque_04_roma_patrimonio",
    datoCurioso:
      "Encaja más de 20.000 sillares de granito a hueso, sin una sola gota de cemento, conduciendo agua por pura gravedad durante 15 kilómetros hasta la ciudad.",
    ficha: {
      preguntaMotora: "¿Te imaginas transportar agua hasta una ciudad sin bombas eléctricas ni tuberías modernas?",
      relatoDidactico:
        "El Acueducto de Segovia es una joya de la ingeniería hidráulica en Hispania romana. En los tramos elevados superpone dos pisos de arcos de medio punto para mantener la pendiente exacta y conducir el agua por gravedad hasta las fuentes y termas urbanas.",
      queEs:
        "Infraestructura monumental de ingeniería hidráulica con doble arquería diseñada para abastecer de agua potable a una ciudad romana.",
      funcion:
        "Transportar agua limpia durante 15 km por gravedad para resolver una necesidad cotidiana esencial en la Segovia romana.",
      tecnicaConstructiva:
        "Más de 20.000 bloques de granito colocados a hueso (sin mortero) formando dos pisos de arcos de medio punto coronados por el canal superior (specus).",
      legado:
        "Representa la importancia de las obras públicas y demuestra cómo el arco de medio punto transformó las infraestructuras urbanas; hoy seguimos resolviendo la misma necesidad con nuevas tecnologías.",
      elementosInspeccion: [
        "Doble orden de arcos de medio punto superpuestos",
        "Sillería de granito ensamblada a hueso sin cemento",
        "Canal superior de conducción de agua (specus)",
      ],
    },
    curriculo: {
      bloqueBocm: "Bloque C. Hispania romana · Bloque D. Ciudad (urbes) y Patrimonio",
      saberLiteral: "La conquista romana y la romanización de la Península Ibérica. Obras públicas y urbanismo.",
      competencias: ["CE 7", "CE 9"],
      criterios: ["7.1", "7.3", "9.1"],
    },
    glb: "./media/modelos_glb/id_10_acueducto_romano.glb",
    tamanoGlbMb: 5.74,
    poligonos: 48848,
    preview: "./media/previews/id_10_acueducto_romano.webp",
    rutaHash: "#monumento/id_10_acueducto_romano",
  },
];

export const VIDEO_BLOCKS_04: VideoBlock04[] = [
  {
    id: "bloque_01_prehistoria",
    numero: 1,
    era: "prehistoria",
    apartadosConstanza: "Apartados 1 y 2 · Portada y Prehistoria",
    titulo: "Prehistoria: el nacimiento del arte y el megalitismo",
    subtitulo: "Pintura rupestre, escultura prehistórica y el Dolmen de Poulnabrone",
    duracionObjetivo: "5:00 min",
    palabrasAprox: 685,
    objetivoPedagogico:
      "Comprender el origen del arte prehistórico, el tránsito sedentario del Neolítico y la ingeniería en seco del megalitismo.",
    posterUrl: "./media/posters/bloque_01.png",
    estructuras: ["id_01_dolmen"],
    actos: [
      { tiempo: "0:00 – 0:55", titulo: "Acto 1 · Viaje al origen", resumen: "Pregunta detonante y presentación del recorrido por 10 monumentos." },
      { tiempo: "0:55 – 1:50", titulo: "Acto 2 · Paleolítico → Neolítico", resumen: "Pintura en cuevas, esculturas prehistóricas, agricultura y primeras aldeas." },
      { tiempo: "1:55 – 3:05", titulo: "Acto 3 · Anatomía del Dolmen", resumen: "Ortostatos, losa horizontal y arquitectura adintelada en seco." },
      { tiempo: "3:10 – 4:05", titulo: "Acto 4 · Ingeniería y excavación", resumen: "Rampas de tierra, troncos y hallazgos de la Dra. Ann Lynch (1986)." },
      { tiempo: "4:10 – 5:00", titulo: "Acto 5 · Legado y puente 3D", resumen: "Memoria colectiva, exploración del modelo 3D y reto de aula invertida." },
    ],
    pausasEdpuzzle: [
      { numero: 1, tiempo: "1:50", tipo: "Opción múltiple", pregunta: "¿Qué cambio del Neolítico hizo posible que las comunidades se organizaran para construir grandes monumentos de piedra?" },
      { numero: 2, tiempo: "3:05", tipo: "Opción múltiple", pregunta: "¿Cómo se sostienen las piedras del Dolmen de Poulnabrone si no usaban cemento ni mortero?" },
      { numero: 3, tiempo: "4:05", tipo: "Opción múltiple", pregunta: "¿Qué demostró la excavación de la Dra. Ann Lynch (1986) sobre la función del Dolmen de Poulnabrone?" },
      { numero: 4, tiempo: "4:55", tipo: "Pregunta abierta", pregunta: "¿Por qué crees que estas construcciones prehistóricas nos ayudan a entender cómo pensaban las primeras sociedades humanas?" },
    ],
  },
  {
    id: "bloque_02_fluviales",
    numero: 2,
    era: "fluviales",
    apartadosConstanza: "Apartados 3 y 4 · Mesopotamia y Egipto",
    titulo: "Civilizaciones Fluviales: Mesopotamia y Antiguo Egipto",
    subtitulo: "Zigurat Etemenanki, Mastaba de Mereruka y Pirámides de Guiza",
    duracionObjetivo: "5:00 min",
    palabrasAprox: 700,
    objetivoPedagogico:
      "Relacionar los grandes ríos (Tigris, Éufrates y Nilo) con la sociedad jerarquizada y la arquitectura monumental como imagen del poder.",
    posterUrl: "./media/posters/bloque_02.png",
    estructuras: ["id_02_zigurat", "id_03_mastaba", "id_04_piramide"],
    actos: [
      { tiempo: "0:00 – 0:55", titulo: "Acto 1 · Pirámides blancas y grandes ríos", resumen: "Gancho visual y mapa animado del Creciente Fértil." },
      { tiempo: "0:55 – 2:00", titulo: "Acto 2 · Mesopotamia y Etemenanki", resumen: "Adobe, ladrillo cocido/vidriado, plataformas escalonadas y Torre de Babel." },
      { tiempo: "2:05 – 3:10", titulo: "Acto 3 · Egipto y Mastaba de Mereruka", resumen: "Pirámide social, vida eterna, muros en talud y relieves cotidianos." },
      { tiempo: "3:15 – 4:15", titulo: "Acto 4 · Pirámides de Guiza y Tura", resumen: "De la mastaba a Guiza, +2 millones de bloques y caliza blanca pulida." },
      { tiempo: "4:20 – 5:00", titulo: "Acto 5 · Comparativa y reto Flipped", resumen: "Mesopotamia vs. Egipto: materiales, creencias y debate en clase." },
    ],
    pausasEdpuzzle: [
      { numero: 1, tiempo: "2:00", tipo: "Opción múltiple", pregunta: "¿Por qué en Mesopotamia construyeron los zigurats con adobe y ladrillo en lugar de grandes bloques de piedra?" },
      { numero: 2, tiempo: "3:10", tipo: "Opción múltiple", pregunta: "¿Qué información valiosa aportan los relieves interiores de la Mastaba de Mereruka además de las creencias funerarias?" },
      { numero: 3, tiempo: "4:15", tipo: "Opción múltiple", pregunta: "¿Cuál es la diferencia principal en forma y función social entre una mastaba y las pirámides de Guiza?" },
      { numero: 4, tiempo: "4:55", tipo: "Pregunta abierta", pregunta: "¿Qué tiene más en común un zigurat con una pirámide: su forma o su significado político y religioso? Justifica tu respuesta." },
    ],
  },
  {
    id: "bloque_03_grecia",
    numero: 3,
    era: "grecia",
    apartadosConstanza: "Apartado 5 · Antigua Grecia",
    titulo: "Antigua Grecia: belleza, proporción y los tres órdenes",
    subtitulo: "Partenón (Dórico), Templo de Artemisa (Jónico) y Zeus Olímpico (Corintio)",
    duracionObjetivo: "5:00 min",
    palabrasAprox: 700,
    objetivoPedagogico:
      "Identificar y comparar visualmente los órdenes dórico, jónico y corintio, reconociendo las raíces clásicas de la arquitectura europea.",
    posterUrl: "./media/posters/bloque_03.png",
    estructuras: ["id_05_columna_dorica", "id_06_estructura_jonica", "id_07_arquitectura_corintia"],
    actos: [
      { tiempo: "0:00 – 0:55", titulo: "Acto 1 · Ilusión óptica y las polis", resumen: "El truco visual del Partenón, Atenas democrática y sistema adintelado." },
      { tiempo: "0:55 – 2:00", titulo: "Acto 2 · Orden Dórico (Partenón)", resumen: "Sin basa, equino y ábaco, triglifos y metopas en la Acrópolis." },
      { tiempo: "2:05 – 3:05", titulo: "Acto 3 · Orden Jónico (Artemisa)", resumen: "Una de las 7 Maravillas en Éfeso, basa moldurada y volutas en espiral." },
      { tiempo: "3:10 – 4:10", titulo: "Acto 4 · Orden Corintio (Zeus Olímpico)", resumen: "Leyenda de Calímaco, hojas de acanto y comparativa 3D de capiteles." },
      { tiempo: "4:15 – 5:00", titulo: "Acto 5 · Raíces clásicas hoy", resumen: "Cómo entrenar tu «ojo de arquitecto» en museos y edificios actuales." },
    ],
    pausasEdpuzzle: [
      { numero: 1, tiempo: "2:00", tipo: "Opción múltiple", pregunta: "¿Cuál es la pista clave en la base de una columna para reconocer el orden dórico?" },
      { numero: 2, tiempo: "3:05", tipo: "Opción múltiple", pregunta: "¿Cómo se llaman las dos espirales características del capitel del orden jónico?" },
      { numero: 3, tiempo: "4:10", tipo: "Diagnóstico visual", pregunta: "Observando los tres capiteles 3D, ¿qué elemento vegetal identifica al orden corintio?" },
      { numero: 4, tiempo: "4:55", tipo: "Pregunta abierta", pregunta: "¿En qué edificio real de tu ciudad o de algún viaje crees que podrías ver columnas inspiradas en Grecia?" },
    ],
  },
  {
    id: "bloque_04_roma_patrimonio",
    numero: 4,
    era: "roma",
    apartadosConstanza: "Apartados 6, 7 y 8 · Roma, Hispania y Patrimonio",
    titulo: "Roma, Hispania y Somos Guardianes del Patrimonio",
    subtitulo: "Coliseo, Basílica de Majencio, Acueducto de Segovia y conservación patrimonial",
    duracionObjetivo: "5:00 min",
    palabrasAprox: 705,
    objetivoPedagogico:
      "Comprender la revolución ingenieril romana (arco, bóvedas, acueducto) en Roma e Hispania y asumir el compromiso cívico de proteger el patrimonio.",
    posterUrl: "./media/posters/bloque_04.png",
    estructuras: ["id_08_arco_medio_punto", "id_09_boveda_canon", "id_10_acueducto_romano"],
    actos: [
      { tiempo: "0:00 – 0:55", titulo: "Acto 1 · De la línea recta a la curva", resumen: "El reto del Coliseo (50.000 personas en 15 min) y el hormigón romano." },
      { tiempo: "0:55 – 2:00", titulo: "Acto 2 · Coliseo y arco de medio punto", resumen: "Dovelas, piedra clave, reparto de empujes y fachadas de 80 accesos." },
      { tiempo: "2:05 – 3:00", titulo: "Acto 3 · Basílica de Majencio y bóvedas", resumen: "Bóveda de cañón, bóveda de arista y casetones que aligeran el peso." },
      { tiempo: "3:05 – 4:05", titulo: "Acto 4 · Hispania y Acueducto de Segovia", resumen: "15 km por gravedad, 20.000 sillares a hueso y canal specus." },
      { tiempo: "4:10 – 5:00", titulo: "Acto 5 · Guardianes del Patrimonio", resumen: "Herencia colectiva, amenazas al patrimonio y puente hacia Genially y Wayground." },
    ],
    pausasEdpuzzle: [
      { numero: 1, tiempo: "2:00", tipo: "Opción múltiple", pregunta: "¿Cómo se llaman las piezas en cuña del arco de medio punto y qué ventaja estructural aportan?" },
      { numero: 2, tiempo: "3:00", tipo: "Opción múltiple", pregunta: "¿Para qué servían los casetones rehundidos en las bóvedas de la Basílica de Majencio?" },
      { numero: 3, tiempo: "4:05", tipo: "Opción múltiple", pregunta: "¿Qué principio físico permitía que el agua recorriera 15 km por el Acueducto de Segovia sin bombas eléctricas?" },
      { numero: 4, tiempo: "4:55", tipo: "Pregunta abierta", pregunta: "Menciona una amenaza real contra el patrimonio arquitectónico y una acción concreta que puedes practicar como guardián del patrimonio." },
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
    monumentos: ["Dolmen de Poulnabrone"],
    monumentosIds: ["id_01_dolmen"],
    titular: "Cuando las piedras se convirtieron en monumentos",
    resumen:
      "Mucho antes de las grandes ciudades, las comunidades neolíticas levantaron tumbas megalíticas en seco usando rampas de tierra, palancas y cooperación colectiva.",
    datoCurioso:
      "En 1986 la arqueóloga Ann Lynch halló bajo el dolmen restos de más de 30 personas enterradas durante seis siglos junto a puntas de flecha y colgantes.",
    retoPregunta: "¿Qué nombre reciben las grandes losas verticales que sostienen la cubierta de un dolmen?",
    retoOpciones: ["Dovelas", "Ortostatos", "Volutas"],
    retoCorrecta: 1,
    retoFeedback: "¡Correcto! Los ortostatos son las losas verticales clavadas en el suelo que sostienen el dintel megalítico.",
  },
  {
    id: "stop_2",
    parada: 2,
    fecha: "c. 2570 – 2340 a. C.",
    civilizacion: "Antiguo Egipto · Imperio Antiguo",
    lugar: "Guiza y Saqqara (Valle del Nilo)",
    era: "fluviales",
    monumentos: ["Pirámides de Guiza", "Mastaba de Mereruka"],
    monumentosIds: ["id_04_piramide", "id_03_mastaba"],
    titular: "Construir para la eternidad a orillas del Nilo",
    resumen:
      "La creencia en la vida tras la muerte y el poder de los faraones impulsaron primero las mastabas de nobles y luego las colosales pirámides de Keops, Kefrén y Micerinos.",
    datoCurioso:
      "Originalmente las pirámides brillaban en blanco puro cubiertas con caliza pulida de Tura; la mastaba de Mereruka guarda más de 30 salas con relieves de la vida cotidiana.",
    retoPregunta: "¿Cómo se inclinaban los muros exteriores de una mastaba egipcia para aumentar su estabilidad?",
    retoOpciones: ["En talud (ligeramente inclinados hacia adentro)", "En arco de medio punto", "Sobre columnas jónicas"],
    retoCorrecta: 0,
    retoFeedback: "¡Exacto! Las mastabas tenían planta rectangular, techo plano y muros en talud inclinado.",
  },
  {
    id: "stop_3",
    parada: 3,
    fecha: "s. VI a. C. (reconstrucción)",
    civilizacion: "Mesopotamia · Babilonia",
    lugar: "Entre los ríos Tigris y Éufrates",
    era: "fluviales",
    monumentos: ["Zigurat Etemenanki"],
    monumentosIds: ["id_02_zigurat"],
    titular: "Templos escalonados que buscaban tocar el cielo",
    resumen:
      "Sin piedra natural abundante, los arquitectos babilonios dominaron el adobe y el ladrillo cocido para levantar torres escalonadas dedicadas a sus dioses como Marduk.",
    datoCurioso:
      "Etemenanki superaba los 90 metros de altura, remataba en un santuario de ladrillo vidriado azul e inspiró el célebre relato bíblico de la Torre de Babel.",
    retoPregunta: "¿Por qué un zigurat mesopotámico es diferente a una iglesia actual?",
    retoOpciones: [
      "Porque era una torre maciza de plataformas escalonadas sin gran sala interior abierta",
      "Porque estaba construido únicamente con mármol blanco griego",
      "Porque servía para transportar agua por gravedad",
    ],
    retoCorrecta: 0,
    retoFeedback: "¡Muy bien! Era un macizo escalonado con escalinatas exteriores coronado por un santuario elevado.",
  },
  {
    id: "stop_4",
    parada: 4,
    fecha: "s. VI a. C. – s. II d. C.",
    civilizacion: "Antigua Grecia · Clásica y Helenística",
    lugar: "Atenas y Éfeso (Mar Egeo)",
    era: "grecia",
    monumentos: ["Partenón (Dórico)", "Templo de Artemisa (Jónico)", "Templo de Zeus Olímpico (Corintio)"],
    monumentosIds: ["id_05_columna_dorica", "id_06_estructura_jonica", "id_07_arquitectura_corintia"],
    titular: "La búsqueda de la armonía: los tres órdenes griegos",
    resumen:
      "La arquitectura griega perfeccionó el sistema adintelado buscando proporción y equilibrio mediante tres estilos reconocibles al instante por sus columnas y capiteles.",
    datoCurioso:
      "El Partenón corrige ilusiones ópticas curvando sus escalones; el Templo de Artemisa fue una de las 7 Maravillas y el de Zeus Olímpico tardó más de 600 años en acabarse.",
    retoPregunta: "¿Qué combinación empareja correctamente cada orden griego con su rasgo clave?",
    retoOpciones: [
      "Dórico = sin basa · Jónico = volutas · Corintio = hojas de acanto",
      "Dórico = hojas de acanto · Jónico = sin basa · Corintio = volutas",
      "Dórico = arco de medio punto · Jónico = ladrillo azul · Corintio = talud",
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
    monumentos: ["Coliseo Romano", "Basílica de Majencio y Constantino"],
    monumentosIds: ["id_08_arco_medio_punto", "id_09_boveda_canon"],
    titular: "La revolución de la curva: arcos, bóvedas y hormigón",
    resumen:
      "Roma aplicó la ingeniería a grandes edificios públicos para el ocio, el comercio y la justicia, dominando el arco de medio punto, la bóveda de cañón y la bóveda de arista.",
    datoCurioso:
      "El Coliseo evacuaba a 50.000 espectadores en 15 minutos; la Basílica de Majencio usó casetones octogonales rehundidos para aligerar toneladas de hormigón romano.",
    retoPregunta: "¿Qué estructura nace al prolongar un arco de medio punto a lo largo de un pasillo?",
    retoOpciones: ["Un sistema adintelado", "Una bóveda de cañón", "Una mastaba"],
    retoCorrecta: 1,
    retoFeedback: "¡Exacto! Prolongar un arco crea una bóveda de cañón, y cruzar dos perpendicularmente crea una bóveda de arista.",
  },
  {
    id: "stop_6",
    parada: 6,
    fecha: "Finales s. I d. C. → Presente",
    civilizacion: "Hispania Romana y Patrimonio Vivo",
    lugar: "Segovia (Península ibérica) y tu ciudad",
    era: "roma",
    monumentos: ["Acueducto de Segovia", "Guardianes del Patrimonio"],
    monumentosIds: ["id_10_acueducto_romano"],
    titular: "Ingeniería hidráulica en Hispania y nuestra memoria común",
    resumen:
      "Roma transformó Hispania con obras públicas al servicio de la vida diaria. Hoy el legado de la Antigüedad sigue en nuestras calles y depende de nosotros protegerlo.",
    datoCurioso:
      "El Acueducto de Segovia encaja más de 20.000 sillares de granito a hueso (sin cemento) para llevar agua limpia durante 15 km por pura gravedad.",
    retoPregunta: "¿Qué actitud define mejor a un verdadero «Guardián del Patrimonio»?",
    retoOpciones: [
      "Grabar sus iniciales en un monumento antiguo como recuerdo",
      "Respetar las normas, no dañar ni ensuciar los monumentos y compartir su valor histórico",
      "Pensar que solo los arqueólogos tienen responsabilidad en conservarlos",
    ],
    retoCorrecta: 1,
    retoFeedback: "¡Insignia desbloqueada! Proteger el patrimonio es preservar nuestra memoria colectiva para el futuro.",
  },
];

export const QUIZ_QUESTIONS: QuizQuestion[] = [
  {
    id: 1,
    estructuraId: "id_01_dolmen",
    era: "prehistoria",
    pregunta: "¿Cómo se sostienen en pie las enormes piedras del Dolmen de Poulnabrone sin desmoronarse?",
    opciones: [
      "Con cemento romano mezclado con arena",
      "Por equilibrio y peso propio en seco (arquitectura adintelada sin mortero)",
      "Mediante arcos de medio punto y dovelas",
      "Con vigas metálicas ocultas en la base",
    ],
    correcta: 1,
    explicacion:
      "Los constructores neolíticos usaron arquitectura adintelada en seco: los ortostatos soportan por equilibrio y gravedad la gran losa superior.",
  },
  {
    id: 2,
    estructuraId: "id_02_zigurat",
    era: "fluviales",
    pregunta: "¿Por qué los mesopotámicos construían zigurats como Etemenanki con adobe y ladrillo en lugar de piedra?",
    opciones: [
      "Porque prohibían usar piedra en los templos",
      "Porque entre el Tigris y el Éufrates abundaba el barro y escaseaba la piedra",
      "Porque querían estructuras desmontables",
      "Porque no conocían la agricultura",
    ],
    correcta: 1,
    explicacion:
      "El entorno geográfico determinó el material: aprovecharon la abundante arcilla fluvial para fabricar adobes y ladrillos cocidos y vidriados.",
  },
  {
    id: 3,
    estructuraId: "id_03_mastaba",
    era: "fluviales",
    pregunta: "¿Qué relación tiene la mastaba egipcia (como la de Mereruka) con las pirámides?",
    opciones: [
      "Se construyeron mil años después que las pirámides",
      "Eran viviendas agrícolas junto al Nilo",
      "Son el antecedente directo de la pirámide y guardan relieves de la vida cotidiana egipcia",
      "Eran puertos comerciales fluviales",
    ],
    correcta: 2,
    explicacion:
      "Las mastabas eran tumbas rectangulares con muros en talud para nobles y primeros faraones; al superponerlas surgió la pirámide escalonada.",
  },
  {
    id: 4,
    estructuraId: "id_04_piramide",
    era: "fluviales",
    pregunta: "¿Por qué la cúspide de la Pirámide de Guiza en nuestro modelo 3D se ve mucho más lisa?",
    opciones: [
      "Por desgaste de la lluvia moderna",
      "Es el último resto del revestimiento original de caliza blanca pulida de Tura",
      "Porque se recubrió de hormigón en el siglo XX",
      "Porque era una plataforma para templos griegos",
    ],
    correcta: 1,
    explicacion:
      "Originalmente toda la pirámide brillaba con un revestimiento liso de caliza blanca de Tura, visible aún en la punta de Kefrén.",
  },
  {
    id: 5,
    estructuraId: "id_05_columna_dorica",
    era: "grecia",
    pregunta: "¿Qué rasgo te permite reconocer al instante una columna dórica como las del Partenón?",
    opciones: [
      "Un capitel lleno de hojas de acanto",
      "No tiene basa y su capitel es sencillo y geométrico (equino y ábaco)",
      "Dos grandes espirales llamadas volutas",
      "Uso exclusivo de ladrillo vidriado",
    ],
    correcta: 1,
    explicacion:
      "El orden dórico es el más sobrio y robusto: apoya directamente sobre el estilóbato sin basa.",
  },
  {
    id: 6,
    estructuraId: "id_06_estructura_jonica",
    era: "grecia",
    pregunta: "¿Cuál es la firma inconfundible del capitel jónico del Templo de Artemisa en Éfeso?",
    opciones: [
      "Dos grandes volutas en espiral sobre una columna más esbelta con basa",
      "Una losa cuadrada sin basa",
      "Una corona doble de hojas de acanto",
      "Un arco semicircular de dovelas",
    ],
    correcta: 0,
    explicacion:
      "El orden jónico introduce basa moldurada, fuste estilizado y capitel con dos volutas en espiral.",
  },
  {
    id: 7,
    estructuraId: "id_07_arquitectura_corintia",
    era: "grecia",
    pregunta: "¿Qué motivo vegetal caracteriza al orden corintio del Templo de Zeus Olímpico?",
    opciones: [
      "Hojas de olivo pintadas en azul",
      "Hojas de acanto esculpidas en forma de cesta",
      "Espigas de trigo mesopotámicas",
      "Volutas simples sin adornos",
    ],
    correcta: 1,
    explicacion:
      "El orden corintio es el más ornamentado de Grecia, célebre por sus capiteles de hojas de acanto inspirados según la leyenda por Calímaco.",
  },
  {
    id: 8,
    estructuraId: "id_08_arco_medio_punto",
    era: "roma",
    pregunta: "¿Cómo se llama la pieza central superior que cierra y bloquea un arco de medio punto?",
    opciones: ["Estilóbato", "Voluta", "Piedra clave", "Ortostato"],
    correcta: 2,
    explicacion:
      "El arco de medio punto se forma con dovelas en cuña y se bloquea en lo alto con la piedra clave, repartiendo el peso hacia los pilares.",
  },
  {
    id: 9,
    estructuraId: "id_09_boveda_canon",
    era: "roma",
    pregunta: "¿Para qué servían los casetones rehundidos en las bóvedas de la Basílica de Majencio?",
    opciones: [
      "Para recoger agua de lluvia",
      "Para aligerar enormemente el peso estructural de las bóvedas además de decorarlas",
      "Para sostener columnas sin basa",
      "Para separar el adobe del granito",
    ],
    correcta: 1,
    explicacion:
      "Combinar hormigón romano con casetones rehundidos reducía drásticamente la carga de las colosales bóvedas de cañón y arista.",
  },
  {
    id: 10,
    estructuraId: "id_10_acueducto_romano",
    era: "roma",
    pregunta: "¿Qué logro de ingeniería distingue al Acueducto de Segovia en Hispania romana?",
    opciones: [
      "Utilizaba motores hidráulicos de vapor",
      "Encaja más de 20.000 sillares de granito a hueso (sin cemento) llevando agua 15 km por gravedad",
      "Estaba excavado por completo bajo tierra",
      "Se construyó solo con madera y adobe",
    ],
    correcta: 1,
    explicacion:
      "Su doble orden de arcos de medio punto a hueso mantuvo la pendiente exacta para conducir agua limpia por el canal superior (specus).",
  },
];

export const COOMEY_STEPHENSON_QUADRANTS = [
  {
    id: "NO",
    label: "Noroeste (NO)",
    control: "Docente controla contenidos/tareas y proceso",
    rolDocente: "Formador",
    enNuestroProyecto: "Fase 1 · Web EVA: presentación estructurada de los 8 apartados de Constanza, saberes básicos y acceso guiado a los modelos 3D.",
    activo: true,
  },
  {
    id: "NE",
    label: "Noreste (NE)",
    control: "Docente define tareas; estudiante gestiona su proceso y ritmo",
    rolDocente: "Entrenador",
    enNuestroProyecto: "Fase 2 · 4 Vídeos Remotion + Edpuzzle: visionado autónomo con pausas, subtítulos DUA y comprobación formativa inmediata (Small Data).",
    activo: true,
  },
  {
    id: "SO",
    label: "Suroeste (SO)",
    control: "Estudiante decide rutas y exploración; docente estructura el entorno",
    rolDocente: "Guía",
    enNuestroProyecto: "Fase 3 · Genially Pro «Crononautas del Patrimonio» (~10 min): exploración lúdica cronológica, curiosidades y auto-retos.",
    activo: true,
  },
  {
    id: "SE",
    label: "Sureste (SE)",
    control: "Máxima autonomía colaborativa y construcción significativa",
    rolDocente: "Facilitador",
    enNuestroProyecto: "Fase 4 · Aula Presencial Activa + Wayground: taller comparado 3D, resolución de dudas reales, debate patrimonial y cierre gamificado.",
    activo: true,
  },
];

export const PRESENCIAL_VS_BLEARNING = [
  {
    dimension: "Tiempo en el aula presencial",
    presencial: "80 % dedicado a explicación magistral unidireccional; poco margen para practicar o atender dudas.",
    blearning: "La exposición conceptual pasa a vídeos de 5 min en casa; 100 % del aula se invierte en taller comparado 3D, debate y Wayground.",
  },
  {
    dimension: "Atención a la diversidad (DUA)",
    presencial: "Ritmo único para todo el grupo; imágenes planas en libro o pizarra.",
    blearning: "Pausar y repetir vídeos con subtítulos DUA, ajuste tipográfico A+/A-, modo oscuro, guías con voz y modelos 3D girables.",
  },
  {
    dimension: "Evaluación y analítica (Small Data)",
    presencial: "Se detectan errores tarde, al corregir el examen final.",
    blearning: "Edpuzzle y Wayground entregan Small Data previos y en vivo para ajustar la intervención docente antes de que el error se consolide.",
  },
  {
    dimension: "Rol del alumnado y del docente",
    presencial: "Alumno receptor pasivo (modelo exógeno); docente transmisor único.",
    blearning: "Alumno protagonista activo (learning by doing); docente evoluciona de Formador/Entrenador a Guía y Facilitador (Coomey & Stephenson).",
  },
  {
    dimension: "Transferencia y patrimonio",
    presencial: "Memorización aislada de fechas y nombres de monumentos.",
    blearning: "Conexión cronológica gamificada en Genially + reflexión cívica activa como «Guardianes del Patrimonio».",
  },
];

export const TEAM_ROLES_04MTIC = [
  { nombre: "Constanza", rol: "Diseño curricular y narrativa didáctica", aporte: "Redacción y validación histórica de los 8 apartados, textos de los 10 monumentos, saberes básicos y enfoque patrimonial." },
  { nombre: "Chris", rol: "Arquitectura EVA Web, Vídeos Remotion, Genially Pro y fundamentación", aporte: "Desarrollo y publicación en GitHub de la página web EVA con modelos 3D, producción en código Remotion de los 4 vídeos (~5 min), juego de línea de tiempo en Genially Pro (~10 min) y apoyo en el documento de fundamentación pedagógica." },
  { nombre: "Álvaro y Henry", rol: "Curación audiovisual e interactividad en Edpuzzle", aporte: "Complementación y mejora de recursos audiovisuales e integración de los bloques de vídeo en Edpuzzle con preguntas de comprensión y analítica formativa." },
  { nombre: "Rita y Maritza", rol: "Evaluación gamificada en Wayground", aporte: "Diseño, configuración y dinamización del desafío evaluativo final en Wayground alineado con los criterios de evaluación de 1.º ESO." },
];

export function getStructureById(id: string): StructureItem | undefined {
  return STRUCTURES.find((s) => s.id === id);
}

export function getChapterByKey(key: ChapterKey): ChapterContext | undefined {
  return CHAPTER_CONTEXTS.find((c) => c.key === key);
}

export function getVideoBlockById(id: string): VideoBlock04 | undefined {
  return VIDEO_BLOCKS_04.find((v) => v.id === id);
}
