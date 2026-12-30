import { EraKey } from "./catalogo";

export type SpritePose = "wave" | "ask" | "celebrate" | "point";

export interface HistoricalGuide {
  id: string;
  numero: string;
  era: EraKey;
  nombre: string;
  nombreCorto: string;
  rol: string;
  etapaTitulo: string;
  etapaSubtitulo: string;
  sceneryImg: string;
  spritesheet: string;
  animSpritesheet: string;
  spritePoses: Record<SpritePose, string>;
  voiceClips: Record<SpritePose, string>;
  saludo: string;
  preguntaGuia: string;
  respuestaCelebra: string;
  indicacionClic: string;
  featuredStructureId: string;
  estructurasCount: string;
}

export const ANN_LYNCH_CLOSEUP_AVATAR = "./media/sprites/avatar_ann_lynch_closeup.jpg";

export const HISTORICAL_GUIDES: HistoricalGuide[] = [
  {
    id: "guide_prehistoria",
    numero: "01",
    era: "prehistoria",
    nombre: "Dra. Ann Lynch",
    nombreCorto: "Dra. Ann Lynch",
    rol: "Arqueóloga · Prehistoria y Megalitismo",
    etapaTitulo: "PREHISTORIA",
    etapaSubtitulo: "Y MEGALITISMO",
    sceneryImg: "./media/scenery/scenery_01_prehistoria.jpg",
    spritesheet: "./media/sprites/ann_lynch_spritesheet.png",
    animSpritesheet: "./media/sprites/ann_lynch_anim_sheet.webp?v=4",
    spritePoses: {
      wave: "./media/sprites/ann_lynch_wave.png",
      ask: "./media/sprites/ann_lynch_ask.png",
      celebrate: "./media/sprites/ann_lynch_celebrate.png",
      point: "./media/sprites/ann_lynch_point.png",
    },
    voiceClips: {
      wave: "./media/voices/ann_lynch_wave.mp3",
      ask: "./media/voices/ann_lynch_ask.mp3",
      celebrate: "./media/voices/ann_lynch_celebrate.mp3",
      point: "./media/voices/ann_lynch_point.mp3",
    },
    saludo:
      "¡Hola, explorador/a! Soy la Dra. Ann Lynch. En 1986 excavé el Dolmen de Poulnabrone y hoy te acompaño a descubrir sus secretos.",
    preguntaGuia:
      "¿Cómo crees que una comunidad neolítica de hace 5.800 años levantó esta losa gigante sin grúas ni una sola gota de cemento?",
    respuestaCelebra:
      "¡Exacto! Usaron rampas de tierra, troncos y pura física de equilibrio en seco. Debajo hallamos más de 30 personas enterradas con puntas de flecha y colgantes.",
    indicacionClic:
      "¡Haz clic aquí al lado para abrir el Dolmen en 3D y girar bajo los ortostatos de piedra caliza!",
    featuredStructureId: "id_01_dolmen",
    estructurasCount: "01 estructura · Neolítico",
  },
  {
    id: "guide_fluviales",
    numero: "02",
    era: "fluviales",
    nombre: "Imhotep · Arquitecto Real",
    nombreCorto: "Imhotep",
    rol: "Civilizaciones Fluviales · Mesopotamia y Egipto",
    etapaTitulo: "MESOPOTAMIA",
    etapaSubtitulo: "Y ANTIGUO EGIPTO",
    sceneryImg: "./media/scenery/scenery_02_egipto.jpg",
    spritesheet: "./media/sprites/egipto_spritesheet.png",
    animSpritesheet: "./media/sprites/egipto_anim_sheet.webp?v=4",
    spritePoses: {
      wave: "./media/sprites/egipto_wave.png",
      ask: "./media/sprites/egipto_ask.png",
      celebrate: "./media/sprites/egipto_celebrate.png",
      point: "./media/sprites/egipto_point.png",
    },
    voiceClips: {
      wave: "./media/voices/egipto_wave.mp3",
      ask: "./media/voices/egipto_ask.mp3",
      celebrate: "./media/voices/egipto_celebrate.mp3",
      point: "./media/voices/egipto_point.mp3",
    },
    saludo:
      "¡Saludos desde el Nilo y Babilonia! Acompáñame a descubrir cómo las grandes civilizaciones fluviales levantaron montañas de adobe y piedra.",
    preguntaGuia:
      "¿Sabes por qué la punta de nuestra Pirámide de Guiza en 3D se ve mucho más lisa y brillante que el resto de los bloques?",
    respuestaCelebra:
      "¡Brillante! Hace 4.500 años toda la pirámide brillaba en blanco puro con caliza pulida de Tura; ese casquete superior es su último resto original.",
    indicacionClic:
      "¡Haz clic justo aquí para explorar la Pirámide, la Mastaba de Mereruka y el Zigurat en 3D!",
    featuredStructureId: "id_04_piramide",
    estructurasCount: "03 estructuras · Etemenanki, Mereruka y Guiza",
  },
  {
    id: "guide_grecia",
    numero: "03",
    era: "grecia",
    nombre: "Calícrates · Maestro de Atenas",
    nombreCorto: "Calícrates",
    rol: "Órdenes Clásicos · La Antigua Grecia",
    etapaTitulo: "LA ANTIGUA",
    etapaSubtitulo: "GRECIA CLÁSICA",
    sceneryImg: "./media/scenery/scenery_03_grecia.jpg",
    spritesheet: "./media/sprites/grecia_spritesheet.png",
    animSpritesheet: "./media/sprites/grecia_anim_sheet.webp?v=4",
    spritePoses: {
      wave: "./media/sprites/grecia_wave.png",
      ask: "./media/sprites/grecia_ask.png",
      celebrate: "./media/sprites/grecia_celebrate.png",
      point: "./media/sprites/grecia_point.png",
    },
    voiceClips: {
      wave: "./media/voices/grecia_wave.mp3",
      ask: "./media/voices/grecia_ask.mp3",
      celebrate: "./media/voices/grecia_celebrate.mp3",
      point: "./media/voices/grecia_point.mp3",
    },
    saludo:
      "¡Bienvenido a la Acrópolis de Atenas! Aquí perfeccionamos tres órdenes clásicos que siguen inspirando la arquitectura de toda Europa.",
    preguntaGuia:
      "Si miras el Partenón, parece hecho con líneas totalmente rectas… ¿sabes qué truco óptico escondimos en sus columnas?",
    respuestaCelebra:
      "¡Muy bien visto! Inclinamos las columnas unos milímetros hacia adentro y curvamos los escalones para engañar al ojo humano y lograr armonía perfecta.",
    indicacionClic:
      "¡Pulsa aquí al lado para abrir el Partenón en 3D y cambiar entre «Templo completo» y «Detalle capitel»!",
    featuredStructureId: "id_05_columna_dorica",
    estructurasCount: "03 templos + 3 detalles de capitel",
  },
  {
    id: "guide_roma",
    numero: "04",
    era: "roma",
    nombre: "Marco · Ingeniero de Hispania",
    nombreCorto: "Marco",
    rol: "Ingeniería Civil · Roma e Hispania",
    etapaTitulo: "INGENIERÍA DE",
    etapaSubtitulo: "ROMA E HISPANIA",
    sceneryImg: "./media/scenery/scenery_04_roma.jpg",
    spritesheet: "./media/sprites/roma_spritesheet.png",
    animSpritesheet: "./media/sprites/roma_anim_sheet.webp?v=4",
    spritePoses: {
      wave: "./media/sprites/roma_wave.png",
      ask: "./media/sprites/roma_ask.png",
      celebrate: "./media/sprites/roma_celebrate.png",
      point: "./media/sprites/roma_point.png",
    },
    voiceClips: {
      wave: "./media/voices/roma_wave.mp3",
      ask: "./media/voices/roma_ask.mp3",
      celebrate: "./media/voices/roma_celebrate.mp3",
      point: "./media/voices/roma_point.mp3",
    },
    saludo:
      "¡Salve! Mientras Grecia dominó la línea recta, Roma conquistó la curva: con arcos, bóvedas y hormigón levantamos obras para la vida diaria.",
    preguntaGuia:
      "¿Cómo logramos que 50.000 personas salieran del Coliseo en 15 minutos y que 20.000 bloques del Acueducto de Segovia sigan en pie sin cemento?",
    respuestaCelebra:
      "¡Exacto! El arco de medio punto reparte el peso mediante dovelas y piedra clave, permitiendo 80 accesos en el Coliseo y doble arquería a hueso en Segovia.",
    indicacionClic:
      "¡Haz clic aquí para inspeccionar el Coliseo, la Basílica de Majencio y el Acueducto de Segovia en 3D!",
    featuredStructureId: "id_08_arco_medio_punto",
    estructurasCount: "03 estructuras · Coliseo, Basílica y Segovia",
  },
];

export const STRUCTURE_BACKDROPS: Record<string, string> = {
  id_01_dolmen: "./media/scenery/scenery_01_prehistoria.jpg",
  id_02_zigurat: "./media/backdrops/bg_id_02.jpg",
  id_03_mastaba: "./media/backdrops/bg_id_03.jpg",
  id_04_piramide: "./media/scenery/scenery_02_egipto.jpg",
  id_05_columna_dorica: "./media/scenery/scenery_03_grecia.jpg",
  id_06_estructura_jonica: "./media/backdrops/bg_id_06.jpg",
  id_07_arquitectura_corintia: "./media/backdrops/bg_id_07.jpg",
  id_08_arco_medio_punto: "./media/backdrops/bg_id_08.jpg",
  id_09_boveda_canon: "./media/backdrops/bg_id_09.jpg",
  id_10_acueducto_romano: "./media/scenery/scenery_04_roma.jpg",
};

export function getGuideByEra(era: EraKey): HistoricalGuide {
  return HISTORICAL_GUIDES.find((g) => g.era === era) || HISTORICAL_GUIDES[0];
}
