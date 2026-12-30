// Configuración centralizada de enlaces e integraciones externas del Grupo 16 · 04MTIC.
// Cuando Álvaro/Henry (Edpuzzle), Chris (Genially Pro + Vídeos Remotion) o Rita/Maritza (Wayground)
// publiquen cada enlace final, solo hay que pegarlo aquí y reconstruir la web.

export interface EdpuzzleIntegration {
  bloqueId: string;
  edpuzzleUrl: string; // Enlace público de Edpuzzle (ej: "https://edpuzzle.com/media/...")
  edpuzzleEmbedUrl: string; // Enlace iframe de Edpuzzle (ej: "https://edpuzzle.com/embed/media/...")
  videoMp4Url: string; // Ruta relativa o URL al vídeo Remotion ~5 min (ej: "./media/videos/bloque_01_04mtic.mp4")
  estado: "listo" | "en_integracion";
  responsables: string;
}

export const EDPUZZLE_INTEGRATIONS: Record<string, EdpuzzleIntegration> = {
  bloque_01_prehistoria: {
    bloqueId: "bloque_01_prehistoria",
    edpuzzleUrl: "",
    edpuzzleEmbedUrl: "",
    videoMp4Url: "",
    estado: "en_integracion",
    responsables: "Vídeos: Chris (Remotion) · Preguntas Edpuzzle: Álvaro y Henry",
  },
  bloque_02_fluviales: {
    bloqueId: "bloque_02_fluviales",
    edpuzzleUrl: "",
    edpuzzleEmbedUrl: "",
    videoMp4Url: "",
    estado: "en_integracion",
    responsables: "Vídeos: Chris (Remotion) · Preguntas Edpuzzle: Álvaro y Henry",
  },
  bloque_03_grecia: {
    bloqueId: "bloque_03_grecia",
    edpuzzleUrl: "",
    edpuzzleEmbedUrl: "",
    videoMp4Url: "",
    estado: "en_integracion",
    responsables: "Vídeos: Chris (Remotion) · Preguntas Edpuzzle: Álvaro y Henry",
  },
  bloque_04_roma_patrimonio: {
    bloqueId: "bloque_04_roma_patrimonio",
    edpuzzleUrl: "",
    edpuzzleEmbedUrl: "",
    videoMp4Url: "",
    estado: "en_integracion",
    responsables: "Vídeos: Chris (Remotion) · Preguntas Edpuzzle: Álvaro y Henry",
  },
};

export const GENIALLY_INTEGRATION = {
  titulo: "Crononautas del Patrimonio · Línea de Tiempo Gamificada",
  duracionEstimada: "10 minutos",
  responsable: "Chris (Genially Pro · Licencia VIU) sobre contenidos de Constanza",
  shareUrl: "", // Pegar enlace público de Genially Pro (ej: "https://view.genially.com/...")
  embedUrl: "", // Pegar URL iframe de Genially Pro
  estado: "en_integracion" as "listo" | "en_integracion",
};

export const WAYGROUND_INTEGRATION = {
  titulo: "Desafío Final Wayground · Arquitecturas de la Antigüedad",
  duracionEstimada: "15 minutos (cierre síncrono en aula o asíncrono)",
  responsables: "Rita y Maritza",
  joinUrl: "", // Pegar enlace público de Wayground (ej: "https://wayground.com/join?gc=...")
  embedUrl: "", // Opcional si Wayground permite incrustación iframe
  gameCode: "PENDIENTE",
  estado: "en_integracion" as "listo" | "en_integracion",
};

export const REPO_METADATA = {
  asignatura: "04MTIC · E-learning e Innovación Tecnológica",
  actividad: "Actividad aplicativa 1 · Virtualización de una sesión formativa",
  universidad: "Universidad Internacional de Valencia (VIU)",
  docente: "Dra. Andresa Sartor Harada",
  grupo: "Grupo 16",
  cursoDestino: "1.º ESO · Geografía e Historia",
  repoUrl: "https://github.com/chrisvansoid/arquitecturas-antiguedad-04mtic-g16",
  pagesUrl: "https://chrisvansoid.github.io/arquitecturas-antiguedad-04mtic-g16/",
};
