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
import { CAPTIONS_B4, CHAPTERS_B4 } from "./data/captions04";
import type { BloqueVideoProps } from "./Bloque01Prehistoria";

// -----------------------------------------------------------------------------
// CUSTOM SVG 1: Dintel Griego (Línea Recta) vs. Arco Romano de Dovelas (Curva)
// -----------------------------------------------------------------------------
const ArchPhysicsScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const keystoneY = interpolate(frame, [Math.round(3 * fps), Math.round(7 * fps)], [-95, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
    easing: Easing.bezier(0.16, 1, 0.3, 1),
  });
  const arrowsOp = interpolate(frame, [Math.round(7.5 * fps), Math.round(9.5 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 42%, #2B1510 0%, #11131C 62%, #07090F 100%)",
        padding: "118px 64px 146px",
        display: "grid",
        gridTemplateColumns: "0.9fr 1.1fr",
        gap: 34,
        alignItems: "center",
      }}
    >
      {/* Left: Straight Lintel Limitation */}
      <div
        style={{
          padding: "28px 30px",
          borderRadius: 22,
          backgroundColor: "rgba(14, 17, 26, 0.90)",
          borderTop: "5px solid #5CA8FF",
        }}
      >
        <div style={{ fontFamily: BODY_FONT, fontSize: 16, fontWeight: 800, color: PALETTE.cobalt, letterSpacing: "0.14em" }}>
          ARQUITECTURA ADINTELADA (GRECIA)
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 32, fontWeight: 700, color: PALETTE.cream, marginTop: 6 }}>
          La Línea Recta Concentra el Peso
        </div>
        <svg width={640} height={290} viewBox="0 0 640 290" style={{ width: "100%", marginTop: 14 }}>
          <rect x={90} y={115} width={52} height={150} fill="#6E7B8C" />
          <rect x={498} y={115} width={52} height={150} fill="#6E7B8C" />
          <rect x={70} y={76} width={500} height={42} fill="#8D99A8" stroke={PALETTE.cobalt} strokeWidth={3} />
          <line x1={320} y1={24} x2={320} y2={68} stroke={PALETTE.coral} strokeWidth={6} />
          <polygon points="306,62 320,82 334,62" fill={PALETTE.coral} />
          <text x={320} y={195} textAnchor="middle" fill={PALETTE.coral} fontFamily={BODY_FONT} fontSize={20} fontWeight={800}>
            TENSIÓN AL CENTRO SI EL VANO ES MUY ANCHO
          </text>
        </svg>
      </div>

      {/* Right: Roman Semicircular Arch with Voussoirs & Keystone */}
      <div
        style={{
          padding: "28px 30px",
          borderRadius: 22,
          backgroundColor: "rgba(16, 18, 28, 0.94)",
          borderTop: "5px solid #F4C15D",
        }}
      >
        <div style={{ fontFamily: BODY_FONT, fontSize: 16, fontWeight: 800, color: PALETTE.gold, letterSpacing: "0.14em" }}>
          REVOLUCIÓN ROMANA · ARCO DE MEDIO PUNTO
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 32, fontWeight: 700, color: PALETTE.cream, marginTop: 6 }}>
          Dovelas + Piedra Clave Reparten el Empuje
        </div>

        <svg width={760} height={330} viewBox="0 0 760 330" style={{ width: "100%", marginTop: 12 }}>
          {/* Piers */}
          <rect x={115} y={180} width={96} height={130} fill="#7B6A58" stroke={PALETTE.amber} strokeWidth={3} />
          <rect x={549} y={180} width={96} height={130} fill="#7B6A58" stroke={PALETTE.amber} strokeWidth={3} />
          {/* Semicircular Arch Ring (Voussoirs) */}
          <path
            d="M 163 180 A 217 150 0 0 1 597 180"
            fill="none"
            stroke="#C7A67B"
            strokeWidth={54}
            strokeDasharray="68 8"
          />
          {/* Animated Keystone */}
          <g style={{ translate: `0px ${keystoneY}px` }}>
            <polygon points="352,14 408,14 398,74 362,74" fill={PALETTE.gold} stroke="#1B120C" strokeWidth={3} />
            <text x={380} y={108} textAnchor="middle" fill={PALETTE.gold} fontFamily={BODY_FONT} fontSize={20} fontWeight={800}>
              PIEDRA CLAVE
            </text>
          </g>

          {/* Load distribution arrows */}
          <g opacity={arrowsOp}>
            <path d="M 330 48 Q 200 72 162 215" fill="none" stroke={PALETTE.teal} strokeWidth={5} strokeDasharray="10 6" />
            <polygon points="150,208 162,235 176,208" fill={PALETTE.teal} />
            <path d="M 430 48 Q 560 72 598 215" fill="none" stroke={PALETTE.teal} strokeWidth={5} strokeDasharray="10 6" />
            <polygon points="584,208 598,235 610,208" fill={PALETTE.teal} />
            <text x={380} y={248} textAnchor="middle" fill={PALETTE.teal} fontFamily={BODY_FONT} fontSize={21} fontWeight={800}>
              PESO DESVIADO HACIA LOS PILARES LATERALES
            </text>
          </g>
        </svg>
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// CUSTOM SVG 2: Vault Geometry (Arco -> Bóveda de Cañón -> Bóveda de Arista)
// -----------------------------------------------------------------------------
const VaultGeometryScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const cards = [
    {
      step: "1. ARCO DE MEDIO PUNTO",
      title: "Semicírculo de dovelas",
      desc: "Abre grandes vanos y fachadas de varios pisos como el Coliseo.",
      color: PALETTE.gold,
      delay: 0.3,
    },
    {
      step: "2. BÓVEDA DE CAÑÓN",
      title: "Prolongación de un arco",
      desc: "Cubre pasillos y grandes naves laterales con techo semicilíndrico continuo.",
      color: PALETTE.teal,
      delay: 1.2,
    },
    {
      step: "3. BÓVEDA DE ARISTA",
      title: "Cruce de 2 bóvedas de cañón",
      desc: "Concentra el peso en cuatro puntos y abre interiores colosales como en Majencio.",
      color: PALETTE.amber,
      delay: 2.1,
    },
  ];

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 42% 45%, #241612 0%, #0E121B 62%, #06090F 100%)",
        padding: "118px 66px 146px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 24,
      }}
    >
      <div>
        <div style={{ fontFamily: BODY_FONT, fontSize: 18, fontWeight: 800, color: PALETTE.amber, letterSpacing: "0.18em" }}>
          INGENIERÍA DE ESPACIOS INTERIORES · HORMIGÓN ROMANO
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 48, fontWeight: 700, color: PALETTE.cream, marginTop: 4 }}>
          Del Arco a las Grandes Bóvedas Romanas
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: 24 }}>
        {cards.map((c) => {
          const d = Math.round(c.delay * fps);
          return (
            <div
              key={c.step}
              style={{
                padding: "30px 28px",
                borderRadius: 22,
                backgroundColor: "rgba(15, 19, 28, 0.92)",
                borderTop: `6px solid ${c.color}`,
                boxShadow: "0 18px 46px rgba(0,0,0,0.55)",
                display: "flex",
                flexDirection: "column",
                gap: 12,
                opacity: interpolate(frame, [d, d + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                translate: interpolate(frame, [d, d + 16], ["0px 24px", "0px 0px"], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                }),
              }}
            >
              <div style={{ fontFamily: BODY_FONT, fontSize: 15, fontWeight: 800, color: c.color, letterSpacing: "0.14em" }}>
                {c.step}
              </div>
              <div style={{ fontFamily: DISPLAY_FONT, fontSize: 30, fontWeight: 700, color: PALETTE.cream }}>{c.title}</div>
              <div style={{ fontFamily: BODY_FONT, fontSize: 21, lineHeight: 1.48, color: "rgba(255,248,236,0.88)" }}>{c.desc}</div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          padding: "16px 26px",
          borderRadius: 14,
          backgroundColor: "rgba(60, 224, 200, 0.14)",
          border: "1.5px solid rgba(60, 224, 200, 0.5)",
          fontFamily: BODY_FONT,
          fontSize: 21,
          fontWeight: 700,
          color: PALETTE.teal,
        }}
      >
        💡 Truco de ingeniería: los casetones octogonales rehundidos de la Basílica de Majencio aligeraban toneladas de peso.
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// MASTER COMPOSITION: BLOQUE 04 · ROMA, HISPANIA Y PATRIMONIO (5:00 = 7200 f)
// -----------------------------------------------------------------------------
export const Bloque04RomaPatrimonio: React.FC<BloqueVideoProps> = ({ voiceSrc }) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.darkBg }}>
      <Track name="Audio">
        <AudioBed04
          musicSrc="audio/bloque_04_music_sfx.mp3"
          musicLoopSec={86}
          voiceSrc={voiceSrc || undefined}
        />
      </Track>

      <Track name="Escenas">
        {/* Acto 1A (0–28s): Gancho Coliseo Velarium */}
        <Sequence name="Acto 1A - Gancho Coliseo" from={0} durationInFrames={28 * fps}>
          <LoopedClipStage
            src="clips/b4_flow_01_coliseo_velarium.mp4"
            clipDurationSec={8}
            kicker="BLOQUE 04 · ROMA, HISPANIA Y PATRIMONIO"
            headline="50.000 Personas Evacuadas en 15 Minutos"
            detail="Año 80 d. C.: ingeniería civil romana al servicio de la vida cotidiana y las grandes ciudades."
            badgeColor={PALETTE.coral}
          />
        </Sequence>

        {/* Acto 1B (28–55s): Dintel vs Arco SVG */}
        <Sequence name="Acto 1B - Dintel vs Arco SVG" from={28 * fps} durationInFrames={27 * fps}>
          <ArchPhysicsScene />
        </Sequence>

        {/* Acto 2A (55–88s): Coliseo Arcos y Dovelas */}
        <Sequence name="Acto 2A - Arcos y Dovelas" from={55 * fps} durationInFrames={33 * fps}>
          <LoopedClipStage
            src="clips/b4_flow_02_coliseo_arcos_dovelas.mp4"
            clipDurationSec={8}
            kicker="MONUMENTO 08 · ANFITEATRO FLAVIO (ROMA)"
            headline="El Coliseo y el Arco de Medio Punto"
            detail="Tres pisos de arcadas superpuestas, 80 accesos numerados (vomitoria) y piedra clave central."
            badgeColor={PALETTE.gold}
          />
        </Sequence>

        {/* Acto 2B (88–120s): Modelo 3D Coliseo */}
        <Sequence name="Acto 2B - Modelo 3D Coliseo" from={88 * fps} durationInFrames={32 * fps}>
          <LoopedClipStage
            src="clips/b4_3d_01_coliseo_arcos.mp4"
            clipDurationSec={5.5}
            kicker="MODELO 3D REAL · ARQUITECTURA CIVIL"
            headline="Planta Ovalada y Arcadas Resistentes"
            detail="El arco permitió abrir grandes vanos sin debilitar los muros monumentales."
            badgeColor={PALETTE.teal}
          />
        </Sequence>

        {/* PAUSA EDPUZZLE #1 (120–125s) */}
        <Sequence name="Pausa Edpuzzle 1" from={120 * fps} durationInFrames={5 * fps}>
          <EdpuzzlePauseOverlay
            pauseNum={1}
            questionType="Opción múltiple · Edpuzzle"
            question="¿Cómo se llaman las piezas en forma de cuña del arco de medio punto y qué ventaja estructural aportan?"
            hint="Piensa en cómo el arco desvía el peso superior frente a una viga horizontal recta."
          />
        </Sequence>

        {/* Acto 3A (125–146s): Geometría de Bóvedas */}
        <Sequence name="Acto 3A - Geometría de Bóvedas" from={125 * fps} durationInFrames={21 * fps}>
          <VaultGeometryScene />
        </Sequence>

        {/* Acto 3B (146–164s): Interior Basílica de Majencio */}
        <Sequence name="Acto 3B - Basílica Majencio" from={146 * fps} durationInFrames={18 * fps}>
          <LoopedClipStage
            src="clips/b4_flow_03_basilica_majencio.mp4"
            clipDurationSec={8}
            kicker="MONUMENTO 09 · FORO ROMANO (312 d. C.)"
            headline="Basílica de Majencio y Constantino"
            detail="Edificio civil para juicios, administración y comercio cubierto con enormes bóvedas de hormigón."
            badgeColor={PALETTE.amber}
          />
        </Sequence>

        {/* Acto 3C (164–180s): Modelo 3D Corte Basílica */}
        <Sequence name="Acto 3C - Modelo 3D Bóveda" from={164 * fps} durationInFrames={16 * fps}>
          <LoopedClipStage
            src="clips/b4_3d_02_basilica_boveda.mp4"
            clipDurationSec={5.5}
            kicker="MODELO 3D REAL · CORTE DIDÁCTICO"
            headline="Casetones que Aligeran el Peso"
            detail="Observa el interior de la bóveda de cañón: cada casetón rehundido resta toneladas de carga."
            badgeColor={PALETTE.teal}
          />
        </Sequence>

        {/* PAUSA EDPUZZLE #2 (180–185s) */}
        <Sequence name="Pausa Edpuzzle 2" from={180 * fps} durationInFrames={5 * fps}>
          <EdpuzzlePauseOverlay
            pauseNum={2}
            questionType="Opción múltiple · Edpuzzle"
            question="¿Qué diferencia a una bóveda de cañón de una bóveda de arista, y para qué servían los casetones de la Basílica de Majencio?"
            hint="Recuerda cómo se forman a partir del arco de medio punto y cómo aligeraban el hormigón romano."
          />
        </Sequence>

        {/* Acto 4A (185–208s): Construcción Acueducto de Segovia */}
        <Sequence name="Acto 4A - Segovia Construcción" from={185 * fps} durationInFrames={23 * fps}>
          <LoopedClipStage
            src="clips/b4_flow_04_segovia_construccion.mp4"
            clipDurationSec={8}
            kicker="MONUMENTO 10 · HISPANIA ROMANA (TRAJANO)"
            headline="Acueducto de Segovia · +20.000 Sillares"
            detail="Granito encajado a hueso, sin una sola gota de cemento, formando doble orden de arcos."
            badgeColor={PALETTE.gold}
          />
        </Sequence>

        {/* Acto 4B (208–228s): Agua por gravedad (Specus) */}
        <Sequence name="Acto 4B - Agua por Gravedad" from={208 * fps} durationInFrames={20 * fps}>
          <LoopedClipStage
            src="clips/b4_flow_05_segovia_agua.mp4"
            clipDurationSec={8}
            kicker="INGENIERÍA HIDRÁULICA · 15 KM POR GRAVEDAD"
            headline="El Canal Superior (Specus)"
            detail="Sin bombas eléctricas ni tuberías modernas: pendiente milimétrica para abastecer fuentes y termas."
            badgeColor={PALETTE.cobalt}
          />
        </Sequence>

        {/* Acto 4C (228–245s): Modelo 3D Segovia */}
        <Sequence name="Acto 4C - Modelo 3D Segovia" from={228 * fps} durationInFrames={17 * fps}>
          <LoopedClipStage
            src="clips/b4_3d_03_acueducto_segovia.mp4"
            clipDurationSec={5.5}
            kicker="MODELO 3D REAL · OBRA PÚBLICA EN HISPANIA"
            headline="Casi 2.000 Años en Pie"
            detail="La romanización transformó el territorio con infraestructuras al servicio de la vida cotidiana."
            badgeColor={PALETTE.teal}
          />
        </Sequence>

        {/* PAUSA EDPUZZLE #3 (245–250s) */}
        <Sequence name="Pausa Edpuzzle 3" from={245 * fps} durationInFrames={5 * fps}>
          <EdpuzzlePauseOverlay
            pauseNum={3}
            questionType="Opción múltiple · Edpuzzle"
            question="¿Qué principio natural permitía que el agua recorriera 15 kilómetros por el Acueducto de Segovia sin bombas eléctricas?"
            hint="Observa la pendiente constante del canal superior (specus) sobre la doble arquería."
          />
        </Sequence>

        {/* Acto 5A (250–268s): Trío Romano 3D */}
        <Sequence name="Acto 5A - Trío Romano 3D" from={250 * fps} durationInFrames={18 * fps}>
          <LoopedClipStage
            src="clips/b4_3d_04_trio_romano_final.mp4"
            clipDurationSec={5.5}
            kicker="EL LEGADO DE LA ANTIGÜEDAD SIGUE VIVO"
            headline="Ocio, Justicia y Agua en Nuestras Ciudades"
            detail="Desde el Dolmen hasta Segovia: diez monumentos que guardan la memoria colectiva de la humanidad."
            badgeColor={PALETTE.gold}
          />
        </Sequence>

        {/* Acto 5B (268–295s): Manifiesto Guardianes del Patrimonio */}
        <Sequence name="Acto 5B - Guardianes del Patrimonio" from={268 * fps} durationInFrames={27 * fps}>
          <SummaryChecklistStage
            kicker="APARTADO 8 · COMPROMISO CÍVICO Y PATRIMONIAL"
            title="Somos Guardianes del Patrimonio: ¿Cómo Protegerlo?"
            items={[
              {
                icon: "⚠️",
                heading: "Amenazas reales",
                body: "El paso del tiempo, la contaminación, el abandono, los conflictos y el vandalismo lo deterioran.",
                accent: PALETTE.coral,
              },
              {
                icon: "🛡️",
                heading: "Nuestras acciones",
                body: "Respetar normas al visitar monumentos, no rayar ni ensuciar y valorar su sentido histórico.",
                accent: PALETTE.teal,
              },
              {
                icon: "⏳",
                heading: "Misión siguiente",
                body: "Juega la Línea de Tiempo en Genially (~10 min) y prepárate para el reto Wayground en clase.",
                accent: PALETTE.gold,
              },
            ]}
            footerNote="🛡️ Conservar el patrimonio es permitir que las generaciones futuras también puedan conocerlo y aprender de él."
          />
        </Sequence>

        {/* PAUSA EDPUZZLE #4 (295–300s) */}
        <Sequence name="Pausa Edpuzzle 4 - Reflexión Final" from={295 * fps} durationInFrames={5 * fps}>
          <EdpuzzlePauseOverlay
            pauseNum={4}
            questionType="Pregunta abierta · Guardianes del Patrimonio"
            question="Menciona una amenaza real contra el patrimonio arquitectónico y una acción concreta que tú puedes practicar como guardián del patrimonio."
            hint="Tu respuesta en Edpuzzle abrirá nuestro debate cívico en el aula presencial antes de Wayground."
          />
        </Sequence>
      </Track>

      <TopFlippedBar
        bloqueLabel="BLOQUE 04 · 5 MIN"
        titulo="Roma, Hispania y Patrimonio"
        chapters={CHAPTERS_B4}
      />
      <DuaCaptionsBar lines={CAPTIONS_B4} />
    </AbsoluteFill>
  );
};
