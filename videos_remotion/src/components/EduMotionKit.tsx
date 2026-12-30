import React from "react";
import {
  AbsoluteFill,
  Easing,
  Interactive,
  interpolate,
  Loop,
  Sequence,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio, Video } from "@remotion/media";
import { loadFont as loadCinzel } from "@remotion/google-fonts/Cinzel";
import { loadFont as loadPlusJakarta } from "@remotion/google-fonts/PlusJakartaSans";

export const { fontFamily: DISPLAY_FONT } = loadCinzel("normal", {
  weights: ["600", "700"],
  subsets: ["latin"],
});

export const { fontFamily: BODY_FONT } = loadPlusJakarta("normal", {
  weights: ["400", "600", "700", "800"],
  subsets: ["latin"],
});

export const PALETTE = {
  brand: "#E04A14",
  gold: "#F4C15D",
  amber: "#FF9E3D",
  teal: "#3CE0C8",
  cobalt: "#5CA8FF",
  coral: "#FF6B6B",
  cream: "#FFF8EC",
  darkBg: "#0D1017",
  panelBg: "rgba(12, 14, 22, 0.86)",
};

export interface CaptionLine {
  startSec: number;
  endSec: number;
  text: string;
  highlight?: string;
}

export interface ChapterMarker {
  label: string;
  startSec: number;
  endSec: number;
}

// -----------------------------------------------------------------------------
// 1. TOP FLIPPED CLASSROOM CHAPTER BAR (Shows Block, Active Act & Progress)
// -----------------------------------------------------------------------------
export const TopFlippedBar: React.FC<{
  bloqueLabel: string;
  titulo: string;
  chapters: ChapterMarker[];
}> = ({ bloqueLabel, titulo, chapters }) => {
  const frame = useCurrentFrame();
  const { durationInFrames, fps } = useVideoConfig();
  const sec = frame / fps;
  const progress = Math.min(1, Math.max(0, frame / durationInFrames));
  const activeIdx = chapters.findIndex((c) => sec >= c.startSec && sec < c.endSec);

  return (
    <div
      style={{
        position: "absolute",
        top: 28,
        left: 48,
        right: 48,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 20,
        opacity: interpolate(frame, [0, 18], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
          easing: Easing.bezier(0.16, 1, 0.3, 1),
        }),
        pointerEvents: "none",
        zIndex: 40,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 14,
          padding: "10px 22px",
          borderRadius: 999,
          backgroundColor: "rgba(12, 14, 22, 0.78)",
          border: "1px solid rgba(244, 193, 93, 0.42)",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.42)",
        }}
      >
        <span
          style={{
            fontFamily: BODY_FONT,
            fontSize: 15,
            fontWeight: 800,
            letterSpacing: "0.14em",
            color: PALETTE.gold,
          }}
        >
          {bloqueLabel}
        </span>
        <span style={{ color: "rgba(255,248,236,0.3)" }}>|</span>
        <span
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 19,
            fontWeight: 700,
            color: PALETTE.cream,
          }}
        >
          {titulo}
        </span>
      </div>

      {/* Act Pills + Overall Bar */}
      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 8 }}>
        <div style={{ display: "flex", gap: 8, alignItems: "center" }}>
          {chapters.map((ch, idx) => {
            const isCurrent = idx === activeIdx;
            const isPast = sec >= ch.endSec;
            return (
              <div
                key={ch.label}
                style={{
                  padding: "4px 12px",
                  borderRadius: 999,
                  fontFamily: BODY_FONT,
                  fontSize: 13,
                  fontWeight: 700,
                  backgroundColor: isCurrent
                    ? "rgba(224, 74, 20, 0.92)"
                    : isPast
                      ? "rgba(60, 224, 200, 0.22)"
                      : "rgba(12, 14, 22, 0.72)",
                  border: isCurrent
                    ? "1px solid #F4C15D"
                    : isPast
                      ? "1px solid rgba(60, 224, 200, 0.55)"
                      : "1px solid rgba(255,255,255,0.16)",
                  color: isCurrent ? "#FFFFFF" : isPast ? PALETTE.teal : "rgba(255,248,236,0.72)",
                }}
              >
                {ch.label}
              </div>
            );
          })}
          <span
            style={{
              marginLeft: 8,
              fontFamily: BODY_FONT,
              fontSize: 14,
              fontWeight: 700,
              color: "rgba(255,248,236,0.85)",
              textShadow: "0 2px 6px rgba(0,0,0,0.75)",
            }}
          >
            1.º ESO · 04MTIC
          </span>
        </div>

        <div
          style={{
            width: 340,
            height: 5,
            borderRadius: 999,
            backgroundColor: "rgba(255,255,255,0.16)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${progress * 100}%`,
              height: "100%",
              background: "linear-gradient(90deg, #E04A14 0%, #F4C15D 100%)",
            }}
          />
        </div>
      </div>
    </div>
  );
};

// -----------------------------------------------------------------------------
// 2. DUA HIGH-CONTRAST SUBTITLE BAR (With Automatic Keyword Highlight)
// -----------------------------------------------------------------------------
export const DuaCaptionsBar: React.FC<{ lines: CaptionLine[] }> = ({ lines }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const active = lines.find((l) => sec >= l.startSec && sec < l.endSec);
  if (!active) return null;

  const opacity = interpolate(
    sec,
    [active.startSec, active.startSec + 0.16, active.endSec - 0.16, active.endSec],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" },
  );

  const renderHighlighted = (text: string, keyword?: string) => {
    if (!keyword) return text;
    const idx = text.toLowerCase().indexOf(keyword.toLowerCase());
    if (idx === -1) return text;
    const before = text.slice(0, idx);
    const match = text.slice(idx, idx + keyword.length);
    const after = text.slice(idx + keyword.length);
    return (
      <>
        {before}
        <span style={{ color: PALETTE.gold, fontWeight: 800 }}>{match}</span>
        {after}
      </>
    );
  };

  return (
    <div
      style={{
        position: "absolute",
        bottom: 38,
        left: 96,
        right: 96,
        display: "flex",
        justifyContent: "center",
        opacity,
        pointerEvents: "none",
        zIndex: 45,
      }}
    >
      <div
        style={{
          padding: "16px 34px",
          borderRadius: 16,
          backgroundColor: "rgba(9, 11, 18, 0.90)",
          border: "1.5px solid rgba(244, 193, 93, 0.34)",
          boxShadow: "0 12px 34px rgba(0, 0, 0, 0.62)",
          maxWidth: 1520,
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontFamily: BODY_FONT,
            fontSize: 32,
            fontWeight: 600,
            lineHeight: 1.34,
            color: "#FFFFFF",
          }}
        >
          {renderHighlighted(active.text, active.highlight)}
        </span>
      </div>
    </div>
  );
};

// -----------------------------------------------------------------------------
// 3. EDPUZZLE 5-SECOND ACTIVE PAUSE MARKER (For Álvaro & Henry's Questions!)
// -----------------------------------------------------------------------------
export const EdpuzzlePauseOverlay: React.FC<{
  pauseNum: number;
  totalPauses?: number;
  questionType: string;
  question: string;
  hint: string;
}> = ({ pauseNum, totalPauses = 4, questionType, question, hint }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const pct = Math.min(1, Math.max(0, frame / durationInFrames));
  const circumference = 2 * Math.PI * 34;

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 50% 42%, #2B160F 0%, #140D0B 58%, #08090E 100%)",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        padding: 72,
        opacity: interpolate(frame, [0, Math.round(0.35 * fps), durationInFrames - Math.round(0.35 * fps), durationInFrames], [0, 1, 1, 0], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      <Interactive.Div
        name={`Edpuzzle Pause ${pauseNum}`}
        style={{
          width: 1420,
          padding: "52px 62px",
          borderRadius: 28,
          backgroundColor: "rgba(14, 16, 24, 0.94)",
          border: "2.5px solid #F4C15D",
          boxShadow: "0 26px 70px rgba(0, 0, 0, 0.72)",
          display: "flex",
          flexDirection: "column",
          gap: 24,
          scale: interpolate(frame, [0, Math.round(0.45 * fps)], [0.94, 1], {
            extrapolateLeft: "clamp",
            extrapolateRight: "clamp",
            easing: Easing.bezier(0.16, 1, 0.3, 1),
          }),
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div style={{ display: "flex", alignItems: "center", gap: 16 }}>
            <div
              style={{
                padding: "10px 24px",
                borderRadius: 999,
                backgroundColor: "#E04A14",
                color: "#FFFFFF",
                fontFamily: BODY_FONT,
                fontSize: 20,
                fontWeight: 800,
                letterSpacing: "0.14em",
              }}
            >
              ⏸ PAUSA ACTIVA · EDPUZZLE {pauseNum}/{totalPauses}
            </div>
            <span
              style={{
                padding: "8px 18px",
                borderRadius: 999,
                border: "1px solid rgba(60,224,200,0.5)",
                backgroundColor: "rgba(60,224,200,0.12)",
                color: PALETTE.teal,
                fontFamily: BODY_FONT,
                fontSize: 18,
                fontWeight: 700,
              }}
            >
              {questionType}
            </span>
          </div>

          <svg width={84} height={84} viewBox="0 0 84 84">
            <circle cx={42} cy={42} r={34} fill="none" stroke="rgba(255,255,255,0.15)" strokeWidth={6} />
            <circle
              cx={42}
              cy={42}
              r={34}
              fill="none"
              stroke="#F4C15D"
              strokeWidth={6}
              strokeDasharray={circumference}
              strokeDashoffset={circumference * pct}
              strokeLinecap="round"
              transform="rotate(-90 42 42)"
            />
            <text
              x={42}
              y={49}
              textAnchor="middle"
              fill="#FFF8EC"
              fontFamily={BODY_FONT}
              fontSize={22}
              fontWeight={800}
            >
              {Math.max(1, Math.ceil((durationInFrames - frame) / fps))}s
            </text>
          </svg>
        </div>

        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 44,
            fontWeight: 700,
            lineHeight: 1.25,
            color: "#FFF8EC",
          }}
        >
          {question}
        </div>

        <div
          style={{
            fontFamily: BODY_FONT,
            fontSize: 22,
            fontWeight: 600,
            color: "rgba(255, 248, 236, 0.80)",
            borderLeft: "4px solid #3CE0C8",
            paddingLeft: 18,
          }}
        >
          {hint}
        </div>
      </Interactive.Div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// 4. LOOPED CINEMATIC VIDEO CLIP BEAT (Zero Black Frames Across Longer Beats)
// -----------------------------------------------------------------------------
export const LoopedClipStage: React.FC<{
  src: string;
  clipDurationSec: number;
  kicker?: string;
  headline?: string;
  detail?: string;
  badgeColor?: string;
  children?: React.ReactNode;
}> = ({
  src,
  clipDurationSec,
  kicker,
  headline,
  detail,
  badgeColor = PALETTE.gold,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        backgroundColor: "#0B0E14",
        opacity: interpolate(frame, [0, Math.round(0.45 * fps)], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
      }}
    >
      <Loop durationInFrames={Math.max(24, Math.round(clipDurationSec * fps))}>
        <Video
          src={staticFile(src)}
          muted
          style={{ width: "100%", height: "100%" }}
          objectFit="cover"
        />
      </Loop>

      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(10,12,18,0.52) 0%, rgba(10,12,18,0.08) 36%, rgba(10,12,18,0.74) 100%)",
        }}
      />

      {headline && (
        <div
          style={{
            position: "absolute",
            left: 56,
            top: 118,
            maxWidth: 680,
            padding: "20px 28px",
            borderRadius: 18,
            backgroundColor: "rgba(10, 13, 20, 0.86)",
            borderLeft: `5px solid ${badgeColor}`,
            boxShadow: "0 16px 42px rgba(0, 0, 0, 0.58)",
            translate: interpolate(frame, [0, Math.round(0.6 * fps)], ["-28px 0px", "0px 0px"], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
              easing: Easing.bezier(0.16, 1, 0.3, 1),
            }),
          }}
        >
          {kicker && (
            <div
              style={{
                fontFamily: BODY_FONT,
                fontSize: 16,
                fontWeight: 800,
                letterSpacing: "0.16em",
                color: badgeColor,
                marginBottom: 6,
              }}
            >
              {kicker}
            </div>
          )}
          <div
            style={{
              fontFamily: DISPLAY_FONT,
              fontSize: 36,
              fontWeight: 700,
              color: PALETTE.cream,
              lineHeight: 1.12,
            }}
          >
            {headline}
          </div>
          {detail && (
            <div
              style={{
                fontFamily: BODY_FONT,
                fontSize: 20,
                fontWeight: 500,
                color: "rgba(255,248,236,0.88)",
                marginTop: 8,
                lineHeight: 1.38,
              }}
            >
              {detail}
            </div>
          )}
        </div>
      )}

      {children}
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// 5. BACKGROUND SOUNDTRACK + OPTIONAL ELEVENLABS VOICEOVER TRACK
// -----------------------------------------------------------------------------
export const AudioBed04: React.FC<{
  musicSrc: string;
  musicLoopSec: number;
  voiceSrc?: string;
}> = ({ musicSrc, musicLoopSec, voiceSrc }) => {
  const { fps, durationInFrames } = useVideoConfig();

  return (
    <>
      <Loop durationInFrames={Math.round(musicLoopSec * fps)}>
        <Audio
          src={staticFile(musicSrc)}
          volume={(f) => {
            const fadeOutStart = Math.max(0, durationInFrames - Math.round(2.5 * fps));
            if (f < Math.round(1.0 * fps)) {
              return interpolate(f, [0, Math.round(1.0 * fps)], [0.05, 0.16], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
            }
            if (f > fadeOutStart) {
              return interpolate(f, [fadeOutStart, durationInFrames], [0.16, 0], {
                extrapolateLeft: "clamp",
                extrapolateRight: "clamp",
              });
            }
            return 0.16;
          }}
        />
      </Loop>
      {voiceSrc && (
        <Sequence from={0} layout="none">
          <Audio src={staticFile(voiceSrc)} volume={1.0} />
        </Sequence>
      )}
    </>
  );
};

// -----------------------------------------------------------------------------
// 6. REUSABLE OPENING / SUMMARY PROCEDURAL CARDS
// -----------------------------------------------------------------------------
export const SummaryChecklistStage: React.FC<{
  kicker: string;
  title: string;
  items: { icon: string; heading: string; body: string; accent: string }[];
  footerNote: string;
}> = ({ kicker, title, items, footerNote }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  return (
    <AbsoluteFill
      style={{
        background:
          "radial-gradient(circle at 25% 28%, #26150E 0%, #10131C 58%, #07090E 100%)",
        padding: "120px 72px 150px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 28,
      }}
    >
      <div>
        <div
          style={{
            fontFamily: BODY_FONT,
            fontSize: 18,
            fontWeight: 800,
            letterSpacing: "0.18em",
            color: PALETTE.gold,
            marginBottom: 8,
          }}
        >
          {kicker}
        </div>
        <div
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 50,
            fontWeight: 700,
            color: PALETTE.cream,
            lineHeight: 1.1,
          }}
        >
          {title}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: `repeat(${items.length}, 1fr)`, gap: 24 }}>
        {items.map((it, idx) => {
          const delay = Math.round((0.4 + idx * 0.55) * fps);
          return (
            <div
              key={it.heading}
              style={{
                padding: "28px 28px",
                borderRadius: 20,
                backgroundColor: "rgba(16, 20, 30, 0.90)",
                borderTop: `5px solid ${it.accent}`,
                boxShadow: "0 18px 46px rgba(0,0,0,0.52)",
                display: "flex",
                flexDirection: "column",
                gap: 12,
                opacity: interpolate(frame, [delay, delay + 14], [0, 1], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                }),
                translate: interpolate(frame, [delay, delay + 16], ["0px 26px", "0px 0px"], {
                  extrapolateLeft: "clamp",
                  extrapolateRight: "clamp",
                  easing: Easing.bezier(0.16, 1, 0.3, 1),
                }),
              }}
            >
              <div style={{ fontSize: 38 }}>{it.icon}</div>
              <div style={{ fontFamily: DISPLAY_FONT, fontSize: 27, fontWeight: 700, color: it.accent }}>
                {it.heading}
              </div>
              <div style={{ fontFamily: BODY_FONT, fontSize: 20, lineHeight: 1.45, color: PALETTE.cream }}>
                {it.body}
              </div>
            </div>
          );
        })}
      </div>

      <div
        style={{
          alignSelf: "flex-start",
          padding: "14px 26px",
          borderRadius: 14,
          backgroundColor: "rgba(224, 74, 20, 0.22)",
          border: "1.5px solid rgba(244, 193, 93, 0.55)",
          fontFamily: BODY_FONT,
          fontSize: 21,
          fontWeight: 700,
          color: PALETTE.gold,
        }}
      >
        {footerNote}
      </div>
    </AbsoluteFill>
  );
};
