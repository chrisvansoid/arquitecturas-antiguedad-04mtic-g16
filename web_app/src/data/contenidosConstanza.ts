// Contenidos 100 % originales adaptados del documento de Constanza (Drive: "Página web")
// para la actividad grupal 04MTIC (B-Learning & Flipped Classroom · 1.º ESO).
// Sin referencias a modelos 3D, ARCore, códigos QR ni personajes de 03MTIC.

export interface MonumentEntry {
  numero: number;
  titulo: string;
  epoca: string;
  preguntaGuia: string;
  parrafos: string[];
  legado: string;
}

export interface ApartadoConstanza {
  id: number;
  slug: string;
  menuCorto: string;
  etiqueta: string;
  titulo: string;
  subtitulo: string;
  imagen: string;
  imagenAlt: string;
  introParrafos: string[];
  preguntaMotora: string;
  saberes?: string[];
  monumentos: MonumentEntry[];
  cierreDestacado?: string;
  bloqueVideoId?: string;
  labTipo?: "prehistoria" | "fluviales" | "grecia" | "roma" | "hispania" | "guardianes";
  clioConsejo: string;
}

export const APARTADOS_CONSTANZA: ApartadoConstanza[] = [
  {
    id: 1,
    slug: "portada",
    menuCorto: "Portada y Saberes",
    etiqueta: "Apartado 1 · Introducción al Recorrido",
    titulo: "Un viaje por el patrimonio de la Antigüedad",
    subtitulo: "¿Qué historias esconden los monumentos del pasado?",
    imagen: "./media/art04/sec01_portada_patrimonio.jpg",
    imagenAlt: "Ilustración editorial panorámica del patrimonio arquitectónico de la Antigüedad",
    introParrafos: [
      "Desde las primeras comunidades prehistóricas hasta la civilización romana, los seres humanos han construido monumentos y edificios que reflejan sus creencias, conocimientos, formas de organización y maneras de entender el mundo.",
      "Un dolmen, un zigurat, una pirámide, un templo griego o un acueducto romano son mucho más que construcciones antiguas. Son testimonios de sociedades que existieron hace miles de años y que dejaron una huella imborrable en nuestra historia.",
      "A través de este recorrido interactivo descubrirás diez grandes manifestaciones del patrimonio histórico-artístico de la Antigüedad: quiénes las construyeron, para qué servían, qué nos cuentan sobre sus sociedades y por qué es responsabilidad de todos conservarlas.",
    ],
    preguntaMotora:
      "¿Qué nos cuentan las construcciones del pasado sobre las personas que las crearon y por qué debemos conservarlas?",
    saberes: [
      "La Prehistoria y las primeras manifestaciones artísticas (pintura y escultura prehistóricas).",
      "El megalitismo, las construcciones funerarias y la relación de las primeras comunidades con su entorno.",
      "Las civilizaciones fluviales (Mesopotamia y Egipto): sociedad, poder y arquitectura religiosa y funeraria.",
      "La Antigua Grecia: búsqueda de la belleza, proporción y los tres órdenes arquitectónicos.",
      "La ingeniería civil de Roma e Hispania romana: arcos, bóvedas, urbanismo e infraestructuras hidráulicas.",
      "Conservación, protección y valoración activa del patrimonio histórico-artístico como memoria colectiva.",
    ],
    monumentos: [],
    clioConsejo:
      "¡Hola! Soy Clío, tu cronista del patrimonio en 04MTIC. Empieza leyendo este marco inicial y luego avanza por los 8 apartados usando los laboratorios interactivos antes de pasar a los 4 vídeos de Edpuzzle.",
  },
  {
    id: 2,
    slug: "prehistoria",
    menuCorto: "Prehistoria y Arte",
    etiqueta: "Apartado 2 · Primeras Construcciones · Arquitectura Megalítica",
    titulo: "Prehistoria: cuando las piedras se convirtieron en monumentos",
    subtitulo: "Pintura rupestre, escultura prehistórica y el nacimiento del megalitismo",
    imagen: "./media/art04/sec02_prehistoria_dolmen.jpg",
    imagenAlt: "Ilustración en acuarela y tinta del Dolmen de Poulnabrone al amanecer",
    introParrafos: [
      "Imagina vivir hace miles de años, cuando todavía no existían las ciudades, las carreteras ni las herramientas modernas. Nuestros antepasados dependían de la naturaleza para sobrevivir, pero también comenzaron a transformar su entorno y a dejar huellas de sus creencias y formas de vida.",
      "Pintaron animales en las paredes de las cuevas, crearon pequeñas esculturas y, en el Neolítico, levantaron construcciones extraordinarias utilizando enormes bloques de piedra. ¡Así nació una de las primeras formas de arquitectura monumental!",
    ],
    preguntaMotora: "¿Cómo vivían nuestros antepasados y cómo pudieron levantar piedras tan grandes sin maquinaria?",
    monumentos: [
      {
        numero: 1,
        titulo: "Monumento 1 · El Dolmen de Poulnabrone (Irlanda)",
        epoca: "Neolítico · Megalitismo",
        preguntaGuia: "¿Cómo pudieron levantar piedras tan grandes sin disponer de maquinaria?",
        parrafos: [
          "Nos encontramos ante el dolmen de Poulnabrone, en Irlanda. Es una construcción megalítica, es decir, realizada con grandes bloques de piedra. Varias piedras verticales sostienen una enorme losa horizontal que forma una cámara interior.",
          "Este tipo de construcción tenía generalmente una función funeraria: se utilizaba como lugar de enterramiento colectivo y posiblemente estaba relacionado con ceremonias y creencias de aquellas comunidades.",
          "Aunque parece una estructura sencilla, construirla exigía planificación, esfuerzo colectivo y conocimientos técnicos para mover y equilibrar enormes bloques de piedra sin mortero ni maquinaria.",
        ],
        legado:
          "Los dólmenes nos muestran que la arquitectura monumental existía mucho antes de las grandes civilizaciones y enseñan cómo las primeras comunidades transformaban el paisaje para expresar sus creencias y recordar a sus antepasados.",
      },
    ],
    bloqueVideoId: "bloque_01_prehistoria",
    labTipo: "prehistoria",
    clioConsejo:
      "Mueve el deslizador del Laboratorio Megalítico de abajo para ver paso a paso cómo una comunidad neolítica colocaba la gran losa superior usando rampas de tierra y troncos rodantes.",
  },
  {
    id: 3,
    slug: "mesopotamia",
    menuCorto: "Mesopotamia",
    etiqueta: "Apartado 3 · Civilizaciones Fluviales · Arquitectura Religiosa",
    titulo: "Mesopotamia: templos que se elevaban hacia el cielo",
    subtitulo: "Las primeras ciudades entre los ríos Tigris y Éufrates",
    imagen: "./media/art04/sec03_mesopotamia_zigurat.jpg",
    imagenAlt: "Ilustración en acuarela y tinta del Zigurat Etemenanki junto a los ríos de Babilonia",
    introParrafos: [
      "Viajamos ahora hasta Mesopotamia, una región situada entre los ríos Tigris y Éufrates donde surgieron algunas de las primeras ciudades de la humanidad.",
      "Sus habitantes desarrollaron la agricultura, el comercio, la escritura y formas complejas de organización política y social. También construyeron grandes templos escalonados para honrar a sus dioses.",
    ],
    preguntaMotora: "¿Por qué construirían edificios tan altos y qué significado tendría elevar un templo sobre una ciudad?",
    monumentos: [
      {
        numero: 2,
        titulo: "Monumento 2 · El Zigurat Etemenanki (Babilonia)",
        epoca: "Edad Antigua · Mesopotamia",
        preguntaGuia: "¿En qué se diferencia un zigurat mesopotámico de un templo actual?",
        parrafos: [
          "El zigurat Etemenanki, situado en la antigua Babilonia y dedicado al dios Marduk, estaba formado por plataformas superpuestas que disminuían de tamaño a medida que ascendían, alcanzando una altura imponente.",
          "A diferencia de los templos actuales, no tenía una gran sala interior abierta como una iglesia: era un edificio elevado y macizo, construido principalmente con ladrillos de adobe y ladrillos cocidos, con escaleras o rampas exteriores hacia los niveles superiores.",
          "Su función era religiosa: representaba un espacio de conexión simbólica entre los seres humanos y sus divinidades, y su monumentalidad reflejaba el poder de las autoridades y la importancia de la religión en la ciudad.",
        ],
        legado:
          "Los zigurats muestran cómo las primeras ciudades desarrollaron una arquitectura monumental vinculada a la religión y al poder, y nos permiten conocer el dominio del ladrillo en las civilizaciones mesopotámicas.",
      },
    ],
    bloqueVideoId: "bloque_02_fluviales",
    labTipo: "fluviales",
    clioConsejo:
      "Fíjate en el entorno geográfico: en Mesopotamia abundaba el barro fluvial y escaseaba la piedra. Usa el Comparador Fluvial para contrastar el Zigurat con la Mastaba y la Pirámide de Egipto.",
  },
  {
    id: 4,
    slug: "egipto",
    menuCorto: "Antiguo Egipto",
    etiqueta: "Apartado 4 · Civilización Egipcia · Arquitectura Funeraria",
    titulo: "Egipto: construir para la eternidad",
    subtitulo: "Organización social, poder de los faraones y tumbas monumentales",
    imagen: "./media/art04/sec04_egipto_eternidad.jpg",
    imagenAlt: "Ilustración en acuarela y tinta de una mastaba en primer plano y las pirámides de Guiza al fondo",
    introParrafos: [
      "A orillas del río Nilo floreció una de las civilizaciones más fascinantes de la Antigüedad. Los egipcios creían firmemente en la vida después de la muerte; por eso las tumbas y monumentos funerarios tenían una importancia extraordinaria.",
      "Sus construcciones reflejaban las creencias religiosas, el poder político de los faraones y los conocimientos matemáticos y técnicos de sus arquitectos y trabajadores.",
    ],
    preguntaMotora: "¿Sabías que no todas las tumbas egipcias tenían forma de pirámide?",
    monumentos: [
      {
        numero: 3,
        titulo: "Monumento 3 · La Mastaba de Mereruka (Saqqara)",
        epoca: "Imperio Antiguo · Antiguo Egipto",
        preguntaGuia: "¿Qué información nos revelan los relieves interiores de una mastaba?",
        parrafos: [
          "Las mastabas eran construcciones funerarias de planta rectangular, con muros ligeramente inclinados en talud y cubierta plana, levantadas con piedra o ladrillos y provistas de varias salas decoradas.",
          "En el interior de la mastaba de Mereruka —un importante funcionario de la sociedad egipcia— encontramos cámaras funerarias, capillas y relieves que representaban escenas de la vida cotidiana, agricultura, artesanía y ceremonias religiosas.",
        ],
        legado:
          "Estas construcciones muestran cómo evolucionó la arquitectura funeraria egipcia y sus relieves son una valiosa fuente histórica sobre la sociedad, la economía y las costumbres del antiguo Egipto.",
      },
      {
        numero: 4,
        titulo: "Monumento 4 · Las Pirámides de Guiza (Keops, Kefrén y Micerinos)",
        epoca: "Imperio Antiguo · Dinastía IV",
        preguntaGuia: "¿Qué simbolizan las colosales pirámides de la meseta de Guiza?",
        parrafos: [
          "Las pirámides tienen base cuadrada y cuatro caras triangulares que se unen en un vértice superior. Construidas con millones de grandes bloques de piedra caliza, exigían una organización extraordinaria del trabajo.",
          "Servían como tumbas monumentales para los faraones Keops, Kefrén y Micerinos, vinculadas directamente a las creencias sobre la vida eterna y al prestigio supremo de la monarquía egipcia.",
        ],
        legado:
          "Son una muestra extraordinaria de los conocimientos matemáticos, técnicos y arquitectónicos de los egipcios, y siguen representando el poder político y religioso de los faraones y la memoria eterna de la humanidad.",
      },
    ],
    bloqueVideoId: "bloque_02_fluviales",
    labTipo: "fluviales",
    clioConsejo:
      "Compara en el laboratorio interactivo la evolución desde la mastaba de muros en talud (nobles y visires) hasta las grandes pirámides de caras triangulares (faraones).",
  },
  {
    id: 5,
    slug: "grecia",
    menuCorto: "Antigua Grecia",
    etiqueta: "Apartado 5 · Antigua Grecia · Arquitectura Clásica",
    titulo: "Grecia: la arquitectura de la belleza y la proporción",
    subtitulo: "Los templos y los tres órdenes arquitectónicos clásicos",
    imagen: "./media/art04/sec05_grecia_ordenes.jpg",
    imagenAlt: "Ilustración en acuarela y tinta de templos griegos y sus tres órdenes clásicos frente al mar Egeo",
    introParrafos: [
      "En Grecia nació una de las mayores aportaciones de la Antigüedad a la arquitectura: los tres órdenes arquitectónicos. Los griegos buscaban que sus templos transmitieran armonía, equilibrio y belleza a medida humana.",
      "Puedes reconocer un templo griego simplemente observando la base y el capitel de sus columnas: dórico, jónico y corintio.",
    ],
    preguntaMotora: "¿Sabías que puedes distinguir los tres órdenes griegos en segundos mirando sus columnas y capiteles?",
    monumentos: [
      {
        numero: 5,
        titulo: "Monumento 5 · El Partenón de Atenas (Orden Dórico)",
        epoca: "Atenas clásica · Siglo V a. C.",
        preguntaGuia: "¿Qué rasgos definen al orden dórico?",
        parrafos: [
          "En la Acrópolis de Atenas se levanta el Partenón, dedicado a Atenea, diosa protectora de la ciudad. Sus columnas son robustas, transmiten solidez y no tienen basa.",
          "Sus capiteles son sencillos y geométricos, formados por el equino (redondeado) y el ábaco (cuadrado), sosteniendo un sistema adintelado donde las piezas horizontales descansan sobre las columnas.",
        ],
        legado:
          "Su sencillez, solidez y equilibrio influyeron en la arquitectura de épocas posteriores; todavía reconocemos columnas de inspiración dórica en museos y edificios públicos.",
      },
      {
        numero: 6,
        titulo: "Monumento 6 · El Templo de Artemisa de Éfeso (Orden Jónico)",
        epoca: "Antigua Grecia · Una de las 7 Maravillas",
        preguntaGuia: "¿Qué elemento inconfundible corona el capitel jónico?",
        parrafos: [
          "Dedicado a Artemisa, diosa vinculada a la naturaleza y la caza, fue una de las construcciones religiosas más admiradas del mundo griego.",
          "A diferencia del dórico, sus columnas son más esbeltas y se apoyan sobre una basa; sus capiteles presentan dos elegantes espirales laterales llamadas volutas, transmitiendo ligereza y armonía.",
        ],
        legado:
          "El orden jónico aportó una nueva manera de combinar proporción, elegancia y decoración; sus volutas fueron recuperadas siglos después en numerosos edificios clásicos.",
      },
      {
        numero: 7,
        titulo: "Monumento 7 · El Templo de Zeus Olímpico (Orden Corintio)",
        epoca: "Atenas · Grecia Clásica y Helenística",
        preguntaGuia: "¿Qué motivo vegetal distingue al orden más ornamentado?",
        parrafos: [
          "El Templo de Zeus Olímpico de Atenas destaca por sus columnas altas y esbeltas y por sus capiteles cubiertos de hojas de acanto esculpidas, una planta mediterránea que inspiró su decoración.",
          "El corintio es el más ornamentado de los tres órdenes griegos y transmite elegancia y gran riqueza decorativa.",
        ],
        legado:
          "Adoptado ampliamente por los romanos y recuperado en el Renacimiento y el Neoclasicismo, hoy podemos ver capiteles corintios en edificios institucionales y monumentos representativos.",
      },
    ],
    cierreDestacado:
      "La próxima vez que veas un edificio con columnas, observa su base y su capitel: quizás estés contemplando una herencia arquitectónica directa de la Antigua Grecia.",
    bloqueVideoId: "bloque_03_grecia",
    labTipo: "grecia",
    clioConsejo:
      "¡Entrena tu «ojo de arquitecto» en el Taller Interactivo de los 3 Órdenes! Haz clic en la base, el fuste y el capitel para dominar el truco diagnóstico en 3 segundos.",
  },
  {
    id: 6,
    slug: "roma",
    menuCorto: "Antigua Roma",
    etiqueta: "Apartado 6 · Antigua Roma · Arquitectura Civil e Ingeniería",
    titulo: "Roma: grandes construcciones para una gran civilización",
    subtitulo: "Ingeniería práctica, arcos de medio punto, bóvedas y hormigón romano",
    imagen: "./media/art04/sec06_roma_ingenieria.jpg",
    imagenAlt: "Ilustración arquitectónica del Coliseo y las bóvedas de la Basílica de Majencio en Roma",
    introParrafos: [
      "Los romanos fueron grandes constructores e ingenieros. Aunque recibieron influencia griega, desarrollaron técnicas propias —el arco de medio punto, las bóvedas y el hormigón romano— para levantar edificios enormes, resistentes y funcionales.",
      "Utilizaron la arquitectura para resolver las necesidades cotidianas de sus ciudades: espectáculos, administración, comercio, puentes y abastecimiento.",
    ],
    preguntaMotora: "¿Cómo lograron los romanos abrir grandes vanos y cubrir espacios interiores monumentales?",
    monumentos: [
      {
        numero: 8,
        titulo: "Monumento 8 · El Coliseo Romano (El Arco de Medio Punto)",
        epoca: "Imperio Romano · Año 80 d. C.",
        preguntaGuia: "¿Cómo funciona estructuralmente un arco de medio punto?",
        parrafos: [
          "El Coliseo es un anfiteatro ovalado destinado a espectáculos públicos para decenas de miles de ciudadanos. Sus fachadas superponen arcadas de medio punto.",
          "El arco de medio punto es una estructura semicircular construida con piezas en cuña llamadas dovelas, cerradas por la piedra clave, que desvían el peso hacia los pilares laterales y permiten fachadas más altas y resistentes.",
        ],
        legado:
          "Su uso se extendió a puentes, acueductos, puertas monumentales e iglesias, manteniéndose vigente durante la Edad Media y épocas posteriores.",
      },
      {
        numero: 9,
        titulo: "Monumento 9 · La Basílica de Majencio y Constantino (Las Bóvedas)",
        epoca: "Bajo Imperio Romano · 308–312 d. C.",
        preguntaGuia: "¿Qué diferencia a la bóveda de cañón de la bóveda de arista?",
        parrafos: [
          "Era un colosal edificio civil donde se desarrollaban actividades administrativas, judiciales y comerciales.",
          "Combinaba la bóveda de cañón —formada al prolongar un arco de medio punto— con la bóveda de arista —nacida de la intersección perpendicular de dos bóvedas de cañón—, permitiendo cubrir enormes espacios interiores diáfanos.",
        ],
        legado:
          "Su influencia llegó directamente a iglesias, catedrales y grandes espacios públicos cubiertos de toda Europa.",
      },
    ],
    cierreDestacado:
      "El arco de medio punto, las bóvedas y el hormigón romano marcaron un antes y un después en la historia de la construcción.",
    bloqueVideoId: "bloque_04_roma_patrimonio",
    labTipo: "roma",
    clioConsejo:
      "Compara en el Laboratorio de Ingeniería Romana por qué un dintel horizontal se fractura si el hueco es muy ancho, mientras que un arco desvía las cargas hacia los pilares.",
  },
  {
    id: 7,
    slug: "hispania",
    menuCorto: "Hispania Romana",
    etiqueta: "Apartado 7 · Península Ibérica · Ingeniería Hidráulica",
    titulo: "Hispania romana: Roma también construyó nuestra historia",
    subtitulo: "Urbanismo, obras públicas e infraestructuras para la vida cotidiana",
    imagen: "./media/art04/sec07_hispania_segovia.jpg",
    imagenAlt: "Ilustración en acuarela y tinta del Acueducto de Segovia conduciendo agua hacia la ciudad",
    introParrafos: [
      "Cuando Roma extendió su dominio por la península ibérica, desarrolló ciudades, calzadas, puentes, teatros, termas y acueductos que transformaron la forma de vivir y organizar el territorio.",
      "Los romanos no solo levantaban monumentos para admirar: construían infraestructuras públicas al servicio del bienestar diario de la población.",
    ],
    preguntaMotora: "¿Te imaginas transportar agua hasta una ciudad sin bombas eléctricas ni tuberías modernas?",
    monumentos: [
      {
        numero: 10,
        titulo: "Monumento 10 · El Acueducto de Segovia",
        epoca: "Hispania Romana · Finales s. I – s. II d. C.",
        preguntaGuia: "¿Cómo combinó el acueducto arquitectura, ingeniería y matemáticas?",
        parrafos: [
          "El Acueducto de Segovia es una obra maestra de ingeniería hidráulica romana diseñada para transportar agua limpia por gravedad hasta la ciudad.",
          "En los tramos elevados del valle, sus grandes arcos de medio punto de bloques de granito se superponen en dos pisos para mantener la pendiente exacta del canal superior (specus), demostrando el dominio romano del cálculo y la construcción.",
        ],
        legado:
          "Representa el valor de las obras públicas y la ingeniería hidráulica; hoy seguimos construyendo sistemas para abastecer nuestras ciudades con tecnologías distintas para resolver la misma necesidad.",
      },
    ],
    bloqueVideoId: "bloque_04_roma_patrimonio",
    labTipo: "hispania",
    clioConsejo:
      "Ajusta la pendiente en el Simulador Hidráulico de abajo para ver cómo la gravedad permitía llevar agua limpia 15 km sin bombas eléctricas.",
  },
  {
    id: 8,
    slug: "patrimonio",
    menuCorto: "Guardianes del Patrimonio",
    etiqueta: "Apartado 8 · Compromiso Cívico y Conservación",
    titulo: "El patrimonio es nuestra memoria: ¡Somos Guardianes!",
    subtitulo: "Conservación, protección y valoración del patrimonio histórico-artístico",
    imagen: "./media/art04/sec08_guardianes_patrimonio.jpg",
    imagenAlt: "Ilustración editorial de jóvenes observando y cuidando una plaza con monumentos históricos",
    introParrafos: [
      "¡Has llegado al final de tu recorrido por diez monumentos extraordinarios! Si observas los edificios que te rodean, descubrirás que muchas ideas de la Antigüedad siguen vivas: columnas de inspiración griega, arcos de herencia romana y redes de agua que continúan la labor de los antiguos ingenieros.",
      "Imagina que mañana desaparecieran el Acueducto de Segovia, las columnas del Partenón o las pirámides de Egipto. No perderíamos solo piedras antiguas: perderíamos testimonios irreemplazables de la historia humana, sus conocimientos, sus creencias y su arte.",
      "El patrimonio arquitectónico es una herencia colectiva que puede deteriorarse por el paso del tiempo, la contaminación, los conflictos, el abandono o las intervenciones inadecuadas. Por eso, todos tenemos una responsabilidad directa en su conservación.",
    ],
    preguntaMotora: "¿Qué perderíamos si desaparecieran estos monumentos y cómo podemos convertirnos en Guardianes del Patrimonio?",
    monumentos: [],
    cierreDestacado:
      "Conservar el patrimonio significa permitir que las generaciones futuras también puedan conocerlo, disfrutarlo y aprender de él.",
    bloqueVideoId: "bloque_04_roma_patrimonio",
    labTipo: "guardianes",
    clioConsejo:
      "¡Completa tu Compromiso de Guardián del Patrimonio aquí abajo y avanza a la Fase 2 (Vídeos + Edpuzzle), Fase 3 (Genially) y Fase 4 (Wayground)!",
  },
];

export const COMPROMISOS_GUARDIAN: string[] = [
  "Respetar las normas y recorridos cuando visitamos monumentos y yacimientos.",
  "Evitar escribir, rayar o dañar paredes, columnas y superficies históricas.",
  "No arrojar basura ni residuos en entornos monumentales o arqueológicos.",
  "Valorar su importancia histórica, artística y técnica como herencia colectiva.",
  "Compartir con otras personas lo que aprendemos para proteger nuestra memoria común.",
];

export const AMENAZAS_PATRIMONIO = [
  { nombre: "Paso del tiempo", detalle: "Erosión natural por lluvia, viento y cambios térmicos que exige restauración científica." },
  { nombre: "Contaminación", detalle: "Gases urbanos y lluvia ácida que corroen la piedra caliza y el mármol antiguo." },
  { nombre: "Conflictos y vandalismo", detalle: "Destrucción intencionada, pintadas o robos que borran fuentes irreemplazables." },
  { nombre: "Abandono", detalle: "Falta de mantenimiento, vigilancia o conciencia social sobre el valor del entorno." },
  { nombre: "Intervenciones inadecuadas", detalle: "Obras sin criterio histórico-arqueológico que alteran la autenticidad original." },
];
