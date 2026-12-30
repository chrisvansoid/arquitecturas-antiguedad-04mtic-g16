import React from "react";
import { ArrowLeft, ArrowRight, BookOpen, CheckCircle2, Circle, Film, Gamepad2, Lightbulb, Sparkles } from "lucide-react";
import {
  ERA_META,
  getChapterByKey,
  getVideoBlockById,
  StructureItem,
  STRUCTURES,
} from "../data/catalogo";
import { ModelViewerStage } from "../components/ModelViewerStage";

interface Props {
  structure: StructureItem;
  initialDetailMode?: boolean;
  checkedItems: string[];
  onToggleCheck: (structureId: string, idx: number) => void;
  onOpenStructure: (id: string) => void;
  onNavigate: (route: string) => void;
}

export const StructureDetailPage: React.FC<Props> = ({
  structure,
  initialDetailMode = false,
  checkedItems,
  onToggleCheck,
  onOpenStructure,
  onNavigate,
}) => {
  const eraMeta = ERA_META[structure.era];
  const chapter = getChapterByKey(structure.chapter);
  const videoBlock = getVideoBlockById(structure.bloqueVideoId);
  const idx = STRUCTURES.findIndex((s) => s.id === structure.id);
  const prev = idx > 0 ? STRUCTURES[idx - 1] : null;
  const next = idx < STRUCTURES.length - 1 ? STRUCTURES[idx + 1] : null;
  const greekOrders = STRUCTURES.filter((s) => s.chapter === "grecia");

  return (
    <div>
      <section className="eva-page-banner">
        <div className="eva-container">
          <button
            type="button"
            className="eva-btn-outline"
            style={{ background: "rgba(255,255,255,0.1)", color: "#fff", borderColor: "rgba(255,255,255,0.28)", marginBottom: "1rem" }}
            onClick={() => onNavigate("/")}
          >
            <ArrowLeft size={14} /> Volver al recorrido de 8 apartados
          </button>

          <div className="eva-kicker">
            {chapter ? `${chapter.apartadoConstanza} · ${chapter.label}` : structure.civilizacion} · Monumento{" "}
            {String(structure.orden).padStart(2, "0")} de 10 · {structure.cronologia}
          </div>
          <h1 className="eva-title">
            {structure.nombre}: {structure.referenciaHistorica}
          </h1>
          <p className="eva-lead">{structure.ficha.preguntaMotora}</p>
        </div>
      </section>

      <section className="eva-section">
        <div className="eva-container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(330px, 1fr))", gap: "2rem", alignItems: "start" }}>
            {/* Left: Interactive 3D Stage */}
            <div>
              <ModelViewerStage structure={structure} initialDetailMode={initialDetailMode} />

              <div className="curious-callout" style={{ marginTop: "1rem" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.4rem", fontWeight: 800, marginBottom: "0.25rem" }}>
                  <Sparkles size={15} /> ¿Sabías qué...? (Dato para el Genially)
                </div>
                {structure.datoCurioso}
              </div>

              {/* Bridge to Phase 2 Video + Edpuzzle */}
              {videoBlock && (
                <div
                  style={{
                    marginTop: "1rem",
                    background: "var(--surface)",
                    border: "1px solid var(--sage-line)",
                    borderRadius: "10px",
                    padding: "1.1rem",
                    display: "flex",
                    flexDirection: "column",
                    gap: "0.55rem",
                  }}
                >
                  <div className="eva-kicker" style={{ margin: 0 }}>
                    <Film size={13} /> Fase 2 · Vídeo Remotion (~5 min) + Edpuzzle
                  </div>
                  <strong style={{ fontFamily: "var(--display)", fontSize: "1.02rem" }}>
                    Bloque {videoBlock.numero}: {videoBlock.titulo}
                  </strong>
                  <p style={{ margin: 0, fontSize: "0.85rem", color: "var(--quiet)" }}>
                    {videoBlock.objetivoPedagogico}
                  </p>
                  <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                    <button type="button" className="eva-btn-primary" onClick={() => onNavigate("videos")}>
                      Ir al vídeo y preguntas Edpuzzle
                    </button>
                    <button type="button" className="eva-btn-outline" onClick={() => onNavigate("genially")}>
                      <Gamepad2 size={14} /> Repasar en Genially
                    </button>
                  </div>
                </div>
              )}
            </div>

            {/* Right: Constanza's Didactic Narrative & Inspection Guide */}
            <div style={{ display: "flex", flexDirection: "column", gap: "1.15rem" }}>
              <div
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--sage-line)",
                  borderTop: `4px solid ${eraMeta.accent}`,
                  borderRadius: "12px",
                  padding: "1.4rem",
                  boxShadow: "var(--shadow-card)",
                }}
              >
                <div className="eva-kicker" style={{ color: eraMeta.accent }}>
                  <BookOpen size={14} /> Explicación del Recorrido (Constanza · 1.º ESO)
                </div>
                <p style={{ margin: "0 0 1rem", fontSize: "0.98rem", lineHeight: 1.72, color: "var(--charcoal)" }}>
                  {structure.ficha.relatoDidactico}
                </p>

                <div style={{ display: "grid", gap: "0.75rem", fontSize: "0.9rem" }}>
                  <div>
                    <strong style={{ color: "var(--brand)" }}>¿Qué es?: </strong>
                    {structure.ficha.queEs}
                  </div>
                  <div>
                    <strong style={{ color: "var(--brand)" }}>¿Para qué servía?: </strong>
                    {structure.ficha.funcion}
                  </div>
                  <div>
                    <strong style={{ color: "var(--brand)" }}>Técnica constructiva: </strong>
                    {structure.ficha.tecnicaConstructiva}
                  </div>
                </div>
              </div>

              {/* Legacy highlight box */}
              <div
                style={{
                  background: "var(--oatmeal)",
                  border: "1px solid var(--sage-line)",
                  borderRadius: "12px",
                  padding: "1.25rem",
                }}
              >
                <div style={{ display: "flex", alignItems: "center", gap: "0.45rem", fontWeight: 800, color: "var(--brand)", marginBottom: "0.4rem" }}>
                  <Lightbulb size={16} /> ¿Qué legado nos dejó?
                </div>
                <p style={{ margin: 0, fontSize: "0.92rem", lineHeight: 1.65 }}>{structure.ficha.legado}</p>
              </div>

              {/* Interactive 3D inspection checklist */}
              <div
                style={{
                  background: "var(--surface)",
                  border: "1px solid var(--sage-line)",
                  borderRadius: "12px",
                  padding: "1.25rem",
                }}
              >
                <div className="eva-kicker" style={{ marginBottom: "0.35rem" }}>
                  Lista de observación activa en el modelo 3D
                </div>
                <p style={{ margin: "0 0 0.75rem", fontSize: "0.84rem", color: "var(--quiet)" }}>
                  Gira y acerca el modelo 3D y marca cada elemento a medida que lo localices:
                </p>
                <div className="pledge-list" style={{ marginTop: 0 }}>
                  {structure.ficha.elementosInspeccion.map((el, i) => {
                    const isChecked = checkedItems.includes(`${structure.id}:${i}`);
                    return (
                      <button
                        key={i}
                        type="button"
                        className={`pledge-item ${isChecked ? "checked" : ""}`}
                        onClick={() => onToggleCheck(structure.id, i)}
                      >
                        {isChecked ? (
                          <CheckCircle2 size={17} color="#168f7f" style={{ flexShrink: 0, marginTop: 2 }} />
                        ) : (
                          <Circle size={17} color="var(--quiet)" style={{ flexShrink: 0, marginTop: 2 }} />
                        )}
                        <span>{el}</span>
                      </button>
                    );
                  })}
                </div>
              </div>

              {/* Curricular reference */}
              <div style={{ fontSize: "0.8rem", color: "var(--quiet)", padding: "0.85rem 1rem", borderRadius: "10px", border: "1px dashed var(--sage-line)" }}>
                <strong>Referencia curricular (Decreto 65/2022 · RD 217/2022):</strong> {structure.curriculo.bloqueBocm} —{" "}
                <em>{structure.curriculo.saberLiteral}</em> · Competencias: {structure.curriculo.competencias.join(", ")} ·
                Criterios: {structure.curriculo.criterios.join(", ")}.
              </div>
            </div>
          </div>

          {/* Bonus for Greek orders: quick side-by-side switcher */}
          {structure.chapter === "grecia" && (
            <div style={{ marginTop: "2.4rem", paddingTop: "1.8rem", borderTop: "1px solid var(--sage-line)" }}>
              <div className="eva-kicker">Comparador rápido · Los 3 Órdenes Griegos</div>
              <h3 style={{ margin: "0 0 0.5rem", fontFamily: "var(--display)", fontSize: "1.3rem" }}>
                Compara el orden dórico, jónico y corintio al instante
              </h3>
              <div className="capitals-strip">
                {greekOrders.map((g) => (
                  <div key={g.id} className="capital-mini-card" style={{ borderColor: g.id === structure.id ? "var(--brand)" : undefined }}>
                    <img src={g.preview} alt={g.nombre} />
                    <strong>{g.nombre} · {g.referenciaHistorica}</strong>
                    <span style={{ fontSize: "0.82rem", color: "var(--quiet)" }}>{g.ficha.queEs}</span>
                    {g.id !== structure.id && (
                      <button type="button" className="eva-btn-outline" onClick={() => onOpenStructure(g.id)}>
                        Ver en 3D
                      </button>
                    )}
                  </div>
                ))}
              </div>
            </div>
          )}

          {/* Prev / Next monument nav */}
          <div style={{ display: "flex", justifyContent: "space-between", flexWrap: "wrap", gap: "0.8rem", marginTop: "2.4rem", paddingTop: "1.4rem", borderTop: "1px solid var(--sage-line)" }}>
            {prev ? (
              <button type="button" className="eva-btn-outline" onClick={() => onOpenStructure(prev.id)}>
                <ArrowLeft size={15} /> Anterior: {prev.nombre}
              </button>
            ) : (
              <span />
            )}
            {next ? (
              <button type="button" className="eva-btn-primary" onClick={() => onOpenStructure(next.id)}>
                Siguiente: {next.nombre} <ArrowRight size={15} />
              </button>
            ) : (
              <button type="button" className="eva-btn-primary" onClick={() => onNavigate("videos")}>
                Completado · Pasar a Fase 2 (Vídeos + Edpuzzle) <ArrowRight size={15} />
              </button>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
