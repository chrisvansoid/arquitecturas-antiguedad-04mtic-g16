import React, { useState } from "react";
import { ArrowUpRight, BookOpen, CheckCircle2, ExternalLink, RefreshCw, ShieldCheck, Sparkles, Trophy, Users } from "lucide-react";
import { QUIZ_QUESTIONS } from "../data/catalogo";
import { WAYGROUND_INTEGRATION } from "../data/integraciones";

interface Props {
  bestScore: number | null;
  onCompleteQuiz: (score: number) => void;
  onOpenSection: (slug: string) => void;
  onNavigate: (route: string) => void;
}

const CLASSROOM_STEPS = [
  {
    min: "0–10 min",
    fase: "1. Diagnóstico rápido con Small Data (Edpuzzle)",
    detalle:
      "El docente proyecta las preguntas con mayor tasa de error en Edpuzzle y aclara las dudas clave usando los laboratorios interactivos 2D/SVG del EVA.",
  },
  {
    min: "10–30 min",
    fase: "2. Taller comparado en equipos (Learning by Doing)",
    detalle:
      "Cada equipo compara dos obras (Zigurat vs. Pirámide, los 3 órdenes griegos, Dintel vs. Arco romano) justificando materiales, función y solución técnica.",
  },
  {
    min: "30–40 min",
    fase: "3. Debate cívico: Somos Guardianes del Patrimonio",
    detalle:
      "Puesta en común de amenazas reales al patrimonio arquitectónico cercano y presentación de las credenciales de compromiso patrimonial.",
  },
  {
    min: "40–55 min",
    fase: "4. Cierre evaluativo gamificado en Wayground (Rita y Maritza)",
    detalle:
      "Aplicación en vivo del desafío Wayground con retroalimentación inmediata y síntesis final de los aprendizajes de 1.º ESO.",
  },
];

export const WaygroundClassroomPage: React.FC<Props> = ({
  bestScore,
  onCompleteQuiz,
  onOpenSection,
  onNavigate,
}) => {
  const [idx, setIdx] = useState(0);
  const [selected, setSelected] = useState<number | null>(null);
  const [score, setScore] = useState(0);
  const [finished, setFinished] = useState(false);

  const q = QUIZ_QUESTIONS[idx];

  const handleChoose = (optIdx: number) => {
    if (selected !== null) return;
    setSelected(optIdx);
    if (optIdx === q.correcta) {
      setScore((s) => s + 1);
    }
  };

  const handleNext = () => {
    if (idx < QUIZ_QUESTIONS.length - 1) {
      setIdx((i) => i + 1);
      setSelected(null);
    } else {
      setFinished(true);
      onCompleteQuiz(score);
    }
  };

  const handleReset = () => {
    setIdx(0);
    setSelected(null);
    setScore(0);
    setFinished(false);
  };

  return (
    <div>
      <section className="page-header">
        <div className="container">
          <div className="kicker">
            <Trophy size={14} /> Fase 4 · Sesión Presencial Activa + Evaluación Gamificada · Cuadrante SO → SE
          </div>
          <h1 className="section-title">{WAYGROUND_INTEGRATION.titulo}</h1>
          <p className="section-sub">
            Culminación del ciclo <strong>B-Learning / Flipped Classroom</strong>: aprovechamos el aula presencial para
            el análisis comparado en equipo, el debate patrimonial y el desafío evaluativo en <strong>Wayground</strong>{" "}
            diseñado por <strong>{WAYGROUND_INTEGRATION.responsables}</strong>.
          </p>
        </div>
      </section>

      <section className="section">
        <div className="container">
          {/* Wayground Integration Box */}
          <div className="card" style={{ border: "2px solid var(--brand)", marginBottom: "2.4rem" }}>
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
              <div>
                <div className="kicker" style={{ marginBottom: "0.25rem" }}>
                  <Sparkles size={14} /> Recurso Evaluativo Final · Equipo Rita y Maritza
                </div>
                <h2 style={{ margin: "0 0 0.4rem", fontFamily: "var(--display)", fontSize: "1.45rem" }}>
                  Acceso al Desafío Wayground
                </h2>
                <p style={{ margin: 0, fontSize: "0.93rem", color: "var(--muted)", maxWidth: "64ch" }}>
                  Duración prevista: <strong>{WAYGROUND_INTEGRATION.duracionEstimada}</strong>. Verifica la comprensión
                  de los 10 monumentos, los órdenes griegos, la ingeniería romana y el cuidado del patrimonio con
                  analítica instantánea para el docente.
                </p>
              </div>

              <div
                style={{
                  background: "var(--oatmeal)",
                  border: "1px solid var(--line)",
                  borderRadius: "10px",
                  padding: "0.8rem 1.1rem",
                  textAlign: "center",
                  minWidth: "185px",
                }}
              >
                <div style={{ fontSize: "0.7rem", fontWeight: 800, letterSpacing: "0.09em", textTransform: "uppercase", color: "var(--muted)" }}>
                  Código de partida
                </div>
                <div style={{ fontFamily: "var(--display)", fontSize: "1.32rem", fontWeight: 900, color: "var(--brand)" }}>
                  {WAYGROUND_INTEGRATION.gameCode}
                </div>
              </div>
            </div>

            {WAYGROUND_INTEGRATION.embedUrl ? (
              <div className="embed-16x9" style={{ marginTop: "1.2rem" }}>
                <iframe src={WAYGROUND_INTEGRATION.embedUrl} title="Wayground Grupo 16" allowFullScreen />
              </div>
            ) : (
              <div className="btn-row" style={{ marginTop: "1.2rem" }}>
                {WAYGROUND_INTEGRATION.joinUrl ? (
                  <a href={WAYGROUND_INTEGRATION.joinUrl} target="_blank" rel="noreferrer" className="btn-primary">
                    Unirme al desafío en Wayground <ExternalLink size={15} />
                  </a>
                ) : (
                  <div className="callout-gold" style={{ margin: 0, flex: 1 }}>
                    ⏳ <strong>Espacio reservado para Rita y Maritza:</strong> en cuanto entreguen el enlace público y el
                    código de Wayground, se conecta directamente en <code>src/data/integraciones.ts</code>.
                  </div>
                )}
                <button type="button" className="btn-outline" onClick={() => onNavigate("docente")}>
                  Ver rúbrica y guía 04MTIC <ArrowUpRight size={14} />
                </button>
              </div>
            )}
          </div>

          {/* 55-Min Classroom Sequence */}
          <div style={{ marginBottom: "2.6rem" }}>
            <div className="kicker">
              <Users size={14} /> Qué ocurre en el aula presencial (55 minutos · Rol docente: Facilitador)
            </div>
            <h2 className="section-title">Dinámica de la Sesión Presencial Invertida</h2>
            <div className="grid-4">
              {CLASSROOM_STEPS.map((st, i) => (
                <article key={i} className="phase-card aula">
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center" }}>
                    <span className="tag teal">{st.min}</span>
                    <span style={{ fontSize: "0.72rem", fontWeight: 700, color: "var(--muted)" }}>Presencial</span>
                  </div>
                  <strong style={{ fontFamily: "var(--display)", fontSize: "1.02rem" }}>{st.fase}</strong>
                  <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--muted)" }}>{st.detalle}</p>
                </article>
              ))}
            </div>
          </div>

          {/* Interactive 10-question Warm-up Practice */}
          <div className="lab-box">
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" }}>
              <div>
                <div className="kicker" style={{ marginBottom: "0.2rem" }}>
                  <ShieldCheck size={14} /> Entrenamiento Previo al Wayground (10 preguntas · 1.º ESO)
                </div>
                <h3 style={{ margin: 0, fontFamily: "var(--display)", fontSize: "1.28rem" }}>
                  Comprueba cuánto dominas antes de entrar en clase
                </h3>
              </div>
              {bestScore !== null && <span className="tag teal">Mejor marca: {bestScore} / 10</span>}
            </div>

            {finished ? (
              <div className="card">
                <div style={{ display: "flex", alignItems: "center", gap: "0.7rem", marginBottom: "0.6rem" }}>
                  <CheckCircle2 size={26} color="#147d6f" />
                  <strong style={{ fontFamily: "var(--display)", fontSize: "1.3rem" }}>
                    Resultado del entrenamiento: {score} / {QUIZ_QUESTIONS.length}
                  </strong>
                </div>
                <p style={{ margin: "0 0 1rem", fontSize: "0.94rem", color: "var(--muted)" }}>
                  {score >= 8
                    ? "¡Nivel excelente! Estás listo para brillar en el Wayground de Rita y Maritza y en el debate de clase."
                    : "Buen ensayo: repasa los laboratorios interactivos del Cuaderno o la línea de tiempo de Genially y vuelve a intentarlo."}
                </p>
                <div className="btn-row">
                  <button type="button" className="btn-primary" onClick={handleReset}>
                    <RefreshCw size={14} /> Reintentar entrenamiento
                  </button>
                  <button type="button" className="btn-outline" onClick={() => onNavigate("cuaderno")}>
                    Repasar en el Cuaderno
                  </button>
                </div>
              </div>
            ) : (
              <div className="card">
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", fontWeight: 800, color: "var(--muted)", marginBottom: "0.6rem" }}>
                  <span>Pregunta {idx + 1} de {QUIZ_QUESTIONS.length}</span>
                  <span>Aciertos: {score}</span>
                </div>
                <h4 style={{ margin: "0 0 1rem", fontFamily: "var(--display)", fontSize: "1.1rem", lineHeight: 1.35 }}>
                  {q.pregunta}
                </h4>
                <div style={{ display: "grid", gap: "0.5rem" }}>
                  {q.opciones.map((opt, oIdx) => {
                    const cls =
                      selected !== null
                        ? oIdx === q.correcta
                          ? "ok"
                          : selected === oIdx
                            ? "bad"
                            : ""
                        : "";
                    return (
                      <button key={oIdx} type="button" className={`choice-btn ${cls}`} onClick={() => handleChoose(oIdx)}>
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {selected !== null && (
                  <div className="callout-teal" style={{ marginTop: "1rem", marginBottom: 0 }}>
                    <strong>Explicación:</strong> {q.explicacion}
                    <div className="btn-row" style={{ marginTop: "0.75rem", justifyContent: "space-between" }}>
                      <button
                        type="button"
                        className="btn-outline"
                        style={{ padding: "0.42rem 0.78rem", fontSize: "0.78rem" }}
                        onClick={() => onOpenSection(q.apartadoSlug)}
                      >
                        <BookOpen size={13} /> Repasar apartado en el Cuaderno
                      </button>
                      <button type="button" className="btn-primary" onClick={handleNext}>
                        {idx < QUIZ_QUESTIONS.length - 1 ? "Siguiente pregunta" : "Ver resultado final"}
                      </button>
                    </div>
                  </div>
                )}
              </div>
            )}
          </div>
        </div>
      </section>
    </div>
  );
};
