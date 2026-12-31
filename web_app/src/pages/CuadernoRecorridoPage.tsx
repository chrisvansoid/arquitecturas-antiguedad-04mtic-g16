import React from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, BookOpen, CheckCircle2, Circle, Film, HelpCircle, Landmark } from "lucide-react";
import { APARTADOS_CONSTANZA } from "../data/contenidosConstanza";
import { ArchitecturalLab } from "../components/ArchitecturalLabs";

interface Props {
  activeSlug: string;
  readSections: string[];
  pledgesChecked: number[];
  onSelectSection: (slug: string) => void;
  onToggleRead: (slug: string) => void;
  onTogglePledge: (idx: number) => void;
  onNavigate: (route: string) => void;
}

export const CuadernoRecorridoPage: React.FC<Props> = ({
  activeSlug,
  readSections,
  pledgesChecked,
  onSelectSection,
  onToggleRead,
  onTogglePledge,
  onNavigate,
}) => {
  const currentIdx = Math.max(
    0,
    APARTADOS_CONSTANZA.findIndex((a) => a.slug === activeSlug)
  );
  const section = APARTADOS_CONSTANZA[currentIdx] || APARTADOS_CONSTANZA[0];
  const prevSection = currentIdx > 0 ? APARTADOS_CONSTANZA[currentIdx - 1] : null;
  const nextSection = currentIdx < APARTADOS_CONSTANZA.length - 1 ? APARTADOS_CONSTANZA[currentIdx + 1] : null;
  const isRead = readSections.includes(section.slug);

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <div className="kicker">
            <BookOpen size={14} /> Fase 1 · Cuaderno Interactivo de Contenidos (Constanza · 1.º ESO)
          </div>
          <h1 className="section-title">Los 8 Apartados y 10 Monumentos de la Antigüedad</h1>
          <p className="section-sub">
            Recorre cada capítulo a tu ritmo, reflexiona sobre sus preguntas guía y experimenta en los 6 laboratorios
            interactivos antes de pasar a la Videoteca de Edpuzzle.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          <div className="notebook-layout">
            {/* Sticky Left Chapter Rail */}
            <aside className="section-rail" aria-label="Índice de los 8 apartados">
              <div style={{ padding: "0.35rem 0.5rem 0.55rem", borderBottom: "1px solid var(--line)", marginBottom: "0.25rem" }}>
                <div style={{ fontSize: "0.72rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--muted)" }}>
                  Índice del Cuaderno
                </div>
                <div style={{ fontSize: "0.82rem", fontWeight: 800, color: "var(--teal)" }}>
                  {readSections.length} / 8 apartados completados
                </div>
              </div>

              {APARTADOS_CONSTANZA.map((ap) => {
                const active = ap.slug === section.slug;
                const done = readSections.includes(ap.slug);
                return (
                  <button
                    key={ap.slug}
                    type="button"
                    className={`rail-item ${active ? "active" : ""}`}
                    onClick={() => onSelectSection(ap.slug)}
                  >
                    <span className="rail-num">0{ap.id}</span>
                    <div style={{ flex: 1 }}>
                      <div className="rail-label">{ap.menuCorto}</div>
                      <div style={{ fontSize: "0.7rem", color: "var(--muted)" }}>
                        {ap.monumentos.length > 0 ? `${ap.monumentos.length} monumento(s)` : ap.id === 8 ? "Taller cívico" : "Introducción"}
                      </div>
                    </div>
                    {done && <CheckCircle2 size={15} color="#147d6f" style={{ flexShrink: 0, marginTop: 2 }} />}
                  </button>
                );
              })}
            </aside>

            {/* Right Active Chapter Content */}
            <article className="card" style={{ padding: "clamp(1.25rem, 3vw, 2rem)" }}>
              <div style={{ display: "flex", justifyContent: "space-between", alignItems: "flex-start", flexWrap: "wrap", gap: "0.75rem" }}>
                <div>
                  <div className="kicker" style={{ marginBottom: "0.3rem" }}>{section.etiqueta}</div>
                  <h2 className="section-title" style={{ marginBottom: "0.3rem" }}>{section.titulo}</h2>
                  <p style={{ margin: 0, fontSize: "0.96rem", color: "var(--muted)", fontWeight: 600 }}>
                    {section.subtitulo}
                  </p>
                </div>

                <button
                  type="button"
                  className="btn-outline"
                  onClick={() => onToggleRead(section.slug)}
                >
                  {isRead ? <CheckCircle2 size={16} color="#147d6f" /> : <Circle size={16} />}
                  {isRead ? "Apartado leído" : "Marcar como leído"}
                </button>
              </div>

              <img src={section.imagen} alt={section.imagenAlt} className="monument-art-banner" />

              {/* Intro Paragraphs from Constanza */}
              <div style={{ display: "grid", gap: "0.85rem", fontSize: "0.97rem" }}>
                {section.introParrafos.map((p, i) => (
                  <p key={i} style={{ margin: 0 }}>
                    {p}
                  </p>
                ))}
              </div>

              {/* Driving Question */}
              <div className="callout-gold">
                <strong style={{ display: "inline-flex", alignItems: "center", gap: "0.35rem" }}>
                  <HelpCircle size={16} /> Pregunta clave para pensar:
                </strong>{" "}
                {section.preguntaMotora}
              </div>

              {/* Saberes Básicos on Section 1 */}
              {section.saberes && (
                <div style={{ marginTop: "1rem" }}>
                  <h3 style={{ fontFamily: "var(--display)", fontSize: "1.1rem", margin: "0 0 0.6rem" }}>
                    Saberes básicos que trabajarás en esta unidad
                  </h3>
                  <ul style={{ margin: 0, paddingLeft: "1.2rem", display: "grid", gap: "0.45rem", fontSize: "0.92rem" }}>
                    {section.saberes.map((s, i) => (
                      <li key={i}>{s}</li>
                    ))}
                  </ul>
                </div>
              )}

              {/* Monument Entries (10 Monuments faithful to Constanza) */}
              {section.monumentos.map((m) => (
                <section key={m.numero} className="monument-card">
                  <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "0.5rem" }}>
                    <span className="tag">
                      <Landmark size={12} /> Monumento {m.numero} de 10
                    </span>
                    <span className="tag neutral">{m.epoca}</span>
                  </div>
                  <h3>{m.titulo}</h3>
                  <p style={{ margin: "0 0 0.65rem", fontSize: "0.88rem", fontWeight: 700, color: "var(--brand)" }}>
                    🔎 {m.preguntaGuia}
                  </p>
                  <div style={{ display: "grid", gap: "0.65rem", fontSize: "0.94rem" }}>
                    {m.parrafos.map((p, i) => (
                      <p key={i} style={{ margin: 0 }}>
                        {p}
                      </p>
                    ))}
                  </div>
                  <div className="callout-teal" style={{ marginBottom: 0 }}>
                    <strong>¿Qué legado nos dejó?</strong> {m.legado}
                  </div>
                </section>
              ))}

              {section.cierreDestacado && (
                <div className="callout-gold" style={{ marginTop: "1.25rem", fontFamily: "var(--serif)", fontStyle: "italic" }}>
                  «{section.cierreDestacado}»
                </div>
              )}

              {/* Embedded Interactive 2D/SVG Architectural Laboratory */}
              {section.labTipo && (
                <ArchitecturalLab
                  kind={section.labTipo}
                  pledgesChecked={pledgesChecked}
                  onTogglePledge={onTogglePledge}
                />
              )}

              {/* Clío contextual note + bridge to Remotion Video / Edpuzzle */}
              <div className="clio-welcome-strip" style={{ marginTop: "1.5rem" }}>
                <img src="./media/art04/clio_cronista.jpg" alt="Clío" />
                <div style={{ flex: 1, fontSize: "0.88rem" }}>
                  <strong style={{ color: "var(--brand)" }}>Apunte de Clío:</strong> {section.clioConsejo}
                </div>
                {section.bloqueVideoId && (
                  <button
                    type="button"
                    className="btn-outline"
                    style={{ flexShrink: 0 }}
                    onClick={() => onNavigate("videos")}
                  >
                    <Film size={15} /> Ver vídeo del bloque <ArrowUpRight size={14} />
                  </button>
                )}
              </div>

              {/* Prev / Next Navigation */}
              <div
                style={{
                  marginTop: "1.6rem",
                  paddingTop: "1.2rem",
                  borderTop: "1px solid var(--line)",
                  display: "flex",
                  justifyContent: "space-between",
                  flexWrap: "wrap",
                  gap: "0.75rem",
                }}
              >
                {prevSection ? (
                  <button type="button" className="btn-outline" onClick={() => onSelectSection(prevSection.slug)}>
                    <ArrowLeft size={15} /> 0{prevSection.id}. {prevSection.menuCorto}
                  </button>
                ) : (
                  <button type="button" className="btn-outline" onClick={() => onNavigate("/")}>
                    <ArrowLeft size={15} /> Volver a Portada
                  </button>
                )}

                {nextSection ? (
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => {
                      if (!isRead) onToggleRead(section.slug);
                      onSelectSection(nextSection.slug);
                    }}
                  >
                    Siguiente: 0{nextSection.id}. {nextSection.menuCorto} <ArrowRight size={15} />
                  </button>
                ) : (
                  <button
                    type="button"
                    className="btn-primary"
                    onClick={() => {
                      if (!isRead) onToggleRead(section.slug);
                      onNavigate("videos");
                    }}
                  >
                    Ir a Fase 2 · Vídeos + Edpuzzle <ArrowUpRight size={15} />
                  </button>
                )}
              </div>
            </article>
          </div>
        </div>
      </section>
    </div>
  );
};
