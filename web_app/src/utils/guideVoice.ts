import { useEffect, useState } from "react";
import { HistoricalGuide, SpritePose } from "../data/guides";

type Listener = () => void;

class GuideVoiceController {
  private audio: HTMLAudioElement | null = null;
  private activeKey: string | null = null;
  private activeGuideId: string | null = null;
  private muted: boolean = false;
  private listeners = new Set<Listener>();

  constructor() {
    if (typeof window !== "undefined") {
      this.muted = localStorage.getItem("arq16_voices_muted") === "1";
    }
  }

  private emit() {
    this.listeners.forEach((fn) => fn());
  }

  subscribe(fn: Listener) {
    this.listeners.add(fn);
    return () => {
      this.listeners.delete(fn);
    };
  }

  getSnapshot() {
    return {
      activeKey: this.activeKey,
      activeGuideId: this.activeGuideId,
      muted: this.muted,
    };
  }

  setMuted(next: boolean) {
    this.muted = next;
    if (typeof window !== "undefined") {
      localStorage.setItem("arq16_voices_muted", next ? "1" : "0");
    }
    if (next) {
      this.stop();
    } else {
      this.emit();
    }
  }

  toggleMuted() {
    this.setMuted(!this.muted);
  }

  stop() {
    if (this.audio) {
      this.audio.pause();
      this.audio.currentTime = 0;
      this.audio = null;
    }
    if (this.activeKey !== null || this.activeGuideId !== null) {
      this.activeKey = null;
      this.activeGuideId = null;
      this.emit();
    }
  }

  play(guide: HistoricalGuide, pose: SpritePose, forceUnmute = false) {
    const key = `${guide.id}:${pose}`;
    if (forceUnmute && this.muted) {
      this.muted = false;
      if (typeof window !== "undefined") localStorage.setItem("arq16_voices_muted", "0");
    }
    if (this.muted) return;

    // Toggle off if clicking the currently playing clip
    if (this.activeKey === key && this.audio && !this.audio.paused) {
      this.stop();
      return;
    }

    this.stop();
    const src = guide.voiceClips[pose];
    if (!src) return;

    const audio = new Audio(src);
    audio.preload = "auto";
    this.audio = audio;
    this.activeKey = key;
    this.activeGuideId = guide.id;
    this.emit();

    audio.addEventListener("ended", () => {
      if (this.audio === audio) {
        this.audio = null;
        this.activeKey = null;
        this.activeGuideId = null;
        this.emit();
      }
    });

    audio.addEventListener("error", () => {
      if (this.audio === audio) {
        this.audio = null;
        this.activeKey = null;
        this.activeGuideId = null;
        this.emit();
      }
    });

    audio.play().catch(() => {
      // Browser autoplay restriction if not triggered by direct gesture
      if (this.audio === audio) {
        this.audio = null;
        this.activeKey = null;
        this.activeGuideId = null;
        this.emit();
      }
    });
  }
}

export const guideVoice = new GuideVoiceController();

export function useGuideVoice() {
  const [snap, setSnap] = useState(() => guideVoice.getSnapshot());
  useEffect(() => {
    return guideVoice.subscribe(() => setSnap(guideVoice.getSnapshot()));
  }, []);
  return snap;
}
