import React, { useEffect, useState } from "react";
import { HistoricalGuide, SpritePose } from "../data/guides";

// 6-column x 5-row (30-frame!) animated transparent spritesheet layout:
// Row 0 = wave (6 frames: waving hand + blink + head sway)
// Row 1 = ask (6 frames: inquisitive head tilt + prop bob)
// Row 2 = celebrate (6 frames: joyful cheer bounce)
// Row 3 = point (6 frames: double pointing gesture toward CTA)
// Row 4 = talk (6 frames: active lip-sync mouth open/close + lively greeting while ElevenLabs voice plays!)
const POSE_ROW_INDEX: Record<SpritePose | "talk", number> = {
  wave: 0,
  ask: 1,
  celebrate: 2,
  point: 3,
  talk: 4,
};

const COLS = 6;
const ROWS = 5;

interface Props {
  guide: HistoricalGuide;
  pose: SpritePose;
  size?: number;
  speaking?: boolean;
  animate?: boolean;
  className?: string;
}

export const GuideSprite: React.FC<Props> = ({
  guide,
  pose,
  size = 340,
  speaking = false,
  animate = true,
  className = "",
}) => {
  const [frame, setFrame] = useState(0);

  useEffect(() => {
    if (!animate) {
      setFrame(0);
      return;
    }
    const reduced =
      typeof window !== "undefined" &&
      window.matchMedia &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduced) {
      setFrame(0);
      return;
    }

    // Faster expressive lip-sync framerate while speaking (~7 fps), smooth comic idle (~4.3 fps)
    const intervalMs = speaking ? 145 : pose === "point" || pose === "celebrate" ? 190 : 230;
    const id = window.setInterval(() => {
      setFrame((f) => (f + 1) % COLS);
    }, intervalMs);
    return () => window.clearInterval(id);
  }, [animate, speaking, pose]);

  // When speaking during "wave", switch to dedicated lip-sync Row 4 ("talk").
  // During "ask"/"celebrate"/"point", stay on that expressive pose row (which also has mouth/gesture frames)
  // or alternate subtly so the character keeps their chosen gesture while speaking!
  const rowKey: SpritePose | "talk" = speaking && pose === "wave" ? "talk" : pose;
  const rowIndex = POSE_ROW_INDEX[rowKey];

  const xPct = (frame / (COLS - 1)) * 100;
  const yPct = (rowIndex / (ROWS - 1)) * 100;

  return (
    <div
      className={`sprite-actor sprite-pose-${pose} ${speaking ? "sprite-speaking" : ""} ${className}`}
      style={{
        width: size,
        height: size,
        backgroundImage: `url("${guide.animSpritesheet}")`,
        backgroundSize: `${COLS * 100}% ${ROWS * 100}%`,
        backgroundPosition: `${xPct}% ${yPct}%`,
        backgroundRepeat: "no-repeat",
      }}
      role="img"
      aria-label={`${guide.nombre} (${speaking ? "hablando" : pose})`}
    />
  );
};
