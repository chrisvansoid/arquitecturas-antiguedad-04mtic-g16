import React, { useState } from "react";
import { ArrowUpRight, BookOpen, CheckCircle2, Clock, ExternalLink, Gamepad2, Sparkles, Trophy } from "lucide-react";
import { ERA_META, TIMELINE_STOPS } from "../data/catalogo";
import { GENIALLY_INTEGRATION } from "../data/integraciones";

interface Props {
  onOpenSection: (slug: string) => void;
  onNavigate: (route: string) => void;
}

export const GeniallyTimelinePage: React.FC<Props> = ({ onOpenSection, onNavigate }) => {
  const [activeIdx, setActiveIdx] = useState(0);
  const [answers, setAnswers] = useState<Record<string, number>>({});

  const stop = TIMELINE_STOPS[activeIdx];
  const selectedChoice = answers[stop.id];
  const isAnswered = selectedChoice !== undefined;
  const isCorrect = selectedChoice === stop.retoCorrecta;

  const solvedCount = TIMELINE_STOPS.filter((s) => answers[s.id] === s.retoCorrecta).length;
  const allSolved = solvedCount === TIMELINE_STOPS.length;

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <div className="kicker">
            <Gamepad2 size={14} /> Fase 3 · Repaso Gamificado · Cuadrante NE → SO (Coomey &amp; Stephenson)
          </div>
          <h1 className="section-title">{GENIALLY_INTEGRATION.titulo}</h1>
          <p className="section-sub">
            Aventura interactiva de <strong>{GENIALLY_INTEGRATION.duracionEstimada}</strong> creada en{" "}
            <strong>Genially Pro (Licencia VIU)</strong> para ordenar los 10 monumentos de Constanza, descubrir datos
            curiosos y desbloquear tu insignia antes de la sesión presencial.
          </p>

          <div className="btn-row" style={{ marginTop: "1.1rem" }}>
            <span className="tag" style={{ background: "rgba(255,255,255,0.14)", color: "#ffffff" }}>
              <Clock size={12} /> Duración estimada: {GENIALLY_INTEGRATION.duracionEstimada}
            </span>
            <span className="tag" style={{ background: "rgba(242,183,73,0.22)", color: "var(--gold)" }}>
              Paradas de repaso superadas: {solvedCount} / {TIMELINE_STOPS.length}
            </span>
            {GENIALLY_INTEGRATION.shareUrl && (
              <a href={GENIALLY_INTEGRATION.shareUrl} target="_blank" rel="noreferrer" className="btn-primary">
                Abrir Genially a pantalla completa <ExternalLink size={14} />
              </a>
            )}
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* LIVE Embedded Genially Pro Frame */}
          {GENIALLY_INTEGRATION.embedUrl && (
            <div className="card" style={{ padding: "0.75rem", marginBottom: "2.4rem" }}>
              <div className="embed-16x9">
                <iframe
                  src={GENIALLY_INTEGRATION.embedUrl}
                  title={GENIALLY_INTEGRATION.titulo}
                  allowFullScreen
                />
              </div>
              <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.6rem", padding: "0.75rem 0.35rem 0.15rem", fontSize: "0.82rem", color: "var(--muted)" }}>
                <span>
                  <strong>Genially Pro activo:</strong> {GENIALLY_INTEGRATION.responsable}
                </span>
                <a
                  href={GENIALLY_INTEGRATION.shareUrl}
                  target="_blank"
                  rel="noreferrer"
                  style={{ color: "var(--brand)", fontWeight: 800, display: "inline-flex", alignItems: "center", gap: "0.25rem" }}
                >
                  Abrir en nueva pestaña <ExternalLink size={13} />
                </a>
              </div>
            </div>
          )}

          {/* Complementary Accessible DUA Interactive Chronological Review */}
          <div className="kicker">
            <Sparkles size={14} /> Línea de Tiempo Accesible Complementaria (DUA · 6 Paradas · 10 Monumentos)
          </div>
          <h2 className="section-title">Comprueba tu memoria cronológica y sus datos curiosos</h2>

          <div className="timeline-nodes" role="tablist" aria-label="Paradas cronológicas">
            {TIMELINE_STOPS.map((item, idx) => {
              const solved = answers[item.id] === item.retoCorrecta;
              return (
                <button
                  key={item.id}
                  type="button"
                  role="tab"
                  aria-selected={activeIdx === idx}
                  className={`timeline-node ${activeIdx === idx ? "active" : ""} ${solved ? "solved" : ""}`}
                  onClick={() => setActiveIdx(idx)}
                >
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", width: "100%" }}>
                    <span style={{ fontSize: "0.7rem", fontWeight: 800, color: "var(--brand)" }}>
                      PARADA 0{item.parada}
                    </span>
                    {solved && <CheckCircle2 size={14} color="#147d6f" />}
                  </div>
                  <strong style={{ fontSize: "0.86rem" }}>{item.civilizacion}</strong>
                  <span style={{ fontSize: "0.75rem", color: "var(--muted)" }}>{item.fecha}</span>
                </button>
              );
            })}
          </div>

          <div className="timeline-board">
            <div style={{ display: "flex", flexDirection: "column", gap: "0.8rem" }}>
              <div className="kicker" style={{ color: ERA_META[stop.era].accent, margin: 0 }}>
                Parada 0{stop.parada} de 6 · {stop.fecha} · {stop.lugar}
              </div>
              <h3 style={{ margin: 0, fontFamily: "var(--display)", fontSize: "1.4rem", lineHeight: 1.2 }}>
                {stop.titular}
              </h3>
              <p style={{ margin: 0, fontSize: "0.95rem" }}>{stop.resumen}</p>

              <div className="callout-gold" style={{ margin: "0.2rem 0" }}>
                <strong>💡 Dato curioso del Archivo de Clío:</strong> {stop.datoCurioso}
              </div>

              <div className="btn-row">
                <span style={{ fontSize: "0.78rem", fontWeight: 800, color: "var(--muted)" }}>
                  Monumentos: {stop.monumentos.join(" · ")}
                </span>
                <button
                  type="button"
                  className="btn-outline"
                  style={{ padding: "0.38rem 0.72rem", fontSize: "0.78rem" }}
                  onClick={() => onOpenSection(stop.apartadoSlug)}
                >
                  <BookOpen size={13} /> Repasar en el Cuaderno <ArrowUpRight size={13} />
                </button>
              </div>
            </div>

            <div className="card" style={{ background: "var(--oatmeal)", display: "flex", flexDirection: "column", gap: "0.75rem" }}>
              <div className="kicker" style={{ margin: 0 }}>Mini-Reto Cronológico {stop.parada} / 6</div>
              <strong style={{ fontSize: "0.96rem", lineHeight: 1.4 }}>{stop.retoPregunta}</strong>

              <div style={{ display: "grid", gap: "0.5rem" }}>
                {stop.retoOpciones.map((opt, idx) => {
                  const chosen = selectedChoice === idx;
                  const cls =
                    isAnswered && idx === stop.retoCorrecta ? "ok" : chosen && idx !== stop.retoCorrecta ? "bad" : "";
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={`choice-btn ${cls}`}
                      onClick={() => setAnswers((prev) => ({ ...prev, [stop.id]: idx }))}
                    >
                      {opt}
                    </button>
                  );
                })}
              </div>

              {isAnswered && (
                <div className={isCorrect ? "callout-teal" : "callout-gold"} style={{ margin: 0, fontSize: "0.86rem", fontWeight: 600 }}>
                  {isCorrect ? `✓ ${stop.retoFeedback}` : "↺ Casi... revisa el dato curioso y vuelve a intentarlo."}
                </div>
              )}

              <div style={{ display: "flex", justifyContent: "space-between", marginTop: "auto", paddingTop: "0.4rem" }}>
                <button
                  type="button"
                  className="btn-outline"
                  disabled={activeIdx === 0}
                  onClick={() => setActiveIdx((i) => Math.max(0, i - 1))}
                >
                  Anterior
                </button>
                {activeIdx < TIMELINE_STOPS.length - 1 ? (
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => setActiveIdx((i) => Math.min(TIMELINE_STOPS.length - 1, i + 1))}
                  >
                    Siguiente parada
                  </button>
                ) : (
                  <button type="button" className="btn-primary" onClick={() => onNavigate("wayground")}>
                    Pasar a Fase 4 · Wayground <ArrowUpRight size={14} />
                  </button>
                )}
              </div>
            </div>
          </div>

          {allSolved && (
            <div className="guardian-badge" style={{ marginTop: "1.6rem", display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
              <div style={{ display: "flex", alignItems: "center", gap: "0.85rem" }}>
                <Trophy size={34} color="var(--gold)" />
                <div>
                  <strong style={{ fontFamily: "var(--display)", fontSize: "1.2rem" }}>
                    ¡Sello de Crononauta del Patrimonio Desbloqueado!
                  </strong>
                  <div style={{ fontSize: "0.88rem", opacity: 0.9 }}>
                    Completaste las 6 paradas cronológicas. Ya estás listo para el taller presencial y Wayground.
                  </div>
                </div>
              </div>
              <button type="button" className="btn-primary" onClick={() => onNavigate("wayground")}>
                Ir a Fase 4 · Wayground <ArrowUpRight size={15} />
              </button>
            </div>
          )}
        </div>
      </section>
    </div>
  );
};
