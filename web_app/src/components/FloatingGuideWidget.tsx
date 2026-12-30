import React, { useState } from "react";
import { ArrowUpRight, HelpCircle, MessageCircle, MousePointerClick, Sparkles, Square, Volume2, X } from "lucide-react";
import { EraKey } from "../data/catalogo";
import { ANN_LYNCH_CLOSEUP_AVATAR, getGuideByEra, SpritePose } from "../data/guides";
import { GuideSprite } from "./GuideSprite";
import { guideVoice, useGuideVoice } from "../utils/guideVoice";

interface Props {
  era: EraKey;
  onOpenStructure: (id: string) => void;
  onNavigate: (route: string) => void;
}

export const FloatingGuideWidget: React.FC<Props> = ({ era, onOpenStructure, onNavigate }) => {
  const guide = getGuideByEra(era);
  const [open, setOpen] = useState(false);
  const [pose, setPose] = useState<SpritePose>("wave");
  const voiceState = useGuideVoice();

  const isSpeaking = voiceState.activeKey === `${guide.id}:${pose}`;

  const handlePose = (nextPose: SpritePose) => {
    setPose(nextPose);
    guideVoice.play(guide, nextPose, true);
  };

  const activeMessage =
    pose === "ask"
      ? guide.preguntaGuia
      : pose === "celebrate"
        ? guide.respuestaCelebra
        : pose === "point"
          ? guide.indicacionClic
          : guide.saludo;

  return (
    <div className="floating-guide">
      {open && (
        <div className="guide-popover" role="region" aria-label={`Guía interactivo ${guide.nombre}`}>
          <div className="guide-popover-head">
            <div>
              <div className="guide-popover-eyebrow">{guide.rol}</div>
              <div className="guide-popover-name">{guide.nombre}</div>
            </div>
            <button
              type="button"
              className="guide-close-btn"
              onClick={() => {
                guideVoice.stop();
                setOpen(false);
              }}
              aria-label="Minimizar guía"
            >
              <X size={16} />
            </button>
          </div>

          <div className="guide-popover-stage">
            <img src={guide.sceneryImg} alt="" className="guide-popover-scenery" />
            <div className="guide-popover-scrim" />
            <div className="guide-popover-sprite-wrap">
              <GuideSprite guide={guide} pose={pose} speaking={isSpeaking} size={186} />
            </div>
          </div>

          <p className="guide-popover-bubble">«{activeMessage}»</p>

          <div className="guide-prompt-chips">
            <button
              type="button"
              className={`guide-chip ${pose === "wave" ? "active" : ""}`}
              onClick={() => handlePose("wave")}
            >
              ¡Hola!
            </button>
            <button
              type="button"
              className={`guide-chip ${pose === "ask" ? "active" : ""}`}
              onClick={() => handlePose("ask")}
            >
              <HelpCircle size={12} /> Pregunta
            </button>
            <button
              type="button"
              className={`guide-chip ${pose === "celebrate" ? "active" : ""}`}
              onClick={() => handlePose("celebrate")}
            >
              <Sparkles size={12} /> Respuesta
            </button>
            <button
              type="button"
              className={`guide-chip ${pose === "point" ? "active" : ""}`}
              onClick={() => handlePose("point")}
            >
              <MousePointerClick size={12} /> ¿Dónde clic?
            </button>
            <button
              type="button"
              className={`btn-voice-historical ${isSpeaking ? "speaking" : ""}`}
              style={{ padding: "0.36rem 0.72rem", fontSize: "0.66rem" }}
              onClick={() => guideVoice.play(guide, pose, true)}
            >
              {isSpeaking ? <Square size={10} fill="currentColor" /> : <Volume2 size={12} />}
              {isSpeaking ? "Silenciar" : "Escuchar"}
              {isSpeaking && (
                <span className="voice-eq" aria-hidden="true">
                  <span />
                  <span />
                  <span />
                </span>
              )}
            </button>
          </div>

          <div className="guide-popover-actions">
            <button
              type="button"
              className={`text-link-gold ${pose === "point" ? "cta-pulse-hint" : ""}`}
              onMouseEnter={() => setPose("point")}
              onClick={() => {
                setOpen(false);
                onOpenStructure(guide.featuredStructureId);
              }}
            >
              Abrir modelo 3D <ArrowUpRight size={14} />
            </button>
            <button
              type="button"
              className="text-link-gold"
              onClick={() => {
                setOpen(false);
                onNavigate("genially");
              }}
            >
              Línea de tiempo <ArrowUpRight size={14} />
            </button>
          </div>
        </div>
      )}

      <button
        type="button"
        className="guide-launcher"
        onClick={() => setOpen((v) => !v)}
        aria-expanded={open}
        title="Habla con Dra. Ann Lynch y tus guías históricos"
      >
        <div className="guide-avatar-ring">
          <img src={ANN_LYNCH_CLOSEUP_AVATAR} alt="Dra. Ann Lynch sonriendo" className="guide-avatar-img" />
          <span className="guide-online-dot" />
        </div>
        <div className="guide-launcher-copy">
          <strong>Dra. Ann Lynch</strong>
          <span>
            <MessageCircle size={12} /> {open ? "Cerrar guía" : "¡Pregúntame!"}
          </span>
        </div>
      </button>
    </div>
  );
};
