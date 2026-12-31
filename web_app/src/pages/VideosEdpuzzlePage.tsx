import React, { useState } from "react";
import { ArrowUpRight, BookOpen, CheckCircle2, Circle, Clock, ExternalLink, Film, HelpCircle, PlayCircle, Sparkles } from "lucide-react";
import { ERA_META, VIDEO_BLOCKS_04 } from "../data/catalogo";
import { APARTADOS_CONSTANZA } from "../data/contenidosConstanza";
import { EDPUZZLE_INTEGRATIONS } from "../data/integraciones";

interface Props {
  watchedVideos: string[];
  onToggleWatched: (bloqueId: string) => void;
  onOpenSection: (slug: string) => void;
  onNavigate: (route: string) => void;
}

export const VideosEdpuzzlePage: React.FC<Props> = ({
  watchedVideos,
  onToggleWatched,
  onOpenSection,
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
      <section className="page-header">
        <div className="container">
          <div className="kicker">
            <Film size={14} /> Fase 2 · Estudio Audiovisual Asíncrono · Cuadrante NO → NE (Coomey &amp; Stephenson)
          </div>
          <h1 className="section-title">Videoteca Flipped (Remotion) + Edpuzzle</h1>
          <p className="section-sub">
            Cuatro bloques temáticos de unos <strong>5 minutos cada uno</strong> (~20 minutos totales), programados en{" "}
            <strong>Remotion</strong> con ilustraciones originales, diagramas animados, subtítulos DUA y{" "}
            <strong>16 paradas de comprobación</strong> preparadas para <strong>Edpuzzle</strong> (Álvaro y Henry).
          </p>

          <div className="btn-row" style={{ marginTop: "1.1rem" }}>
            <span className="tag" style={{ background: "rgba(255,255,255,0.14)", color: "#ffffff" }}>
              Progreso: {watchedVideos.length} / 4 vídeos completados
            </span>
            <span className="tag" style={{ background: "rgba(242,183,73,0.22)", color: "var(--gold)" }}>
              16 pausas interactivas · Analítica Small Data
            </span>
          </div>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {VIDEO_BLOCKS_04.map((block) => {
            const integration = EDPUZZLE_INTEGRATIONS[block.id];
            const isWatched = watchedVideos.includes(block.id);
            const eraMeta = ERA_META[block.era];
            const pausesOpen = Boolean(expandedPauses[block.id]);

            return (
              <article key={block.id} className="video-split-card">
                {/* Left: Media / Edpuzzle embed */}
                <div className="video-media-col">
                  <div className="embed-16x9" style={{ borderRadius: 0, border: "none" }}>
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
                        <img
                          src={block.posterUrl}
                          alt={block.titulo}
                          style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover" }}
                        />
                        <div className="video-poster-overlay">
                          <span
                            className="tag"
                            style={{ alignSelf: "flex-start", background: "var(--brand)", color: "#fff" }}
                          >
                            Bloque 0{block.numero} · Remotion HD · {block.duracionObjetivo}
                          </span>
                          <div style={{ fontFamily: "var(--display)", fontSize: "1.28rem", fontWeight: 900, lineHeight: 1.15 }}>
                            {block.titulo}
                          </div>
                          <div style={{ fontSize: "0.82rem", color: "rgba(255,255,255,0.85)", display: "flex", alignItems: "center", gap: "0.45rem" }}>
                            <PlayCircle size={16} color="var(--gold)" />
                            Espacio listo para incrustar el vídeo Remotion / Edpuzzle en <code>integraciones.ts</code>
                          </div>
                        </div>
                      </>
                    )}
                  </div>

                  <div
                    style={{
                      padding: "1rem 1.2rem",
                      display: "flex",
                      flexWrap: "wrap",
                      gap: "0.6rem",
                      alignItems: "center",
                      justifyContent: "space-between",
                      marginTop: "auto",
                    }}
                  >
                    <div style={{ fontSize: "0.78rem", color: "rgba(250,246,240,0.82)" }}>
                      <strong style={{ color: "var(--gold)" }}>Producción:</strong> {integration?.responsables}
                    </div>
                    {integration?.edpuzzleUrl ? (
                      <a href={integration.edpuzzleUrl} target="_blank" rel="noreferrer" className="btn-primary">
                        Abrir en Edpuzzle <ExternalLink size={14} />
                      </a>
                    ) : (
                      <span
                        style={{
                          fontSize: "0.74rem",
                          fontWeight: 700,
                          padding: "0.38rem 0.68rem",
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

                {/* Right: Acts, Edpuzzle Pauses & Notebook links */}
                <div className="video-info-col">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", gap: "0.8rem", flexWrap: "wrap" }}>
                    <div>
                      <div className="kicker" style={{ color: eraMeta.accent, marginBottom: "0.25rem" }}>
                        {block.apartadosConstanza} · <Clock size={12} /> {block.duracionObjetivo}
                      </div>
                      <h2 style={{ margin: 0, fontFamily: "var(--display)", fontSize: "1.3rem", lineHeight: 1.2 }}>
                        Bloque 0{block.numero} · {block.titulo}
                      </h2>
                    </div>

                    <button type="button" className="btn-outline" onClick={() => onToggleWatched(block.id)}>
                      {isWatched ? <CheckCircle2 size={15} color="#147d6f" /> : <Circle size={15} />}
                      {isWatched ? "Completado" : "Marcar visto"}
                    </button>
                  </div>

                  <p style={{ margin: 0, fontSize: "0.9rem", color: "var(--muted)" }}>
                    <strong style={{ color: "var(--ink)" }}>Objetivo pedagógico:</strong> {block.objetivoPedagogico}
                  </p>

                  <div>
                    <div style={{ fontSize: "0.74rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--muted)", marginBottom: "0.45rem" }}>
                      Estructura en 5 micro-actos (Remotion)
                    </div>
                    <div className="act-pill-list">
                      {block.actos.map((act, idx) => (
                        <div key={idx} className="act-pill-row">
                          <span className="act-pill-time">{act.tiempo}</span>
                          <div>
                            <strong>{act.titulo}:</strong>{" "}
                            <span style={{ color: "var(--muted)" }}>{act.resumen}</span>
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>

                  <div className="edpuzzle-drawer">
                    <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
                      <span style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem", fontSize: "0.82rem", fontWeight: 800, color: "var(--brand)" }}>
                        <HelpCircle size={15} /> 4 Pausas Activas para Edpuzzle (Álvaro y Henry)
                      </span>
                      <button
                        type="button"
                        className="btn-outline"
                        style={{ padding: "0.3rem 0.65rem", fontSize: "0.74rem" }}
                        onClick={() => togglePauses(block.id)}
                      >
                        {pausesOpen ? "Ocultar" : "Ver preguntas"}
                      </button>
                    </div>

                    {pausesOpen && (
                      <div style={{ marginTop: "0.65rem" }}>
                        {block.pausasEdpuzzle.map((p) => (
                          <div key={p.numero} className="edpuzzle-q">
                            <strong style={{ color: "var(--brand)" }}>
                              ⏸️ {p.tiempo} · Pausa {p.numero}/4 ({p.tipo}):
                            </strong>{" "}
                            {p.pregunta}
                          </div>
                        ))}
                      </div>
                    )}
                  </div>

                  <div className="btn-row" style={{ marginTop: "auto" }}>
                    <span style={{ fontSize: "0.78rem", fontWeight: 800, color: "var(--muted)", display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                      <BookOpen size={14} /> Apartados vinculados:
                    </span>
                    {block.apartadosSlugs.map((slug) => {
                      const ap = APARTADOS_CONSTANZA.find((a) => a.slug === slug);
                      if (!ap) return null;
                      return (
                        <button
                          key={slug}
                          type="button"
                          className="btn-outline"
                          style={{ padding: "0.36rem 0.7rem", fontSize: "0.78rem" }}
                          onClick={() => onOpenSection(slug)}
                        >
                          0{ap.id}. {ap.menuCorto} <ArrowUpRight size={13} />
                        </button>
                      );
                    })}
                  </div>
                </div>
              </article>
            );
          })}

          <div
            className="card"
            style={{
              background: "var(--oatmeal)",
              display: "flex",
              flexWrap: "wrap",
              alignItems: "center",
              justifyContent: "space-between",
              gap: "1rem",
            }}
          >
            <div>
              <div className="kicker" style={{ marginBottom: "0.2rem" }}>
                <Sparkles size={14} /> Siguiente paso de la ruta Flipped Classroom
              </div>
              <strong style={{ fontFamily: "var(--display)", fontSize: "1.18rem" }}>
                ¿Terminaste los 4 bloques de vídeo? Pon a prueba tu memoria cronológica en Genially.
              </strong>
            </div>
            <button type="button" className="btn-primary" onClick={() => onNavigate("genially")}>
              Ir a Fase 3 · Línea de Tiempo Genially <ArrowUpRight size={15} />
            </button>
          </div>
        </div>
      </section>
    </div>
  );
};
