import React from "react";
import { AbsoluteFill, Easing, interpolate, Sequence, spring, Track, useCurrentFrame, useVideoConfig } from "remotion";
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

const DEFAULT_ACT_DURATIONS_B3 = [59, 52, 52, 52, 50];

const B3_CHAPTER_LABELS = [
  "1. Proporción",
  "2. Dórico",
  "3. Jónico",
  "4. Corintio",
  "5. Legado Hoy",
];

const B3_ACT_CAPTIONS: { text: string; highlight?: string }[][] = [
  [
    { text: "Observa el Partenón de Atenas: parece trazado con líneas perfectamente rectas, pero casi ninguna lo es.", highlight: "casi ninguna lo es" },
    { text: "Los arquitectos griegos curvaron escalones e inclinaron columnas para corregir cómo percibe el ojo humano.", highlight: "ojo humano" },
    { text: "Soy Clío y en este tercer bloque viajamos a las polis del mar Egeo y a la Atenas democrática del siglo V a. C.", highlight: "Atenas democrática" },
    { text: "A diferencia de los colosales monumentos egipcios, Grecia buscó la medida humana y la armonía visual.", highlight: "medida humana" },
    { text: "Sus templos usaron un sistema adintelado organizado en tres grandes estilos: dórico, jónico y corintio.", highlight: "dórico, jónico y corintio" },
  ],
  [
    { text: "Subamos a la Acrópolis de Atenas para contemplar el Partenón, dedicado a la diosa Atenea.", highlight: "Partenón" },
    { text: "Es la obra maestra del orden dórico, el más antiguo, sobrio y robusto de los tres estilos griegos.", highlight: "orden dórico" },
    { text: "¿Cómo reconocerlo en un segundo? Primero mira hacia abajo: la columna dórica no tiene basa.", highlight: "no tiene basa" },
    { text: "Segundo, mira el capitel: es geométrico y sencillo, formado por el equino redondeado y el ábaco cuadrado.", highlight: "equino" },
    { text: "Encima, el friso alterna triglifos y metopas esculpidas, transmitiendo fuerza, orden y serenidad cívica.", highlight: "triglifos y metopas" },
  ],
  [
    { text: "Cruzamos el mar Egeo hasta Éfeso, donde se levantó el gigantesco Templo de Artemisa.", highlight: "Templo de Artemisa" },
    { text: "Considerado una de las Siete Maravillas del Mundo Antiguo, representa el esplendor del orden jónico.", highlight: "orden jónico" },
    { text: "Sus columnas son más altas, finas y estilizadas, y aquí sí descansan sobre una basa moldurada.", highlight: "basa moldurada" },
    { text: "Su firma inconfundible está en el capitel: dos elegantes espirales laterales llamadas volutas.", highlight: "volutas" },
    { text: "El orden jónico demostró que la arquitectura podía ser a la vez resistente, ligera y delicada.", highlight: "ligera y delicada" },
  ],
  [
    { text: "Llegamos al tercer orden, el más lujoso y ornamentado de Grecia: el orden corintio.", highlight: "orden corintio" },
    { text: "Cuenta una tradición antigua que nació al ver hojas de acanto rodeando una cesta de ofrendas en Corinto.", highlight: "hojas de acanto" },
    { text: "Su gran ejemplo es el Templo de Zeus Olímpico en Atenas, que tardó más de seiscientos años en concluirse.", highlight: "Templo de Zeus Olímpico" },
    { text: "Sus columnas son altísimas y culminan en un capitel envuelto por capas de hojas de acanto talladas en mármol.", highlight: "hojas de acanto talladas" },
    { text: "Observa los tres capiteles juntos: sobriedad en el dórico, volutas en el jónico y acanto en el corintio.", highlight: "tres capiteles" },
  ],
  [
    { text: "El gran triunfo griego es que sus ideas nunca desaparecieron: Roma, Renacimiento y Neoclasicismo las recuperaron.", highlight: "nunca desaparecieron" },
    { text: "Cuando pases frente a un museo, un parlamento o una biblioteca con columnas, mira su base y su capitel.", highlight: "base y su capitel" },
    { text: "En cinco segundos reconocerás si estás contemplando una herencia directa de la Antigua Grecia.", highlight: "herencia directa" },
    { text: "Entra al taller de los tres órdenes de nuestro cuaderno interactivo para superar la prueba rápida.", highlight: "taller de los tres órdenes" },
    { text: "Piensa para clase: ¿en qué edificio real de tu entorno podrías encontrar columnas inspiradas en Grecia?", highlight: "edificio real" },
  ],
];

// -----------------------------------------------------------------------------
// PROCEDURAL MOTION SCENE A: Parthenon Optical Curves Blueprint
// -----------------------------------------------------------------------------
const GreeceOpticalScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const curvePulse = interpolate(frame, [Math.round(0.6 * fps), Math.round(3.6 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 46% 45%, #152840 0%, #0C1522 62%, #06090F 100%)",
        padding: "106px 60px 136px",
        display: "grid",
        gridTemplateColumns: "1.12fr 0.88fr",
        gap: 32,
        alignItems: "center",
      }}
    >
      <div style={{ backgroundColor: "rgba(10, 16, 28, 0.92)", borderRadius: 24, border: "2px solid rgba(92,168,255,0.48)", padding: 28 }}>
        <div style={{ fontFamily: BODY_FONT, fontSize: 15, fontWeight: 900, color: PALETTE.cobalt, letterSpacing: "0.16em" }}>
          EL SECRETO DEL PARTENÓN · ILUSIÓN ÓPTICA
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 34, fontWeight: 700, color: PALETTE.cream, marginTop: 4 }}>
          Curvas Invisibles para Parecer Perfecto
        </div>
        <svg viewBox="0 0 760 360" style={{ width: "100%", marginTop: 14 }}>
          <path d={`M 70 300 Q 380 ${300 - curvePulse * 26} 690 300`} fill="none" stroke={PALETTE.gold} strokeWidth={9} strokeLinecap="round" />
          <text x={380} y={340} textAnchor="middle" fill={PALETTE.gold} fontFamily={BODY_FONT} fontSize={19} fontWeight={900}>
            ESTILÓBATO LIGERAMENTE CURVADO HACIA ARRIBA
          </text>
          {[140, 260, 380, 500, 620].map((cx, i) => {
            const tilt = (380 - cx) * 0.05 * curvePulse;
            return (
              <g key={i}>
                <line x1={cx} y1={288} x2={cx + tilt} y2={118} stroke={PALETTE.cream} strokeWidth={24} />
                <line x1={cx} y1={288} x2={cx + tilt} y2={118} stroke={PALETTE.cobalt} strokeWidth={3.5} strokeDasharray="6 6" />
              </g>
            );
          })}
          <polygon points="90,115 380,32 670,115" fill="rgba(92,168,255,0.22)" stroke={PALETTE.cobalt} strokeWidth={4} />
          <text x={380} y={92} textAnchor="middle" fill={PALETTE.cream} fontFamily={BODY_FONT} fontSize={18} fontWeight={900}>
            SISTEMA ADINTELADO EN MÁRMOL
          </text>
        </svg>
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 16 }}>
        <div style={{ padding: "24px 28px", borderRadius: 20, backgroundColor: "rgba(12, 18, 30, 0.94)", borderLeft: `6px solid ${PALETTE.cobalt}` }}>
          <div style={{ fontFamily: BODY_FONT, fontSize: 15, fontWeight: 900, color: PALETTE.cobalt, letterSpacing: "0.14em" }}>
            ATENAS DEMOCRÁTICA · SIGLO V a. C.
          </div>
          <div style={{ fontFamily: DISPLAY_FONT, fontSize: 36, fontWeight: 700, color: PALETTE.cream, marginTop: 6 }}>
            Medida Humana y Armonía
          </div>
          <p style={{ fontFamily: BODY_FONT, fontSize: 21, lineHeight: 1.46, color: PALETTE.cream, margin: "10px 0 0" }}>
            Tres estilos clásicos reconocibles en segundos observando la base y el capitel de sus columnas:
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 12 }}>
          {[
            { num: "01", name: "DÓRICO", cue: "Sin basa · Equino y ábaco", col: PALETTE.gold },
            { num: "02", name: "JÓNICO", cue: "Con basa · Volutas", col: PALETTE.teal },
            { num: "03", name: "CORINTIO", cue: "Con basa · Acanto", col: PALETTE.cobalt },
          ].map((o) => (
            <div key={o.name} style={{ padding: "16px 14px", borderRadius: 16, backgroundColor: "rgba(14, 20, 32, 0.94)", borderTop: `5px solid ${o.col}` }}>
              <div style={{ fontFamily: BODY_FONT, fontSize: 13, fontWeight: 900, color: o.col }}>ORDEN {o.num}</div>
              <div style={{ fontFamily: DISPLAY_FONT, fontSize: 23, fontWeight: 700, color: PALETTE.cream, marginTop: 4 }}>{o.name}</div>
              <div style={{ fontFamily: BODY_FONT, fontSize: 16, color: "rgba(250,246,240,0.85)", marginTop: 6 }}>{o.cue}</div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// PROCEDURAL MOTION SCENE B: Live Animated Single-Order Architectural Blueprint
// -----------------------------------------------------------------------------
const OrderBlueprintScene: React.FC<{
  order: "dorico" | "jonico" | "corintio";
}> = ({ order }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const step1 = spring({ frame: Math.max(0, frame - 6), fps, config: { damping: 15, stiffness: 150 } });
  const step2 = spring({ frame: Math.max(0, frame - Math.round(1.1 * fps)), fps, config: { damping: 15, stiffness: 150 } });
  const step3 = spring({ frame: Math.max(0, frame - Math.round(2.1 * fps)), fps, config: { damping: 15, stiffness: 150 } });

  const cfg = {
    dorico: {
      accent: PALETTE.gold,
      title: "Anatomía del Orden Dórico",
      temple: "Partenón de Atenas · Dedicado a Atenea",
      capLabel: "CAPITEL GEOMÉTRICO: Equino redondeado + Ábaco cuadrado",
      fusteLabel: "FUSTE ROBUSTO: Acanalado, transmite fuerza y solidez",
      basaLabel: "¡SIN BASA!: Apoya directamente sobre el estilóbato escalonado",
    },
    jonico: {
      accent: PALETTE.teal,
      title: "Anatomía del Orden Jónico",
      temple: "Templo de Artemisa en Éfeso · Una de las 7 Maravillas",
      capLabel: "CAPITEL CON VOLUTAS: Dos espirales elegantes en cada lado",
      fusteLabel: "FUSTE ESBELTO: Más alto, fino y ligero que el orden dórico",
      basaLabel: "CON BASA MOLDURADA: Separa y estiliza el arranque del suelo",
    },
    corintio: {
      accent: PALETTE.cobalt,
      title: "Anatomía del Orden Corintio",
      temple: "Templo de Zeus Olímpico · +600 años de construcción",
      capLabel: "CAPITEL VEGETAL: Coronas de hojas de acanto talladas en mármol",
      fusteLabel: "FUSTE MONUMENTAL: Altísimo y elegante, adoptado por Roma",
      basaLabel: "BASA ELABORADA: Pedestal moldurado de gran riqueza visual",
    },
  }[order];

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 32% 45%, #182738 0%, #0D131F 62%, #07090F 100%)",
        padding: "106px 60px 136px",
        display: "grid",
        gridTemplateColumns: "0.78fr 1.22fr",
        gap: 34,
        alignItems: "center",
      }}
    >
      {/* Left Animated Column SVG */}
      <div style={{ backgroundColor: "rgba(10, 15, 24, 0.92)", borderRadius: 24, border: `2px solid ${cfg.accent}`, padding: 24, display: "flex", justifyContent: "center" }}>
        <svg viewBox="0 0 320 420" width={360} height={460}>
          {/* Steps */}
          <rect x={30} y={370} width={260} height={22} fill="#8C8272" rx={3} />
          <rect x={14} y={392} width={292} height={20} fill="#6F6658" rx={3} />

          {/* Basa */}
          {order !== "dorico" && (
            <g opacity={step3}>
              <rect x={92} y={348} width={136} height={22} fill={cfg.accent} stroke="#1B120C" strokeWidth={2.5} rx={4} />
              <rect x={106} y={332} width={108} height={16} fill="#EFE6D6" stroke="#1B120C" strokeWidth={2} rx={3} />
            </g>
          )}
          {order === "dorico" && (
            <g opacity={step3}>
              <line x1={48} y1={368} x2={272} y2={368} stroke={PALETTE.coral} strokeWidth={4} strokeDasharray="8 6" />
              <rect x={102} y={376} width={116} height={28} rx={6} fill="rgba(20, 12, 10, 0.92)" stroke={PALETTE.coral} strokeWidth={2} />
              <text x={160} y={395} textAnchor="middle" fill={PALETTE.coral} fontFamily={BODY_FONT} fontSize={15} fontWeight={900}>
                SIN BASA
              </text>
            </g>
          )}

          {/* Shaft */}
          <g opacity={step2}>
            <rect
              x={order === "dorico" ? 112 : 124}
              y={112}
              width={order === "dorico" ? 96 : 72}
              height={order === "dorico" ? 258 : 220}
              fill="#EFE6D6"
              stroke="#2C221C"
              strokeWidth={2.5}
            />
            {[0.25, 0.5, 0.75].map((r, i) => {
              const x = (order === "dorico" ? 112 : 124) + (order === "dorico" ? 96 : 72) * r;
              return <line key={i} x1={x} y1={116} x2={x} y2={order === "dorico" ? 366 : 330} stroke="#9E907C" strokeWidth={2} />;
            })}
          </g>

          {/* Capital */}
          <g opacity={step1} style={{ transform: `translateY(${(1 - step1) * -28}px)` }}>
            {order === "dorico" && (
              <>
                <rect x={86} y={62} width={148} height={22} fill={cfg.accent} stroke="#1B120C" strokeWidth={2.5} />
                <polygon points="94,84 226,84 208,112 112,112" fill="#DFD1BA" stroke="#1B120C" strokeWidth={2.5} />
              </>
            )}
            {order === "jonico" && (
              <>
                <rect x={96} y={62} width={128} height={18} fill="#DFD1BA" stroke="#1B120C" strokeWidth={2.5} />
                <circle cx={96} cy={95} r={24} fill={cfg.accent} stroke="#1B120C" strokeWidth={3} />
                <circle cx={96} cy={95} r={10} fill="none" stroke="#FFFFFF" strokeWidth={3} />
                <circle cx={224} cy={95} r={24} fill={cfg.accent} stroke="#1B120C" strokeWidth={3} />
                <circle cx={224} cy={95} r={10} fill="none" stroke="#FFFFFF" strokeWidth={3} />
                <rect x={114} y={80} width={92} height={32} fill="#EFE6D6" stroke="#1B120C" strokeWidth={2} />
              </>
            )}
            {order === "corintio" && (
              <>
                <rect x={88} y={48} width={144} height={18} fill="#DFD1BA" stroke="#1B120C" strokeWidth={2.5} />
                <polygon points="98,66 222,66 200,112 120,112" fill={cfg.accent} stroke="#1B120C" strokeWidth={2.5} />
                <path d="M122,112 Q136,74 150,112 Q160,66 170,112 Q184,74 198,112" fill="none" stroke={PALETTE.gold} strokeWidth={4} />
              </>
            )}
          </g>
        </svg>
      </div>

      {/* Right Callouts */}
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div>
          <div style={{ fontFamily: BODY_FONT, fontSize: 16, fontWeight: 900, color: cfg.accent, letterSpacing: "0.16em" }}>
            {cfg.temple}
          </div>
          <div style={{ fontFamily: DISPLAY_FONT, fontSize: 44, fontWeight: 700, color: PALETTE.cream, marginTop: 4 }}>
            {cfg.title}
          </div>
        </div>

        {[
          { badge: "PISTA 1 · CAPITEL", txt: cfg.capLabel, pop: step1 },
          { badge: "PISTA 2 · FUSTE", txt: cfg.fusteLabel, pop: step2 },
          { badge: "PISTA 3 · BASE", txt: cfg.basaLabel, pop: step3 },
        ].map((item) => (
          <div
            key={item.badge}
            style={{
              padding: "20px 26px",
              borderRadius: 18,
              backgroundColor: "rgba(255,248,236,0.07)",
              borderLeft: `6px solid ${cfg.accent}`,
              opacity: item.pop,
              transform: `translateX(${(1 - item.pop) * 32}px)`,
            }}
          >
            <div style={{ fontFamily: BODY_FONT, fontSize: 14, fontWeight: 900, color: cfg.accent, letterSpacing: "0.14em" }}>
              {item.badge}
            </div>
            <div style={{ fontFamily: BODY_FONT, fontSize: 23, fontWeight: 700, color: PALETTE.cream, marginTop: 4 }}>
              {item.txt}
            </div>
          </div>
        ))}
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// PROCEDURAL MOTION SCENE C: 3-Order Rapid Diagnostic Matrix
// -----------------------------------------------------------------------------
const ThreeOrdersDiagnosticScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cols = [
    { name: "1. DÓRICO", temple: "Partenón (Atenas)", base: "SIN BASA", capitel: "Equino + ábaco geométrico", accent: PALETTE.gold, delay: 0.2 },
    { name: "2. JÓNICO", temple: "Artemisa (Éfeso)", base: "Basa moldurada", capitel: "Dos volutas en espiral", accent: PALETTE.teal, delay: 0.9 },
    { name: "3. CORINTIO", temple: "Zeus Olímpico (Atenas)", base: "Basa moldurada alta", capitel: "Hojas de acanto talladas", accent: PALETTE.cobalt, delay: 1.6 },
  ];

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 42%, #152538 0%, #0B111C 62%, #06090F 100%)",
        padding: "108px 60px 136px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 22,
      }}
    >
      <div>
        <div style={{ fontFamily: BODY_FONT, fontSize: 17, fontWeight: 900, color: PALETTE.gold, letterSpacing: "0.18em" }}>
          MÉTODO EN 3 SEGUNDOS · TU «OJO DE ARQUITECTO»
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 48, fontWeight: 700, color: PALETTE.cream, marginTop: 4 }}>
          Compara los Tres Órdenes de un Vistazo
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 22 }}>
        {cols.map((c) => {
          const pop = spring({ frame: Math.max(0, frame - Math.round(c.delay * fps)), fps, config: { damping: 14, stiffness: 150 } });
          return (
            <div
              key={c.name}
              style={{
                padding: "26px 26px",
                borderRadius: 22,
                backgroundColor: "rgba(12, 17, 28, 0.94)",
                borderTop: `6px solid ${c.accent}`,
                display: "flex",
                flexDirection: "column",
                gap: 14,
                opacity: pop,
                transform: `translateY(${(1 - pop) * 26}px)`,
              }}
            >
              <div style={{ fontFamily: DISPLAY_FONT, fontSize: 32, fontWeight: 700, color: c.accent }}>{c.name}</div>
              <div style={{ fontFamily: BODY_FONT, fontSize: 19, fontWeight: 700, color: PALETTE.cream }}>{c.temple}</div>
              <div style={{ padding: "12px 16px", borderRadius: 12, backgroundColor: "rgba(255,255,255,0.07)", fontFamily: BODY_FONT, fontSize: 20, color: PALETTE.cream }}>
                <strong style={{ color: c.accent }}>Base:</strong> {c.base}
              </div>
              <div style={{ padding: "12px 16px", borderRadius: 12, backgroundColor: "rgba(255,255,255,0.07)", fontFamily: BODY_FONT, fontSize: 20, color: PALETTE.cream }}>
                <strong style={{ color: c.accent }}>Capitel:</strong> {c.capitel}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// MASTER COMPOSITION: BLOQUE 03 · ANTIGUA GRECIA (DYNAMIC, NO PAUSES)
// -----------------------------------------------------------------------------
export const Bloque03Grecia: React.FC<BloqueVideoProps> = ({
  actDurationsSec = DEFAULT_ACT_DURATIONS_B3,
  voiceFiles,
}) => {
  const { fps } = useVideoConfig();
  const { acts } = buildActTimings(actDurationsSec, fps);
  const chapters = buildChapters(acts, B3_CHAPTER_LABELS);
  const captions = buildSyncedCaptions(acts, B3_ACT_CAPTIONS);
  const audioClips = buildAudioClips(acts, voiceFiles);

  const a1 = splitActBeats(acts[0], [0.24, 0.28, 0.24, 0.24]);
  const a2 = splitActBeats(acts[1], [0.28, 0.42, 0.30]);
  const a3 = splitActBeats(acts[2], [0.28, 0.42, 0.30]);
  const a4 = splitActBeats(acts[3], [0.26, 0.40, 0.34]);
  const a5 = splitActBeats(acts[4], [0.34, 0.34, 0.32]);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.darkBg }}>
      <Track name="Audio">
        <AudioBed04 musicSrc="audio/bed_03_5min.mp3" voiceClips={audioClips} />
      </Track>

      <Track name="Escenas">
        {/* ACTO 1: Ilusión óptica, mapa del Egeo y sistema adintelado */}
        <Sequence from={a1[0].fromFrame} durationInFrames={a1[0].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec05_grecia_ordenes.jpg"
            rig="detailCenterRight"
            kicker="BLOQUE 03 · ANTIGUA GRECIA (SIGLO V a. C.)"
            headline="¿Líneas Totalmente Rectas? Ilusión Óptica"
            statBig="3 ÓRDENES"
            statLabel="BELLEZA Y PROPORCIÓN"
            showClio
            clioQuote="¡Aprende a reconocer cualquier columna griega en segundos!"
          />
        </Sequence>
        <Sequence from={a1[1].fromFrame} durationInFrames={a1[1].durationFrames}>
          <GreeceOpticalScene />
        </Sequence>
        <Sequence from={a1[2].fromFrame} durationInFrames={a1[2].durationFrames}>
          <AntiquityMapFlyover
            kicker="LAS POLIS DEL MAR EGEO"
            title="Atenas y Éfeso: Cuna de la Arquitectura Clásica"
            focusIds={["atenas", "efeso"]}
            routePair={["atenas", "efeso"]}
            subtitle="Desde la Atenas democrática hasta Asia Menor, Grecia buscó armonía a medida humana."
          />
        </Sequence>
        <Sequence from={a1[3].fromFrame} durationInFrames={a1[3].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec05_grecia_ordenes.jpg"
            rig="panLeftToRight"
            kicker="SISTEMA ADINTELADO"
            headline="Dórico · Jónico · Corintio"
            hotspots={[
              { xPct: 14, yPct: 24, label: "1. Dórico", delaySec: 0.3, color: PALETTE.gold },
              { xPct: 28, yPct: 24, label: "2. Jónico", delaySec: 1.0, color: PALETTE.teal },
              { xPct: 42, yPct: 24, label: "3. Corintio", delaySec: 1.7, color: PALETTE.cobalt },
            ]}
          />
        </Sequence>

        {/* ACTO 2: Orden Dórico */}
        <Sequence from={a2[0].fromFrame} durationInFrames={a2[0].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec05_grecia_ordenes.jpg"
            rig="detailTopLeft"
            kicker="MONUMENTO 05 · ACRÓPOLIS DE ATENAS"
            headline="El Partenón · Orden Dórico"
            detail="Dedicado a Atenea: sobrio, robusto y cívico."
            hotspots={[{ xPct: 14, yPct: 80, label: "¡Sin basa! Apoyo directo", delaySec: 0.5, color: PALETTE.gold }]}
          />
        </Sequence>
        <Sequence from={a2[1].fromFrame} durationInFrames={a2[1].durationFrames}>
          <OrderBlueprintScene order="dorico" />
        </Sequence>
        <Sequence from={a2[2].fromFrame} durationInFrames={a2[2].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec05_grecia_ordenes.jpg"
            rig="tilt3DRight"
            kicker="FRISO CLÁSICO"
            headline="Triglifos, Metopas y Serenidad"
            detail="El orgullo ciudadano de la polis reflejado en mármol equilibrado."
            badgeColor={PALETTE.gold}
          />
        </Sequence>

        {/* ACTO 3: Orden Jónico */}
        <Sequence from={a3[0].fromFrame} durationInFrames={a3[0].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec05_grecia_ordenes.jpg"
            rig="zoomIn"
            kicker="MONUMENTO 06 · ÉFESO (ASIA MENOR)"
            headline="Templo de Artemisa · Orden Jónico"
            statBig="7 MARAVILLAS"
            statLabel="MUNDO ANTIGUO"
            hotspots={[{ xPct: 28, yPct: 18, label: "Dos volutas en espiral", delaySec: 0.5, color: PALETTE.teal }]}
          />
        </Sequence>
        <Sequence from={a3[1].fromFrame} durationInFrames={a3[1].durationFrames}>
          <OrderBlueprintScene order="jonico" />
        </Sequence>
        <Sequence from={a3[2].fromFrame} durationInFrames={a3[2].durationFrames}>
          <SplitShowcaseStage
            src="art04/sec05_grecia_ordenes.jpg"
            rig="panRightToLeft"
            flip
            kicker="LIGEREZA Y ELEGANCIA"
            title="Las Claves del Orden Jónico"
            bullets={[
              { badge: "COLUMNA MÁS FINA", text: "Proporciones más altas y estilizadas que el dórico.", accent: PALETTE.teal },
              { badge: "BASA MOLDURADA", text: "Aporta un apoyo elegante entre el fuste y los escalones.", accent: PALETTE.gold },
              { badge: "VOLUTAS INCONFUNDIBLES", text: "Dos espirales que evocan pergaminos o conchas marinas.", accent: PALETTE.cobalt },
            ]}
          />
        </Sequence>

        {/* ACTO 4: Orden Corintio */}
        <Sequence from={a4[0].fromFrame} durationInFrames={a4[0].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec05_grecia_ordenes.jpg"
            rig="tilt3DLeft"
            kicker="MONUMENTO 07 · ATENAS"
            headline="Templo de Zeus Olímpico · Corintio"
            statBig="+600 AÑOS"
            statLabel="DE CONSTRUCCIÓN"
            hotspots={[{ xPct: 42, yPct: 18, label: "Hojas de acanto talladas", delaySec: 0.5, color: PALETTE.cobalt }]}
          />
        </Sequence>
        <Sequence from={a4[1].fromFrame} durationInFrames={a4[1].durationFrames}>
          <OrderBlueprintScene order="corintio" />
        </Sequence>
        <Sequence from={a4[2].fromFrame} durationInFrames={a4[2].durationFrames}>
          <ThreeOrdersDiagnosticScene />
        </Sequence>

        {/* ACTO 5: Legado en Europa hoy + Taller de los 3 Órdenes */}
        <Sequence from={a5[0].fromFrame} durationInFrames={a5[0].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec08_guardianes_patrimonio.jpg"
            rig="panLeftToRight"
            kicker="RAÍCES CLÁSICAS DE EUROPA"
            headline="Columnas Griegas en tu Propia Ciudad"
            detail="Roma, el Renacimiento y el Neoclasicismo mantuvieron vivos los tres órdenes en museos y parlamentos."
            badgeColor={PALETTE.cobalt}
          />
        </Sequence>
        <Sequence from={a5[1].fromFrame} durationInFrames={a5[1].durationFrames}>
          <SummaryChecklistStage
            kicker="TU OJO DE ARQUITECTO · BLOQUE 03"
            title="Regla de Oro para Distinguirlos en 5 Segundos"
            items={[
              { icon: "🏛️", heading: "¿Sin basa y sobrio?", body: "Orden Dórico (como el Partenón de Atenas).", accent: PALETTE.gold },
              { icon: "🌀", heading: "¿Dos espirales?", body: "Orden Jónico con volutas (como Artemisa en Éfeso).", accent: PALETTE.teal },
              { icon: "🌿", heading: "¿Hojas de acanto?", body: "Orden Corintio (como el Templo de Zeus Olímpico).", accent: PALETTE.cobalt },
            ]}
            footerNote="👉 Abre el Taller de los 3 Órdenes en el Cuaderno EVA y supera la prueba relámpago."
          />
        </Sequence>
        <Sequence from={a5[2].fromFrame} durationInFrames={a5[2].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec06_roma_ingenieria.jpg"
            rig="zoomIn"
            kicker="PRÓXIMO BLOQUE · INGENIERÍA ROMANA"
            headline="Bloque 04: Arcos, Bóvedas e Hispania"
            detail="¿En qué edificio actual ves columnas griegas? ¡Tráelo a clase y salta a Roma!"
            badgeColor={PALETTE.brand}
            showClio
            clioQuote="¡En el último bloque descubrimos cómo Roma conquistó la curva!"
          />
        </Sequence>
      </Track>

      <TopFlippedBar bloqueLabel="BLOQUE 03 · 04MTIC" titulo="Antigua Grecia · 3 Órdenes" chapters={chapters} />
      <DuaCaptionsBar lines={captions} />
    </AbsoluteFill>
  );
};
