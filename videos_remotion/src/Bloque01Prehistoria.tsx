import React from "react";
import { AbsoluteFill, Easing, interpolate, Sequence, Track, useCurrentFrame, useVideoConfig } from "remotion";
import {
  AudioBed04,
  BODY_FONT,
  DISPLAY_FONT,
  DuaCaptionsBar,
  EdpuzzlePauseOverlay,
  LoopedClipStage,
  PALETTE,
  SummaryChecklistStage,
  TopFlippedBar,
} from "./components/EduMotionKit";
import { CAPTIONS_B1, CHAPTERS_B1 } from "./data/captions01";

export type BloqueVideoProps = {
  readonly voiceSrc?: string;
};

// -----------------------------------------------------------------------------
// CUSTOM SVG MOTION GRAPHIC 1: Paleolítico (Nómada) -> Neolítico (Megalitismo)
// -----------------------------------------------------------------------------
const PaleoToNeoScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 30% 42%, #241914 0%, #10131C 62%, #07090E 100%)",
        padding: "118px 68px 148px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 28,
      }}
    >
      <div>
        <div style={{ fontFamily: BODY_FONT, fontSize: 18, fontWeight: 800, letterSpacing: "0.18em", color: PALETTE.teal }}>
          SABERES BÁSICOS · EL NACIMIENTO DEL ARTE PREHISTÓRICO
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 48, fontWeight: 700, color: PALETTE.cream, marginTop: 6 }}>
          De las Cuevas del Paleolítico al Megalitismo Neolítico
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 120px 1fr", gap: 18, alignItems: "center" }}>
        {/* Paleolítico Card */}
        <div
          style={{
            padding: "32px 34px",
            borderRadius: 22,
            backgroundColor: "rgba(18, 22, 32, 0.92)",
            borderTop: "5px solid #FF9E3D",
            boxShadow: "0 18px 44px rgba(0,0,0,0.55)",
            opacity: interpolate(frame, [0, 20], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
            translate: interpolate(frame, [0, 22], ["-32px 0px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          <div style={{ fontFamily: BODY_FONT, fontSize: 17, fontWeight: 800, color: PALETTE.amber, letterSpacing: "0.14em" }}>
            ETAPA 1 · PALEOLÍTICO (NÓMADAS)
          </div>
          <div style={{ fontFamily: DISPLAY_FONT, fontSize: 34, fontWeight: 700, color: PALETTE.cream, marginTop: 8 }}>
            Pintura Rupestre y Escultura
          </div>
          <ul style={{ fontFamily: BODY_FONT, fontSize: 22, lineHeight: 1.55, color: "rgba(255,248,236,0.9)", paddingLeft: 24, marginTop: 14 }}>
            <li>Caza y recolección: pequeños grupos nómadas.</li>
            <li>Bisontes, ciervos y manos en cuevas con pigmentos naturales.</li>
            <li>Pequeñas esculturas talladas en hueso, marfil y piedra.</li>
          </ul>
        </div>

        {/* Animated Transition Arrow */}
        <div
          style={{
            display: "flex",
            flexDirection: "column",
            alignItems: "center",
            gap: 8,
            opacity: interpolate(frame, [Math.round(18 * fps), Math.round(20 * fps)], [0.25, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
          }}
        >
          <svg width={96} height={64} viewBox="0 0 96 64">
            <line x1={10} y1={32} x2={72} y2={32} stroke={PALETTE.gold} strokeWidth={6} strokeDasharray="10 6" />
            <polygon points="68,18 90,32 68,46" fill={PALETTE.gold} />
          </svg>
          <span style={{ fontFamily: BODY_FONT, fontSize: 15, fontWeight: 800, color: PALETTE.gold, textAlign: "center" }}>
            ~10.000 a. C.
          </span>
        </div>

        {/* Neolítico Card */}
        <div
          style={{
            padding: "32px 34px",
            borderRadius: 22,
            backgroundColor: "rgba(16, 26, 30, 0.94)",
            borderTop: "5px solid #3CE0C8",
            boxShadow: "0 18px 44px rgba(0,0,0,0.55)",
            opacity: interpolate(frame, [Math.round(22 * fps), Math.round(23.2 * fps)], [0.22, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            }),
            scale: interpolate(frame, [Math.round(22 * fps), Math.round(23.2 * fps)], [0.95, 1], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          <div style={{ fontFamily: BODY_FONT, fontSize: 17, fontWeight: 800, color: PALETTE.teal, letterSpacing: "0.14em" }}>
            ETAPA 2 · NEOLÍTICO (SEDENTARIOS)
          </div>
          <div style={{ fontFamily: DISPLAY_FONT, fontSize: 34, fontWeight: 700, color: PALETTE.cream, marginTop: 8 }}>
            Aldeas y Megalitismo
          </div>
          <ul style={{ fontFamily: BODY_FONT, fontSize: 22, lineHeight: 1.55, color: "rgba(255,248,236,0.9)", paddingLeft: 24, marginTop: 14 }}>
            <li>Agricultura, ganadería y primeras comunidades estables.</li>
            <li>Organización colectiva del trabajo para mover toneladas de roca.</li>
            <li>Nacen los dólmenes: tumbas y marcadores del paisaje.</li>
          </ul>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// CUSTOM SVG MOTION GRAPHIC 2: Dolmen Anatomy & Adintelada Physics X-Ray
// -----------------------------------------------------------------------------
const DolmenAnatomyScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const slabDrop = interpolate(frame, [Math.round(4 * fps), Math.round(8 * fps)], [-80, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const vectorOp = interpolate(frame, [Math.round(12 * fps), Math.round(14 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 45%, #16242C 0%, #0C1219 64%, #06090F 100%)",
        padding: "115px 68px 145px",
        display: "grid",
        gridTemplateColumns: "1.15fr 0.85fr",
        gap: 36,
        alignItems: "center",
      }}
    >
      {/* Animated Architectural Blueprint SVG */}
      <div
        style={{
          backgroundColor: "rgba(10, 14, 22, 0.86)",
          borderRadius: 24,
          border: "2px solid rgba(60,224,200,0.42)",
          padding: 28,
        }}
      >
        <div style={{ fontFamily: BODY_FONT, fontSize: 16, fontWeight: 800, color: PALETTE.teal, letterSpacing: "0.16em", marginBottom: 8 }}>
          ESQUEMA CONSTRUCTIVO · DOLMEN DE POULNABRONE (IRLANDA)
        </div>
        <svg width={960} height={540} viewBox="0 0 960 540" style={{ width: "100%", height: "auto" }}>
          {/* Grid */}
          {Array.from({ length: 12 }).map((_, i) => (
            <line key={i} x1={i * 85} y1={0} x2={i * 85} y2={540} stroke="rgba(60,224,200,0.08)" strokeWidth={1.5} />
          ))}
          {/* Ground line */}
          <rect x={40} y={448} width={880} height={18} rx={6} fill="#36414D" />
          <text x={480} y={505} textAnchor="middle" fill="rgba(255,248,236,0.72)" fontFamily={BODY_FONT} fontSize={20} fontWeight={700}>
            MESETA DE ROCA CALIZA (EL BURREN · c. 3800 a. C.)
          </text>

          {/* Left & Right Orthostats */}
          <polygon points="240,448 265,205 335,205 352,448" fill="#5A636E" stroke={PALETTE.teal} strokeWidth={4} />
          <polygon points="608,448 625,205 695,205 720,448" fill="#5A636E" stroke={PALETTE.teal} strokeWidth={4} />
          {/* Rear portal stone */}
          <polygon points="410,448 422,255 538,255 550,448" fill="rgba(90,99,110,0.45)" stroke="rgba(255,255,255,0.25)" strokeWidth={2} />

          {/* Giant Tilted Capstone (Lintel) */}
          <g style={{ translate: `0px ${slabDrop}px` }}>
            <polygon points="150,185 815,130 825,205 162,226" fill="#7D8691" stroke={PALETTE.gold} strokeWidth={5} />
            <text x={490} y={110} textAnchor="middle" fill={PALETTE.gold} fontFamily={DISPLAY_FONT} fontSize={24} fontWeight={700}>
              LOSA DE CUBIERTA (DINTEL MEGALÍTICO)
            </text>
          </g>

          {/* Force vectors showing dry-stone equilibrium */}
          <g opacity={vectorOp}>
            <line x1={300} y1={170} x2={300} y2={425} stroke={PALETTE.amber} strokeWidth={5} strokeDasharray="10 6" />
            <polygon points="286,415 300,442 314,415" fill={PALETTE.amber} />
            <line x1={660} y1={155} x2={660} y2={425} stroke={PALETTE.amber} strokeWidth={5} strokeDasharray="10 6" />
            <polygon points="646,415 660,442 674,415" fill={PALETTE.amber} />
            <text x={155} y={330} fill={PALETTE.teal} fontFamily={BODY_FONT} fontSize={21} fontWeight={800}>
              ORTOSTATO
            </text>
            <text x={735} y={330} fill={PALETTE.teal} fontFamily={BODY_FONT} fontSize={21} fontWeight={800}>
              ORTOSTATO
            </text>
            <text x={480} y={365} textAnchor="middle" fill={PALETTE.cream} fontFamily={BODY_FONT} fontSize={22} fontWeight={800}>
              CÁMARA FUNERARIA
            </text>
          </g>
        </svg>
      </div>

      {/* Key Concepts Panel */}
      <div style={{ display: "flex", flexDirection: "column", gap: 20 }}>
        <div style={{ padding: "26px 30px", borderRadius: 20, backgroundColor: "rgba(12, 16, 26, 0.92)", borderLeft: "5px solid #F4C15D" }}>
          <div style={{ fontFamily: BODY_FONT, fontSize: 16, fontWeight: 800, color: PALETTE.gold, letterSpacing: "0.14em" }}>
            ARQUITECTURA ADINTELADA EN SECO
          </div>
          <div style={{ fontFamily: DISPLAY_FONT, fontSize: 34, fontWeight: 700, color: PALETTE.cream, marginTop: 6 }}>
            0 % Cemento · 100 % Equilibrio
          </div>
          <p style={{ fontFamily: BODY_FONT, fontSize: 21, lineHeight: 1.48, color: "rgba(255,248,236,0.88)", margin: "10px 0 0" }}>
            El peso gigantesco de la losa horizontal descansa verticalmente sobre los ortostatos clavados en la roca.
          </p>
        </div>

        <div style={{ padding: "24px 30px", borderRadius: 20, backgroundColor: "rgba(16, 28, 32, 0.90)", borderLeft: "5px solid #3CE0C8" }}>
          <div style={{ fontFamily: BODY_FONT, fontSize: 16, fontWeight: 800, color: PALETTE.teal, letterSpacing: "0.14em" }}>
            ETIMOLOGÍA CLAVE (1.º ESO)
          </div>
          <div style={{ fontFamily: DISPLAY_FONT, fontSize: 30, fontWeight: 700, color: PALETTE.cream, marginTop: 6 }}>
            Megas (grande) + Lithos (piedra)
          </div>
          <p style={{ fontFamily: BODY_FONT, fontSize: 20, lineHeight: 1.45, color: "rgba(255,248,236,0.86)", margin: "8px 0 0" }}>
            Monumentos colectivos con casi 5.800 años de antigüedad aún en pie en la Europa atlántica.
          </p>
        </div>
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// CUSTOM SVG MOTION GRAPHIC 3: Neolithic Ramp & Log Rollers Method
// -----------------------------------------------------------------------------
const RampEngineeringScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const slideX = interpolate(frame, [Math.round(2 * fps), Math.round(14 * fps)], [0, 390], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });
  const slideY = interpolate(frame, [Math.round(2 * fps), Math.round(14 * fps)], [0, -148], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 60% 45%, #231912 0%, #0F131C 62%, #07090F 100%)",
        padding: "115px 68px 145px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 22,
      }}
    >
      <div>
        <div style={{ fontFamily: BODY_FONT, fontSize: 18, fontWeight: 800, letterSpacing: "0.18em", color: PALETTE.amber }}>
          INGENIERÍA NEOLÍTICA SIN MAQUINARIA
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 46, fontWeight: 700, color: PALETTE.cream, marginTop: 4 }}>
          ¿Cómo Elevaban Piedras de Varias Toneladas?
        </div>
      </div>

      <div style={{ backgroundColor: "rgba(10, 14, 22, 0.88)", borderRadius: 24, border: "2px solid rgba(244,193,93,0.42)", padding: 26 }}>
        <svg width={1700} height={430} viewBox="0 0 1700 430" style={{ width: "100%", height: "auto" }}>
          {/* Ground */}
          <rect x={40} y={370} width={1620} height={24} rx={8} fill="#39322C" />
          {/* Earthen ramp */}
          <polygon points="140,370 1090,195 1420,195 1420,370" fill="rgba(164, 118, 72, 0.38)" stroke={PALETTE.amber} strokeWidth={3} strokeDasharray="10 6" />
          <text x={540} y={335} fill={PALETTE.amber} fontFamily={BODY_FONT} fontSize={24} fontWeight={800}>
            1. RAMPA DE TIERRA COMPACTADA + RODILLOS DE TRONCOS
          </text>

          {/* Buried Orthostats waiting inside ramp */}
          <rect x={1110} y={200} width={58} height={170} fill="#66707C" stroke={PALETTE.teal} strokeWidth={3.5} />
          <rect x={1310} y={200} width={58} height={170} fill="#66707C" stroke={PALETTE.teal} strokeWidth={3.5} />

          {/* Moving Capstone along the ramp */}
          <g style={{ translate: `${slideX}px ${slideY}px` }}>
            <rect x={680} y={288} width={310} height={52} rx={10} fill="#9AA3AE" stroke={PALETTE.gold} strokeWidth={4} />
            <circle cx={725} cy={352} r={12} fill={PALETTE.amber} />
            <circle cx={835} cy={352} r={12} fill={PALETTE.amber} />
            <circle cx={945} cy={352} r={12} fill={PALETTE.amber} />
            <text x={835} y={322} textAnchor="middle" fill="#10131A" fontFamily={BODY_FONT} fontSize={20} fontWeight={800}>
              LOSA SUPERIOR (~3–5 TON)
            </text>
          </g>

          <text x={1240} y={135} textAnchor="middle" fill={PALETTE.teal} fontFamily={BODY_FONT} fontSize={22} fontWeight={800}>
            2. ENCAJE SOBRE ORTOSTATOS
          </text>
          <text x={1240} y={168} textAnchor="middle" fill={PALETTE.cream} fontFamily={BODY_FONT} fontSize={19} fontWeight={600}>
            3. Al retirar la tierra, el dolmen queda erguido
          </text>
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// MASTER COMPOSITION: BLOQUE 01 · PREHISTORIA (~5:00 min = 7200 frames @ 24fps)
// -----------------------------------------------------------------------------
export const Bloque01Prehistoria: React.FC<BloqueVideoProps> = ({ voiceSrc }) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.darkBg }}>
      <Track name="Audio">
        <AudioBed04
          musicSrc="audio/bloque_01_v2_music_sfx.mp3"
          musicLoopSec={77}
          voiceSrc={voiceSrc || undefined}
        />
      </Track>

      <Track name="Escenas">
        {/* Acto 1 (0–55s): Gancho cinematográfico */}
        <Sequence name="Acto 1 - Gancho Prehistoria" from={0} durationInFrames={55 * fps}>
          <LoopedClipStage
            src="clips/flow_anim_01_neolitico_accion.mp4"
            clipDurationSec={8}
            kicker="BLOQUE 01 · PREHISTORIA Y MEGALITISMO"
            headline="Cuando las Piedras se Convirtieron en Monumentos"
            detail="¿Qué historias esconden las construcciones de la Antigüedad sobre quienes las crearon?"
            badgeColor={PALETTE.teal}
          />
        </Sequence>

        {/* Acto 2 (55–110s): Paleolítico -> Neolítico (Infografía Remotion) */}
        <Sequence name="Acto 2 - Paleolítico a Neolítico" from={55 * fps} durationInFrames={55 * fps}>
          <PaleoToNeoScene />
        </Sequence>

        {/* PAUSA EDPUZZLE #1 (110–115s) */}
        <Sequence name="Pausa Edpuzzle 1" from={110 * fps} durationInFrames={5 * fps}>
          <EdpuzzlePauseOverlay
            pauseNum={1}
            questionType="Opción múltiple · Edpuzzle"
            question="¿Qué cambio del Neolítico hizo posible que las comunidades se organizaran para construir grandes monumentos de piedra?"
            hint="Pista: piensa en el paso de grupos nómadas a aldeas estables con agricultura y trabajo colectivo."
          />
        </Sequence>

        {/* Acto 3A (115–150s): Anatomía SVG del Dolmen */}
        <Sequence name="Acto 3A - Anatomía del Dolmen" from={115 * fps} durationInFrames={35 * fps}>
          <DolmenAnatomyScene />
        </Sequence>

        {/* Acto 3B (150–185s): Escena Neolítica en acción */}
        <Sequence name="Acto 3B - Dolmen de Poulnabrone" from={150 * fps} durationInFrames={35 * fps}>
          <LoopedClipStage
            src="clips/flow_anim_01_neolitico_accion.mp4"
            clipDurationSec={8}
            kicker="MONUMENTO 01 · IRLANDA (c. 3800 a. C.)"
            headline="Dolmen de Poulnabrone"
            detail="Arquitectura adintelada en seco: ortostatos verticales + gran losa de cubierta sin mortero."
            badgeColor={PALETTE.gold}
          />
        </Sequence>

        {/* PAUSA EDPUZZLE #2 (185–190s) */}
        <Sequence name="Pausa Edpuzzle 2" from={185 * fps} durationInFrames={5 * fps}>
          <EdpuzzlePauseOverlay
            pauseNum={2}
            questionType="Opción múltiple · Edpuzzle"
            question="¿Cómo se sostienen en pie las piedras del Dolmen de Poulnabrone si no utilizaban cemento ni mortero?"
            hint="Recuerda el principio físico de la arquitectura adintelada en seco."
          />
        </Sequence>

        {/* Acto 4A (190–218s): Animación rampa de tierra y troncos */}
        <Sequence name="Acto 4A - Ingeniería de Rampas" from={190 * fps} durationInFrames={28 * fps}>
          <RampEngineeringScene />
        </Sequence>

        {/* Acto 4B (218–245s): Excavación Dra. Ann Lynch 1986 */}
        <Sequence name="Acto 4B - Excavación Dra. Ann Lynch" from={218 * fps} durationInFrames={27 * fps}>
          <LoopedClipStage
            src="clips/flow_anim_02_ann_lynch_excavacion.mp4"
            clipDurationSec={8}
            kicker="ARQUEOLOGÍA · EXCAVACIÓN DE 1986"
            headline="Dra. Ann Lynch · Función Funeraria"
            detail="Más de 30 individuos enterrados junto a puntas de flecha, herramientas y colgantes de hueso."
            badgeColor={PALETTE.teal}
          />
        </Sequence>

        {/* PAUSA EDPUZZLE #3 (245–250s) */}
        <Sequence name="Pausa Edpuzzle 3" from={245 * fps} durationInFrames={5 * fps}>
          <EdpuzzlePauseOverlay
            pauseNum={3}
            questionType="Opción múltiple · Edpuzzle"
            question="¿Qué demostró la excavación de la Dra. Ann Lynch (1986) sobre la función principal del Dolmen de Poulnabrone?"
            hint="Piensa en los restos hallados bajo la cámara megalítica y los objetos que los acompañaban."
          />
        </Sequence>

        {/* Acto 5A (250–274s): Comunidad neolítica al atardecer */}
        <Sequence name="Acto 5A - Legado Comunitario" from={250 * fps} durationInFrames={24 * fps}>
          <LoopedClipStage
            src="clips/flow_anim_03_comunidad_atardecer.mp4"
            clipDurationSec={8}
            kicker="LEGADO DE LA ARQUITECTURA MEGALÍTICA"
            headline="Planificación, Memoria y Paisaje"
            detail="La arquitectura monumental existía mucho antes de los imperios, los palacios o la escritura."
            badgeColor={PALETTE.gold}
          />
        </Sequence>

        {/* Acto 5B (274–295s): Síntesis DUA y puente hacia Web 3D */}
        <Sequence name="Acto 5B - Síntesis DUA" from={274 * fps} durationInFrames={21 * fps}>
          <SummaryChecklistStage
            kicker="RESUMEN DUA · BLOQUE 01 COMPLETADO"
            title="3 Claves que Debes Recordar de la Prehistoria"
            items={[
              {
                icon: "🎨",
                heading: "Arte antes de ciudades",
                body: "Pintura rupestre y escultura en el Paleolítico; aldeas sedentarias en el Neolítico.",
                accent: PALETTE.amber,
              },
              {
                icon: "🪨",
                heading: "Megalitismo en seco",
                body: "Ortostatos verticales + losa horizontal sostenidos por equilibrio y peso propio.",
                accent: PALETTE.teal,
              },
              {
                icon: "🧭",
                heading: "Tumba y memoria",
                body: "Poulnabrone fue un espacio funerario y ritual colectivo con casi 6.000 años.",
                accent: PALETTE.gold,
              },
            ]}
            footerNote="👉 Siguiente paso en la Web EVA: gira el modelo 3D del Dolmen y continúa al Bloque 02 (Mesopotamia y Egipto)."
          />
        </Sequence>

        {/* PAUSA EDPUZZLE #4 (295–300s) */}
        <Sequence name="Pausa Edpuzzle 4 - Reflexión" from={295 * fps} durationInFrames={5 * fps}>
          <EdpuzzlePauseOverlay
            pauseNum={4}
            questionType="Pregunta abierta · Aula Invertida"
            question="¿Por qué crees que estas construcciones prehistóricas nos ayudan a entender cómo pensaban las primeras sociedades humanas?"
            hint="Escribe tu reflexión en Edpuzzle: la debatiremos juntos en la sesión presencial."
          />
        </Sequence>
      </Track>

      <TopFlippedBar
        bloqueLabel="BLOQUE 01 · 5 MIN"
        titulo="Prehistoria y Megalitismo"
        chapters={CHAPTERS_B1}
      />
      <DuaCaptionsBar lines={CAPTIONS_B1} />
    </AbsoluteFill>
  );
};
