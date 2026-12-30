import React, { useState } from "react";
import { ArrowUpRight, CheckCircle2, ExternalLink, RefreshCw, ShieldCheck, Sparkles, Trophy, Users } from "lucide-react";
import { QUIZ_QUESTIONS } from "../data/catalogo";
import { WAYGROUND_INTEGRATION } from "../data/integraciones";

interface Props {
  bestScore: number | null;
  onCompleteQuiz: (score: number) => void;
  onOpenStructure: (id: string) => void;
  onNavigate: (route: string) => void;
}

const CLASSROOM_STEPS = [
  {
    min: "0–10 min",
    fase: "1. Diagnóstico rápido con Small Data (Edpuzzle)",
    detalle:
      "El docente proyecta las preguntas con mayor tasa de error en Edpuzzle y resuelve dudas conceptuales clave con apoyo de los modelos 3D girables.",
  },
  {
    min: "10–30 min",
    fase: "2. Taller comparado en equipos (Learning by Doing)",
    detalle:
      "Cada equipo compara dos obras (p. ej. Zigurat vs. Pirámide, Dórico vs. Jónico vs. Corintio, Dintel griego vs. Arco romano) justificando materiales, función y técnica.",
  },
  {
    min: "30–40 min",
    fase: "3. Debate cívico: Somos Guardianes del Patrimonio",
    detalle:
      "Puesta en común de amenazas reales al patrimonio arquitectónico cercano y redacción colectiva de propuestas de conservación escolar.",
  },
  {
    min: "40–55 min",
    fase: "4. Cierre evaluativo gamificado en Wayground (Rita y Maritza)",
    detalle:
      "Aplicación en vivo del desafío Wayground con retroalimentación inmediata y síntesis final de aprendizajes de 1.º ESO.",
  },
];

export const WaygroundClassroomPage: React.FC<Props> = ({
  bestScore,
  onCompleteQuiz,
  onOpenStructure,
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
      <section className="eva-page-banner">
        <div className="eva-container">
          <div className="eva-kicker">
            <Trophy size={14} /> Fase 4 · Sesión Presencial Activa + Evaluación Gamificada · Cuadrante SO → SE
          </div>
          <h1 className="eva-title">{WAYGROUND_INTEGRATION.titulo}</h1>
          <p className="eva-lead">
            Culminación del ciclo <strong>B-Learning / Flipped Classroom</strong>: aprovechamos el aula presencial para
            el trabajo colaborativo, el debate patrimonial y el desafío evaluativo en <strong>Wayground</strong>{" "}
            diseñado por <strong>{WAYGROUND_INTEGRATION.responsables}</strong>.
          </p>
        </div>
      </section>

      <section className="eva-section">
        <div className="eva-container">
          {/* Wayground Official Integration Card */}
          <div
            style={{
              background: "var(--surface)",
              border: "2px solid var(--brand)",
              borderRadius: "14px",
              padding: "clamp(1.3rem, 3vw, 2rem)",
              boxShadow: "var(--shadow-soft)",
              marginBottom: "2.4rem",
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-start", gap: "1rem" }}>
              <div>
                <div className="eva-kicker" style={{ marginBottom: "0.3rem" }}>
                  <Sparkles size={14} /> Recurso Evaluativo Final · Equipo Rita y Maritza
                </div>
                <h2 style={{ margin: "0 0 0.45rem", fontFamily: "var(--display)", fontSize: "1.5rem" }}>
                  Acceso al Desafío Wayground
                </h2>
                <p style={{ margin: 0, fontSize: "0.94rem", color: "var(--quiet)", maxWidth: "64ch", lineHeight: 1.65 }}>
                  Duración prevista: <strong>{WAYGROUND_INTEGRATION.duracionEstimada}</strong>. Evalúa la comprensión de
                  los 10 monumentos, los tres órdenes griegos, la ingeniería romana y la conservación patrimonial con
                  analítica instantánea para el docente.
                </p>
              </div>

              <div
                style={{
                  background: "var(--oatmeal)",
                  border: "1px solid var(--sage-line)",
                  borderRadius: "10px",
                  padding: "0.85rem 1.15rem",
                  textAlign: "center",
                  minWidth: "185px",
                }}
              >
                <div style={{ fontSize: "0.7rem", fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--quiet)" }}>
                  Código de partida
                </div>
                <div style={{ fontFamily: "var(--display)", fontSize: "1.35rem", fontWeight: 900, color: "var(--brand)" }}>
                  {WAYGROUND_INTEGRATION.gameCode}
                </div>
              </div>
            </div>

            {WAYGROUND_INTEGRATION.embedUrl ? (
              <div className="genially-embed-ratio" style={{ marginTop: "1.2rem", borderRadius: "10px", overflow: "hidden" }}>
                <iframe src={WAYGROUND_INTEGRATION.embedUrl} title="Wayground Grupo 16" allowFullScreen />
              </div>
            ) : (
              <div style={{ marginTop: "1.2rem", display: "flex", flexWrap: "wrap", gap: "0.75rem", alignItems: "center" }}>
                {WAYGROUND_INTEGRATION.joinUrl ? (
                  <a
                    href={WAYGROUND_INTEGRATION.joinUrl}
                    target="_blank"
                    rel="noreferrer"
                    className="eva-btn-primary"
                  >
                    Unirme al desafío en Wayground <ExternalLink size={15} />
                  </a>
                ) : (
                  <div
                    style={{
                      padding: "0.8rem 1.05rem",
                      borderRadius: "8px",
                      background: "rgba(224, 74, 20, 0.08)",
                      border: "1px dashed var(--brand)",
                      fontSize: "0.86rem",
                      color: "var(--charcoal)",
                    }}
                  >
                    ⏳ <strong>Espacio reservado para Rita y Maritza:</strong> en cuanto compartan el enlace público y el
                    código de Wayground, se actualiza en una sola línea dentro de <code>src/data/integraciones.ts</code>.
                  </div>
                )}
                <button type="button" className="eva-btn-outline" onClick={() => onNavigate("docente")}>
                  Ver rúbrica y fundamentación 04MTIC <ArrowUpRight size={14} />
                </button>
              </div>
            )}
          </div>

          {/* Presencial Active Session Sequence (55 min) */}
          <div style={{ marginBottom: "2.8rem" }}>
            <div className="eva-kicker">
              <Users size={14} /> Qué ocurre en el aula presencial (55 minutos · Rol docente: Facilitador)
            </div>
            <h2 className="eva-title" style={{ fontSize: "clamp(1.45rem, 2.5vw, 2rem)" }}>
              Dinámica de la Sesión Presencial Invertida
            </h2>
            <div className="flipped-grid" style={{ marginTop: "1.2rem" }}>
              {CLASSROOM_STEPS.map((st, i) => (
                <div key={i} className="flipped-card is-aula">
                  <div className="flipped-card-head">
                    <span className="flipped-num" style={{ fontSize: "1.1rem", color: "#168f7f" }}>
                      {st.min}
                    </span>
                    <span className="flipped-moment-pill">Aula Presencial</span>
                  </div>
                  <strong style={{ fontFamily: "var(--display)", fontSize: "1.02rem" }}>{st.fase}</strong>
                  <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--quiet)", lineHeight: 1.58 }}>
                    {st.detalle}
                  </p>
                </div>
              ))}
            </div>
          </div>

          {/* Interactive 10-question Warm-up Practice */}
          <div
            style={{
              background: "var(--oatmeal)",
              border: "1px solid var(--sage-line)",
              borderRadius: "14px",
              padding: "clamp(1.3rem, 3vw, 2rem)",
            }}
          >
            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "center", gap: "0.6rem", marginBottom: "1rem" }}>
              <div>
                <div className="eva-kicker" style={{ marginBottom: "0.2rem" }}>
                  <ShieldCheck size={14} /> Entrenamiento Previo al Wayground (10 preguntas · 1.º ESO)
                </div>
                <h3 style={{ margin: 0, fontFamily: "var(--display)", fontSize: "1.3rem" }}>
                  Comprueba cuánto recuerdas antes de entrar en clase
                </h3>
              </div>
              {bestScore !== null && (
                <span className="flipped-meta-tag">Mejor marca guardada: {bestScore} / 10</span>
              )}
            </div>

            {finished ? (
              <div style={{ background: "var(--surface)", borderRadius: "12px", padding: "1.5rem", border: "1px solid var(--sage-line)" }}>
                <div style={{ display: "flex", alignItems: "center", gap: "0.7rem", marginBottom: "0.6rem" }}>
                  <CheckCircle2 size={26} color="#168f7f" />
                  <strong style={{ fontFamily: "var(--display)", fontSize: "1.35rem" }}>
                    Resultado del entrenamiento: {score} / {QUIZ_QUESTIONS.length}
                  </strong>
                </div>
                <p style={{ margin: "0 0 1rem", fontSize: "0.94rem", color: "var(--quiet)" }}>
                  {score >= 8
                    ? "¡Nivel excelente! Estás listo para brillar en el Wayground de Rita y Maritza y en el debate de clase."
                    : "Buen ensayo: repasa los monumentos en 3D o la línea de tiempo de Genially y vuelve a intentarlo."}
                </p>
                <div style={{ display: "flex", gap: "0.65rem", flexWrap: "wrap" }}>
                  <button type="button" className="eva-btn-primary" onClick={handleReset}>
                    <RefreshCw size={14} /> Reintentar entrenamiento
                  </button>
                  <button type="button" className="eva-btn-outline" onClick={() => onNavigate("genially")}>
                    Repasar en Genially
                  </button>
                </div>
              </div>
            ) : (
              <div style={{ background: "var(--surface)", borderRadius: "12px", padding: "1.4rem", border: "1px solid var(--sage-line)" }}>
                <div style={{ display: "flex", justifyContent: "space-between", fontSize: "0.8rem", fontWeight: 800, color: "var(--quiet)", marginBottom: "0.6rem" }}>
                  <span>Pregunta {idx + 1} de {QUIZ_QUESTIONS.length}</span>
                  <span>Aciertos: {score}</span>
                </div>
                <h4 style={{ margin: "0 0 1rem", fontFamily: "var(--display)", fontSize: "1.12rem", lineHeight: 1.35 }}>
                  {q.pregunta}
                </h4>
                <div style={{ display: "grid", gap: "0.55rem" }}>
                  {q.opciones.map((opt, oIdx) => {
                    const cls =
                      selected !== null
                        ? oIdx === q.correcta
                          ? "correct"
                          : selected === oIdx
                            ? "wrong"
                            : ""
                        : "";
                    return (
                      <button
                        key={oIdx}
                        type="button"
                        className={`option-btn ${cls}`}
                        onClick={() => handleChoose(oIdx)}
                      >
                        {opt}
                      </button>
                    );
                  })}
                </div>

                {selected !== null && (
                  <div style={{ marginTop: "1rem", padding: "0.85rem 1rem", borderRadius: "8px", background: "var(--oatmeal)", fontSize: "0.88rem" }}>
                    <strong>Explicación:</strong> {q.explicacion}
                    <div style={{ marginTop: "0.65rem", display: "flex", flexWrap: "wrap", gap: "0.6rem", justifyContent: "space-between" }}>
                      <button
                        type="button"
                        className="eva-btn-outline"
                        style={{ padding: "0.42rem 0.78rem", fontSize: "0.78rem" }}
                        onClick={() => onOpenStructure(q.estructuraId)}
                      >
                        Ver monumento en 3D
                      </button>
                      <button type="button" className="eva-btn-primary" onClick={handleNext}>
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
