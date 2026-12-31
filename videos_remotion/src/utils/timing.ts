import type { ActAudioClip, CaptionLine, ChapterMarker } from "../components/EduMotionKit";

export interface ActTiming {
  index: number;
  startSec: number;
  endSec: number;
  fromFrame: number;
  durationFrames: number;
}

export interface SubBeat {
  fromFrame: number;
  durationFrames: number;
}

export const BREATH_GAP_SEC = 0.45;

export function buildActTimings(actDurationsSec: readonly number[], fps: number): {
  acts: ActTiming[];
  totalSec: number;
  totalFrames: number;
} {
  let cursor = 0.4; // clean opening breath
  const acts: ActTiming[] = actDurationsSec.map((dur, index) => {
    const startSec = cursor;
    const endSec = startSec + dur;
    const fromFrame = Math.round(startSec * fps);
    const durationFrames = Math.max(24, Math.round(dur * fps));
    cursor = endSec + BREATH_GAP_SEC;
    return { index, startSec, endSec, fromFrame, durationFrames };
  });
  const totalSec = cursor + 0.6;
  return { acts, totalSec, totalFrames: Math.round(totalSec * fps) };
}

/**
 * Splits an Act into rapid-fire sub-beats (typically 5–8 seconds each)
 * so there is NEVER a static 20-second shot anywhere in the video!
 */
export function splitActBeats(act: ActTiming, weights: readonly number[]): SubBeat[] {
  const sum = weights.reduce((a, b) => a + b, 0);
  let frameCursor = act.fromFrame;
  const endFrame = act.fromFrame + act.durationFrames;

  return weights.map((w, idx) => {
    const isLast = idx === weights.length - 1;
    const dur = isLast
      ? Math.max(12, endFrame - frameCursor)
      : Math.max(12, Math.round((w / sum) * act.durationFrames));
    const beat = { fromFrame: frameCursor, durationFrames: dur };
    frameCursor += dur;
    return beat;
  });
}

/**
 * Auto-syncs DUA subtitle lines proportionally to character length inside each Act!
 */
export function buildSyncedCaptions(
  acts: ActTiming[],
  actLines: readonly { text: string; highlight?: string }[][]
): CaptionLine[] {
  const out: CaptionLine[] = [];
  acts.forEach((act, idx) => {
    const lines = actLines[idx] || [];
    if (lines.length === 0) return;
    const totalChars = lines.reduce((acc, l) => acc + l.text.length, 0);
    const actDur = act.endSec - act.startSec;
    let cursor = act.startSec;

    lines.forEach((line, lIdx) => {
      const share = line.text.length / Math.max(1, totalChars);
      const dur = lIdx === lines.length - 1 ? act.endSec - cursor : share * actDur;
      out.push({
        startSec: cursor,
        endSec: Math.min(act.endSec, cursor + dur),
        text: line.text,
        highlight: line.highlight,
      });
      cursor += dur;
    });
  });
  return out;
}

export function buildChapters(acts: ActTiming[], labels: readonly string[]): ChapterMarker[] {
  return acts.map((act, idx) => ({
    label: labels[idx] || `Acto ${idx + 1}`,
    startSec: idx === 0 ? 0 : act.startSec,
    endSec: act.endSec + BREATH_GAP_SEC,
  }));
}

export function buildAudioClips(acts: ActTiming[], voiceFiles?: readonly string[]): ActAudioClip[] {
  if (!voiceFiles || voiceFiles.length === 0) return [];
  return acts
    .map((act, idx) => {
      const src = voiceFiles[idx];
      return src ? { src, fromFrame: act.fromFrame } : null;
    })
    .filter((c): c is ActAudioClip => c !== null);
}
