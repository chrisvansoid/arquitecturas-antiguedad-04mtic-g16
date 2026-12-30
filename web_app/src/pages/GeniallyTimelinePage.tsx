import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, Clock, ExternalLink, Gamepad2, Landmark, Sparkles, Trophy } from "lucide-react";
import { ERA_META, TIMELINE_STOPS } from "../data/catalogo";
import { GENIALLY_INTEGRATION } from "../data/integraciones";

interface Props {
  onOpenStructure: (id: string) => void;
  onNavigate: (route: string) => void;
}

export const GeniallyTimelinePage: React.FC<Props> = ({ onOpenStructure, onNavigate }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const stop = TIMELINE_STOPS[activeIdx];
  const selectedChoice = answers[stop.id];
  const isAnswered = selectedChoice !== undefined;
  const isCorrect = selectedChoice === stop.retoCorrecta;

  const solvedCount = TIMELINE_STOPS.filter((s) => answers[s.id] === s.retoCorrecta).length;
  const allSolved = solvedCount === TIMELINE_STOPS.length;

  const handleSelect = (optionIdx: number) => {
    setAnswers((prev) => ({ ...prev, [stop.id]: optionIdx }));
  };

  return (
    <div>
      <section className="eva-page-banner">
        <div className="eva-container">
          <div className="eva-kicker">
            <Gamepad2 size={14} /> Fase 3 · Repaso Gamificado · Cuadrante NE → SO (Coomey &amp; Stephenson)
          </div>
          <h1 className="eva-title">{GENIALLY_INTEGRATION.titulo}</h1>
          <p className="eva-lead">
            Misión interactiva de <strong>{GENIALLY_INTEGRATION.duracionEstimada}</strong> para repasar cronológicamente
            los 10 monumentos de Constanza, descubrir datos sorprendentes que amplían los vídeos y desbloquear tu sello
            de <strong>Guardián del Patrimonio</strong>.
          </p>
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.7rem", marginTop: "1.1rem" }}>
            <span className="flipped-meta-tag" style={{ background: "rgba(255,255,255,0.12)", color: "#fff", borderColor: "rgba(255,255,255,0.25)" }}>
              <Clock size={12} /> Duración estimada: {GENIALLY_INTEGRATION.duracionEstimada}
            </span>
            <span className="flipped-meta-tag" style={{ background: "rgba(255,255,255,0.12)", color: "var(--gold)", borderColor: "rgba(242,183,73,0.38)" }}>
              Paradas superadas: {solvedCount} / {TIMELINE_STOPS.length}
            </span>
            {GENIALLY_INTEGRATION.shareUrl && (
              <a
                href={GENIALLY_INTEGRATION.shareUrl}
                target="_blank"
                rel="noreferrer"
                className="eva-btn-primary"
              >
                Abrir Genially a pantalla completa <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="eva-section">
        <div className="eva-container">
          {/* Embedded Genially Pro Frame (auto-activates as soon as embedUrl is populated) */}
          {GENIALLY_INTEGRATION.embedUrl ? (
            <div className="genially-frame-shell" style={{ marginBottom: "2.4rem" }}>
              <div className="genially-embed-ratio">
                <iframe
                  src={GENIALLY_INTEGRATION.embedUrl}
                  title={GENIALLY_INTEGRATION.titulo}
                  allowFullScreen
                />
              </div>
            </div>
          ) : (
            <div
              style={{
                background: "var(--oatmeal)",
                border: "1.5px dashed var(--brand)",
                borderRadius: "12px",
                padding: "1.25rem 1.4rem",
                marginBottom: "2rem",
                display: "flex",
                flexWrap: "wrap",
                justifyContent: "space-between",
                alignItems: "center",
                gap: "0.8rem",
              }}
            >
              <div>
                <div className="eva-kicker" style={{ marginBottom: "0.2rem" }}>
                  Contenedor Genially Pro (Licencia VIU) listo para incrustar
                </div>
                <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--charcoal)" }}>
                  Mientras conectamos la URL pública de nuestra plantilla editable de <strong>Genially Pro</strong> en{" "}
                  <code>integraciones.ts</code>, puedes jugar aquí mismo la versión interactiva completa de las{" "}
                  <strong>6 paradas cronológicas</strong>.
                </p>
              </div>
              <span className="flipped-meta-tag">Responsable: {GENIALLY_INTEGRATION.responsable}</span>
            </div>
          )}

          {/* Interactive Playable Chronological Timeline ("Crononautas del Patrimonio") */}
          <div className="eva-kicker">
            <Sparkles size={14} /> Recorrido Cronológico Interactivo · 6 Paradas · 10 Monumentos
          </div>
          <h2 className="eva-title" style={{ fontSize: "clamp(1.45rem, 2.5vw, 2rem)" }}>
            Explora la Línea de Tiempo y Supera los 6 Mini-Retos
          </h2>

          <div className="timeline-track" role="tablist" aria-label="Paradas de la línea de tiempo">
            {TIMELINE_STOPS.map((item, idx) => {
              const solved = answers[item.id] === item.retoCorrecta;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={activeIdx === idx}
                  className={`timeline-node-btn ${activeIdx === idx ? "active" : ""} ${solved ? "solved" : ""}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", width: "100%" }}>
                    <span style={{ fontSize: "0.7rem", fontWeight: 800, color: "var(--brand)" }}>
                      PARADA 0{item.parada}
                    </span>
                    {solved && <CheckCircle2 size={14} color="#168f7f" />}
                  </div>
                  <strong style={{ fontSize: "0.86rem", color: "var(--charcoal)" }}>{item.civilizacion}</strong>
                  <span style={{ fontSize: "0.75rem", color: "var(--quiet)" }}>{item.fecha}</span>
                </button>
              );
            })}
          </div>

          <div className="timeline-stage-card">
            {/* Left: Historical stop narrative + curious fact */}
            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              <div className="eva-kicker" style={{ color: ERA_META[stop.era].accent, margin: 0 }}>
                Parada 0{stop.parada} de 6 · {stop.fecha} · {stop.lugar}
              </div>
              <h3 style={{ margin: 0, fontFamily: "var(--display)", fontSize: "1.45rem", lineHeight: 1.2 }}>
                {stop.titular}
              </h3>
              <p style={{ margin: 0, fontSize: "0.95rem", lineHeight: 1.68, color: "var(--charcoal)" }}>
                {stop.resumen}
              </p>

              <div className="curious-callout">
                <strong>💡 Dato curioso del Archivo del Tiempo:</strong> {stop.datoCurioso}
              </div>

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", alignItems: "center" }}>
                <span style={{ fontSize: "0.76rem", fontWeight: 800, color: "var(--quiet)" }}>
                  <Landmark size={13} /> Monumentos de esta parada:
                </span>
                {stop.monumentosIds.map((mid, i) => (
                  <button
                    key={mid}
                    type="button"
                    className="eva-btn-outline"
                    style={{ padding: "0.38rem 0.72rem", fontSize: "0.78rem" }}
                    onClick={() => onOpenStructure(mid)}
                  >
                    {stop.monumentos[i] || mid} (3D) <ArrowUpRight size={13} />
                  </button>
                ))}
              </div>
            </div>

            {/* Right: Mini-challenge */}
            <div
              style={{
                background: "var(--oatmeal)",
                border: "1px solid var(--sage-line)",
                borderRadius: "10px",
                padding: "1.2rem",
                display: "flex",
                flexDirection: "column",
                gap: "0.75rem",
              }}
            >
              <div className="eva-kicker" style={{ margin: 0 }}>
                Mini-Reto Cronológico {stop.parada}/6
              </div>
              <strong style={{ fontSize: "0.98rem", lineHeight: 1.4 }}>{stop.retoPregunta}</strong>

              <div style={{ display: "grid", gap: "0.55rem" }}>
                {stop.retoOpciones.map((opt, idx) => {
                  const chosen = selectedChoice === idx;
                  const cls =
                    isAnswered && idx === stop.retoCorrecta
                      ? "correct"
                      : chosen && idx !== stop.retoCorrecta
                        ? "wrong"
                        : "";
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={`option-btn ${cls}`}
                      onClick={() => handleSelect(idx)}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div
                  style={{
                    padding: "0.75rem 0.9rem",
                    borderRadius: "8px",
                    background: isCorrect ? "rgba(22, 143, 127, 0.14)" : "rgba(201, 59, 43, 0.12)",
                    fontSize: "0.86rem",
                    fontWeight: 600,
                  }}
                >
                  {isCorrect ? `✓ ${stop.retoFeedback}` : "↺ Casi... revisa el dato curioso y vuelve a intentarlo."}
                </div>
              )}

              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "auto", paddingTop: "0.4rem" }}>
                <button
                  type="button"
                  className="eva-btn-outline"
                  disabled={activeIdx === 0}
                  onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                >
                  Anterior
                </button>
                {activeIdx < TIMELINE_STOPS.length - 1 ? (
                  <button
                    type="button"
                    className="eva-btn-primary"
                    onClick={() => setActiveIdx((i) => Math.min(TIMELINE_STOPS.length - 1, i + 1))}
                  >
                    Siguiente parada
                  </button>
                ) : (
                  <button type="button" className="eva-btn-primary" onClick={() => onNavigate("wayground")}>
                    Ir a Fase 4 · Wayground <ArrowUpRight size={14} />
                  </button>
                )}
              </div>
            </div>
          </div>

          {allSolved && (
            <div
              style={{
                marginTop: "1.6rem",
                background: "linear-gradient(135deg, #168f7f 0%, #0e6b5e 100%)",
                color: "#fff",
                borderRadius: "12px",
                padding: "1.4rem 1.6rem",
                display: "flex",
                flexWrap: "wrap",
                alignItems: "center",
                justifyContent: "space-between",
                gap: "1rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", gap: "0.8rem" }}>
                <Trophy size={30} color="var(--gold)" />
                <div>
                  <strong style={{ fontFamily: "var(--display)", fontSize: "1.2rem" }}>
                    ¡Sello de Crononauta y Guardián del Patrimonio Desbloqueado!
                  </strong>
                  <div style={{ fontSize: "0.88rem", opacity: 0.9 }}>
                    Completaste las 6 paradas cronológicas. Ya estás listo para el desafío final en clase con Wayground.
                  </div>
                </div>
              </div>
              <button
                type="button"
                className="btn-gold"
                onClick={() => onNavigate("wayground")}
              >
                Pasar a Fase 4 · Wayground <ArrowUpRight size={15} />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
