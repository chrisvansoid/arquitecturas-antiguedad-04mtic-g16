import React from "react";
import { AbsoluteFill, Easing, interpolate, Sequence, spring, Track, useCurrentFrame, useVideoConfig } from "remotion";
import {
  AntiquityMapFlyover,
  AudioBed04,
  BODY_FONT,
  ClioPresenterBadge,
  DISPLAY_FONT,
  DuaCaptionsBar,
  DynamicWatercolorShot,
  PALETTE,
  SplitShowcaseStage,
  SummaryChecklistStage,
  TopFlippedBar,
} from "./components/EduMotionKit";
import {
  buildActTimings,
  buildAudioClips,
  buildChapters,
  buildSyncedCaptions,
  splitActBeats,
} from "./utils/timing";

export type BloqueVideoProps = {
  readonly actDurationsSec?: readonly number[];
  readonly voiceFiles?: readonly string[];
};

const DEFAULT_ACT_DURATIONS_B1 = [57, 55, 56, 56, 49];

const B1_CHAPTER_LABELS = [
  "1. Origen",
  "2. Arte y Neolítico",
  "3. Megalitismo",
  "4. Ingeniería",
  "5. Legado",
];

const B1_ACT_CAPTIONS: { text: string; highlight?: string }[][] = [
  [
    { text: "Imagina que despiertas hace miles de años: no existen ciudades, carreteras ni edificios modernos.", highlight: "hace miles de años" },
    { text: "La naturaleza lo ocupa todo y los seres humanos viven en pequeños grupos que dependen de su entorno.", highlight: "pequeños grupos" },
    { text: "Sin embargo, nuestros antepasados no solo buscaron refugio: sintieron necesidad de expresarse y dejar huella.", highlight: "dejar huella" },
    { text: "¡Hola! Soy Clío, y hoy iniciamos un viaje por diez grandes monumentos del pasado.", highlight: "Soy Clío" },
    { text: "¿Qué historias esconden las construcciones de la Antigüedad sobre las personas que las crearon?", highlight: "historias" },
    { text: "En este primer bloque exploraremos el nacimiento del arte en la Prehistoria y la arquitectura monumental.", highlight: "Prehistoria" },
  ],
  [
    { text: "Antes de levantar monumentos de piedra, las comunidades prehistóricas ya creaban arte.", highlight: "creaban arte" },
    { text: "En el Paleolítico, siendo nómadas, pintaron bisontes, caballos, ciervos y manos en las cuevas.", highlight: "Paleolítico" },
    { text: "Usaban pigmentos naturales como carbón, tierra y grasa, y tallaron pequeñas esculturas en hueso o piedra.", highlight: "pequeñas esculturas" },
    { text: "Pero hace unos diez mil años llegó una transformación decisiva: la revolución del Neolítico.", highlight: "Neolítico" },
    { text: "Con agricultura y ganadería, levantaron aldeas estables y comenzaron a organizar el trabajo en grupo.", highlight: "aldeas estables" },
    { text: "Esa nueva relación con la tierra dio origen a una revolución constructiva: el megalitismo.", highlight: "megalitismo" },
  ],
  [
    { text: "La palabra megalito procede del griego y significa literalmente piedra grande.", highlight: "piedra grande" },
    { text: "Hace casi seis mil años, comunidades neolíticas de Europa levantaron enormes monumentos de varias toneladas.", highlight: "varias toneladas" },
    { text: "Uno de los más célebres es el Dolmen de Poulnabrone, sobre una meseta de roca caliza en Irlanda.", highlight: "Dolmen de Poulnabrone" },
    { text: "Varias losas verticales clavadas en el suelo, llamadas ortostatos, sostienen una gigantesca losa horizontal.", highlight: "ortostatos" },
    { text: "A este sistema constructivo lo llamamos arquitectura adintelada o arquitrabada.", highlight: "arquitectura adintelada" },
    { text: "Está levantado completamente en seco, sin cemento ni mortero: todo se sostiene por equilibrio y peso.", highlight: "completamente en seco" },
  ],
  [
    { text: "¿Cómo pudieron mover y elevar bloques de varias toneladas sin grúas, motores ni maquinaria moderna?", highlight: "sin grúas" },
    { text: "La respuesta combina ingenio físico y cooperación comunitaria: palancas de madera, cuerdas y troncos rodantes.", highlight: "cooperación comunitaria" },
    { text: "Construían grandes rampas de tierra para arrastrar la losa superior sobre los ortostatos y luego retiraban la tierra.", highlight: "rampas de tierra" },
    { text: "Las excavaciones arqueológicas en Poulnabrone confirmaron su función funeraria y ceremonial.", highlight: "función funeraria" },
    { text: "Bajo la cámara aparecieron restos de más de treinta personas junto a puntas de flecha y colgantes.", highlight: "más de treinta personas" },
    { text: "El dolmen era una tumba colectiva y un símbolo de identidad y memoria de la comunidad en el territorio.", highlight: "memoria de la comunidad" },
  ],
  [
    { text: "Los dólmenes enseñan que la arquitectura monumental nació mucho antes de los imperios o la escritura.", highlight: "antes de los imperios" },
    { text: "Cuando una comunidad planifica y coopera, transforma el paisaje para expresar creencias y honrar antepasados.", highlight: "planifica y coopera" },
    { text: "Después de casi seis mil años, Poulnabrone sigue en pie como testigo silencioso de nuestra historia compartida.", highlight: "historia compartida" },
    { text: "Abre el laboratorio megalítico en nuestro cuaderno interactivo y simula paso a paso la rampa de tierra.", highlight: "laboratorio megalítico" },
    { text: "Guarda esta pregunta para clase: ¿por qué estas obras revelan cómo pensaban las primeras sociedades?", highlight: "primeras sociedades" },
  ],
];

// -----------------------------------------------------------------------------
// PROCEDURAL MOTION SCENE A: Timeline Rewind (Hoy -> 40.000 a. C.)
// -----------------------------------------------------------------------------
const TimeRewindScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = Math.min(1, frame / Math.max(1, durationInFrames));
  const yearVal = Math.round(interpolate(p, [0, 0.85], [2026, -38000], { extrapolateRight: "clamp" }));
  const yearStr = yearVal > 0 ? `${yearVal} d. C.` : `${Math.abs(yearVal).toLocaleString("es-ES")} a. C.`;

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 45%, #2D180F 0%, #141016 62%, #08070B 100%)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 24,
      }}
    >
      <div style={{ fontFamily: BODY_FONT, fontSize: 18, fontWeight: 900, letterSpacing: "0.22em", color: PALETTE.teal }}>
        VIAJE EN EL TIEMPO · 10 MONUMENTOS DE LA ANTIGÜEDAD
      </div>
      <div
        style={{
          fontFamily: DISPLAY_FONT,
          fontSize: 118,
          fontWeight: 900,
          color: PALETTE.gold,
          textShadow: "0 12px 44px rgba(242,183,73,0.35)",
          letterSpacing: "-0.02em",
        }}
      >
        {yearStr}
      </div>
      {/* Animated Horizontal Ruler */}
      <svg width={1500} height={90} viewBox="0 0 1500 90">
        <line x1={60} y1={45} x2={1440} y2={45} stroke="rgba(250,246,240,0.28)" strokeWidth={4} />
        <line
          x1={1440}
          y1={45}
          x2={interpolate(p, [0, 0.85], [1440, 120], { extrapolateRight: "clamp" })}
          y2={45}
          stroke={PALETTE.brand}
          strokeWidth={8}
        />
        {[
          { x: 140, lbl: "Prehistoria" },
          { x: 460, lbl: "Mesopotamia" },
          { x: 760, lbl: "Egipto" },
          { x: 1060, lbl: "Grecia" },
          { x: 1360, lbl: "Roma e Hispania" },
        ].map((m, i) => (
          <g key={m.lbl} opacity={p > 0.12 * i ? 1 : 0.25}>
            <circle cx={m.x} cy={45} r={10} fill={PALETTE.gold} />
            <text x={m.x} y={80} textAnchor="middle" fill={PALETTE.cream} fontFamily={BODY_FONT} fontSize={18} fontWeight={800}>
              {m.lbl}
            </text>
          </g>
        ))}
      </svg>
      <ClioPresenterBadge quote="¿Qué historias esconden los monumentos del pasado?" />
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// PROCEDURAL MOTION SCENE B: Paleolítico -> Neolítico Dynamic Comparison
// -----------------------------------------------------------------------------
const PaleoToNeoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const leftPop = spring({ frame, fps, config: { damping: 15, stiffness: 140 } });
  const rightPop = spring({ frame: Math.max(0, frame - Math.round(1.6 * fps)), fps, config: { damping: 15, stiffness: 140 } });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 30% 42%, #291812 0%, #121520 62%, #08090E 100%)",
        padding: "108px 62px 138px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 24,
      }}
    >
      <div>
        <div style={{ fontFamily: BODY_FONT, fontSize: 17, fontWeight: 900, letterSpacing: "0.18em", color: PALETTE.teal }}>
          REVOLUCIÓN PREHISTÓRICA · HACE 10.000 AÑOS
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 48, fontWeight: 700, color: PALETTE.cream, marginTop: 4 }}>
          Del Arte Rupestre Nómada a las Aldeas Megalíticas
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 120px 1fr", gap: 18, alignItems: "center" }}>
        <div
          style={{
            padding: "30px 32px",
            borderRadius: 22,
            backgroundColor: "rgba(20, 18, 26, 0.94)",
            borderTop: `6px solid ${PALETTE.amber}`,
            transform: `translateX(${(1 - leftPop) * -48}px)`,
            opacity: leftPop,
          }}
        >
          <div style={{ fontFamily: BODY_FONT, fontSize: 16, fontWeight: 900, color: PALETTE.amber, letterSpacing: "0.14em" }}>
            ETAPA 1 · PALEOLÍTICO (NÓMADAS)
          </div>
          <div style={{ fontFamily: DISPLAY_FONT, fontSize: 34, fontWeight: 700, color: PALETTE.cream, marginTop: 6 }}>
            Cuevas y Escultura Portátil
          </div>
          <ul style={{ fontFamily: BODY_FONT, fontSize: 22, lineHeight: 1.52, color: PALETTE.cream, paddingLeft: 22, marginTop: 12 }}>
            <li>Caza y recolección en pequeños grupos móviles.</li>
            <li>Bisontes, ciervos y manos pintados con carbón y ocre.</li>
            <li>Pequeñas estatuillas en hueso, marfil y piedra.</li>
          </ul>
        </div>

        <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 8 }}>
          <svg width={96} height={64} viewBox="0 0 96 64">
            <line x1={8} y1={32} x2={70} y2={32} stroke={PALETTE.gold} strokeWidth={7} strokeDasharray="10 6" />
            <polygon points="66,16 90,32 66,48" fill={PALETTE.gold} />
          </svg>
          <span style={{ fontFamily: BODY_FONT, fontSize: 15, fontWeight: 900, color: PALETTE.gold, textAlign: "center" }}>
            10.000 a. C.
          </span>
        </div>

        <div
          style={{
            padding: "30px 32px",
            borderRadius: 22,
            backgroundColor: "rgba(15, 28, 30, 0.94)",
            borderTop: `6px solid ${PALETTE.teal}`,
            transform: `translateX(${(1 - rightPop) * 48}px) scale(${0.94 + 0.06 * rightPop})`,
            opacity: Math.max(0.2, rightPop),
          }}
        >
          <div style={{ fontFamily: BODY_FONT, fontSize: 16, fontWeight: 900, color: PALETTE.teal, letterSpacing: "0.14em" }}>
            ETAPA 2 · NEOLÍTICO (SEDENTARIOS)
          </div>
          <div style={{ fontFamily: DISPLAY_FONT, fontSize: 34, fontWeight: 700, color: PALETTE.cream, marginTop: 6 }}>
            Agricultura y Megalitismo
          </div>
          <ul style={{ fontFamily: BODY_FONT, fontSize: 22, lineHeight: 1.52, color: PALETTE.cream, paddingLeft: 22, marginTop: 12 }}>
            <li>Agricultura, ganadería y primeras aldeas permanentes.</li>
            <li>Cooperación colectiva para mover toneladas de roca.</li>
            <li>Nacen los dólmenes: tumbas y memoria del territorio.</li>
          </ul>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// PROCEDURAL MOTION SCENE C: Dolmen Adintelada X-Ray Physics
// -----------------------------------------------------------------------------
const DolmenAnatomyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slabDrop = interpolate(frame, [Math.round(0.6 * fps), Math.round(2.4 * fps)], [-90, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const vectorOp = interpolate(frame, [Math.round(2.6 * fps), Math.round(3.6 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 45%, #162630 0%, #0D141C 64%, #06090F 100%)",
        padding: "106px 58px 136px",
        display: "grid",
        gridTemplateColumns: "1.18fr 0.82fr",
        gap: 32,
        alignItems: "center",
      }}
    >
      <div style={{ backgroundColor: "rgba(10, 14, 22, 0.88)", borderRadius: 24, border: "2px solid rgba(45,212,191,0.45)", padding: 24 }}>
        <div style={{ fontFamily: BODY_FONT, fontSize: 15, fontWeight: 900, color: PALETTE.teal, letterSpacing: "0.16em", marginBottom: 6 }}>
          PLANO ARQUITECTÓNICO · SISTEMA ADINTELADO EN SECO
        </div>
        <svg viewBox="0 0 960 540" style={{ width: "100%", height: "auto" }}>
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1={i * 85} y1={0} x2={i * 85} y2={540} stroke="rgba(45,212,191,0.08)" strokeWidth={1.5} />
          ))}
          <rect x={40} y={448} width={880} height={18} rx={6} fill="#36414D" />
          <polygon points="240,448 265,205 335,205 352,448" fill="#636D79" stroke={PALETTE.teal} strokeWidth={4} />
          <polygon points="608,448 625,205 695,205 720,448" fill="#636D79" stroke={PALETTE.teal} strokeWidth={4} />
          <polygon points="410,448 422,255 538,255 550,448" fill="rgba(99,109,121,0.42)" stroke="rgba(255,255,255,0.22)" strokeWidth={2} />

          <g style={{ transform: `translateY(${slabDrop}px)` }}>
            <polygon points="150,185 815,130 825,205 162,226" fill="#8B949F" stroke={PALETTE.gold} strokeWidth={5} />
            <text x={490} y={108} textAnchor="middle" fill={PALETTE.gold} fontFamily={DISPLAY_FONT} fontSize={25} fontWeight={700}>
              LOSA HORIZONTAL (DINTEL MEGALÍTICO)
            </text>
          </g>

          <g opacity={vectorOp}>
            <line x1={300} y1={170} x2={300} y2={425} stroke={PALETTE.amber} strokeWidth={6} strokeDasharray="10 6" />
            <polygon points="285,414 300,442 315,414" fill={PALETTE.amber} />
            <line x1={660} y1={155} x2={660} y2={425} stroke={PALETTE.amber} strokeWidth={6} strokeDasharray="10 6" />
            <polygon points="645,414 660,442 675,414" fill={PALETTE.amber} />
            <text x={138} y={330} fill={PALETTE.teal} fontFamily={BODY_FONT} fontSize={21} fontWeight={900}>ORTOSTATO</text>
            <text x={735} y={330} fill={PALETTE.teal} fontFamily={BODY_FONT} fontSize={21} fontWeight={900}>ORTOSTATO</text>
            <text x={480} y={365} textAnchor="middle" fill={PALETTE.cream} fontFamily={BODY_FONT} fontSize={22} fontWeight={800}>CÁMARA FUNERARIA</text>
          </g>
        </svg>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ padding: "24px 28px", borderRadius: 20, backgroundColor: "rgba(18, 16, 24, 0.94)", borderLeft: `6px solid ${PALETTE.gold}` }}>
          <div style={{ fontFamily: BODY_FONT, fontSize: 15, fontWeight: 900, color: PALETTE.gold, letterSpacing: "0.14em" }}>
            0 % CEMENTO · 100 % EQUILIBRIO
          </div>
          <div style={{ fontFamily: DISPLAY_FONT, fontSize: 34, fontWeight: 700, color: PALETTE.cream, marginTop: 6 }}>
            Arquitectura Adintelada
          </div>
          <p style={{ fontFamily: BODY_FONT, fontSize: 21, lineHeight: 1.46, color: PALETTE.cream, margin: "10px 0 0" }}>
            El peso gigantesco de la cubierta recae verticalmente sobre los ortostatos clavados en la roca caliza.
          </p>
        </div>

        <div style={{ padding: "24px 28px", borderRadius: 20, backgroundColor: "rgba(16, 28, 32, 0.92)", borderLeft: `6px solid ${PALETTE.teal}` }}>
          <div style={{ fontFamily: BODY_FONT, fontSize: 15, fontWeight: 900, color: PALETTE.teal, letterSpacing: "0.14em" }}>
            ETIMOLOGÍA GRIEGA
          </div>
          <div style={{ fontFamily: DISPLAY_FONT, fontSize: 32, fontWeight: 700, color: PALETTE.cream, marginTop: 6 }}>
            Megas (grande) + Lithos (piedra)
          </div>
          <p style={{ fontFamily: BODY_FONT, fontSize: 20, lineHeight: 1.44, color: "rgba(250,246,240,0.88)", margin: "8px 0 0" }}>
            En pie desde hace ~5.800 años en la meseta del Burren (Irlanda).
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// PROCEDURAL MOTION SCENE D: Neolithic Earthen Ramp & Log Rollers Animation
// -----------------------------------------------------------------------------
const RampEngineeringScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { durationInFrames } = useVideoConfig();
  const p = Math.min(1, frame / Math.max(1, durationInFrames));
  const slideX = interpolate(p, [0.06, 0.72], [0, 390], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const slideY = interpolate(p, [0.06, 0.72], [0, -148], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const rampFade = interpolate(p, [0.76, 0.95], [0.42, 0.05], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 60% 45%, #271B13 0%, #10131C 62%, #07090F 100%)",
        padding: "106px 60px 136px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 18,
      }}
    >
      <div>
        <div style={{ fontFamily: BODY_FONT, fontSize: 17, fontWeight: 900, letterSpacing: "0.18em", color: PALETTE.amber }}>
          INGENIERÍA SIN GRÚAS NI MOTORES · COOPERACIÓN COLECTIVA
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 46, fontWeight: 700, color: PALETTE.cream, marginTop: 4 }}>
          Palancas, Troncos Rodantes y Rampas de Tierra
        </div>
      </div>

      <div style={{ backgroundColor: "rgba(10, 14, 22, 0.90)", borderRadius: 24, border: "2px solid rgba(242,183,73,0.44)", padding: 24 }}>
        <svg viewBox="0 0 1700 430" style={{ width: "100%", height: "auto" }}>
          <rect x={40} y={370} width={1620} height={24} rx={8} fill="#39322C" />
          <polygon
            points="140,370 1090,195 1420,195 1420,370"
            fill={`rgba(182, 130, 74, ${rampFade})`}
            stroke={PALETTE.amber}
            strokeWidth={3}
            strokeDasharray="10 6"
          />
          <text x={520} y={336} fill={PALETTE.amber} fontFamily={BODY_FONT} fontSize={24} fontWeight={900}>
            1. RAMPA DE TIERRA COMPACTADA + RODILLOS DE MADERA
          </text>

          <rect x={1110} y={200} width={58} height={170} fill="#66707C" stroke={PALETTE.teal} strokeWidth={4} />
          <rect x={1310} y={200} width={58} height={170} fill="#66707C" stroke={PALETTE.teal} strokeWidth={4} />

          <g style={{ transform: `translate(${slideX}px, ${slideY}px)` }}>
            <rect x={680} y={288} width={310} height={52} rx={10} fill="#A3ACB7" stroke={PALETTE.gold} strokeWidth={4} />
            <circle cx={725} cy={352} r={12} fill={PALETTE.amber} />
            <circle cx={835} cy={352} r={12} fill={PALETTE.amber} />
            <circle cx={945} cy={352} r={12} fill={PALETTE.amber} />
            <text x={835} y={322} textAnchor="middle" fill="#10131A" fontFamily={BODY_FONT} fontSize={20} fontWeight={900}>
              LOSA SUPERIOR (VARIAS TONELADAS)
            </text>
          </g>

          <text x={1240} y={132} textAnchor="middle" fill={PALETTE.teal} fontFamily={BODY_FONT} fontSize={23} fontWeight={900}>
            2. ENCAJE PRECISO SOBRE ORTOSTATOS
          </text>
          <text x={1240} y={166} textAnchor="middle" fill={PALETTE.cream} fontFamily={BODY_FONT} fontSize={20} fontWeight={700}>
            3. Al retirar la tierra, la cámara megalítica queda erguida
          </text>
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// MASTER COMPOSITION: BLOQUE 01 · PREHISTORIA (100% ORIGINAL & DYNAMIC, NO PAUSES)
// -----------------------------------------------------------------------------
export const Bloque01Prehistoria: React.FC<BloqueVideoProps> = ({
  actDurationsSec = DEFAULT_ACT_DURATIONS_B1,
  voiceFiles,
}) => {
  const { fps } = useVideoConfig();
  const { acts } = buildActTimings(actDurationsSec, fps);
  const chapters = buildChapters(acts, B1_CHAPTER_LABELS);
  const captions = buildSyncedCaptions(acts, B1_ACT_CAPTIONS);
  const audioClips = buildAudioClips(acts, voiceFiles);

  // Rapid-fire visual beats inside each Act (every single beat = 6–10 seconds MAX!)
  const a1 = splitActBeats(acts[0], [0.22, 0.24, 0.24, 0.30]);
  const a2 = splitActBeats(acts[1], [0.26, 0.24, 0.26, 0.24]);
  const a3 = splitActBeats(acts[2], [0.22, 0.24, 0.28, 0.26]);
  const a4 = splitActBeats(acts[3], [0.26, 0.24, 0.26, 0.24]);
  const a5 = splitActBeats(acts[4], [0.32, 0.34, 0.34]);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.darkBg }}>
      <Track name="Audio">
        <AudioBed04 musicSrc="audio/bed_01_5min.mp3" voiceClips={audioClips} />
      </Track>

      <Track name="Escenas">
        {/* ACTO 1: 4 fast dynamic camera/motion shifts */}
        <Sequence from={a1[0].fromFrame} durationInFrames={a1[0].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec02_prehistoria_dolmen.jpg"
            rig="zoomIn"
            kicker="BLOQUE 01 · PREHISTORIA Y MEGALITISMO"
            headline="Imagina un Mundo sin Ciudades ni Máquinas"
            detail="Hace miles de años, nuestros antepasados dependían por completo de la naturaleza."
            badgeColor={PALETTE.teal}
          />
        </Sequence>
        <Sequence from={a1[1].fromFrame} durationInFrames={a1[1].durationFrames}>
          <DynamicWatercolorShot
            src="art04/vid01_arte_rupestre.jpg"
            rig="panLeftToRight"
            kicker="NECESIDAD DE EXPRESARSE"
            headline="Dejar una Huella Duradera en el Paisaje"
            hotspots={[
              { xPct: 28, yPct: 34, label: "Pigmentos minerales en roca", delaySec: 0.4 },
              { xPct: 68, yPct: 66, label: "Fuego y vida comunitaria", delaySec: 1.5, color: PALETTE.amber },
            ]}
          />
        </Sequence>
        <Sequence from={a1[2].fromFrame} durationInFrames={a1[2].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec01_portada_patrimonio.jpg"
            rig="panLeftToRight"
            kicker="10 GRANDES MONUMENTOS · 1.º ESO"
            headline="Un Viaje por el Patrimonio de la Antigüedad"
            statBig="10 OBRAS"
            statLabel="PREHISTORIA → HISPANIA"
            showClio
            clioQuote="¡Hola! Soy Clío. Vamos a descifrar qué esconden los monumentos."
          />
        </Sequence>
        <Sequence from={a1[3].fromFrame} durationInFrames={a1[3].durationFrames}>
          <TimeRewindScene />
        </Sequence>

        {/* ACTO 2: Paleolítico -> Neolítico (4 distinct visual beats) */}
        <Sequence from={a2[0].fromFrame} durationInFrames={a2[0].durationFrames}>
          <DynamicWatercolorShot
            src="art04/vid01_arte_rupestre.jpg"
            rig="detailTopLeft"
            kicker="PALEOLÍTICO · ARTE EN CUEVAS"
            headline="Bisontes, Ciervos y Manos"
            detail="Carbón vegetal, tierra ocre y grasa animal iluminados con antorchas."
            badgeColor={PALETTE.amber}
          />
        </Sequence>
        <Sequence from={a2[1].fromFrame} durationInFrames={a2[1].durationFrames}>
          <DynamicWatercolorShot
            src="art04/vid01_arte_rupestre.jpg"
            rig="detailBottomLeft"
            kicker="ESCULTURA PREHISTÓRICA"
            headline="Pequeñas Figuras en Hueso y Piedra"
            detail="Arte portátil ligado a las creencias, la fertilidad y la observación de la naturaleza."
            badgeColor={PALETTE.gold}
            hotspots={[{ xPct: 22, yPct: 76, label: "Estatuillas y pigmentos", delaySec: 0.4 }]}
          />
        </Sequence>
        <Sequence from={a2[2].fromFrame} durationInFrames={a2[2].durationFrames}>
          <PaleoToNeoScene />
        </Sequence>
        <Sequence from={a2[3].fromFrame} durationInFrames={a2[3].durationFrames}>
          <SplitShowcaseStage
            src="art04/sec02_prehistoria_dolmen.jpg"
            rig="zoomIn"
            kicker="REVOLUCIÓN NEOLÍTICA · ~10.000 a. C."
            title="¿Por qué nació el Megalitismo?"
            bullets={[
              { badge: "01 · VIDA SEDENTARIA", text: "Agricultura y ganadería fijan las primeras aldeas estables.", accent: PALETTE.teal },
              { badge: "02 · TRABAJO COLECTIVO", text: "Comunidades organizadas capaces de mover bloques gigantes.", accent: PALETTE.gold },
              { badge: "03 · TERRITORIO Y MEMORIA", text: "Las piedras monumentales marcan el vínculo con la tierra.", accent: PALETTE.brand },
            ]}
          />
        </Sequence>

        {/* ACTO 3: Anatomía del Dolmen de Poulnabrone (4 distinct visual beats) */}
        <Sequence from={a3[0].fromFrame} durationInFrames={a3[0].durationFrames}>
          <AntiquityMapFlyover
            kicker="UBICACIÓN · EUROPA ATLÁNTICA"
            title="Rumbo a El Burren (Irlanda): Dolmen de Poulnabrone"
            focusIds={["irlanda"]}
            subtitle="Construido hace ~5.800 años sobre una meseta de roca caliza con bloques de varias toneladas."
          />
        </Sequence>
        <Sequence from={a3[1].fromFrame} durationInFrames={a3[1].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec02_prehistoria_dolmen.jpg"
            rig="tilt3DLeft"
            kicker="MONUMENTO 01 · MEGALITISMO"
            headline="Dolmen de Poulnabrone"
            statBig="5.800 AÑOS"
            statLabel="EN PIE SIN CEMENTO"
            hotspots={[
              { xPct: 48, yPct: 33, label: "Losa horizontal (dintel)", delaySec: 0.4 },
              { xPct: 42, yPct: 58, label: "Ortostatos verticales", delaySec: 1.4, color: PALETTE.teal },
            ]}
          />
        </Sequence>
        <Sequence from={a3[2].fromFrame} durationInFrames={a3[2].durationFrames}>
          <DolmenAnatomyScene />
        </Sequence>
        <Sequence from={a3[3].fromFrame} durationInFrames={a3[3].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec02_prehistoria_dolmen.jpg"
            rig="detailCenterRight"
            kicker="CONSTRUCCIÓN EN SECO"
            headline="Equilibrio, Encaje y Gravedad"
            detail="Ni una gota de cemento ni mortero: pura física neolítica resistiendo milenios."
            badgeColor={PALETTE.teal}
          />
        </Sequence>

        {/* ACTO 4: Ingeniería de Rampas + Excavación Arqueológica (4 distinct visual beats) */}
        <Sequence from={a4[0].fromFrame} durationInFrames={a4[0].durationFrames}>
          <RampEngineeringScene />
        </Sequence>
        <Sequence from={a4[1].fromFrame} durationInFrames={a4[1].durationFrames}>
          <SplitShowcaseStage
            src="art04/sec02_prehistoria_dolmen.jpg"
            rig="panRightToLeft"
            flip
            kicker="INGENIO + COOPERACIÓN"
            title="4 Herramientas Neolíticas Clave"
            bullets={[
              { badge: "PALANCAS DE MADERA", text: "Multiplican la fuerza humana para calzar los ortostatos.", accent: PALETTE.gold },
              { badge: "RODILLOS DE TRONCOS", text: "Reducen la fricción al desplazar bloques de varias toneladas.", accent: PALETTE.amber },
              { badge: "RAMPA DE TIERRA", text: "Plano inclinado para coronar la cámara y despejar después.", accent: PALETTE.teal },
            ]}
          />
        </Sequence>
        <Sequence from={a4[2].fromFrame} durationInFrames={a4[2].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec02_prehistoria_dolmen.jpg"
            rig="zoomOut"
            kicker="EVIDENCIA ARQUEOLÓGICA · FUNCIÓN FUNERARIA"
            headline="Una Tumba Colectiva y Ceremonial"
            statBig="+30 PERSONAS"
            statLabel="ADULTOS Y NIÑOS ENTERRADOS"
            hotspots={[
              { xPct: 51, yPct: 60, label: "Cámara funeraria + ajuares", delaySec: 0.5, color: PALETTE.gold },
              { xPct: 54, yPct: 83, label: "Grabados y suelo calizo", delaySec: 1.6, color: PALETTE.teal },
            ]}
          />
        </Sequence>
        <Sequence from={a4[3].fromFrame} durationInFrames={a4[3].durationFrames}>
          <SplitShowcaseStage
            src="art04/vid01_arte_rupestre.jpg"
            rig="zoomIn"
            kicker="OBJETOS COMO FUENTE HISTÓRICA"
            title="¿Qué Revelaron los Ajuares?"
            bullets={[
              { badge: "PUNTAS DE FLECHA", text: "Indican herramientas cotidianas y valor simbólico en los ritos.", accent: PALETTE.brand },
              { badge: "PIEDRA PULIMENTADA", text: "Hachas características del dominio técnico del Neolítico.", accent: PALETTE.teal },
              { badge: "COLGANTES Y MEMORIA", text: "Identidad compartida y respeto hacia los antepasados.", accent: PALETTE.gold },
            ]}
            showClio
          />
        </Sequence>

        {/* ACTO 5: Legado + Resumen DUA + Puente al Laboratorio Megalítico */}
        <Sequence from={a5[0].fromFrame} durationInFrames={a5[0].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec08_guardianes_patrimonio.jpg"
            rig="panLeftToRight"
            kicker="LEGADO DE LA PREHISTORIA"
            headline="Arquitectura Antes de Imperios y Escritura"
            detail="Planificación colectiva y memoria compartida que llegan vivas hasta nuestras aulas."
            badgeColor={PALETTE.gold}
          />
        </Sequence>
        <Sequence from={a5[1].fromFrame} durationInFrames={a5[1].durationFrames}>
          <SummaryChecklistStage
            kicker="3 CLAVES PARA RECORDAR · BLOQUE 01"
            title="De las Cuevas al Dolmen de Poulnabrone"
            items={[
              { icon: "🎨", heading: "Arte Paleolítico", body: "Pintura rupestre con pigmentos naturales y pequeñas esculturas.", accent: PALETTE.amber },
              { icon: "🪨", heading: "Megalitismo en Seco", body: "Ortostatos + losa horizontal sostenidos solo por equilibrio.", accent: PALETTE.teal },
              { icon: "🤝", heading: "Memoria Colectiva", body: "Tumba comunitaria levantada con rampas, troncos y cooperación.", accent: PALETTE.gold },
            ]}
            footerNote="👉 Abre el Laboratorio Megalítico en la Web EVA y mueve la rampa paso a paso."
          />
        </Sequence>
        <Sequence from={a5[2].fromFrame} durationInFrames={a5[2].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec02_prehistoria_dolmen.jpg"
            rig="tilt3DRight"
            kicker="PREGUNTA PARA EL AULA INVERTIDA"
            headline="¿Qué nos Cuentan estas Piedras?"
            detail="¿Por qué estas construcciones revelan cómo pensaban las primeras sociedades humanas?"
            badgeColor={PALETTE.brand}
            showClio
            clioQuote="¡Nos vemos en el Bloque 02: Mesopotamia y Antiguo Egipto!"
          />
        </Sequence>
      </Track>

      <TopFlippedBar bloqueLabel="BLOQUE 01 · 04MTIC" titulo="Prehistoria y Megalitismo" chapters={chapters} />
      <DuaCaptionsBar lines={captions} />
    </AbsoluteFill>
  );
};
