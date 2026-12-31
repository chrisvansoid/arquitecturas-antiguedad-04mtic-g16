import React from "react";
import {
  AbsoluteFill,
  Easing,
  Img,
  interpolate,
  Sequence,
  spring,
  staticFile,
  useCurrentFrame,
  useVideoConfig,
} from "remotion";
import { Audio } from "@remotion/media";

export const DISPLAY_FONT = '"Palatino Linotype", "Book Antiqua", Georgia, serif';
export const BODY_FONT = '"Segoe UI", system-ui, -apple-system, sans-serif';

export const PALETTE = {
  brand: "#E04A14",
  brandDeep: "#B8380B",
  brandDark: "#2A140C",
  gold: "#F2B749",
  amber: "#FF9E3D",
  teal: "#2DD4BF",
  cobalt: "#5CA8FF",
  coral: "#FF6B5A",
  cream: "#FAF6F0",
  parchment: "#F3ECE2",
  darkBg: "#110D0B",
  ink: "#231A16",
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

export interface HotspotPin {
  xPct: number;
  yPct: number;
  label: string;
  delaySec?: number;
  color?: string;
}

export type CameraRig =
  | "zoomIn"
  | "zoomOut"
  | "panLeftToRight"
  | "panRightToLeft"
  | "tilt3DLeft"
  | "tilt3DRight"
  | "detailTopLeft"
  | "detailCenterRight"
  | "detailBottomLeft";

// -----------------------------------------------------------------------------
// 1. TOP DYNAMIC CHAPTER & PROGRESS BAR (Editorial Dark Glass + Warm Gold)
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
        top: 24,
        left: 42,
        right: 42,
        display: "flex",
        alignItems: "center",
        justifyContent: "space-between",
        gap: 18,
        opacity: interpolate(frame, [0, 14], [0, 1], {
          extrapolateLeft: "clamp",
          extrapolateRight: "clamp",
        }),
        pointerEvents: "none",
        zIndex: 50,
      }}
    >
      <div
        style={{
          display: "flex",
          alignItems: "center",
          gap: 12,
          padding: "9px 20px",
          borderRadius: 999,
          backgroundColor: "rgba(22, 13, 10, 0.84)",
          border: "1.5px solid rgba(242, 183, 73, 0.5)",
          boxShadow: "0 8px 24px rgba(0, 0, 0, 0.45)",
        }}
      >
        <span
          style={{
            fontFamily: BODY_FONT,
            fontSize: 14,
            fontWeight: 900,
            letterSpacing: "0.14em",
            color: PALETTE.gold,
          }}
        >
          {bloqueLabel}
        </span>
        <span style={{ color: "rgba(250,246,240,0.32)" }}>|</span>
        <span
          style={{
            fontFamily: DISPLAY_FONT,
            fontSize: 18,
            fontWeight: 700,
            color: PALETTE.cream,
          }}
        >
          {titulo}
        </span>
      </div>

      <div style={{ display: "flex", flexDirection: "column", alignItems: "flex-end", gap: 6 }}>
        <div style={{ display: "flex", gap: 7, alignItems: "center" }}>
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
                  fontWeight: 800,
                  backgroundColor: isCurrent
                    ? PALETTE.brand
                    : isPast
                      ? "rgba(45, 212, 191, 0.24)"
                      : "rgba(22, 13, 10, 0.78)",
                  border: isCurrent
                    ? `1.5px solid ${PALETTE.gold}`
                    : isPast
                      ? "1px solid rgba(45, 212, 191, 0.6)"
                      : "1px solid rgba(255,255,255,0.18)",
                  color: isCurrent ? "#FFFFFF" : isPast ? PALETTE.teal : "rgba(250,246,240,0.75)",
                }}
              >
                {ch.label}
              </div>
            );
          })}
        </div>

        <div
          style={{
            width: 340,
            height: 5,
            borderRadius: 999,
            backgroundColor: "rgba(255,255,255,0.2)",
            overflow: "hidden",
          }}
        >
          <div
            style={{
              width: `${progress * 100}%`,
              height: "100%",
              background: `linear-gradient(90deg, ${PALETTE.brand} 0%, ${PALETTE.gold} 100%)`,
            }}
          />
        </div>
      </div>
    </div>
  );
};

// -----------------------------------------------------------------------------
// 2. DUA HIGH-CONTRAST SUBTITLE BAR (Keyword Highlight + Crisp Readability)
// -----------------------------------------------------------------------------
export const DuaCaptionsBar: React.FC<{ lines: CaptionLine[] }> = ({ lines }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();
  const sec = frame / fps;

  const active = lines.find((l) => sec >= l.startSec && sec < l.endSec);
  if (!active) return null;

  const opacity = interpolate(
    sec,
    [active.startSec, active.startSec + 0.14, active.endSec - 0.14, active.endSec],
    [0, 1, 1, 0],
    { extrapolateLeft: "clamp", extrapolateRight: "clamp" }
  );

  const renderHighlighted = (text: string, keyword?: string) => {
    if (!keyword) return text;
    const idx = text.toLowerCase().indexOf(keyword.toLowerCase());
    if (idx === -1) return text;
    return (
      <>
        {text.slice(0, idx)}
        <span style={{ color: PALETTE.gold, fontWeight: 800 }}>
          {text.slice(idx, idx + keyword.length)}
        </span>
        {text.slice(idx + keyword.length)}
      </>
    );
  };

  return (
    <div
      style={{
        position: "absolute",
        bottom: 30,
        left: 96,
        right: 96,
        display: "flex",
        justifyContent: "center",
        opacity,
        pointerEvents: "none",
        zIndex: 55,
      }}
    >
      <div
        style={{
          padding: "14px 32px",
          borderRadius: 16,
          backgroundColor: "rgba(15, 10, 8, 0.90)",
          border: "1.5px solid rgba(242, 183, 73, 0.44)",
          boxShadow: "0 12px 32px rgba(0, 0, 0, 0.62)",
          maxWidth: 1520,
          textAlign: "center",
        }}
      >
        <span
          style={{
            fontFamily: BODY_FONT,
            fontSize: 31,
            fontWeight: 600,
            lineHeight: 1.32,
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
// 3. ANIMATED CLÍO PRESENTER MEDALLION (Live Waveform Pulse + Reactive Entrance)
// -----------------------------------------------------------------------------
export const ClioPresenterBadge: React.FC<{
  quote?: string;
  tag?: string;
  position?: "bottomRight" | "topRight" | "leftCard";
}> = ({ quote, tag = "CLÍO · CRONISTA DEL PATRIMONIO", position = "bottomRight" }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const pop = spring({
    frame,
    fps,
    config: { damping: 14, stiffness: 140, mass: 0.7 },
  });

  // Subtle organic voice-ring bounce
  const wave1 = 0.5 + 0.5 * Math.sin(frame * 0.42);
  const wave2 = 0.5 + 0.5 * Math.sin(frame * 0.58 + 1.3);
  const wave3 = 0.5 + 0.5 * Math.sin(frame * 0.36 + 2.4);

  const posStyle: React.CSSProperties =
    position === "topRight"
      ? { top: 96, right: 48 }
      : position === "leftCard"
        ? { bottom: 166, left: 48 }
        : { bottom: 166, right: 48 };

  return (
    <div
      style={{
        position: "absolute",
        ...posStyle,
        display: "flex",
        alignItems: "center",
        gap: 16,
        padding: quote ? "12px 22px 12px 12px" : "8px 18px 8px 8px",
        borderRadius: 999,
        backgroundColor: "rgba(26, 14, 10, 0.92)",
        border: `2px solid ${PALETTE.gold}`,
        boxShadow: "0 16px 40px rgba(0, 0, 0, 0.55)",
        transform: `scale(${0.82 + 0.18 * pop}) translateY(${(1 - pop) * 24}px)`,
        opacity: pop,
        maxWidth: 660,
        zIndex: 48,
      }}
    >
      <div style={{ position: "relative", width: 84, height: 84, flexShrink: 0 }}>
        <div
          style={{
            position: "absolute",
            inset: -4 - wave1 * 5,
            borderRadius: "50%",
            border: `2.5px solid rgba(242, 183, 73, ${0.35 + wave1 * 0.45})`,
          }}
        />
        <Img
          src={staticFile("art04/clio_cronista.jpg")}
          style={{
            width: 84,
            height: 84,
            borderRadius: "50%",
            objectFit: "cover",
            border: `3px solid ${PALETTE.brand}`,
          }}
        />
      </div>

      <div style={{ display: "flex", flexDirection: "column", gap: 4 }}>
        <div style={{ display: "flex", alignItems: "center", gap: 10 }}>
          <span
            style={{
              fontFamily: BODY_FONT,
              fontSize: 13,
              fontWeight: 900,
              letterSpacing: "0.14em",
              color: PALETTE.gold,
            }}
          >
            {tag}
          </span>
          {/* Live animated mini equalizer */}
          <div style={{ display: "flex", alignItems: "flex-end", gap: 3, height: 14 }}>
            <div style={{ width: 3, height: 4 + wave1 * 10, backgroundColor: PALETTE.teal, borderRadius: 2 }} />
            <div style={{ width: 3, height: 4 + wave2 * 10, backgroundColor: PALETTE.gold, borderRadius: 2 }} />
            <div style={{ width: 3, height: 4 + wave3 * 10, backgroundColor: PALETTE.brand, borderRadius: 2 }} />
          </div>
        </div>
        {quote && (
          <div
            style={{
              fontFamily: BODY_FONT,
              fontSize: 19,
              fontWeight: 700,
              color: PALETTE.cream,
              lineHeight: 1.28,
            }}
          >
            {quote}
          </div>
        )}
      </div>
    </div>
  );
};

// -----------------------------------------------------------------------------
// 4. DYNAMIC 3D-PERSPECTIVE WATERCOLOR CAMERA SHOT + ANIMATED HOTSPOT PINS
// -----------------------------------------------------------------------------
export const DynamicWatercolorShot: React.FC<{
  src: string;
  rig?: CameraRig;
  kicker?: string;
  headline?: string;
  detail?: string;
  badgeColor?: string;
  statBig?: string;
  statLabel?: string;
  hotspots?: HotspotPin[];
  showClio?: boolean;
  clioQuote?: string;
  children?: React.ReactNode;
}> = ({
  src,
  rig = "zoomIn",
  kicker,
  headline,
  detail,
  badgeColor = PALETTE.gold,
  statBig,
  statLabel,
  hotspots = [],
  showClio = false,
  clioQuote,
  children,
}) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const progress = Math.min(1, Math.max(0, frame / Math.max(1, durationInFrames)));
  const easeProgress = Easing.bezier(0.25, 0.1, 0.25, 1)(progress);

  // Camera rig kinematics (3D perspective, pan, zoom, detail crops!)
  let scale = 1.05;
  let tx = 0;
  let ty = 0;
  let rotY = 0;
  let rotX = 0;

  switch (rig) {
    case "zoomIn":
      scale = interpolate(easeProgress, [0, 1], [1.04, 1.22]);
      ty = interpolate(easeProgress, [0, 1], [12, -16]);
      break;
    case "zoomOut":
      scale = interpolate(easeProgress, [0, 1], [1.26, 1.04]);
      tx = interpolate(easeProgress, [0, 1], [-18, 12]);
      break;
    case "panLeftToRight":
      scale = 1.24;
      tx = interpolate(easeProgress, [0, 1], [95, -95]);
      rotY = interpolate(easeProgress, [0, 1], [-3.2, 3.2]);
      break;
    case "panRightToLeft":
      scale = 1.24;
      tx = interpolate(easeProgress, [0, 1], [-95, 95]);
      rotY = interpolate(easeProgress, [0, 1], [3.2, -3.2]);
      break;
    case "tilt3DLeft":
      scale = interpolate(easeProgress, [0, 1], [1.14, 1.24]);
      rotY = interpolate(easeProgress, [0, 1], [6.5, -2.5]);
      rotX = interpolate(easeProgress, [0, 1], [2.2, -1.2]);
      break;
    case "tilt3DRight":
      scale = interpolate(easeProgress, [0, 1], [1.12, 1.25]);
      rotY = interpolate(easeProgress, [0, 1], [-6.5, 2.5]);
      rotX = interpolate(easeProgress, [0, 1], [-1.5, 2.0]);
      break;
    case "detailTopLeft":
      scale = interpolate(easeProgress, [0, 1], [1.34, 1.48]);
      tx = interpolate(easeProgress, [0, 1], [150, 110]);
      ty = interpolate(easeProgress, [0, 1], [105, 65]);
      break;
    case "detailCenterRight":
      scale = interpolate(easeProgress, [0, 1], [1.34, 1.50]);
      tx = interpolate(easeProgress, [0, 1], [-165, -120]);
      ty = interpolate(easeProgress, [0, 1], [20, -25]);
      break;
    case "detailBottomLeft":
      scale = interpolate(easeProgress, [0, 1], [1.32, 1.46]);
      tx = interpolate(easeProgress, [0, 1], [140, 105]);
      ty = interpolate(easeProgress, [0, 1], [-95, -60]);
      break;
  }

  const enterOpacity = interpolate(frame, [0, Math.round(0.28 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  const cardPop = spring({
    frame: Math.max(0, frame - 4),
    fps,
    config: { damping: 16, stiffness: 150 },
  });

  return (
    <AbsoluteFill
      style={{
        backgroundColor: PALETTE.darkBg,
        opacity: enterOpacity,
        perspective: 1400,
        overflow: "hidden",
      }}
    >
      {/* 3D Perspective Camera Layer */}
      <AbsoluteFill
        style={{
          transform: `translate3d(${tx}px, ${ty}px, 0px) scale(${scale}) rotateY(${rotY}deg) rotateX(${rotX}deg)`,
          transformOrigin: "center center",
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
          }}
        />
      </AbsoluteFill>

      {/* Subtle architectural editorial frame & cinematic depth vignette */}
      <AbsoluteFill
        style={{
          background:
            "linear-gradient(180deg, rgba(16,10,8,0.46) 0%, rgba(16,10,8,0.06) 28%, rgba(16,10,8,0.12) 66%, rgba(16,10,8,0.72) 100%)",
        }}
      />

      {/* Subtle animated floating parchment dust motes */}
      <svg
        width={1920}
        height={1080}
        viewBox="0 0 1920 1080"
        style={{ position: "absolute", inset: 0, pointerEvents: "none", opacity: 0.36 }}
      >
        {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => {
          const cx = ((i * 257 + frame * (0.9 + (i % 3) * 0.4)) % 1920);
          const cy = ((i * 173 + Math.sin(frame * 0.04 + i) * 42) % 920) + 60;
          return <circle key={i} cx={cx} cy={cy} r={2.2 + (i % 3)} fill={PALETTE.gold} />;
        })}
      </svg>

      {/* Animated Architectural Hotspot Pins */}
      {hotspots.map((pin, idx) => {
        const delayF = Math.round((pin.delaySec ?? 0.6 + idx * 0.8) * fps);
        const pinPop = spring({
          frame: Math.max(0, frame - delayF),
          fps,
          config: { damping: 14, stiffness: 170 },
        });
        const pulse = 1 + 0.32 * Math.sin((frame - delayF) * 0.16);
        const pinColor = pin.color || PALETTE.gold;

        return (
          <div
            key={pin.label}
            style={{
              position: "absolute",
              left: `${pin.xPct}%`,
              top: `${pin.yPct}%`,
              transform: `translate(-50%, -50%) scale(${pinPop})`,
              opacity: pinPop,
              display: "flex",
              alignItems: "center",
              gap: 12,
              zIndex: 42,
            }}
          >
            <div style={{ position: "relative", width: 28, height: 28 }}>
              <div
                style={{
                  position: "absolute",
                  inset: -6,
                  borderRadius: "50%",
                  border: `2.5px solid ${pinColor}`,
                  transform: `scale(${pulse})`,
                  opacity: 0.72,
                }}
              />
              <div
                style={{
                  width: 28,
                  height: 28,
                  borderRadius: "50%",
                  backgroundColor: PALETTE.brand,
                  border: "3px solid #FFFFFF",
                  boxShadow: "0 4px 14px rgba(0,0,0,0.65)",
                }}
              />
            </div>
            <div
              style={{
                padding: "8px 18px",
                borderRadius: 12,
                backgroundColor: "rgba(18, 11, 8, 0.90)",
                border: `1.5px solid ${pinColor}`,
                color: PALETTE.cream,
                fontFamily: BODY_FONT,
                fontSize: 20,
                fontWeight: 800,
                whiteSpace: "nowrap",
                boxShadow: "0 10px 26px rgba(0,0,0,0.58)",
              }}
            >
              {pin.label}
            </div>
          </div>
        );
      })}

      {/* Editorial Kinetic Headline Card */}
      {headline && (
        <div
          style={{
            position: "absolute",
            left: 52,
            top: 106,
            maxWidth: 660,
            padding: "20px 28px",
            borderRadius: 20,
            backgroundColor: "rgba(20, 12, 9, 0.88)",
            borderLeft: `6px solid ${badgeColor}`,
            boxShadow: "0 18px 46px rgba(0, 0, 0, 0.58)",
            transform: `translateX(${(1 - cardPop) * -44}px)`,
            opacity: cardPop,
            zIndex: 44,
          }}
        >
          {kicker && (
            <div
              style={{
                fontFamily: BODY_FONT,
                fontSize: 15,
                fontWeight: 900,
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
              fontSize: 38,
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
                color: "rgba(250,246,240,0.88)",
                marginTop: 8,
                lineHeight: 1.38,
              }}
            >
              {detail}
            </div>
          )}
        </div>
      )}

      {/* Punchy Kinetic Stat Badge (Top Right) */}
      {statBig && (
        <div
          style={{
            position: "absolute",
            right: 52,
            top: 106,
            padding: "18px 28px",
            borderRadius: 20,
            backgroundColor: "rgba(224, 74, 20, 0.92)",
            border: `2px solid ${PALETTE.gold}`,
            boxShadow: "0 16px 40px rgba(0,0,0,0.52)",
            textAlign: "right",
            transform: `scale(${0.84 + 0.16 * cardPop})`,
            opacity: cardPop,
            zIndex: 44,
          }}
        >
          <div style={{ fontFamily: DISPLAY_FONT, fontSize: 44, fontWeight: 900, color: "#FFFFFF", lineHeight: 1 }}>
            {statBig}
          </div>
          {statLabel && (
            <div style={{ fontFamily: BODY_FONT, fontSize: 15, fontWeight: 800, letterSpacing: "0.12em", color: PALETTE.gold, marginTop: 4 }}>
              {statLabel}
            </div>
          )}
        </div>
      )}

      {showClio && <ClioPresenterBadge quote={clioQuote} />}
      {children}
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// 5. SPLIT-SCREEN EDITORIAL MOTION STAGE (Watercolor Left + Kinetic Panel Right)
// -----------------------------------------------------------------------------
export const SplitShowcaseStage: React.FC<{
  src: string;
  rig?: CameraRig;
  kicker: string;
  title: string;
  bullets: { badge: string; text: string; accent?: string }[];
  flip?: boolean;
  showClio?: boolean;
}> = ({ src, rig = "zoomIn", kicker, title, bullets, flip = false, showClio = false }) => {
  const frame = useCurrentFrame();
  const { fps, durationInFrames } = useVideoConfig();
  const p = Math.min(1, frame / Math.max(1, durationInFrames));
  const imgScale = interpolate(p, [0, 1], [1.06, 1.2]);
  const imgShift = interpolate(p, [0, 1], rig === "panRightToLeft" ? [32, -32] : [-32, 32]);

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 25% 30%, #2B1710 0%, #141013 62%, #0A090C 100%)",
        padding: "106px 54px 136px",
        display: "grid",
        gridTemplateColumns: flip ? "0.95fr 1.05fr" : "1.05fr 0.95fr",
        gap: 36,
        alignItems: "center",
      }}
    >
      {/* Watercolor Plate Panel */}
      <div
        style={{
          order: flip ? 2 : 1,
          height: "100%",
          borderRadius: 24,
          overflow: "hidden",
          border: `2.5px solid rgba(242, 183, 73, 0.52)`,
          boxShadow: "0 24px 60px rgba(0, 0, 0, 0.62)",
          position: "relative",
        }}
      >
        <Img
          src={staticFile(src)}
          style={{
            width: "100%",
            height: "100%",
            objectFit: "cover",
            transform: `scale(${imgScale}) translateX(${imgShift}px)`,
          }}
        />
      </div>

      {/* Kinetic Knowledge Cards Panel */}
      <div style={{ order: flip ? 1 : 2, display: "flex", flexDirection: "column", gap: 18 }}>
        <div>
          <div style={{ fontFamily: BODY_FONT, fontSize: 16, fontWeight: 900, letterSpacing: "0.18em", color: PALETTE.gold }}>
            {kicker}
          </div>
          <div style={{ fontFamily: DISPLAY_FONT, fontSize: 44, fontWeight: 700, color: PALETTE.cream, lineHeight: 1.12, marginTop: 6 }}>
            {title}
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: 16, marginTop: 6 }}>
          {bullets.map((b, idx) => {
            const delay = Math.round((0.35 + idx * 0.9) * fps);
            const pop = spring({
              frame: Math.max(0, frame - delay),
              fps,
              config: { damping: 16, stiffness: 150 },
            });
            const col = b.accent || PALETTE.teal;
            return (
              <div
                key={b.badge}
                style={{
                  padding: "20px 24px",
                  borderRadius: 18,
                  backgroundColor: "rgba(255, 248, 236, 0.07)",
                  borderLeft: `5px solid ${col}`,
                  transform: `translateX(${(1 - pop) * 34}px)`,
                  opacity: pop,
                }}
              >
                <div style={{ fontFamily: BODY_FONT, fontSize: 14, fontWeight: 900, letterSpacing: "0.14em", color: col }}>
                  {b.badge}
                </div>
                <div style={{ fontFamily: BODY_FONT, fontSize: 22, fontWeight: 600, color: PALETTE.cream, marginTop: 4, lineHeight: 1.38 }}>
                  {b.text}
                </div>
              </div>
            );
          })}
        </div>
      </div>

      {showClio && <ClioPresenterBadge position="topRight" />}
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// 6. ANIMATED GEOGRAPHICAL MAP FLYOVER (Mediterranean, Atlantic & Fertile Crescent)
// -----------------------------------------------------------------------------
export const AntiquityMapFlyover: React.FC<{
  kicker: string;
  title: string;
  focusIds: string[];
  routePair?: [string, string];
  subtitle: string;
}> = ({ kicker, title, focusIds, routePair, subtitle }) => {
  const frame = useCurrentFrame();
  const { fps } = useVideoConfig();

  const nodes: Record<string, { x: number; y: number; name: string; era: string; color: string }> = {
    irlanda: { x: 255, y: 120, name: "Irlanda · Poulnabrone", era: "c. 3800 a. C.", color: PALETTE.teal },
    segovia: { x: 295, y: 318, name: "Hispania · Segovia", era: "s. I–II d. C.", color: PALETTE.brand },
    roma: { x: 645, y: 300, name: "Roma · Coliseo y Majencio", era: "80–312 d. C.", color: PALETTE.coral },
    atenas: { x: 920, y: 375, name: "Atenas · Partenón y Zeus", era: "s. V a. C.", color: PALETTE.cobalt },
    efeso: { x: 1045, y: 375, name: "Éfeso · Artemisa", era: "s. VI a. C.", color: PALETTE.cobalt },
    egipto: { x: 1120, y: 520, name: "Egipto · Guiza y Saqqara", era: "c. 2570 a. C.", color: PALETTE.gold },
    babilonia: { x: 1410, y: 425, name: "Babilonia · Etemenanki", era: "s. VI a. C.", color: PALETTE.amber },
  };

  const routeDraw = interpolate(frame, [Math.round(0.5 * fps), Math.round(2.4 * fps)], [0, 1], {
    extrapolateLeft: "clamp",
    extrapolateRight: "clamp",
  });

  return (
    <AbsoluteFill
      style={{
        background: "radial-gradient(circle at 50% 45%, #1A2433 0%, #0E1520 65%, #070B12 100%)",
        padding: "102px 58px 136px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
      }}
    >
      <div>
        <div style={{ fontFamily: BODY_FONT, fontSize: 16, fontWeight: 900, letterSpacing: "0.18em", color: PALETTE.gold }}>
          {kicker}
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 44, fontWeight: 700, color: PALETTE.cream, marginTop: 4 }}>
          {title}
        </div>
      </div>

      <div
        style={{
          flex: 1,
          margin: "16px 0",
          borderRadius: 24,
          backgroundColor: "rgba(11, 18, 28, 0.90)",
          border: "2px solid rgba(242, 183, 73, 0.36)",
          overflow: "hidden",
          position: "relative",
        }}
      >
        <svg viewBox="0 0 1650 610" width="100%" height="100%">
          {/* Latitude / Longitude editorial drafting lines */}
          {[120, 240, 360, 480].map((y) => (
            <line key={y} x1={0} y1={y} x2={1650} y2={y} stroke="rgba(242,183,73,0.09)" strokeWidth={1.5} />
          ))}
          {[220, 440, 660, 880, 1100, 1320, 1540].map((x) => (
            <line key={x} x1={x} y1={0} x2={x} y2={610} stroke="rgba(242,183,73,0.09)" strokeWidth={1.5} />
          ))}

          {/* Stylized European, Mediterranean & Near East landmass silhouettes */}
          <path
            d="M190,150 Q240,80 315,105 L335,165 L245,190 Z"
            fill="rgba(214, 194, 162, 0.20)"
            stroke="rgba(242,183,73,0.38)"
            strokeWidth={2}
          />
          <path
            d="M205,270 L395,250 L495,215 L635,235 L730,315 L770,270 L935,295 L985,405 L880,410 L820,340 L670,350 L565,295 L420,320 L385,385 L220,380 Z"
            fill="rgba(214, 194, 162, 0.20)"
            stroke="rgba(242,183,73,0.38)"
            strokeWidth={2}
          />
          {/* Asia Minor + Fertile Crescent + Nile Valley */}
          <path
            d="M1000,325 L1260,315 L1540,360 L1560,550 L1020,580 L980,460 L1045,420 Z"
            fill="rgba(214, 194, 162, 0.20)"
            stroke="rgba(242,183,73,0.38)"
            strokeWidth={2}
          />

          {/* Rivers: Nile, Tigris & Euphrates */}
          <path d="M1115,445 Q1135,515 1118,595" fill="none" stroke="#3DC4F2" strokeWidth={5} />
          <path d="M1325,335 Q1385,395 1470,485" fill="none" stroke="#3DC4F2" strokeWidth={4.5} />
          <path d="M1365,330 Q1430,390 1485,480" fill="none" stroke="#3DC4F2" strokeWidth={4.5} />

          <text x={685} y={428} fill="rgba(92,168,255,0.45)" fontFamily={DISPLAY_FONT} fontSize={26} fontStyle="italic">
            Mar Mediterráneo
          </text>

          {/* Animated Connection Arc */}
          {routePair && nodes[routePair[0]] && nodes[routePair[1]] && (() => {
            const a = nodes[routePair[0]];
            const b = nodes[routePair[1]];
            const mx = (a.x + b.x) / 2;
            const my = Math.min(a.y, b.y) - 95;
            return (
              <path
                d={`M${a.x},${a.y} Q${mx},${my} ${b.x},${b.y}`}
                fill="none"
                stroke={PALETTE.gold}
                strokeWidth={5}
                strokeDasharray="14 10"
                pathLength={1}
                strokeDashoffset={1 - routeDraw}
              />
            );
          })()}

          {/* Map Pins */}
          {Object.entries(nodes).map(([id, n], idx) => {
            const active = focusIds.includes(id);
            const pulse = active ? 1 + 0.35 * Math.sin(frame * 0.16 + idx) : 1;
            return (
              <g key={id} opacity={active ? 1 : 0.35}>
                {active && (
                  <circle cx={n.x} cy={n.y} r={24 * pulse} fill="none" stroke={n.color} strokeWidth={3} opacity={0.65} />
                )}
                <circle cx={n.x} cy={n.y} r={active ? 13 : 7} fill={n.color} stroke="#FFFFFF" strokeWidth={2.5} />
                {active && (
                  <g>
                    <rect
                      x={n.x - 135}
                      y={n.y - 68}
                      width={270}
                      height={48}
                      rx={12}
                      fill="rgba(18, 12, 9, 0.92)"
                      stroke={n.color}
                      strokeWidth={2}
                    />
                    <text x={n.x} y={n.y - 46} textAnchor="middle" fill={PALETTE.cream} fontFamily={BODY_FONT} fontSize={17} fontWeight={800}>
                      {n.name}
                    </text>
                    <text x={n.x} y={n.y - 26} textAnchor="middle" fill={n.color} fontFamily={BODY_FONT} fontSize={13} fontWeight={700}>
                      {n.era}
                    </text>
                  </g>
                )}
              </g>
            );
          })}
        </svg>
      </div>

      <div style={{ fontFamily: BODY_FONT, fontSize: 22, fontWeight: 600, color: "rgba(250,246,240,0.88)" }}>
        {subtitle}
      </div>
    </AbsoluteFill>
  );
};

// -----------------------------------------------------------------------------
// 7. BACKGROUND SOUNDTRACK + SEQUENCED ACT VOICEOVER TRACKS
// -----------------------------------------------------------------------------
export interface ActAudioClip {
  src: string;
  fromFrame: number;
}

export const AudioBed04: React.FC<{
  musicSrc: string;
  voiceClips?: ActAudioClip[];
}> = ({ musicSrc, voiceClips = [] }) => {
  const { fps, durationInFrames } = useVideoConfig();

  return (
    <>
      <Audio
        src={staticFile(musicSrc)}
        volume={(f) => {
          const fadeOutStart = Math.max(0, durationInFrames - Math.round(2.5 * fps));
          if (f < Math.round(1.0 * fps)) {
            return interpolate(f, [0, Math.round(1.0 * fps)], [0.04, 0.13], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
          }
          if (f > fadeOutStart) {
            return interpolate(f, [fadeOutStart, durationInFrames], [0.13, 0], {
              extrapolateLeft: "clamp",
              extrapolateRight: "clamp",
            });
          }
          return 0.13;
        }}
      />
      {voiceClips.map((clip, i) => (
        <Sequence key={i} from={clip.fromFrame} layout="none">
          <Audio src={staticFile(clip.src)} volume={1.0} />
        </Sequence>
      ))}
    </>
  );
};

// -----------------------------------------------------------------------------
// 8. DYNAMIC CLOSING SUMMARY STAGE (Animated Cards + Clío CTA)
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
        background: "radial-gradient(circle at 25% 28%, #2E160E 0%, #131117 60%, #09080C 100%)",
        padding: "110px 64px 140px",
        display: "flex",
        flexDirection: "column",
        justifyContent: "center",
        gap: 26,
      }}
    >
      <div>
        <div style={{ fontFamily: BODY_FONT, fontSize: 17, fontWeight: 900, letterSpacing: "0.18em", color: PALETTE.gold, marginBottom: 8 }}>
          {kicker}
        </div>
        <div style={{ fontFamily: DISPLAY_FONT, fontSize: 48, fontWeight: 700, color: PALETTE.cream, lineHeight: 1.1 }}>
          {title}
        </div>
      </div>

      <div style={{ display: "grid", gridTemplateColumns: `repeat(${items.length}, 1fr)`, gap: 22 }}>
        {items.map((it, idx) => {
          const delay = Math.round((0.35 + idx * 0.55) * fps);
          const pop = spring({ frame: Math.max(0, frame - delay), fps, config: { damping: 15, stiffness: 150 } });
          return (
            <div
              key={it.heading}
              style={{
                padding: "26px 26px",
                borderRadius: 20,
                backgroundColor: "rgba(22, 18, 22, 0.92)",
                borderTop: `5px solid ${it.accent}`,
                boxShadow: "0 18px 46px rgba(0,0,0,0.52)",
                display: "flex",
                flexDirection: "column",
                gap: 10,
                opacity: pop,
                transform: `translateY(${(1 - pop) * 30}px) scale(${0.92 + 0.08 * pop})`,
              }}
            >
              <div style={{ fontSize: 36 }}>{it.icon}</div>
              <div style={{ fontFamily: DISPLAY_FONT, fontSize: 26, fontWeight: 700, color: it.accent }}>
                {it.heading}
              </div>
              <div style={{ fontFamily: BODY_FONT, fontSize: 20, lineHeight: 1.44, color: PALETTE.cream }}>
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
          backgroundColor: "rgba(224, 74, 20, 0.25)",
          border: `1.5px solid ${PALETTE.gold}`,
          fontFamily: BODY_FONT,
          fontSize: 21,
          fontWeight: 700,
          color: PALETTE.gold,
        }}
      >
        {footerNote}
      </div>

      <ClioPresenterBadge position="topRight" />
    </AbsoluteFill>
  );
};
