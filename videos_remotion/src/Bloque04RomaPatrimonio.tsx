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

const DEFAULT_ACT_DURATIONS_B4 = [52, 57, 53, 57, 61];

const B4_CHAPTER_LABELS = [
  "1. Ingeniería",
  "2. Coliseo",
  "3. Bóvedas",
  "4. Segovia",
  "5. Guardianes",
];

const B4_ACT_CAPTIONS: { text: string; highlight?: string }[][] = [
  [
    { text: "¿Cómo desalojar un estadio de cincuenta mil espectadores en quince minutos hace dos mil años?", highlight: "cincuenta mil espectadores" },
    { text: "Con pura ingeniería romana. Soy Clío y en este último bloque llegamos a Roma y a Hispania romana.", highlight: "Roma y a Hispania" },
    { text: "Los romanos sumaron a la belleza griega un espíritu práctico: ciudades cómodas, conectadas y resistentes.", highlight: "espíritu práctico" },
    { text: "Mientras Grecia perfeccionó la línea recta, Roma revolucionó la arquitectura con arcos, bóvedas y hormigón.", highlight: "arcos, bóvedas y hormigón" },
  ],
  [
    { text: "Nuestro primer monumento romano es el Coliseo, inaugurado en el año ochenta después de Cristo.", highlight: "Coliseo" },
    { text: "Un gigantesco anfiteatro ovalado destinado al ocio ciudadano, con ochenta accesos numerados.", highlight: "ochenta accesos" },
    { text: "En sus fachadas y diagrama de fuerzas destaca el arco de medio punto formado por dovelas en cuña.", highlight: "arco de medio punto" },
    { text: "Cerrado arriba por la piedra clave, desvía el peso hacia los pilares laterales en lugar de partir el centro.", highlight: "piedra clave" },
    { text: "Superponiendo pisos de arcadas, los romanos levantaron fachadas enormes, abiertas y muy resistentes.", highlight: "pisos de arcadas" },
  ],
  [
    { text: "¿Qué ocurre si prolongas un arco de medio punto a lo largo de un pasillo? Nace la bóveda de cañón.", highlight: "bóveda de cañón" },
    { text: "¿Y si cruzas perpendicularmente dos bóvedas de cañón? Surge la bóveda de arista.", highlight: "bóveda de arista" },
    { text: "La Basílica de Majencio y Constantino (312 d. C.) era un colosal edificio civil para juicios y comercio.", highlight: "Basílica de Majencio" },
    { text: "Sus techos abovedados llevaban profundos casetones geométricos para aligerar toneladas de peso.", highlight: "casetones geométricos" },
    { text: "Siglos después, estas técnicas inspirarían iglesias, catedrales y grandes edificios públicos de Europa.", highlight: "iglesias, catedrales" },
  ],
  [
    { text: "Esa ingeniería transformó la península ibérica durante la romanización de Hispania con obras públicas útiles.", highlight: "Hispania" },
    { text: "Nuestra décima obra es el Acueducto de Segovia, joya de la ingeniería hidráulica romana.", highlight: "Acueducto de Segovia" },
    { text: "¿Cómo llevar agua limpia quince kilómetros sin bombas eléctricas? Con una pendiente exacta por gravedad.", highlight: "por gravedad" },
    { text: "El agua avanzaba por el canal superior llamado specus sobre dos pisos de arcos de medio punto.", highlight: "specus" },
    { text: "Más de veinte mil sillares de granito encajados a hueso, sin cemento, siguen en pie tras casi dos mil años.", highlight: "veinte mil sillares" },
  ],
  [
    { text: "Hemos recorrido diez monumentos extraordinarios, desde un dolmen neolítico hasta el Acueducto de Segovia.", highlight: "diez monumentos" },
    { text: "Si desaparecieran, no perderíamos piedras viejas: perderíamos la memoria colectiva de la humanidad.", highlight: "memoria colectiva" },
    { text: "El patrimonio es frágil ante el tiempo, la contaminación, conflictos, abandono o malas intervenciones.", highlight: "contaminación" },
    { text: "Todos somos guardianes del patrimonio: respeta las normas, no dañes ni ensucies y comparte lo que sabes.", highlight: "guardianes del patrimonio" },
    { text: "Te espera la línea de tiempo en Genially y el reto Wayground en clase. ¡Conservar es regalar historia!", highlight: "Genially" },
  ],
];

// -----------------------------------------------------------------------------
// PROCEDURAL MOTION SCENE A: Lintel vs Semicircular Arch Physics
// -----------------------------------------------------------------------------
const ArchPhysicsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const keystoneY = interpolate(frame, [Math.round(0.6 * fps), Math.round(2.4 * fps)], [-95, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const arrowsOp = interpolate(frame, [Math.round(2.5 * fps), Math.round(3.5 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 42%, #2E1610 0%, #11131C 62%, #07090F 100%)",
        padding: "106px 58px 136px",
        display: "grid",
        gridTemplateColumns: "0.9fr 1.1fr",
        gap: 32,
        alignItems: "center",
      }}
    >
      <div style={{ padding: "26px 28px", borderRadius: 22, backgroundColor: "rgba(14, 17, 26, 0.92)", borderTop: `5px solid ${PALETTE.cobalt}` }}>
        <div style={{ fontFamily: BODY_FONT, fontSize: 15, fontWeight: 900, color: PALETTE.cobalt, letterSpacing: "0.14em" }}>
          LÍNEA RECTA · LÍMITE DEL DINTEL
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 32, fontWeight: 700, color: PALETTE.cream, marginTop: 4 }}>
          El Peso Concentra Tensión al Centro
        </div>
        <svg viewBox="0 0 640 310" style={{ width: "100%", marginTop: 12 }}>
          <rect x={90} y={115} width={52} height={140} fill="#6E7B8C" />
          <rect x={498} y={115} width={52} height={140} fill="#6E7B8C" />
          <rect x={70} y={76} width={500} height={42} fill="#8D99A8" stroke={PALETTE.cobalt} strokeWidth={3} />
          <path d="M320,76 L312,96 L326,108 L318,118" stroke={PALETTE.coral} strokeWidth={5} fill="none" />
          <line x1={320} y1={20} x2={320} y2={66} stroke={PALETTE.coral} strokeWidth={6} />
          <polygon points="306,60 320,80 334,60" fill={PALETTE.coral} />
          <text x={320} y={294} textAnchor="middle" fill={PALETTE.coral} fontFamily={BODY_FONT} fontSize={19} fontWeight={900}>
            SI EL HUECO ES MUY ANCHO, LA VIGA SE FRACTURA
          </text>
        </svg>
      </div>

      <div style={{ padding: "26px 28px", borderRadius: 22, backgroundColor: "rgba(16, 18, 28, 0.94)", borderTop: `5px solid ${PALETTE.gold}` }}>
        <div style={{ fontFamily: BODY_FONT, fontSize: 15, fontWeight: 900, color: PALETTE.gold, letterSpacing: "0.14em" }}>
          REVOLUCIÓN ROMANA · ARCO DE MEDIO PUNTO
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 32, fontWeight: 700, color: PALETTE.cream, marginTop: 4 }}>
          Dovelas + Piedra Clave Desvían el Empuje
        </div>
        <svg viewBox="0 0 760 360" style={{ width: "100%", marginTop: 10 }}>
          <rect x={115} y={180} width={96} height={124} fill="#7B6A58" stroke={PALETTE.amber} strokeWidth={3} />
          <rect x={549} y={180} width={96} height={124} fill="#7B6A58" stroke={PALETTE.amber} strokeWidth={3} />
          <path d="M 163 180 A 217 150 0 0 1 597 180" fill="none" stroke="#C7A67B" strokeWidth={54} strokeDasharray="68 8" />
          <g style={{ transform: `translateY(${keystoneY}px)` }}>
            <polygon points="352,14 408,14 398,74 362,74" fill={PALETTE.brand} stroke={PALETTE.gold} strokeWidth={3} />
            <text x={380} y={108} textAnchor="middle" fill={PALETTE.gold} fontFamily={BODY_FONT} fontSize={20} fontWeight={900}>
              PIEDRA CLAVE
            </text>
          </g>
          <g opacity={arrowsOp}>
            <path d="M 330 48 Q 200 72 162 215" fill="none" stroke={PALETTE.teal} strokeWidth={5.5} strokeDasharray="10 6" />
            <polygon points="150,208 162,235 176,208" fill={PALETTE.teal} />
            <path d="M 430 48 Q 560 72 598 215" fill="none" stroke={PALETTE.teal} strokeWidth={5.5} strokeDasharray="10 6" />
            <polygon points="584,208 598,235 610,208" fill={PALETTE.teal} />
            <text x={380} y={344} textAnchor="middle" fill={PALETTE.teal} fontFamily={BODY_FONT} fontSize={20} fontWeight={900}>
              PESO REPARTIDO HACIA LOS PILARES LATERALES
            </text>
          </g>
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// PROCEDURAL MOTION SCENE B: Vault Geometry (Arco -> Cañón -> Arista)
// -----------------------------------------------------------------------------
const VaultGeometryScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cards = [
    { step: "1. ARCO DE MEDIO PUNTO", title: "Semicírculo de dovelas", desc: "Permite grandes vanos y fachadas de varios pisos como el Coliseo.", color: PALETTE.gold, delay: 0.2 },
    { step: "2. BÓVEDA DE CAÑÓN", title: "Arco prolongado", desc: "Cubre pasillos y grandes naves laterales con techo semicilíndrico continuo.", color: PALETTE.teal, delay: 0.9 },
    { step: "3. BÓVEDA DE ARISTA", title: "2 cañones cruzados", desc: "Concentra cargas en cuatro puntos y abre salas colosales como en Majencio.", color: PALETTE.amber, delay: 1.6 },
  ];

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 42% 45%, #261612 0%, #0E121B 62%, #06090F 100%)",
        padding: "108px 60px 136px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 22,
      }}
    >
      <div>
        <div style={{ fontFamily: BODY_FONT, fontSize: 17, fontWeight: 900, color: PALETTE.amber, letterSpacing: "0.18em" }}>
          HORMIGÓN ROMANO Y CUBIERTAS MONUMENTALES
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 48, fontWeight: 700, color: PALETTE.cream, marginTop: 4 }}>
          Del Arco a las Grandes Bóvedas de Majencio
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 22 }}>
        {cards.map((c) => {
          const pop = spring({ frame: Math.max(0, frame - Math.round(c.delay * fps)), fps, config: { damping: 14, stiffness: 150 } });
          return (
            <div
              key={c.step}
              style={{
                padding: "28px 26px",
                borderRadius: 22,
                backgroundColor: "rgba(15, 19, 28, 0.94)",
                borderTop: `6px solid ${c.color}`,
                display: "flex",
                flexDirection: "column",
                gap: 10,
                opacity: pop,
                transform: `translateY(${(1 - pop) * 26}px)`,
              }}
            >
              <div style={{ fontFamily: BODY_FONT, fontSize: 14, fontWeight: 900, color: c.color, letterSpacing: "0.14em" }}>{c.step}</div>
              <div style={{ fontFamily: DISPLAY_FONT, fontSize: 30, fontWeight: 700, color: PALETTE.cream }}>{c.title}</div>
              <div style={{ fontFamily: BODY_FONT, fontSize: 21, lineHeight: 1.46, color: PALETTE.cream }}>{c.desc}</div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          padding: "16px 24px",
          borderRadius: 14,
          backgroundColor: "rgba(45, 212, 191, 0.14)",
          border: `1.5px solid ${PALETTE.teal}`,
          fontFamily: BODY_FONT,
          fontSize: 21,
          fontWeight: 700,
          color: PALETTE.teal,
        }}
      >
        💡 Truco de ingeniería: los casetones octogonales rehundidos aligeraban toneladas de peso en el techo.
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// PROCEDURAL MOTION SCENE C: Segovia Hydraulic Gravity Animation (SVG Specus)
// -----------------------------------------------------------------------------
const SegoviaHydraulicScene: React.FC = () => {
  const frame = useCurrentFrame();
  const dashOffset = -(frame * 3.2);

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 42%, #182734 0%, #0D141D 62%, #070A10 100%)",
        padding: "106px 60px 136px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 20,
      }}
    >
      <div>
        <div style={{ fontFamily: BODY_FONT, fontSize: 17, fontWeight: 900, color: PALETTE.cobalt, letterSpacing: "0.18em" }}>
          INGENIERÍA HIDRÁULICA · 15 KM SIN BOMBAS ELÉCTRICAS
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 46, fontWeight: 700, color: PALETTE.cream, marginTop: 4 }}>
          Acueducto de Segovia: Pendiente Exacta por Gravedad
        </div>
      </div>

      <div style={{ backgroundColor: "rgba(10, 16, 26, 0.92)", borderRadius: 24, border: "2px solid rgba(92,168,255,0.45)", padding: 26 }}>
        <svg viewBox="0 0 1600 420" style={{ width: "100%", height: "auto" }}>
          {/* Valley */}
          <path d="M0,360 Q800,425 1600,360 L1600,420 L0,420 Z" fill="#5C4936" />

          {/* Two tiers of granite arches */}
          {[160, 390, 620, 850, 1080, 1310].map((x) => (
            <g key={x}>
              <rect x={x} y={245} width={40} height={135} fill="#BFB5A3" stroke="#362E25" strokeWidth={2} />
              <path d={`M${x + 40},285 A95,62 0 0,1 ${x + 230},285`} fill="none" stroke="#BFB5A3" strokeWidth={28} />
              <rect x={x + 8} y={142} width={24} height={106} fill="#CFC5B4" stroke="#362E25" strokeWidth={2} />
              <path d={`M${x + 32},182 A99,52 0 0,1 ${x + 230},182`} fill="none" stroke="#CFC5B4" strokeWidth={22} />
            </g>
          ))}

          {/* Top channel (Specus) gently sloping left -> right */}
          <line x1={60} y1={108} x2={1540} y2={146} stroke="#E4DAC8" strokeWidth={34} strokeLinecap="round" />
          <line
            x1={66}
            y1={104}
            x2={1534}
            y2={142}
            stroke="#3DC4F2"
            strokeWidth={16}
            strokeDasharray="34 18"
            strokeDashoffset={dashOffset}
            strokeLinecap="round"
          />

          <text x={90} y={66} fill={PALETTE.cream} fontFamily={BODY_FONT} fontSize={23} fontWeight={900}>
            MANANTIAL EN LA SIERRA
          </text>
          <text x={800} y={76} textAnchor="middle" fill="#3DC4F2" fontFamily={BODY_FONT} fontSize={24} fontWeight={900}>
            CANAL SUPERIOR (SPECUS) · PENDIENTE ~1 % POR GRAVEDAD
          </text>
          <text x={1510} y={96} textAnchor="end" fill={PALETTE.gold} fontFamily={BODY_FONT} fontSize={23} fontWeight={900}>
            CIUDAD DE SEGOVIA →
          </text>
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// MASTER COMPOSITION: BLOQUE 04 · ROMA, HISPANIA Y PATRIMONIO (DYNAMIC, NO PAUSES)
// -----------------------------------------------------------------------------
export const Bloque04RomaPatrimonio: React.FC<BloqueVideoProps> = ({
  actDurationsSec = DEFAULT_ACT_DURATIONS_B4,
  voiceFiles,
}) => {
  const { fps } = useVideoConfig();
  const { acts } = buildActTimings(actDurationsSec, fps);
  const chapters = buildChapters(acts, B4_CHAPTER_LABELS);
  const captions = buildSyncedCaptions(acts, B4_ACT_CAPTIONS);
  const audioClips = buildAudioClips(acts, voiceFiles);

  const a1 = splitActBeats(acts[0], [0.34, 0.32, 0.34]);
  const a2 = splitActBeats(acts[1], [0.28, 0.42, 0.30]);
  const a3 = splitActBeats(acts[2], [0.38, 0.32, 0.30]);
  const a4 = splitActBeats(acts[3], [0.24, 0.26, 0.28, 0.22]);
  const a5 = splitActBeats(acts[4], [0.30, 0.36, 0.34]);

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.darkBg }}>
      <Track name="Audio">
        <AudioBed04 musicSrc="audio/bed_04_5min.mp3" voiceClips={audioClips} />
      </Track>

      <Track name="Escenas">
        {/* ACTO 1: Coliseo gancho 50.000 personas + mapa + 3 inventos romanos */}
        <Sequence from={a1[0].fromFrame} durationInFrames={a1[0].durationFrames}>
          <DynamicWatercolorShot
            src="art04/vid04_coliseo_multitud.jpg"
            rig="zoomIn"
            kicker="BLOQUE 04 · ROMA, HISPANIA Y PATRIMONIO"
            headline="50.000 Personas Evacuadas en 15 Minutos"
            statBig="80 d. C."
            statLabel="INGENIERÍA CIVIL"
            showClio
            clioQuote="¡Descubre los 3 inventos que cambiaron la arquitectura para siempre!"
          />
        </Sequence>
        <Sequence from={a1[1].fromFrame} durationInFrames={a1[1].durationFrames}>
          <AntiquityMapFlyover
            kicker="IMPERIO ROMANO · ROMA E HISPANIA"
            title="Ciudades Conectadas de Italia a la Península Ibérica"
            focusIds={["roma", "segovia"]}
            routePair={["roma", "segovia"]}
            subtitle="Calzadas, puentes, anfiteatros, basílicas y acueductos al servicio de la vida diaria."
          />
        </Sequence>
        <Sequence from={a1[2].fromFrame} durationInFrames={a1[2].durationFrames}>
          <SplitShowcaseStage
            src="art04/sec06_roma_ingenieria.jpg"
            rig="panLeftToRight"
            kicker="LA REVOLUCIÓN DE LA CURVA"
            title="3 Grandes Inventos Romanos"
            bullets={[
              { badge: "01 · ARCO DE MEDIO PUNTO", text: "Abre grandes vanos desviando el peso hacia los pilares.", accent: PALETTE.gold },
              { badge: "02 · BÓVEDAS DE CAÑÓN Y ARISTA", text: "Cubren inmensos interiores sin llenarlos de columnas.", accent: PALETTE.teal },
              { badge: "03 · HORMIGÓN ROMANO", text: "Material moldeable y duradero para obras colosales.", accent: PALETTE.brand },
            ]}
          />
        </Sequence>

        {/* ACTO 2: Coliseo y física del arco de medio punto */}
        <Sequence from={a2[0].fromFrame} durationInFrames={a2[0].durationFrames}>
          <DynamicWatercolorShot
            src="art04/vid04_coliseo_multitud.jpg"
            rig="tilt3DLeft"
            kicker="MONUMENTO 08 · ANFITEATRO FLAVIO"
            headline="El Coliseo Romano"
            statBig="80 ACCESOS"
            statLabel="ARCOS NUMERADOS"
            hotspots={[
              { xPct: 26, yPct: 54, label: "3 pisos de arcos de medio punto", delaySec: 0.4, color: PALETTE.gold },
              { xPct: 56, yPct: 26, label: "Toldo velarium para el sol", delaySec: 1.5, color: PALETTE.teal },
            ]}
          />
        </Sequence>
        <Sequence from={a2[1].fromFrame} durationInFrames={a2[1].durationFrames}>
          <ArchPhysicsScene />
        </Sequence>
        <Sequence from={a2[2].fromFrame} durationInFrames={a2[2].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec06_roma_ingenieria.jpg"
            rig="detailTopLeft"
            kicker="DOVELAS Y PIEDRA CLAVE"
            headline="Fachadas Más Altas y Resistentes"
            detail="El semicírculo repartía la carga permitiendo superponer arcadas monumentales."
            badgeColor={PALETTE.gold}
          />
        </Sequence>

        {/* ACTO 3: Basílica de Majencio y bóvedas */}
        <Sequence from={a3[0].fromFrame} durationInFrames={a3[0].durationFrames}>
          <VaultGeometryScene />
        </Sequence>
        <Sequence from={a3[1].fromFrame} durationInFrames={a3[1].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec06_roma_ingenieria.jpg"
            rig="detailCenterRight"
            kicker="MONUMENTO 09 · FORO ROMANO (312 d. C.)"
            headline="Basílica de Majencio y Constantino"
            hotspots={[
              { xPct: 72, yPct: 34, label: "Casetones que aligeran peso", delaySec: 0.4, color: PALETTE.gold },
              { xPct: 68, yPct: 68, label: "Interior civil para juicios", delaySec: 1.5, color: PALETTE.teal },
            ]}
          />
        </Sequence>
        <Sequence from={a3[2].fromFrame} durationInFrames={a3[2].durationFrames}>
          <SplitShowcaseStage
            src="art04/sec06_roma_ingenieria.jpg"
            rig="zoomOut"
            flip
            kicker="HERENCIA EUROPEA"
            title="De la Basílica Romana a las Catedrales"
            bullets={[
              { badge: "EDIFICIO CIVIL", text: "No era una iglesia: acogía justicia, administración y comercio.", accent: PALETTE.amber },
              { badge: "CASETONES REHUNDIDOS", text: "Decoraban el techo mientras restaban toneladas de peso.", accent: PALETTE.teal },
              { badge: "INFLUENCIA DIRECTA", text: "Sus bóvedas inspiraron siglos de arquitectura europea.", accent: PALETTE.gold },
            ]}
          />
        </Sequence>

        {/* ACTO 4: Hispania romana y Acueducto de Segovia */}
        <Sequence from={a4[0].fromFrame} durationInFrames={a4[0].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec07_hispania_segovia.jpg"
            rig="panLeftToRight"
            kicker="MONUMENTO 10 · HISPANIA ROMANA"
            headline="Acueducto de Segovia"
            statBig="15 KM"
            statLabel="AGUA POR GRAVEDAD"
            badgeColor={PALETTE.cobalt}
          />
        </Sequence>
        <Sequence from={a4[1].fromFrame} durationInFrames={a4[1].durationFrames}>
          <SegoviaHydraulicScene />
        </Sequence>
        <Sequence from={a4[2].fromFrame} durationInFrames={a4[2].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec07_hispania_segovia.jpg"
            rig="detailTopLeft"
            kicker="SILLERÍA A HUESO · SIN CEMENTO"
            headline="+20.000 Bloques de Granito"
            hotspots={[
              { xPct: 26, yPct: 50, label: "Canal superior (specus)", delaySec: 0.4, color: PALETTE.cobalt },
              { xPct: 48, yPct: 72, label: "Doble piso de arcos a hueso", delaySec: 1.5, color: PALETTE.gold },
            ]}
          />
        </Sequence>
        <Sequence from={a4[3].fromFrame} durationInFrames={a4[3].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec07_hispania_segovia.jpg"
            rig="tilt3DRight"
            kicker="OBRAS PÚBLICAS PARA LA CIUDAD"
            headline="Casi 2.000 Años en Pie"
            detail="Fuentes, termas y bienestar diario: la romanización transformó la península ibérica."
            badgeColor={PALETTE.teal}
          />
        </Sequence>

        {/* ACTO 5: 10 Monumentos + Somos Guardianes del Patrimonio + Genially & Wayground */}
        <Sequence from={a5[0].fromFrame} durationInFrames={a5[0].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec01_portada_patrimonio.jpg"
            rig="panLeftToRight"
            kicker="NUESTRA MEMORIA COLECTIVA · 10 MONUMENTOS"
            headline="Del Dolmen Neolítico a Segovia"
            detail="Si desaparecieran, perderíamos testimonios irreemplazables de nuestra ciencia, creencias y arte."
            badgeColor={PALETTE.gold}
          />
        </Sequence>
        <Sequence from={a5[1].fromFrame} durationInFrames={a5[1].durationFrames}>
          <SummaryChecklistStage
            kicker="APARTADO 8 · SOMOS GUARDIANES DEL PATRIMONIO"
            title="Proteger el Patrimonio Está en Nuestras Manos"
            items={[
              { icon: "⚠️", heading: "5 Amenazas Reales", body: "Paso del tiempo, contaminación, conflictos, abandono e intervenciones inadecuadas.", accent: PALETTE.coral },
              { icon: "🛡️", heading: "Compromiso Activo", body: "Respetar normas, no rayar ni ensuciar los monumentos y divulgar su valor.", accent: PALETTE.teal },
              { icon: "⏳", heading: "Siguiente Misión", body: "Juega la Línea de Tiempo en Genially (~10 min) y prepárate para Wayground en clase.", accent: PALETTE.gold },
            ]}
            footerNote="🛡️ Conservar el patrimonio es regalar historia a las generaciones futuras."
          />
        </Sequence>
        <Sequence from={a5[2].fromFrame} durationInFrames={a5[2].durationFrames}>
          <DynamicWatercolorShot
            src="art04/sec08_guardianes_patrimonio.jpg"
            rig="zoomOut"
            kicker="¡MISIÓN CUMPLIDA EN LA VIDEOTECA!"
            headline="Ahora Toca Jugar en Genially y Debatir en Clase"
            detail="Firma tu Credencial de Guardián en el Cuaderno EVA y supera Crononautas del Patrimonio."
            badgeColor={PALETTE.brand}
            showClio
            clioQuote="¡Nos vemos en Genially y en el reto Wayground! ¡Gracias por viajar conmigo!"
          />
        </Sequence>
      </Track>

      <TopFlippedBar bloqueLabel="BLOQUE 04 · 04MTIC" titulo="Roma, Hispania y Patrimonio" chapters={chapters} />
      <DuaCaptionsBar lines={captions} />
    </AbsoluteFill>
  );
};
