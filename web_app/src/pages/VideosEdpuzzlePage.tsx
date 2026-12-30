import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, Circle, Clock, ExternalLink, Film, HelpCircle, PlayCircle, Sparkles } from "lucide-react";
import { ERA_META, getStructureById, VIDEO_BLOCKS_04 } from "../data/catalogo";
import { EDPUZZLE_INTEGRATIONS } from "../data/integraciones";

interface Props {
  watchedVideos: string[];
  onToggleWatched: (bloqueId: string) => void;
  onOpenStructure: (id: string) => void;
  onNavigate: (route: string) => void;
}

export const VideosEdpuzzlePage: React.FC<Props> = ({
  watchedVideos,
  onToggleWatched,
  onOpenStructure,
  onNavigate,
}) => {
  const [expandedPauses, setExpandedPauses] = useState<Record<string, boolean>>({
    bloque_01_prehistoria: true,
  });

  const togglePauses = (id: string) => {
    setExpandedPauses((prev) => ({ ...prev, [id]: !prev[id] }));
  };

  return (
    <div>
      <section className="eva-page-banner">
        <div className="eva-container">
          <div className="eva-kicker">
            <Film size={14} /> Fase 2 · Estudio Audiovisual Asíncrono · Cuadrante NO → NE (Coomey &amp; Stephenson)
          </div>
          <h1 className="eva-title">Videoteca Flipped (Remotion) + Edpuzzle</h1>
          <p className="eva-lead">
            Cuatro bloques temáticos de unos <strong>5 minutos cada uno</strong> (~20 minutos totales), creados con
            código en <strong>Remotion</strong> con subtítulos DUA y <strong>16 pausas de comprobación</strong>{" "}
            preparadas para la integración interactiva en <strong>Edpuzzle</strong> (Álvaro y Henry).
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.75rem", marginTop: "1.2rem" }}>
            <span className="flipped-meta-tag" style={{ background: "rgba(255,255,255,0.12)", color: "#fff", borderColor: "rgba(255,255,255,0.22)" }}>
              Progreso: {watchedVideos.length} / 4 vídeos completados
            </span>
            <span className="flipped-meta-tag" style={{ background: "rgba(255,255,255,0.12)", color: "var(--gold)", borderColor: "rgba(242,183,73,0.35)" }}>
              16 paradas de analítica formativa (Small Data)
            </span>
          </div>
        </div>
      </section>

      <section className="eva-section">
        <div className="eva-container">
          {VIDEO_BLOCKS_04.map((block) => {
            const integration = EDPUZZLE_INTEGRATIONS[block.id];
            const isWatched = watchedVideos.includes(block.id);
            const eraMeta = ERA_META[block.era];
            const pausesOpen = Boolean(expandedPauses[block.id]);

            return (
              <article key={block.id} className="video04-card">
                <div className="video04-grid">
                  {/* Left: Video / Edpuzzle Embed Stage */}
                  <div className="video04-media">
                    <div className="video04-poster-wrap">
                      {integration?.edpuzzleEmbedUrl ? (
                        <iframe
                          src={integration.edpuzzleEmbedUrl}
                          title={`Edpuzzle Bloque ${block.numero}: ${block.titulo}`}
                          allowFullScreen
                        />
                      ) : integration?.videoMp4Url ? (
                        <video controls poster={block.posterUrl} preload="metadata">
                          <source src={integration.videoMp4Url} type="video/mp4" />
                        </video>
                      ) : (
                        <>
                          <img src={block.posterUrl} alt={block.titulo} />
                          <div className="video04-status-overlay">
                            <span
                              style={{
                                alignSelf: "flex-start",
                                padding: "0.28rem 0.65rem",
                                borderRadius: "999px",
                                background: "rgba(224, 74, 20, 0.92)",
                                color: "#fff",
                                fontSize: "0.72rem",
                                fontWeight: 800,
                                letterSpacing: "0.08em",
                                textTransform: "uppercase",
                              }}
                            >
                              Bloque {block.numero} · Remotion 16:9 · {block.duracionObjetivo}
                            </span>
                            <div style={{ fontFamily: "var(--display)", fontSize: "1.3rem", fontWeight: 900, lineHeight: 1.15 }}>
                              {block.titulo}
                            </div>
                            <div style={{ fontSize: "0.84rem", color: "rgba(255,255,255,0.82)", display: "flex", alignItems: "center", gap: "0.45rem" }}>
                              <PlayCircle size={16} color="var(--gold)" />
                              Contenedor listo para incrustar el vídeo final Remotion / Edpuzzle en{" "}
                              <code>integraciones.ts</code>
                            </div>
                          </div>
                        </>
                      )}
                    </div>

                    <div style={{ padding: "1.1rem 1.25rem", display: "flex", flexWrap: "wrap", gap: "0.6rem", alignItems: "center", justifyContent: "space-between", background: "#1d110c" }}>
                      <div style={{ fontSize: "0.78rem", color: "rgba(250,246,240,0.78)" }}>
                        <strong style={{ color: "var(--gold)" }}>Equipo:</strong> {integration?.responsables}
                      </div>
                      <div style={{ display: "flex", gap: "0.5rem", flexWrap: "wrap" }}>
                        {integration?.edpuzzleUrl ? (
                          <a
                            href={integration.edpuzzleUrl}
                            target="_blank"
                            rel="noreferrer"
                            className="eva-btn-primary"
                          >
                            Abrir en Edpuzzle <ExternalLink size={14} />
                          </a>
                        ) : (
                          <span
                            style={{
                              fontSize: "0.74rem",
                              fontWeight: 700,
                              padding: "0.42rem 0.72rem",
                              borderRadius: "6px",
                              border: "1px solid rgba(242,183,73,0.45)",
                              color: "var(--gold)",
                            }}
                          >
                            ⏳ Enlace Edpuzzle (Álvaro y Henry) listo para conectar
                          </span>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Right: Chapter Breakdown + Edpuzzle Pauses + Monument Links */}
                  <div className="video04-body">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.8rem" }}>
                      <div>
                        <div className="eva-kicker" style={{ color: eraMeta.accent, marginBottom: "0.25rem" }}>
                          {block.apartadosConstanza} · <Clock size={12} /> {block.duracionObjetivo} (~{block.palabrasAprox} palabras)
                        </div>
                        <h2 style={{ margin: 0, fontFamily: "var(--display)", fontSize: "1.35rem", lineHeight: 1.2 }}>
                          Bloque 0{block.numero} · {block.titulo}
                        </h2>
                      </div>
                      <button
                        type="button"
                        className="eva-btn-outline"
                        onClick={() => onToggleWatched(block.id)}
                      >
                        {isWatched ? <CheckCircle2 size={15} color="#168f7f" /> : <Circle size={15} />}
                        {isWatched ? "Completado" : "Marcar visto"}
                      </button>
                    </div>

                    <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--quiet)", lineHeight: 1.6 }}>
                      <strong style={{ color: "var(--charcoal)" }}>Objetivo pedagógico:</strong>{" "}
                      {block.objetivoPedagogico}
                    </p>

                    {/* 5 Micro-Acts */}
                    <div>
                      <div style={{ fontSize: "0.74rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.09em", color: "var(--quiet)", marginBottom: "0.45rem" }}>
                        Escaleta en 5 micro-actos (Remotion)
                      </div>
                      <div className="acts-list">
                        {block.actos.map((act, idx) => (
                          <div key={idx} className="act-row">
                            <span className="act-time">{act.tiempo}</span>
                            <div>
                              <strong>{act.titulo}:</strong>{" "}
                              <span style={{ color: "var(--quiet)" }}>{act.resumen}</span>
                            </div>
                          </div>
                        ))}
                      </div>
                    </div>

                    {/* 4 Edpuzzle Pauses */}
                    <div className="edpuzzle-box">
                      <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
                        <span style={{ display: "inline-flex", alignItems: "center", gap: "0.4rem", fontSize: "0.8rem", fontWeight: 800, color: "var(--brand)" }}>
                          <HelpCircle size={15} /> 4 Pausas Activas sugeridas para Edpuzzle (Álvaro y Henry)
                        </span>
                        <button
                          type="button"
                          className="eva-btn-outline"
                          style={{ padding: "0.3rem 0.65rem", fontSize: "0.74rem" }}
                          onClick={() => togglePauses(block.id)}
                        >
                          {pausesOpen ? "Ocultar" : "Ver preguntas"}
                        </button>
                      </div>

                      {pausesOpen && (
                        <div style={{ marginTop: "0.6rem" }}>
                          {block.pausasEdpuzzle.map((p) => (
                            <div key={p.numero} className="edpuzzle-pause-item">
                              <strong style={{ color: "var(--brand)" }}>
                                ⏸️ {p.tiempo} · Pausa {p.numero}/4 ({p.tipo}):
                              </strong>{" "}
                              {p.pregunta}
                            </div>
                          ))}
                        </div>
                      )}
                    </div>

                    {/* Linked 3D Monuments */}
                    <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", alignItems: "center", marginTop: "auto" }}>
                      <span style={{ fontSize: "0.76rem", fontWeight: 800, color: "var(--quiet)" }}>
                        Modelos 3D vinculados:
                      </span>
                      {block.estructuras.map((eid) => {
                        const s = getStructureById(eid);
                        if (!s) return null;
                        return (
                          <button
                            key={eid}
                            type="button"
                            className="eva-btn-outline"
                            style={{ padding: "0.38rem 0.72rem", fontSize: "0.78rem" }}
                            onClick={() => onOpenStructure(eid)}
                          >
                            {s.nombre} 3D <ArrowUpRight size={13} />
                          </button>
                        );
                      })}
                    </div>
                  </div>
                </div>
              </article>
            );
          })}

          {/* Next Phase CTA */}
          <div
            style={{
              background: "var(--oatmeal)",
              border: "1px solid var(--sage-line)",
              borderRadius: "12px",
              padding: "1.5rem",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
            }}
          >
            <div>
              <div className="eva-kicker" style={{ marginBottom: "0.2rem" }}>
                <Sparkles size={14} /> Siguiente paso de la ruta Flipped Classroom
              </div>
              <strong style={{ fontFamily: "var(--display)", fontSize: "1.2rem" }}>
                ¿Terminaste los 4 bloques de vídeo? Pon a prueba tu memoria cronológica en Genially.
              </strong>
            </div>
            <button type="button" className="eva-btn-primary" onClick={() => onNavigate("genially")}>
              Ir a Fase 3 · Línea de Tiempo Genially <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
