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
import { CAPTIONS_B3, CHAPTERS_B3 } from "./data/captions03";
import type { BloqueVideoProps } from "./Bloque01Prehistoria";

// -----------------------------------------------------------------------------
// CUSTOM SVG 1: Aegean Map + Parthenon Optical Correction Diagram
// -----------------------------------------------------------------------------
const GreeceOpticalScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const curvePulse = interpolate(frame, [Math.round(3 * fps), Math.round(9 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.22, 1, 0.36, 1),
  });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 46% 45%, #12253A 0%, #0A1320 62%, #06090F 100%)",
        padding: "118px 66px 146px",
        display: "grid",
        gridTemplateColumns: "1fr 1fr",
        gap: 34,
        alignItems: "center",
      }}
    >
      {/* Left: Optical Illusion Diagram */}
      <div
        style={{
          backgroundColor: "rgba(10, 16, 28, 0.90)",
          borderRadius: 24,
          border: "2px solid rgba(92,168,255,0.45)",
          padding: 30,
        }}
      >
        <div style={{ fontFamily: BODY_FONT, fontSize: 16, fontWeight: 800, color: PALETTE.cobalt, letterSpacing: "0.16em" }}>
          EL SECRETO DEL PARTENÓN · SIGLO V a. C.
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 34, fontWeight: 700, color: PALETTE.cream, marginTop: 6 }}>
          Correcciones Ópticas de Ictino y Calícrates
        </div>

        <svg width={760} height={360} viewBox="0 0 760 360" style={{ width: "100%", marginTop: 18 }}>
          {/* Curved Stylobate */}
          <path
            d={`M 70 300 Q 380 ${300 - curvePulse * 24} 690 300`}
            fill="none"
            stroke={PALETTE.gold}
            strokeWidth={8}
            strokeLinecap="round"
          />
          <text x={380} y={338} textAnchor="middle" fill={PALETTE.gold} fontFamily={BODY_FONT} fontSize={19} fontWeight={800}>
            ESTILÓBATO LIGERAMENTE CURVADO HACIA ARRIBA
          </text>

          {/* Inward-tilted columns */}
          {[140, 260, 380, 500, 620].map((cx, i) => {
            const tilt = (380 - cx) * 0.045 * curvePulse;
            return (
              <g key={i}>
                <line x1={cx} y1={288} x2={cx + tilt} y2={118} stroke={PALETTE.cream} strokeWidth={24} />
                <line x1={cx} y1={288} x2={cx + tilt} y2={118} stroke={PALETTE.cobalt} strokeWidth={3} strokeDasharray="6 6" />
              </g>
            );
          })}

          {/* Pediment & Entablature */}
          <polygon points="90,115 380,32 670,115" fill="rgba(92,168,255,0.18)" stroke={PALETTE.cobalt} strokeWidth={4} />
          <text x={380} y={92} textAnchor="middle" fill={PALETTE.cream} fontFamily={BODY_FONT} fontSize={18} fontWeight={800}>
            SISTEMA ADINTELADO EN MÁRMOL
          </text>
        </svg>
      </div>

      {/* Right: Three Greek Orders Preview */}
      <div style={{ display: "flex", flexDirection: "column", gap: 18 }}>
        <div style={{ padding: "26px 30px", borderRadius: 20, backgroundColor: "rgba(12, 18, 30, 0.92)", borderLeft: "5px solid #5CA8FF" }}>
          <div style={{ fontFamily: BODY_FONT, fontSize: 16, fontWeight: 800, color: PALETTE.cobalt, letterSpacing: "0.14em" }}>
            ATENAS DEMOCRÁTICA · MAR EGEO
          </div>
          <div style={{ fontFamily: DISPLAY_FONT, fontSize: 36, fontWeight: 700, color: PALETTE.cream, marginTop: 6 }}>
            Medida Humana, Proporción y Armonía
          </div>
          <p style={{ fontFamily: BODY_FONT, fontSize: 21, lineHeight: 1.48, color: "rgba(255,248,236,0.88)", margin: "10px 0 0" }}>
            Los griegos codificaron tres estilos de columna y capitel que hoy siguen inspirando a museos y parlamentos
            de todo el mundo:
          </p>
        </div>

        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 14 }}>
          {[
            { num: "01", name: "DÓRICO", cue: "Sin basa · Equino y ábaco", col: PALETTE.gold },
            { num: "02", name: "JÓNICO", cue: "Con basa · Volutas en espiral", col: PALETTE.teal },
            { num: "03", name: "CORINTIO", cue: "Con basa · Hojas de acanto", col: PALETTE.cobalt },
          ].map((o) => (
            <div
              key={o.name}
              style={{
                padding: "18px 16px",
                borderRadius: 16,
                backgroundColor: "rgba(14, 20, 32, 0.94)",
                borderTop: `4px solid ${o.col}`,
              }}
            >
              <div style={{ fontFamily: BODY_FONT, fontSize: 14, fontWeight: 800, color: o.col }}>ORDEN {o.num}</div>
              <div style={{ fontFamily: DISPLAY_FONT, fontSize: 24, fontWeight: 700, color: PALETTE.cream, marginTop: 4 }}>
                {o.name}
              </div>
              <div style={{ fontFamily: BODY_FONT, fontSize: 16, color: "rgba(255,248,236,0.82)", marginTop: 6 }}>{o.cue}</div>
            </div>
          ))}
        </div>
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// CUSTOM SVG 2: Visual 3-Order "Ojo de Arquitecto" Diagnostic Comparator
// -----------------------------------------------------------------------------
const ThreeOrdersDiagnosticScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cols = [
    {
      name: "1. DÓRICO",
      temple: "Partenón (Atenas)",
      base: "SIN BASA (directo al estilóbato)",
      capitel: "Equino + ábaco geométrico",
      mood: "Sobrio y robusto",
      accent: PALETTE.gold,
      delay: 0.3,
    },
    {
      name: "2. JÓNICO",
      temple: "Artemisa (Éfeso)",
      base: "Basa circular moldurada",
      capitel: "Dos volutas en espiral",
      mood: "Esbelto y elegante",
      accent: PALETTE.teal,
      delay: 1.1,
    },
    {
      name: "3. CORINTIO",
      temple: "Zeus Olímpico (Atenas)",
      base: "Basa moldurada alta",
      capitel: "Cesta con hojas de acanto",
      mood: "Rico y ornamentado",
      accent: PALETTE.cobalt,
      delay: 1.9,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 42%, #152334 0%, #0B111C 62%, #06090F 100%)",
        padding: "118px 64px 146px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 24,
      }}
    >
      <div>
        <div style={{ fontFamily: BODY_FONT, fontSize: 18, fontWeight: 800, color: PALETTE.gold, letterSpacing: "0.18em" }}>
          MÉTODO VISUAL EN 3 SEGUNDOS · TU «OJO DE ARQUITECTO»
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 48, fontWeight: 700, color: PALETTE.cream, marginTop: 4 }}>
          Cómo Distinguir los Tres Órdenes Griegos al Instante
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
        {cols.map((c) => {
          const d = Math.round(c.delay * fps);
          return (
            <div
              key={c.name}
              style={{
                padding: "26px 28px",
                borderRadius: 22,
                backgroundColor: "rgba(12, 17, 28, 0.92)",
                borderTop: `6px solid ${c.accent}`,
                boxShadow: "0 18px 46px rgba(0,0,0,0.55)",
                display: "flex",
                flexDirection: "column",
                gap: 14,
                opacity: interpolate(frame, [d, d + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                translate: interpolate(frame, [d, d + 16], ["0px 26px", "0px 0px"], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                }),
              }}
            >
              <div style={{ fontFamily: DISPLAY_FONT, fontSize: 32, fontWeight: 700, color: c.accent }}>{c.name}</div>
              <div style={{ fontFamily: BODY_FONT, fontSize: 19, fontWeight: 700, color: PALETTE.cream }}>{c.temple}</div>
              <div style={{ padding: "12px 16px", borderRadius: 12, backgroundColor: "rgba(255,255,255,0.06)", fontFamily: BODY_FONT, fontSize: 19, color: PALETTE.cream }}>
                <strong style={{ color: c.accent }}>Base:</strong> {c.base}
              </div>
              <div style={{ padding: "12px 16px", borderRadius: 12, backgroundColor: "rgba(255,255,255,0.06)", fontFamily: BODY_FONT, fontSize: 19, color: PALETTE.cream }}>
                <strong style={{ color: c.accent }}>Capitel:</strong> {c.capitel}
              </div>
              <div style={{ fontFamily: BODY_FONT, fontSize: 18, fontWeight: 700, color: "rgba(255,248,236,0.78)" }}>
                Carácter: {c.mood}
              </div>
            </div>
          );
        })}
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// MASTER COMPOSITION: BLOQUE 03 · ANTIGUA GRECIA (5:00 min = 7200 frames)
// -----------------------------------------------------------------------------
export const Bloque03Grecia: React.FC<BloqueVideoProps> = ({ voiceSrc }) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.darkBg }}>
      <Track name="Audio">
        <AudioBed04
          musicSrc="audio/bloque_03_music_sfx.mp3"
          musicLoopSec={85}
          voiceSrc={voiceSrc || undefined}
        />
      </Track>

      <Track name="Escenas">
        {/* Acto 1A (0–26s): Gancho Partenón Óptico */}
        <Sequence name="Acto 1A - Gancho Partenón" from={0} durationInFrames={26 * fps}>
          <LoopedClipStage
            src="clips/b3_flow_01_partenon_optica.mp4"
            clipDurationSec={8}
            kicker="BLOQUE 03 · ANTIGUA GRECIA (SIGLO V a. C.)"
            headline="¿Líneas Totalmente Rectas? Ilusión Óptica"
            detail="Los arquitectos griegos inclinaron las columnas unos milímetros para perfeccionar la armonía visual."
            badgeColor={PALETTE.cobalt}
          />
        </Sequence>

        {/* Acto 1B (26–55s): Diagrama Óptico + 3 Órdenes */}
        <Sequence name="Acto 1B - Correcciones Ópticas SVG" from={26 * fps} durationInFrames={29 * fps}>
          <GreeceOpticalScene />
        </Sequence>

        {/* Acto 2A (55–88s): Acrópolis y Orden Dórico */}
        <Sequence name="Acto 2A - Partenón Dórico" from={55 * fps} durationInFrames={33 * fps}>
          <LoopedClipStage
            src="clips/b3_flow_02_acropolis_dorico.mp4"
            clipDurationSec={8}
            kicker="1. ORDEN DÓRICO · ACRÓPOLIS DE ATENAS"
            headline="El Partenón (Dedicado a Atenea)"
            detail="Columnas robustas SIN BASA + capitel sencillo (equino y ábaco) + friso de triglifos y metopas."
            badgeColor={PALETTE.gold}
          />
        </Sequence>

        {/* Acto 2B (88–120s): Modelo 3D Partenón */}
        <Sequence name="Acto 2B - Modelo 3D Partenón" from={88 * fps} durationInFrames={32 * fps}>
          <LoopedClipStage
            src="clips/b3_3d_02_partenon_dorico.mp4"
            clipDurationSec={5.5}
            kicker="MODELO 3D REAL · SISTEMA ADINTELADO"
            headline="Sobriedad, Equilibrio y Fuerza"
            detail="Fíjate en la base de las columnas: descansan directamente sobre el estilóbato escalonado."
            badgeColor={PALETTE.teal}
          />
        </Sequence>

        {/* PAUSA EDPUZZLE #1 (120–125s) */}
        <Sequence name="Pausa Edpuzzle 1" from={120 * fps} durationInFrames={5 * fps}>
          <EdpuzzlePauseOverlay
            pauseNum={1}
            questionType="Opción múltiple · Edpuzzle"
            question="¿Cuál es la pista clave en la parte inferior de una columna para reconocer el orden dórico?"
            hint="Observa cómo se apoya el fuste estriado sobre los escalones del Partenón."
          />
        </Sequence>

        {/* Acto 3A (125–156s): Templo de Artemisa en Éfeso */}
        <Sequence name="Acto 3A - Templo Artemisa Éfeso" from={125 * fps} durationInFrames={31 * fps}>
          <LoopedClipStage
            src="clips/b3_flow_03_artemisa_jonico.mp4"
            clipDurationSec={8}
            kicker="2. ORDEN JÓNICO · UNA DE LAS 7 MARAVILLAS"
            headline="Templo de Artemisa en Éfeso"
            detail="Columnas más finas y esbeltas apoyadas sobre basa moldurada, coronadas por dos volutas en espiral."
            badgeColor={PALETTE.teal}
          />
        </Sequence>

        {/* Acto 3B (156–185s): Modelo 3D Jónico */}
        <Sequence name="Acto 3B - Modelo 3D Jónico" from={156 * fps} durationInFrames={29 * fps}>
          <LoopedClipStage
            src="clips/b3_3d_04_jonico_solo.mp4"
            clipDurationSec={5.5}
            kicker="MODELO 3D REAL · ORDEN JÓNICO"
            headline="Basa Moldurada y Dobles Volutas"
            detail="Ligereza, proporción y elegancia: el jónico amplió el vocabulario decorativo de la arquitectura clásica."
            badgeColor={PALETTE.cobalt}
          />
        </Sequence>

        {/* PAUSA EDPUZZLE #2 (185–190s) */}
        <Sequence name="Pausa Edpuzzle 2" from={185 * fps} durationInFrames={5 * fps}>
          <EdpuzzlePauseOverlay
            pauseNum={2}
            questionType="Opción múltiple · Edpuzzle"
            question="¿Cómo se llaman las dos espirales características del capitel del orden jónico?"
            hint="Recuerda la forma de pergamino enrollado en lo alto del Templo de Artemisa."
          />
        </Sequence>

        {/* Acto 4A (190–212s): Leyenda de Calímaco y el acanto */}
        <Sequence name="Acto 4A - Leyenda Calímaco" from={190 * fps} durationInFrames={22 * fps}>
          <LoopedClipStage
            src="clips/b3_flow_04_calimaco_acanto.mp4"
            clipDurationSec={8}
            kicker="3. ORDEN CORINTIO · LEYENDA DE VITRUVIO"
            headline="Calímaco y las Hojas de Acanto"
            detail="Inspirado por hojas de acanto rodeando una cesta en Corinto: el orden más lujoso y ornamentado."
            badgeColor={PALETTE.gold}
          />
        </Sequence>

        {/* Acto 4B (212–232s): Templo de Zeus Olímpico */}
        <Sequence name="Acto 4B - Zeus Olímpico" from={212 * fps} durationInFrames={20 * fps}>
          <LoopedClipStage
            src="clips/b3_flow_05_zeus_corintio.mp4"
            clipDurationSec={8}
            kicker="+600 AÑOS DE CONSTRUCCIÓN · ATENAS"
            headline="Templo de Zeus Olímpico"
            detail="Iniciado en el s. VI a. C. y culminado bajo el emperador romano Adriano con altísimas columnas corintias."
            badgeColor={PALETTE.cobalt}
          />
        </Sequence>

        {/* Acto 4C (232–250s): Comparativa 3D de Capiteles */}
        <Sequence name="Acto 4C - Capiteles 3D Detalle" from={232 * fps} durationInFrames={18 * fps}>
          <LoopedClipStage
            src="clips/b3_3d_01_capiteles_detalle.mp4"
            clipDurationSec={5.5}
            kicker="MODELOS 3D DE DETALLE · GUÍA VISUAL"
            headline="Dórico · Jónico · Corintio"
            detail="Equino geométrico · Volutas en espiral · Coronas de hojas de acanto talladas en mármol."
            badgeColor={PALETTE.gold}
          />
        </Sequence>

        {/* PAUSA EDPUZZLE #3 (250–255s) */}
        <Sequence name="Pausa Edpuzzle 3" from={250 * fps} durationInFrames={5 * fps}>
          <EdpuzzlePauseOverlay
            pauseNum={3}
            questionType="Diagnóstico visual · Edpuzzle"
            question="Observando los tres capiteles en 3D, ¿qué elemento vegetal esculpido caracteriza inconfundiblemente al orden corintio?"
            hint="Pista: crece de forma natural en el Mediterráneo e inspiró la leyenda de Calímaco."
          />
        </Sequence>

        {/* Acto 5A (255–276s): Diagnóstico visual 3 órdenes */}
        <Sequence name="Acto 5A - Diagnóstico 3 Órdenes" from={255 * fps} durationInFrames={21 * fps}>
          <ThreeOrdersDiagnosticScene />
        </Sequence>

        {/* Acto 5B (276–295s): Trío de templos 3D y legado europeo */}
        <Sequence name="Acto 5B - Legado Clásico Hoy" from={276 * fps} durationInFrames={19 * fps}>
          <SummaryChecklistStage
            kicker="RAÍCES CLÁSICAS DE EUROPA · BLOQUE 03"
            title="El Legado Griego Sigue en Nuestras Ciudades"
            items={[
              {
                icon: "🏛️",
                heading: "Roma y Renacimiento",
                body: "Los romanos adoptaron los tres órdenes y el Renacimiento y Neoclasicismo los recuperaron.",
                accent: PALETTE.gold,
              },
              {
                icon: "👀",
                heading: "Mira el capitel y la base",
                body: "En museos, parlamentos y bibliotecas podrás distinguir el orden griego en 5 segundos.",
                accent: PALETTE.teal,
              },
              {
                icon: "🔄",
                heading: "Explora los 3D en la Web",
                body: "Activa el modo «Detalle capitel» en la Web EVA antes de pasar al Bloque 04 (Roma).",
                accent: PALETTE.cobalt,
              },
            ]}
            footerNote="👉 Siguiente paso: inspecciona los tres templos en 3D y prepárate para la revolución ingenieril de Roma."
          />
        </Sequence>

        {/* PAUSA EDPUZZLE #4 (295–300s) */}
        <Sequence name="Pausa Edpuzzle 4 - Reflexión" from={295 * fps} durationInFrames={5 * fps}>
          <EdpuzzlePauseOverlay
            pauseNum={4}
            questionType="Pregunta abierta · Transferencia"
            question="¿En qué edificio real de tu ciudad o de algún lugar que hayas visitado crees que podrías encontrar columnas inspiradas en Grecia?"
            hint="Escribe tu ejemplo en Edpuzzle para compartirlo en la sesión presencial."
          />
        </Sequence>
      </Track>

      <TopFlippedBar
        bloqueLabel="BLOQUE 03 · 5 MIN"
        titulo="Antigua Grecia · 3 Órdenes"
        chapters={CHAPTERS_B3}
      />
      <DuaCaptionsBar lines={CAPTIONS_B3} />
    </AbsoluteFill>
  );
};
