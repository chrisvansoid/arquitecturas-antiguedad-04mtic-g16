import React from "react";
import { AbsoluteFill, Sequence, spring, Track, useCurrentFrame, useVideoConfig } from "remotion";
import {
  AntiquityMapFlyover,
  AudioBed04,
  BODY_FONT,
  DISPLAY_FONT,
  DuaCaptionsBar,
  DynamicWatercolorShot,
  PALETTE,
  SplitShowcaseStage,
  SummaryChecklistStage,
  TopFlippedBar,
} from "./components/EduMotionKit";
import type { BloqueVideoProps } from "./Bloque01Prehistoria";
import {
  buildActTimings,
  buildAudioClips,
  buildChapters,
  buildSyncedCaptions,
  splitActBeats,
} from "./utils/timing";

const DEFAULT_ACT_DURATIONS_B2 = [56, 59, 61, 52, 43];

const B2_CHAPTER_LABELS = [
  "1. Grandes Ríos",
  "2. Mesopotamia",
  "3. Mastaba",
  "4. Guiza",
  "5. Comparativa",
];

const B2_ACT_CAPTIONS: { text: string; highlight?: string }[][] = [
  [
    { text: "¿Sabías que hace 4.500 años las pirámides de Egipto eran blancas y brillantes como un espejo bajo el sol?", highlight: "blancas y brillantes" },
    { text: "Soy Clío y en este segundo bloque damos un gran salto: el nacimiento de las primeras civilizaciones urbanas.", highlight: "civilizaciones urbanas" },
    { text: "Hace unos cinco mil años, junto al Tigris, el Éufrates y el Nilo, crecieron sociedades mucho más complejas.", highlight: "Tigris, el Éufrates y el Nilo" },
    { text: "Las crecidas fertilizaban las tierras, impulsando cosechas, comercio, leyes, escritura y estados organizados.", highlight: "escritura" },
    { text: "La arquitectura pasó a ser la imagen visible del poder político y de la relación con los dioses.", highlight: "imagen visible del poder" },
  ],
  [
    { text: "Viajemos primero a Mesopotamia: en Ur o Babilonia escaseaba la piedra natural, pero abundaba el barro fluvial.", highlight: "barro fluvial" },
    { text: "Por eso sus arquitectos dominaron el adobe secado al sol y los ladrillos cocidos y vidriados.", highlight: "adobe" },
    { text: "Su obra cumbre fue el zigurat, como Etemenanki en Babilonia, dedicado por Nabucodonosor II al dios Marduk.", highlight: "Etemenanki" },
    { text: "No era una iglesia con gran nave abierta, sino una torre maciza de plataformas escalonadas decrecientes.", highlight: "plataformas escalonadas" },
    { text: "Conectadas por rampas y escalinatas exteriores, superaba los noventa metros con un santuario azul en la cima.", highlight: "noventa metros" },
    { text: "Simbolizaba un puente entre el cielo y la tierra, inspirando siglos después el relato de la Torre de Babel.", highlight: "Torre de Babel" },
  ],
  [
    { text: "Cruzamos hacia el oeste, al valle del Nilo: la civilización egipcia duró casi tres mil años.", highlight: "valle del Nilo" },
    { text: "Giraba en torno a dos pilares: el poder del faraón y la profunda creencia en la vida después de la muerte.", highlight: "vida después de la muerte" },
    { text: "No todas las tumbas tenían forma de pirámide: nobles y altos funcionarios construyeron mastabas.", highlight: "mastabas" },
    { text: "La Mastaba de Mereruka en Saqqara tiene planta rectangular, cubierta plana y muros inclinados en talud.", highlight: "muros inclinados en talud" },
    { text: "Esos muros en talud garantizaban gran estabilidad sobre las cámaras funerarias subterráneas.", highlight: "cámaras funerarias" },
    { text: "Sus relieves interiores muestran agricultura, artesanía y pesca: auténticas ventanas a la vida cotidiana.", highlight: "vida cotidiana" },
  ],
  [
    { text: "De la superposición de mastabas evolucionó el monumento funerario más reconocible: la pirámide.", highlight: "pirámide" },
    { text: "En la meseta de Guiza se alzan las tumbas reales de los faraones Keops, Kefrén y Micerinos.", highlight: "Keops, Kefrén y Micerinos" },
    { text: "Geometría y matemática pura: base cuadrada orientada a los puntos cardinales y cuatro caras triangulares.", highlight: "matemática pura" },
    { text: "La Gran Pirámide requirió más de dos millones de bloques de piedra caliza y enorme organización estatal.", highlight: "dos millones de bloques" },
    { text: "En la cúspide de Kefrén aún resiste el último resto de caliza blanca pulida de Tura que cubría toda la obra.", highlight: "caliza blanca pulida de Tura" },
  ],
  [
    { text: "Mesopotamia y Egipto respondieron con arquitecturas distintas a sus recursos geográficos y creencias.", highlight: "recursos geográficos" },
    { text: "Torres escalonadas de ladrillo hacia los dioses en Babilonia; tumbas de piedra para la eternidad en el Nilo.", highlight: "eternidad" },
    { text: "Ambas muestran cómo ingeniería, matemáticas y arte reflejan la organización y valores de una sociedad.", highlight: "ingeniería, matemáticas y arte" },
    { text: "Abre el comparador fluvial del cuaderno y piensa: ¿un zigurat y una pirámide comparten forma o significado?", highlight: "comparador fluvial" },
  ],
];

// -----------------------------------------------------------------------------
// PROCEDURAL MOTION SCENE A: Animated Zigurat Tier-by-Tier Builder
// -----------------------------------------------------------------------------
const ZiguratBuilderScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const tiers = [
    { y: 365, w: 660, h: 66, col: "#B86637", lbl: "1. Base de adobe secado al sol" },
    { y: 303, w: 540, h: 62, col: "#C87442", lbl: "2. Ladrillos cocidos reforzados" },
    { y: 245, w: 420, h: 58, col: "#D68550", lbl: "3. Plataformas decrecientes" },
    { y: 192, w: 300, h: 53, col: "#E09762", lbl: "4. Escalinatas procesionales" },
    { y: 118, w: 184, h: 74, col: "#1C74B3", lbl: "5. Santuario azul vidriado (Marduk)" },
  ];

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 42%, #2B1A12 0%, #111520 62%, #07090F 100%)",
        padding: "106px 60px 136px",
        display: "grid",
        gridTemplateColumns: "1.1fr 0.9fr",
        gap: 32,
        alignItems: "center",
      }}
    >
      <div style={{ backgroundColor: "rgba(12, 16, 26, 0.90)", borderRadius: 24, border: "2px solid rgba(242,183,73,0.44)", padding: 26 }}>
        <div style={{ fontFamily: BODY_FONT, fontSize: 15, fontWeight: 900, color: PALETTE.gold, letterSpacing: "0.16em" }}>
          CORTE CONSTRUCTIVO · ZIGURAT ETEMENANKI (+90 METROS)
        </div>
        <svg viewBox="0 0 800 470" style={{ width: "100%", height: "auto", marginTop: 10 }}>
          <rect x={20} y={431} width={760} height={18} fill="#5C442E" rx={6} />
          {tiers.map((t, i) => {
            const pop = spring({ frame: Math.max(0, frame - Math.round(i * 0.55 * fps)), fps, config: { damping: 14, stiffness: 130 } });
            return (
              <g key={t.lbl} opacity={pop} style={{ transform: `translateY(${(1 - pop) * -28}px)` }}>
                <rect
                  x={400 - t.w / 2}
                  y={t.y}
                  width={t.w}
                  height={t.h}
                  fill={t.col}
                  stroke={i === 4 ? "#8AD4FF" : PALETTE.gold}
                  strokeWidth={2.5}
                />
              </g>
            );
          })}
          {/* Monumental external staircase */}
          <polygon points="365,431 392,192 408,192 435,431" fill="#F2C88B" opacity={0.9} />
          <text x={400} y={78} textAnchor="middle" fill="#8AD4FF" fontFamily={DISPLAY_FONT} fontSize={24} fontWeight={700}>
            PUENTE ENTRE EL CIELO Y LA TIERRA
          </text>
        </svg>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 14 }}>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 38, fontWeight: 700, color: PALETTE.cream, lineHeight: 1.12 }}>
          ¿Por qué Adobe y No Piedra?
        </div>
        {tiers.map((t, i) => {
          const pop = spring({ frame: Math.max(0, frame - Math.round(i * 0.55 * fps)), fps, config: { damping: 15, stiffness: 150 } });
          return (
            <div
              key={t.lbl}
              style={{
                padding: "14px 20px",
                borderRadius: 14,
                backgroundColor: "rgba(255,248,236,0.07)",
                borderLeft: `5px solid ${t.col}`,
                fontFamily: BODY_FONT,
                fontSize: 20,
                fontWeight: 700,
                color: PALETTE.cream,
                opacity: pop,
                transform: `translateX(${(1 - pop) * 28}px)`,
              }}
            >
              {t.lbl}
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// PROCEDURAL MOTION SCENE B: Egyptian Social Pyramid & Tomb Evolution
// -----------------------------------------------------------------------------
const EgyptSocietyEvolutionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tiers = [
    { label: "👑 FARAÓN (Rey y divinidad viva) → Pirámide", color: PALETTE.gold, w: 470, delay: 0.2 },
    { label: "🏛️ VISIRES Y NOBLES (Mereruka) → Mastaba", color: PALETTE.amber, w: 590, delay: 0.9 },
    { label: "📜 ESCRIBAS, ARQUITECTOS Y ARTESANOS", color: PALETTE.teal, w: 700, delay: 1.6 },
    { label: "🌾 CAMPESINOS Y TRABAJADORES DEL NILO", color: PALETTE.cream, w: 800, delay: 2.3 },
  ];

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 38% 50%, #241A12 0%, #0E111A 64%, #06080E 100%)",
        padding: "108px 60px 136px",
        display: "grid",
        gridTemplateColumns: "1.05fr 0.95fr",
        gap: 34,
        alignItems: "center",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 14 }}>
        <div style={{ fontFamily: BODY_FONT, fontSize: 16, fontWeight: 900, color: PALETTE.gold, letterSpacing: "0.18em" }}>
          SOCIEDAD JERARQUIZADA · VALLE DEL NILO
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 40, fontWeight: 700, color: PALETTE.cream, marginBottom: 8 }}>
          La Tumba Refleja el Poder
        </div>
        {tiers.map((t) => {
          const pop = spring({ frame: Math.max(0, frame - Math.round(t.delay * fps)), fps, config: { damping: 14, stiffness: 150 } });
          return (
            <div
              key={t.label}
              style={{
                width: t.w,
                padding: "16px 20px",
                borderRadius: 14,
                backgroundColor: "rgba(18, 22, 34, 0.92)",
                border: `2px solid ${t.color}`,
                textAlign: "center",
                fontFamily: BODY_FONT,
                fontSize: 20,
                fontWeight: 800,
                color: t.color,
                opacity: pop,
                transform: `scale(${0.9 + 0.1 * pop})`,
              }}
            >
              {t.label}
            </div>
          );
        })}
      </div>

      <div style={{ padding: "30px 32px", borderRadius: 24, backgroundColor: "rgba(12, 16, 26, 0.94)", border: "2px solid rgba(45,212,191,0.48)" }}>
        <div style={{ fontFamily: BODY_FONT, fontSize: 15, fontWeight: 900, color: PALETTE.teal, letterSpacing: "0.16em" }}>
          EVOLUCIÓN DE LA ARQUITECTURA FUNERARIA
        </div>
        <svg viewBox="0 0 760 280" style={{ width: "100%", marginTop: 14 }}>
          <polygon points="35,215 62,155 182,155 210,215" fill="rgba(242,183,73,0.22)" stroke={PALETTE.gold} strokeWidth={3.5} />
          <text x={122} y={252} textAnchor="middle" fill={PALETTE.gold} fontFamily={BODY_FONT} fontSize={18} fontWeight={900}>1. MASTABA</text>
          <polygon points="236,178 262,188 236,198" fill={PALETTE.teal} />

          <path d="M 285 215 L 285 185 L 315 185 L 315 155 L 345 155 L 345 125 L 405 125 L 405 155 L 435 155 L 435 185 L 465 185 L 465 215 Z" fill="rgba(255,158,61,0.22)" stroke={PALETTE.amber} strokeWidth={3.5} />
          <text x={375} y={252} textAnchor="middle" fill={PALETTE.amber} fontFamily={BODY_FONT} fontSize={18} fontWeight={900}>2. ESCALONADA</text>
          <polygon points="492,178 518,188 492,198" fill={PALETTE.teal} />

          <polygon points="540,215 640,68 740,215" fill="rgba(45,212,191,0.22)" stroke={PALETTE.teal} strokeWidth={3.5} />
          <polygon points="622,95 640,68 658,95" fill={PALETTE.cream} />
          <text x={640} y={252} textAnchor="middle" fill={PALETTE.teal} fontFamily={BODY_FONT} fontSize={18} fontWeight={900}>3. GUIZA</text>
        </svg>
        <p style={{ fontFamily: BODY_FONT, fontSize: 21, lineHeight: 1.46, color: PALETTE.cream, margin: "10px 0 0" }}>
          Superponiendo mastabas nacieron las pirámides escalonadas y después las pirámides lisas de Guiza.
        </p>
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// MASTER COMPOSITION: BLOQUE 02 · MESOPOTAMIA Y EGIPTO (DYNAMIC, NO PAUSES)
// -----------------------------------------------------------------------------
export const Bloque02Fluviales: React.FC<BloqueVideoProps> = ({
  actDurationsSec = DEFAULT_ACT_DURATIONS_B2,
  voiceFiles,
}) => {
  const { fps } = useVideoConfig();
  const { acts } = buildActTimings(actDurationsSec, fps);
  const chapters = buildChapters(acts, B2_CHAPTER_LABELS);
  const captions = buildSyncedCaptions(acts, B2_ACT_CAPTIONS);
  const audioClips = buildAudioClips(acts, voiceFiles);

  const a1 = splitActBeats(acts[0], [0.24, 0.28, 0.24, 0.24]);
  const a2 = splitActBeats(acts[1], [0.22, 0.26, 0.28, 0.24]);
  const a3 = splitActBeats(acts[2], [0.24, 0.24, 0.26, 0.26]);
  const a4 = splitActBeats(acts[3], [0.24, 0.26, 0.26, 0.24]);
  const a5 = splitActBeats(acts[4], [0.32, 0.36, 0.32]);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.darkBg }}>
      <Track name="Audio">
        <AudioBed04 musicSrc="audio/bed_02_5min.mp3" voiceClips={audioClips} />
      </Track>

      <Track name="Escenas">
        {/* ACTO 1: Gancho Pirámide Blanca + Mapa Fluvial */}
        <Sequence from={a1[0].fromFrame} durationInFrames={a1[0].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec04_egipto_eternidad.jpg"
            rig="detailCenterRight"
            kicker="BLOQUE 02 · CIVILIZACIONES FLUVIALES"
            headline="¿Siempre Fueron Marrones las Pirámides?"
            statBig="4.500 AÑOS"
            statLabel="ESPEJOS BLANCOS AL SOL"
            showClio
            clioQuote="¡Descubre cómo nacieron las primeras grandes ciudades junto al agua!"
          />
        </Sequence>
        <Sequence from={a1[1].fromFrame} durationInFrames={a1[1].durationFrames}>
          <AntiquityMapFlyover
            kicker="CRECIENTE FÉRTIL · ~3000 a. C."
            title="Tigris, Éufrates y Nilo: Cuna de Ciudades"
            focusIds={["babilonia", "egipto"]}
            routePair={["babilonia", "egipto"]}
            subtitle="Las crecidas fertilizaban el suelo y permitieron agricultura excedentaria, comercio, leyes y escritura."
          />
        </Sequence>
        <Sequence from={a1[2].fromFrame} durationInFrames={a1[2].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec03_mesopotamia_zigurat.jpg"
            rig="panLeftToRight"
            kicker="DE ALDEAS A IMPERIOS"
            headline="Agricultura, Leyes y Escritura"
            hotspots={[
              { xPct: 58, yPct: 78, label: "Comercio fluvial en el Éufrates", delaySec: 0.4, color: PALETTE.cobalt },
              { xPct: 34, yPct: 48, label: "Arquitectura como poder", delaySec: 1.5, color: PALETTE.gold },
            ]}
          />
        </Sequence>
        <Sequence from={a1[3].fromFrame} durationInFrames={a1[3].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec01_portada_patrimonio.jpg"
            rig="zoomIn"
            kicker="PODER Y RELIGIÓN"
            headline="Monumentos para Dioses y Reyes"
            detail="La arquitectura dejó de ser solo refugio para mostrar la fuerza política y espiritual de toda una ciudad."
            badgeColor={PALETTE.amber}
          />
        </Sequence>

        {/* ACTO 2: Mesopotamia y Etemenanki (4 rapid beats) */}
        <Sequence from={a2[0].fromFrame} durationInFrames={a2[0].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec03_mesopotamia_zigurat.jpg"
            rig="tilt3DLeft"
            kicker="MONUMENTO 02 · BABILONIA"
            headline="Zigurat Etemenanki"
            statBig="+90 METROS"
            statLabel="ADOBE Y LADRILLO"
            hotspots={[
              { xPct: 37, yPct: 18, label: "Santuario de ladrillo azul", delaySec: 0.4, color: PALETTE.cobalt },
              { xPct: 52, yPct: 52, label: "Escalinatas monumentales", delaySec: 1.4, color: PALETTE.gold },
            ]}
          />
        </Sequence>
        <Sequence from={a2[1].fromFrame} durationInFrames={a2[1].durationFrames}>
          <ZiguratBuilderScene />
        </Sequence>
        <Sequence from={a2[2].fromFrame} durationInFrames={a2[2].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec03_mesopotamia_zigurat.jpg"
            rig="detailTopLeft"
            kicker="NABUCODONOSOR II · DIOS MARDUK"
            headline="Sin Gran Nave Interior Abierta"
            detail="A diferencia de una iglesia actual, era una torre maciza de plataformas escalonadas."
            badgeColor={PALETTE.cobalt}
          />
        </Sequence>
        <Sequence from={a2[3].fromFrame} durationInFrames={a2[3].durationFrames}>
          <SplitShowcaseStage
            src="art04/sec03_mesopotamia_zigurat.jpg"
            rig="zoomOut"
            flip
            kicker="SÍMBOLO UNIVERSAL"
            title="El Origen de la Torre de Babel"
            bullets={[
              { badge: "ETEMENANKI", text: "«La casa del fundamento del cielo y la tierra».", accent: PALETTE.gold },
              { badge: "LADRILLO VIDRIADO", text: "El azul intenso brillaba sobre las murallas de Babilonia.", accent: PALETTE.cobalt },
              { badge: "MEDIO GEOGRÁFICO", text: "Sin piedra natural, el barro del río se volvió ingeniería.", accent: PALETTE.amber },
            ]}
          />
        </Sequence>

        {/* ACTO 3: Antiguo Egipto y Mastaba de Mereruka (4 rapid beats) */}
        <Sequence from={a3[0].fromFrame} durationInFrames={a3[0].durationFrames}>
          <EgyptSocietyEvolutionScene />
        </Sequence>
        <Sequence from={a3[1].fromFrame} durationInFrames={a3[1].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec04_egipto_eternidad.jpg"
            rig="detailBottomLeft"
            kicker="MONUMENTO 03 · SAQQARA"
            headline="Mastaba de Mereruka"
            detail="Planta rectangular, techo plano y muros inclinados en talud para máxima estabilidad."
            hotspots={[
              { xPct: 26, yPct: 58, label: "Muros en talud inclinados", delaySec: 0.4, color: PALETTE.gold },
              { xPct: 38, yPct: 45, label: "Cubierta plana maciza", delaySec: 1.4, color: PALETTE.teal },
            ]}
          />
        </Sequence>
        <Sequence from={a3[2].fromFrame} durationInFrames={a3[2].durationFrames}>
          <DynamicWatercolorShot
            src="art04/vid02_relieves_mereruka.jpg"
            rig="panLeftToRight"
            kicker="INTERIOR DE LA MASTABA · +30 SALAS"
            headline="Ventanas a la Vida Cotidiana Egipcia"
            hotspots={[
              { xPct: 36, yPct: 34, label: "Pesca y cosecha en el Nilo", delaySec: 0.4, color: PALETTE.teal },
              { xPct: 58, yPct: 76, label: "Pozo funerario subterráneo", delaySec: 1.5, color: PALETTE.gold },
            ]}
          />
        </Sequence>
        <Sequence from={a3[3].fromFrame} durationInFrames={a3[3].durationFrames}>
          <SplitShowcaseStage
            src="art04/vid02_relieves_mereruka.jpg"
            rig="zoomIn"
            kicker="FUENTE HISTÓRICA DE PRIMER NIVEL"
            title="¿Qué Nos Cuentan sus Relieves?"
            bullets={[
              { badge: "ECONOMÍA DEL NILO", text: "Barcas de pesca, siega del trigo y trabajo agrícola.", accent: PALETTE.teal },
              { badge: "OFICIOS Y CULTURA", text: "Alfareros, músicos y artesanos tallados con detalle.", accent: PALETTE.gold },
              { badge: "FUNCIÓN FUNERARIA", text: "Aseguraban alimento y compañía en el Más Allá.", accent: PALETTE.amber },
            ]}
          />
        </Sequence>

        {/* ACTO 4: Pirámides de Guiza y Caliza de Tura (4 rapid beats) */}
        <Sequence from={a4[0].fromFrame} durationInFrames={a4[0].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec04_egipto_eternidad.jpg"
            rig="panLeftToRight"
            kicker="MONUMENTO 04 · MESETA DE GUIZA"
            headline="Keops, Kefrén y Micerinos"
            statBig="+2 MILLONES"
            statLabel="BLOQUES DE CALIZA"
            badgeColor={PALETTE.gold}
          />
        </Sequence>
        <Sequence from={a4[1].fromFrame} durationInFrames={a4[1].durationFrames}>
          <SplitShowcaseStage
            src="art04/sec04_egipto_eternidad.jpg"
            rig="detailCenterRight"
            flip
            kicker="MATEMÁTICA Y ORGANIZACIÓN"
            title="Geometría al Servicio de la Eternidad"
            bullets={[
              { badge: "ORIENTACIÓN EXACTA", text: "Base cuadrada alineada con los cuatro puntos cardinales.", accent: PALETTE.gold },
              { badge: "CUATRO TRIÁNGULOS", text: "Caras convergentes hacia un vértice que simboliza rayos solares.", accent: PALETTE.amber },
              { badge: "EQUIPOS ESPECIALIZADOS", text: "Arquitectos, escribas y canteros abastecidos junto al Nilo.", accent: PALETTE.teal },
            ]}
          />
        </Sequence>
        <Sequence from={a4[2].fromFrame} durationInFrames={a4[2].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec04_egipto_eternidad.jpg"
            rig="tilt3DRight"
            kicker="DETALLE CLAVE EN LA CÚSPIDE"
            headline="Caliza Blanca Pulida de Tura"
            detail="El último casquete liso en lo alto de Kefrén muestra cómo resplandecían originalmente."
            hotspots={[{ xPct: 74, yPct: 20, label: "Resto original de caliza blanca", delaySec: 0.4, color: "#FFFFFF" }]}
          />
        </Sequence>
        <Sequence from={a4[3].fromFrame} durationInFrames={a4[3].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec04_egipto_eternidad.jpg"
            rig="zoomOut"
            kicker="IMAGEN DEL PODER REAL"
            headline="Construir para Vencer al Tiempo"
            detail="Símbolo supremo de la monarquía faraónica y del genio técnico del Imperio Antiguo."
            badgeColor={PALETTE.teal}
          />
        </Sequence>

        {/* ACTO 5: Comparativa Final Mesopotamia vs Egipto */}
        <Sequence from={a5[0].fromFrame} durationInFrames={a5[0].durationFrames}>
          <SummaryChecklistStage
            kicker="COMPARATIVA FLUVIAL · BLOQUE 02"
            title="Mesopotamia vs. Antiguo Egipto"
            items={[
              { icon: "🧱", heading: "Zigurat Etemenanki", body: "Adobe y ladrillo vidriado · Templo escalonado religioso en Babilonia.", accent: PALETTE.amber },
              { icon: "🏺", heading: "Mastaba de Mereruka", body: "Muros en talud y techo plano · Tumba de nobles con relieves cotidianos.", accent: PALETTE.teal },
              { icon: "🔺", heading: "Pirámides de Guiza", body: "Millones de bloques + caliza blanca · Tumbas eternas de faraones.", accent: PALETTE.gold },
            ]}
            footerNote="👉 Abre el Comparador Fluvial en el Cuaderno EVA para alternar sus cortes arquitectónicos."
          />
        </Sequence>
        <Sequence from={a5[1].fromFrame} durationInFrames={a5[1].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec03_mesopotamia_zigurat.jpg"
            rig="zoomIn"
            kicker="RETO DE AULA INVERTIDA"
            headline="¿Forma o Significado?"
            detail="¿Qué tienen más en común un zigurat y una pirámide: su silueta o su significado político y religioso?"
            badgeColor={PALETTE.brand}
            showClio
            clioQuote="¡Trae tu argumento al debate en clase y sigue al Bloque 03: Grecia!"
          />
        </Sequence>
        <Sequence from={a5[2].fromFrame} durationInFrames={a5[2].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec05_grecia_ordenes.jpg"
            rig="panLeftToRight"
            kicker="PRÓXIMO DESTINO · MAR EGEO"
            headline="Bloque 03: Antigua Grecia y sus 3 Órdenes"
            detail="Prepárate para entrenar tu ojo de arquitecto con el dórico, el jónico y el corintio."
            badgeColor={PALETTE.cobalt}
          />
        </Sequence>
      </Track>

      <TopFlippedBar bloqueLabel="BLOQUE 02 · 04MTIC" titulo="Mesopotamia y Antiguo Egipto" chapters={chapters} />
      <DuaCaptionsBar lines={captions} />
    </AbsoluteFill>
  );
};
