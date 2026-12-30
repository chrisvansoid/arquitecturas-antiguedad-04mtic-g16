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
import { CAPTIONS_B2, CHAPTERS_B2 } from "./data/captions02";
import type { BloqueVideoProps } from "./Bloque01Prehistoria";

// -----------------------------------------------------------------------------
// CUSTOM SVG 1: Animated Fertile Crescent Map (Tigris, Euphrates & Nile)
// -----------------------------------------------------------------------------
const FertileCrescentMapScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const riverDraw = interpolate(frame, [0, Math.round(8 * fps)], [920, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });
  const nileDraw = interpolate(frame, [Math.round(3 * fps), Math.round(11 * fps)], [740, 0], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 52% 48%, #1A2432 0%, #0C131D 68%, #06090F 100%)",
      }}
    >
      <svg width={1920} height={1080} viewBox="0 0 1920 1080" style={{ position: "absolute", inset: 0 }}>
        <path
          d="M 555 880 C 570 640, 610 475, 760 405 C 945 305, 1185 280, 1495 660"
          fill="none"
          stroke="rgba(38, 138, 104, 0.32)"
          strokeWidth={110}
          strokeLinecap="round"
        />
        <path
          d="M 575 960 C 595 820, 560 720, 610 585 C 625 535, 622 495, 608 462 M 610 520 L 560 462 M 610 520 L 668 465"
          fill="none"
          stroke={PALETTE.teal}
          strokeWidth={8}
          strokeDasharray="740"
          strokeDashoffset={nileDraw}
        />
        <path
          d="M 1030 230 C 1105 335, 1170 435, 1280 515 C 1365 575, 1445 620, 1510 675"
          fill="none"
          stroke={PALETTE.cobalt}
          strokeWidth={7}
          strokeDasharray="920"
          strokeDashoffset={riverDraw}
        />
        <path
          d="M 1185 215 C 1275 310, 1345 410, 1410 500 C 1455 565, 1485 620, 1510 675"
          fill="none"
          stroke={PALETTE.cobalt}
          strokeWidth={7}
          strokeDasharray="920"
          strokeDashoffset={riverDraw}
        />
        <text x={395} y={620} fill={PALETTE.cream} fontFamily={DISPLAY_FONT} fontSize={36} fontWeight={700}>
          EGIPTO · RÍO NILO
        </text>
        <text x={1230} y={625} fill={PALETTE.cream} fontFamily={DISPLAY_FONT} fontSize={36} fontWeight={700}>
          MESOPOTAMIA
        </text>
        <circle cx={612} cy={535} r={12} fill={PALETTE.teal} stroke="#FFFFFF" strokeWidth={3} />
        <text x={638} y={542} fill={PALETTE.teal} fontFamily={BODY_FONT} fontSize={24} fontWeight={800}>
          Guiza y Saqqara
        </text>
        <circle cx={1342} cy={556} r={12} fill={PALETTE.gold} stroke="#FFFFFF" strokeWidth={3} />
        <text x={1368} y={562} fill={PALETTE.gold} fontFamily={BODY_FONT} fontSize={24} fontWeight={800}>
          Babilonia (Etemenanki)
        </text>
      </svg>

      <div
        style={{
          position: "absolute",
          left: 60,
          top: 120,
          padding: "22px 30px",
          borderRadius: 20,
          backgroundColor: "rgba(10, 14, 22, 0.90)",
          borderLeft: "5px solid #F4C15D",
          maxWidth: 650,
        }}
      >
        <div style={{ fontFamily: BODY_FONT, fontSize: 16, fontWeight: 800, color: PALETTE.teal, letterSpacing: "0.16em" }}>
          CRECIENTE FÉRTIL · PRIMERAS CIUDADES (~3000 a. C.)
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 40, fontWeight: 700, color: PALETTE.cream, marginTop: 6 }}>
          Civilizaciones Fluviales
        </div>
        <div style={{ fontFamily: BODY_FONT, fontSize: 20, color: "rgba(255,248,236,0.88)", marginTop: 8 }}>
          Agua fértil → agricultura excedentaria → escritura, leyes, jerarquía y arquitectura monumental.
        </div>
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// CUSTOM SVG 2: Egyptian Social Pyramid + Mastaba -> Pyramid Evolution
// -----------------------------------------------------------------------------
const EgyptSocietyEvolutionScene: React.FC = () => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const tiers = [
    { label: "👑 FARAÓN (Rey y dios vivo)", color: PALETTE.gold, w: 340, delay: 0.4 },
    { label: "🏛️ VISIRES, NOBLES Y SACERDOTES", color: PALETTE.amber, w: 520, delay: 1.4 },
    { label: "📜 ESCRIBAS, ARQUITECTOS Y ARTESANOS", color: PALETTE.teal, w: 680, delay: 2.4 },
    { label: "🌾 CAMPESINOS Y TRABAJADORES DEL NILO", color: PALETTE.cream, w: 840, delay: 3.4 },
  ];

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 38% 50%, #221A12 0%, #0E111A 64%, #06080E 100%)",
        padding: "118px 66px 145px",
        display: "grid",
        gridTemplateColumns: "1.05fr 0.95fr",
        gap: 36,
        alignItems: "center",
      }}
    >
      <div style={{ display: "flex", flexDirection: "column", alignItems: "center", gap: 16 }}>
        <div style={{ fontFamily: BODY_FONT, fontSize: 17, fontWeight: 800, color: PALETTE.gold, letterSpacing: "0.18em" }}>
          SOCIEDAD JERARQUIZADA DEL ANTIGUO EGIPTO
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 40, fontWeight: 700, color: PALETTE.cream, marginBottom: 14 }}>
          La Tumba Refleja el Poder
        </div>
        {tiers.map((t) => {
          const d = Math.round(t.delay * fps);
          return (
            <div
              key={t.label}
              style={{
                width: t.w,
                padding: "18px 22px",
                borderRadius: 14,
                backgroundColor: "rgba(18, 22, 34, 0.90)",
                border: `2px solid ${t.color}`,
                textAlign: "center",
                fontFamily: BODY_FONT,
                fontSize: 21,
                fontWeight: 800,
                color: t.color,
                opacity: interpolate(frame, [d, d + 14], [0, 1], { extrapolateLeft: "clamp", extrapolateRight: "clamp" }),
                scale: interpolate(frame, [d, d + 16], [0.9, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                }),
              }}
            >
              {t.label}
            </div>
          );
        })}
      </div>

      {/* Evolution Blueprint SVG */}
      <div
        style={{
          padding: "32px 36px",
          borderRadius: 24,
          backgroundColor: "rgba(12, 16, 26, 0.92)",
          border: "2px solid rgba(60,224,200,0.48)",
        }}
      >
        <div style={{ fontFamily: BODY_FONT, fontSize: 16, fontWeight: 800, color: PALETTE.teal, letterSpacing: "0.16em" }}>
          EVOLUCIÓN DE LA ARQUITECTURA FUNERARIA
        </div>
        <svg width={760} height={280} viewBox="0 0 760 280" style={{ width: "100%", marginTop: 18 }}>
          {/* 1. Mastaba */}
          <polygon points="35,215 62,155 182,155 210,215" fill="rgba(244,193,93,0.18)" stroke={PALETTE.gold} strokeWidth={3.5} />
          <text x={122} y={252} textAnchor="middle" fill={PALETTE.gold} fontFamily={BODY_FONT} fontSize={18} fontWeight={800}>
            1. MASTABA
          </text>
          <polygon points="236,178 262,188 236,198" fill={PALETTE.teal} />

          {/* 2. Stepped Pyramid */}
          <path d="M 285 215 L 285 185 L 315 185 L 315 155 L 345 155 L 345 125 L 405 125 L 405 155 L 435 155 L 435 185 L 465 185 L 465 215 Z" fill="rgba(255,158,61,0.18)" stroke={PALETTE.amber} strokeWidth={3.5} />
          <text x={375} y={252} textAnchor="middle" fill={PALETTE.amber} fontFamily={BODY_FONT} fontSize={18} fontWeight={800}>
            2. ESCALONADA
          </text>
          <polygon points="492,178 518,188 492,198" fill={PALETTE.teal} />

          {/* 3. Classic Pyramid of Giza */}
          <polygon points="540,215 640,68 740,215" fill="rgba(60,224,200,0.18)" stroke={PALETTE.teal} strokeWidth={3.5} />
          <polygon points="622,95 640,68 658,95" fill={PALETTE.cream} />
          <text x={640} y={252} textAnchor="middle" fill={PALETTE.teal} fontFamily={BODY_FONT} fontSize={18} fontWeight={800}>
            3. PIRÁMIDE (GUIZA)
          </text>
        </svg>
        <p style={{ fontFamily: BODY_FONT, fontSize: 21, lineHeight: 1.48, color: PALETTE.cream, margin: "12px 0 0" }}>
          De las tumbas rectangulares con <strong style={{ color: PALETTE.gold }}>muros en talud</strong> de nobles
          como Mereruka a las pirámides reales revestidas en caliza blanca de Tura.
        </p>
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// MASTER COMPOSITION: BLOQUE 02 · MESOPOTAMIA Y EGIPTO (5:00 min = 7200 frames)
// -----------------------------------------------------------------------------
export const Bloque02Fluviales: React.FC<BloqueVideoProps> = ({ voiceSrc }) => {
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill style={{ backgroundColor: PALETTE.darkBg }}>
      <Track name="Audio">
        <AudioBed04
          musicSrc="audio/bloque_02_music_sfx.mp3"
          musicLoopSec={82}
          voiceSrc={voiceSrc || undefined}
        />
      </Track>

      <Track name="Escenas">
        {/* Acto 1A (0–26s): Gancho Pirámide Blanca */}
        <Sequence name="Acto 1A - Gancho Pirámide Blanca" from={0} durationInFrames={26 * fps}>
          <LoopedClipStage
            src="clips/b2_flow_01_piramide_blanca.mp4"
            clipDurationSec={8}
            kicker="BLOQUE 02 · CIVILIZACIONES FLUVIALES"
            headline="¿Siempre Fueron Marrones las Pirámides?"
            detail="Hace 4.500 años brillaban como espejos blancos bajo el sol del Nilo gracias a la caliza pulida de Tura."
            badgeColor={PALETTE.gold}
          />
        </Sequence>

        {/* Acto 1B (26–55s): Mapa Creciente Fértil */}
        <Sequence name="Acto 1B - Mapa Creciente Fértil" from={26 * fps} durationInFrames={29 * fps}>
          <FertileCrescentMapScene />
        </Sequence>

        {/* Acto 2A (55–78s): Babilonia y Adobe/Ladrillo */}
        <Sequence name="Acto 2A - Babilonia Etemenanki" from={55 * fps} durationInFrames={23 * fps}>
          <LoopedClipStage
            src="clips/b2_flow_02_babilonia_zigurat.mp4"
            clipDurationSec={8}
            kicker="MESOPOTAMIA · ENTRE TIGRIS Y ÉUFRATES"
            headline="Zigurat Etemenanki (+90 metros)"
            detail="Sin piedra natural abundante, dominaron el adobe secado al sol y el ladrillo cocido y vidriado."
            badgeColor={PALETTE.amber}
          />
        </Sequence>

        {/* Acto 2B (78–100s): Modelo 3D Real Zigurat */}
        <Sequence name="Acto 2B - Modelo 3D Zigurat" from={78 * fps} durationInFrames={22 * fps}>
          <LoopedClipStage
            src="clips/b2_3d_01_zigurat.mp4"
            clipDurationSec={5.5}
            kicker="MODELO 3D REAL · ARQUITECTURA RELIGIOSA"
            headline="Plataformas Escalonadas Decrecientes"
            detail="A diferencia de una iglesia actual, era una torre maciza con escalinatas exteriores hacia el santuario."
            badgeColor={PALETTE.teal}
          />
        </Sequence>

        {/* Acto 2C (100–120s): Santuario Azul y Torre de Babel */}
        <Sequence name="Acto 2C - Santuario Azul Marduk" from={100 * fps} durationInFrames={20 * fps}>
          <LoopedClipStage
            src="clips/b2_flow_03_santuario_azul.mp4"
            clipDurationSec={8}
            kicker="BABILONIA · REY NABUCODONOSOR II"
            headline="Santuario Azul del Dios Marduk"
            detail="Su altura colosal y su cima de ladrillo vidriado azul inspiraron el relato de la Torre de Babel."
            badgeColor={PALETTE.cobalt}
          />
        </Sequence>

        {/* PAUSA EDPUZZLE #1 (120–125s) */}
        <Sequence name="Pausa Edpuzzle 1" from={120 * fps} durationInFrames={5 * fps}>
          <EdpuzzlePauseOverlay
            pauseNum={1}
            questionType="Opción múltiple · Edpuzzle"
            question="¿Por qué en Mesopotamia construyeron los zigurats con adobe y ladrillo en lugar de grandes bloques de piedra?"
            hint="Relaciona los recursos naturales de los ríos Tigris y Éufrates con las técnicas constructivas."
          />
        </Sequence>

        {/* Acto 3A (125–152s): Sociedad Egipcia y Evolución */}
        <Sequence name="Acto 3A - Sociedad Egipcia" from={125 * fps} durationInFrames={27 * fps}>
          <EgyptSocietyEvolutionScene />
        </Sequence>

        {/* Acto 3B (152–172s): Mastaba de Mereruka en Saqqara */}
        <Sequence name="Acto 3B - Mastaba Mereruka" from={152 * fps} durationInFrames={20 * fps}>
          <LoopedClipStage
            src="clips/b2_flow_04_mastaba_mereruka.mp4"
            clipDurationSec={8}
            kicker="ANTIGUO EGIPTO · SAQQARA (c. 2340 a. C.)"
            headline="La Mastaba del Visir Mereruka"
            detail="Más de 30 salas decoradas con relieves de agricultura, pesca y artesanía: ventanas a la vida cotidiana."
            badgeColor={PALETTE.gold}
          />
        </Sequence>

        {/* Acto 3C (172–190s): Modelo 3D Mastaba */}
        <Sequence name="Acto 3C - Modelo 3D Mastaba" from={172 * fps} durationInFrames={18 * fps}>
          <LoopedClipStage
            src="clips/b2_3d_02_mastaba.mp4"
            clipDurationSec={5.5}
            kicker="MODELO 3D REAL · ANATOMÍA DE UNA MASTABA"
            headline="Planta Rectangular y Muros en Talud"
            detail="Cubierta plana y paredes inclinadas que aseguran estabilidad sobre las cámaras subterráneas."
            badgeColor={PALETTE.teal}
          />
        </Sequence>

        {/* PAUSA EDPUZZLE #2 (190–195s) */}
        <Sequence name="Pausa Edpuzzle 2" from={190 * fps} durationInFrames={5 * fps}>
          <EdpuzzlePauseOverlay
            pauseNum={2}
            questionType="Opción múltiple · Edpuzzle"
            question="¿Qué información histórica valiosa nos ofrecen los relieves del interior de la Mastaba de Mereruka?"
            hint="No solo muestran rituales de la muerte: también documentan cómo vivía y trabajaba la sociedad egipcia."
          />
        </Sequence>

        {/* Acto 4A (195–227s): Construcción Pirámides de Guiza */}
        <Sequence name="Acto 4A - Construcción Guiza" from={195 * fps} durationInFrames={32 * fps}>
          <LoopedClipStage
            src="clips/b2_flow_05_construccion_guiza.mp4"
            clipDurationSec={8}
            kicker="MESETA DE GUIZA · KEOPS, KEFRÉN Y MICERINOS"
            headline="+2.000.000 de Bloques de Piedra"
            detail="Base cuadrada orientada astronómicamente, geometría matemática y extraordinaria organización estatal."
            badgeColor={PALETTE.gold}
          />
        </Sequence>

        {/* Acto 4B (227–255s): Modelo 3D Pirámide + Caliza de Tura */}
        <Sequence name="Acto 4B - Modelo 3D Caliza Tura" from={227 * fps} durationInFrames={28 * fps}>
          <LoopedClipStage
            src="clips/b2_3d_03_piramide_tura.mp4"
            clipDurationSec={5.5}
            kicker="MODELO 3D REAL · DETALLE EN LA CÚSPIDE"
            headline="El Último Resto de Caliza Blanca de Tura"
            detail="Observa la punta más lisa: así relucía originalmente toda la pirámide bajo el sol del desierto."
            badgeColor={PALETTE.teal}
          />
        </Sequence>

        {/* PAUSA EDPUZZLE #3 (255–260s) */}
        <Sequence name="Pausa Edpuzzle 3" from={255 * fps} durationInFrames={5 * fps}>
          <EdpuzzlePauseOverlay
            pauseNum={3}
            questionType="Opción múltiple · Edpuzzle"
            question="¿Cuál es la diferencia principal en forma y función social entre una mastaba y las pirámides de Guiza?"
            hint="Compara el perfil (cubierta plana con muros en talud vs. 4 caras triangulares) y a quién estaban destinadas."
          />
        </Sequence>

        {/* Acto 5A (260–278s): Trío 3D Mesopotamia y Egipto */}
        <Sequence name="Acto 5A - Trío 3D Fluviales" from={260 * fps} durationInFrames={18 * fps}>
          <LoopedClipStage
            src="clips/b2_3d_04_trio_final.mp4"
            clipDurationSec={5.5}
            kicker="MESOPOTAMIA Y EGIPTO · MODELOS 3D"
            headline="Tres Monumentos · Dos Grandes Ríos"
            detail="Etemenanki, Mastaba de Mereruka y Pirámides de Guiza: arquitectura como imagen del poder."
            badgeColor={PALETTE.gold}
          />
        </Sequence>

        {/* Acto 5B (278–295s): Comparativa DUA */}
        <Sequence name="Acto 5B - Comparativa DUA" from={278 * fps} durationInFrames={17 * fps}>
          <SummaryChecklistStage
            kicker="RESUMEN COMPARATIVO · BLOQUE 02"
            title="Mesopotamia vs. Antiguo Egipto en un Vistazo"
            items={[
              {
                icon: "🧱",
                heading: "Zigurat (Mesopotamia)",
                body: "Adobe y ladrillo vidriado · Templo escalonado religioso hacia los dioses.",
                accent: PALETTE.amber,
              },
              {
                icon: "🏺",
                heading: "Mastaba (Egipto)",
                body: "Piedra y ladrillo · Tumba de nobles con techo plano, muros en talud y relieves.",
                accent: PALETTE.teal,
              },
              {
                icon: "🔺",
                heading: "Pirámide (Egipto)",
                body: "Millones de sillares + caliza de Tura · Tumba monumental para el faraón.",
                accent: PALETTE.gold,
              },
            ]}
            footerNote="👉 Gira los tres modelos 3D en la Web EVA y continúa al Bloque 03 (Antigua Grecia)."
          />
        </Sequence>

        {/* PAUSA EDPUZZLE #4 (295–300s) */}
        <Sequence name="Pausa Edpuzzle 4 - Reflexión" from={295 * fps} durationInFrames={5 * fps}>
          <EdpuzzlePauseOverlay
            pauseNum={4}
            questionType="Pregunta abierta · Aula Invertida"
            question="¿Qué tiene más en común un zigurat con una pirámide: su forma o su significado político y religioso? Justifica tu respuesta."
            hint="Responderás en Edpuzzle y contrastaremos argumentos en nuestro taller comparado en clase."
          />
        </Sequence>
      </Track>

      <TopFlippedBar
        bloqueLabel="BLOQUE 02 · 5 MIN"
        titulo="Mesopotamia y Antiguo Egipto"
        chapters={CHAPTERS_B2}
      />
      <DuaCaptionsBar lines={CAPTIONS_B2} />
    </AbsoluteFill>
  );
};
