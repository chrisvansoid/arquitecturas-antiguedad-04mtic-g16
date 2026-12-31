import React, { useEffect, useState } from "react";
import { ArrowUpRight, Sparkles, Volume2, VolumeX, X } from "lucide-react";

interface ClioProps {
  contextTitle: string;
  tip: string;
  nextLabel: string;
  nextRoute: string;
  onNavigate: (route: string) => void;
}

export const ClioCompanion: React.FC<ClioProps> = ({
  contextTitle,
  tip,
  nextLabel,
  nextRoute,
  onNavigate,
}) => {
  const [open, setOpen] = useState(false);
  const [speaking, setSpeaking] = useState(false);
  const speechSupported = typeof window !== "undefined" && "speechSynthesis" in window;

  useEffect(() => {
    return () => {
      if (speechSupported) {
        window.speechSynthesis.cancel();
      }
    };
  }, [speechSupported, tip]);

  const handleToggleSpeech = () => {
    if (!speechSupported) return;
    if (speaking) {
      window.speechSynthesis.cancel();
      setSpeaking(false);
      return;
    }
    window.speechSynthesis.cancel();
    const utter = new SpeechSynthesisUtterance(tip);
    utter.lang = "es-ES";
    utter.rate = 0.98;
    utter.onend = () => setSpeaking(false);
    utter.onerror = () => setSpeaking(false);
    setSpeaking(true);
    window.speechSynthesis.speak(utter);
  };

  return (
    <div className="clio-dock" aria-live="polite">
      {open && (
        <aside className="clio-panel" role="dialog" aria-label="Orientación de Clío">
          <div className="clio-panel-head">
            <div style={{ display: "flex", alignItems: "center", gap: "0.6rem" }}>
              <img
                src="./media/art04/clio_cronista.jpg"
                alt="Clío, cronista del patrimonio"
                style={{
                  width: 38,
                  height: 38,
                  borderRadius: "50%",
                  objectFit: "cover",
                  border: "2px solid var(--gold)",
                }}
              />
              <div>
                <div style={{ fontFamily: "var(--display)", fontWeight: 900, fontSize: "0.92rem", lineHeight: 1.1 }}>
                  Clío · Cronista del Patrimonio
                </div>
                <div style={{ fontSize: "0.7rem", color: "var(--gold)", fontWeight: 700 }}>{contextTitle}</div>
              </div>
            </div>
            <button
              type="button"
              onClick={() => {
                if (speechSupported) window.speechSynthesis.cancel();
                setSpeaking(false);
                setOpen(false);
              }}
              aria-label="Cerrar panel de Clío"
              style={{
                border: "none",
                background: "rgba(255,255,255,0.12)",
                color: "#fff",
                width: 28,
                height: 28,
                borderRadius: "50%",
                display: "grid",
                placeItems: "center",
              }}
            >
              <X size={15} />
            </button>
          </div>

          <div className="clio-panel-body">
            <p style={{ margin: 0, lineHeight: 1.6, color: "var(--ink)" }}>{tip}</p>

            <div className="btn-row" style={{ justifyContent: "space-between" }}>
              {speechSupported && (
                <button
                  type="button"
                  className="btn-outline"
                  style={{ padding: "0.45rem 0.72rem", fontSize: "0.78rem" }}
                  onClick={handleToggleSpeech}
                >
                  {speaking ? <VolumeX size={14} /> : <Volume2 size={14} />}
                  {speaking ? "Detener lectura" : "Escuchar (DUA)"}
                </button>
              )}

              <button
                type="button"
                className="btn-primary"
                style={{ padding: "0.48rem 0.82rem", fontSize: "0.78rem" }}
                onClick={() => {
                  setOpen(false);
                  onNavigate(nextRoute);
                }}
              >
                {nextLabel} <ArrowUpRight size={13} />
              </button>
            </div>
          </div>
        </aside>
      )}

      <button
        type="button"
        className="clio-fab"
        onClick={() => setOpen((prev) => !prev)}
        aria-expanded={open}
        title="Abrir guía contextual de Clío"
      >
        <img src="./media/art04/clio_cronista.jpg" alt="Clío" />
        <div style={{ textAlign: "left", paddingRight: "0.2rem" }}>
          <div style={{ fontSize: "0.76rem", fontWeight: 900, fontFamily: "var(--display)", lineHeight: 1.1 }}>
            Clío te guía
          </div>
          <div style={{ fontSize: "0.66rem", color: "var(--gold)", display: "flex", alignItems: "center", gap: "0.2rem" }}>
            <Sparkles size={10} /> Ruta 04MTIC
          </div>
        </div>
      </button>
    </div>
  );
};
