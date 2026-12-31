import React from "react";
import { ArrowUpRight, BookOpen, CheckCircle2, Circle, Compass, Film, Gamepad2, Sparkles, Trophy } from "lucide-react";
import { APARTADOS_CONSTANZA } from "../data/contenidosConstanza";
import { FLIPPED_PHASES } from "../data/catalogo";

interface Props {
  readSections: string[];
  completedPhases: string[];
  onTogglePhase: (phaseId: string) => void;
  onOpenSection: (slug: string) => void;
  onNavigate: (route: string) => void;
}

export const HomePortadaPage: React.FC<Props> = ({
  readSections,
  completedPhases,
  onTogglePhase,
  onOpenSection,
  onNavigate,
}) => {
  const portada = APARTADOS_CONSTANZA[0];

  return (
    <div>
      {/* 1. Split Editorial Hero (100% distinct from 03MTIC) */}
      <section className="editorial-hero">
        <div className="container">
          <div className="hero-split">
            <div>
              <div className="kicker">
                <Compass size={14} /> 1.º ESO · Geografía e Historia · B-Learning &amp; Flipped Classroom (04MTIC)
              </div>
              <h1 className="hero-heading">
                Un viaje por el <em>patrimonio</em> de la Antigüedad
              </h1>
              <p className="hero-lead">{portada.introParrafos[0]}</p>
              <p className="hero-lead" style={{ fontSize: "0.95rem", marginTop: "-0.55rem" }}>
                {portada.introParrafos[2]}
              </p>

              <div className="callout-gold">
                <strong>Pregunta motora del recorrido:</strong> {portada.preguntaMotora}
              </div>

              <div className="btn-row" style={{ marginTop: "1.2rem" }}>
                <button type="button" className="btn-primary" onClick={() => onOpenSection("prehistoria")}>
                  <BookOpen size={16} /> Comenzar Cuaderno Interactivo
                </button>
                <button type="button" className="btn-outline" onClick={() => onNavigate("videos")}>
                  <Film size={15} /> Fase 2: Vídeos + Edpuzzle
                </button>
                <button type="button" className="btn-outline" onClick={() => onNavigate("genially")}>
                  <Gamepad2 size={15} /> Fase 3: Genially Tiempo
                </button>
              </div>
            </div>

            <div>
              <figure className="hero-art-frame" style={{ margin: 0 }}>
                <img src={portada.imagen} alt={portada.imagenAlt} />
                <figcaption className="hero-art-caption">
                  <span>
                    <strong>10 monumentos clave</strong> · De la Prehistoria a Hispania romana
                  </span>
                  <span className="tag teal">{readSections.length} / 8 apartados leídos</span>
                </figcaption>
              </figure>

              {/* Clío Welcome Strip */}
              <div className="clio-welcome-strip">
                <img src="./media/art04/clio_cronista.jpg" alt="Clío, tu cronista del patrimonio" />
                <div style={{ fontSize: "0.86rem", lineHeight: 1.55 }}>
                  <div style={{ fontFamily: "var(--display)", fontWeight: 900, color: "var(--brand)", marginBottom: "0.15rem" }}>
                    ¡Hola! Soy Clío, tu guía en este Aula Invertida
                  </div>
                  <span>{portada.clioConsejo}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 2. 4-Phase Flipped Classroom Roadmap */}
      <section className="section">
        <div className="container">
          <div className="kicker">
            <Sparkles size={14} /> Hoja de Ruta B-Learning · Cuadrante de Coomey y Stephenson
          </div>
          <h2 className="section-title">Cuatro pasos coherentes para aprender antes y disfrutar en clase</h2>
          <p className="section-sub">
            Cada fase cumple un propósito pedagógico claro: primero exploras y experimentas a tu ritmo en casa, y luego
            aprovechamos el aula presencial para debatir, comparar y jugar en equipo.
          </p>

          <div className="grid-4">
            {FLIPPED_PHASES.map((ph) => {
              const isDone = completedPhases.includes(ph.id);
              const isAula = ph.id === "fase_4_wayground";
              return (
                <article key={ph.id} className={`phase-card ${isAula ? "aula" : ""} ${isDone ? "done" : ""}`}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.5rem" }}>
                    <span className={`tag ${isAula ? "teal" : ""}`}>Fase {ph.numero} · {ph.duracion}</span>
                    <button
                      type="button"
                      onClick={() => onTogglePhase(ph.id)}
                      title={isDone ? "Marcar como pendiente" : "Marcar fase como completada"}
                      style={{
                        border: "none",
                        background: "transparent",
                        color: isDone ? "var(--teal)" : "var(--muted)",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.25rem",
                        fontSize: "0.75rem",
                        fontWeight: 800,
                      }}
                    >
                      {isDone ? <CheckCircle2 size={16} /> : <Circle size={16} />}
                      {isDone ? "Hecha" : "Pendiente"}
                    </button>
                  </div>

                  <div style={{ fontSize: "0.74rem", fontWeight: 700, color: "var(--muted)" }}>{ph.momento}</div>
                  <h3 style={{ margin: 0, fontFamily: "var(--display)", fontSize: "1.12rem", lineHeight: 1.2 }}>
                    {ph.titulo}
                  </h3>
                  <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--muted)", lineHeight: 1.6 }}>
                    {ph.descripcion}
                  </p>

                  <div style={{ marginTop: "auto", paddingTop: "0.5rem", display: "flex", flexDirection: "column", gap: "0.55rem" }}>
                    <div style={{ fontSize: "0.75rem", color: "var(--muted)" }}>
                      <strong>{ph.cuadrante}</strong> · {ph.rolDocente}
                    </div>
                    <button type="button" className="btn-outline" style={{ justifyContent: "center" }} onClick={() => onNavigate(ph.ruta)}>
                      {ph.cta} <ArrowUpRight size={14} />
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. Saberes Básicos (Decreto 65/2022 · Contenidos de Constanza) */}
      <section className="section section-alt">
        <div className="container">
          <div className="kicker">
            <Trophy size={14} /> Saberes Básicos · 1.º ESO (RD 217/2022 y Decreto 65/2022 Madrid)
          </div>
          <h2 className="section-title">¿Qué vas a descubrir en este recorrido?</h2>
          <div className="grid-3" style={{ marginTop: "1.3rem" }}>
            {portada.saberes?.map((saber, idx) => (
              <div key={idx} className="card" style={{ display: "flex", gap: "0.75rem", alignItems: "flex-start" }}>
                <span className="tag" style={{ flexShrink: 0 }}>0{idx + 1}</span>
                <p style={{ margin: 0, fontSize: "0.9rem", lineHeight: 1.55 }}>{saber}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Visual Index of Constanza's 8 Illustrated Sections */}
      <section className="section">
        <div className="container">
          <div className="kicker">
            <BookOpen size={14} /> Fase 1 · Los 8 Apartados del Cuaderno de Constanza
          </div>
          <h2 className="section-title">Explora cada época con ilustraciones originales y laboratorios interactivos</h2>
          <p className="section-sub">
            Haz clic en cualquier apartado para abrir su lectura guiada, las fichas de sus monumentos y su laboratorio
            interactivo 2D/SVG.
          </p>

          <div className="grid-4" style={{ marginTop: "1.5rem" }}>
            {APARTADOS_CONSTANZA.map((ap) => {
              const isRead = readSections.includes(ap.slug);
              return (
                <button
                  key={ap.slug}
                  type="button"
                  className="chapter-thumb-card"
                  onClick={() => onOpenSection(ap.slug)}
                >
                  <div className="chapter-thumb-media">
                    <img src={ap.imagen} alt={ap.imagenAlt} loading="lazy" />
                  </div>
                  <div className="chapter-thumb-body">
                    <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "0.4rem" }}>
                      <span className="tag">Apartado 0{ap.id}</span>
                      {isRead && (
                        <span className="tag teal">
                          <CheckCircle2 size={12} /> Leído
                        </span>
                      )}
                    </div>
                    <strong style={{ fontFamily: "var(--display)", fontSize: "1rem", lineHeight: 1.24 }}>
                      {ap.menuCorto}
                    </strong>
                    <span style={{ fontSize: "0.82rem", color: "var(--muted)", lineHeight: 1.48 }}>
                      {ap.subtitulo}
                    </span>
                    <span
                      style={{
                        marginTop: "auto",
                        paddingTop: "0.45rem",
                        fontSize: "0.78rem",
                        fontWeight: 800,
                        color: "var(--brand)",
                        display: "inline-flex",
                        alignItems: "center",
                        gap: "0.25rem",
                      }}
                    >
                      {ap.monumentos.length > 0
                        ? `${ap.monumentos.length} monumento${ap.monumentos.length > 1 ? "s" : ""} + laboratorio`
                        : ap.labTipo
                          ? "Taller cívico + credencial"
                          : "Marco inicial y saberes"}{" "}
                      <ArrowUpRight size={13} />
                    </span>
                  </div>
                </button>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};
