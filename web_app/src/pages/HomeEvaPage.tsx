import React, { useMemo, useState } from "react";
import {
  ArrowDown,
  ArrowUpRight,
  BookOpen,
  CheckCircle2,
  Circle,
  Compass,
  Film,
  Gamepad2,
  HelpCircle,
  Landmark,
  MousePointerClick,
  Search,
  ShieldCheck,
  Sparkles,
  Square,
  Trophy,
  Volume2,
} from "lucide-react";
import {
  CHAPTER_CONTEXTS,
  ChapterKey,
  CONSTANZA_SECTIONS,
  ERA_META,
  FLIPPED_PHASES,
  HERITAGE_CONTENT,
  SABERES_BASICOS_CONSTANZA,
  STRUCTURES,
} from "../data/catalogo";
import { HISTORICAL_GUIDES, SpritePose } from "../data/guides";
import { GuideSprite } from "../components/GuideSprite";
import { guideVoice, useGuideVoice } from "../utils/guideVoice";

interface Props {
  exploredIds: string[];
  completedPhases: string[];
  pledgesChecked: number[];
  onTogglePhase: (phaseId: string) => void;
  onTogglePledge: (idx: number) => void;
  onOpenStructure: (id: string) => void;
  onNavigate: (route: string) => void;
}

export const HomeEvaPage: React.FC<Props> = ({
  exploredIds,
  completedPhases,
  pledgesChecked,
  onTogglePhase,
  onTogglePledge,
  onOpenStructure,
  onNavigate,
}) => {
  const [heroGuideIdx, setHeroGuideIdx] = useState(0);
  const [heroPose, setHeroPose] = useState<SpritePose>("wave");
  const [activeGuideIdx, setActiveGuideIdx] = useState(0);
  const [guidePose, setGuidePose] = useState<SpritePose>("wave");
  const [selectedChapter, setSelectedChapter] = useState<ChapterKey | "all">("all");
  const [query, setQuery] = useState("");
  const voiceState = useGuideVoice();

  const heroGuide = HISTORICAL_GUIDES[heroGuideIdx];
  const activeGuide = HISTORICAL_GUIDES[activeGuideIdx];
  const isHeroSpeaking =
    voiceState.activeGuideId === heroGuide.id && voiceState.activeKey === `${heroGuide.id}:${heroPose}`;
  const isStageSpeaking =
    voiceState.activeGuideId === activeGuide.id && voiceState.activeKey === `${activeGuide.id}:${guidePose}`;

  const activeSpeech =
    guidePose === "ask"
      ? activeGuide.preguntaGuia
      : guidePose === "celebrate"
        ? activeGuide.respuestaCelebra
        : guidePose === "point"
          ? activeGuide.indicacionClic
          : activeGuide.saludo;

  const activeChapterObj = useMemo(
    () => (selectedChapter === "all" ? null : CHAPTER_CONTEXTS.find((c) => c.key === selectedChapter) || null),
    [selectedChapter]
  );

  const filteredStructures = useMemo(() => {
    const q = query.trim().toLowerCase();
    return STRUCTURES.filter((item) => {
      if (selectedChapter !== "all" && item.chapter !== selectedChapter) return false;
      if (!q) return true;
      return (
        item.nombre.toLowerCase().includes(q) ||
        item.referenciaHistorica.toLowerCase().includes(q) ||
        item.civilizacion.toLowerCase().includes(q) ||
        item.ficha.queEs.toLowerCase().includes(q) ||
        item.ficha.legado.toLowerCase().includes(q)
      );
    });
  }, [selectedChapter, query]);

  const jumpToChapter = (chapter: ChapterKey | "all") => {
    setSelectedChapter(chapter);
    document.getElementById("catalogo-monumentos")?.scrollIntoView({ behavior: "smooth" });
  };

  const progressPct = Math.round((exploredIds.length / STRUCTURES.length) * 100);
  const allPledgesDone = pledgesChecked.length === HERITAGE_CONTENT.compromisos.length;

  return (
    <div>
      {/* 1. FULL-BLEED LAYERED HERO WITH HISTORICAL GUIDES */}
      <section className="hero-full">
        <img key={heroGuide.sceneryImg} src={heroGuide.sceneryImg} alt="" className="hero-bg-scenery" />
        <div className="hero-scrim" />

        <div className="hero-stage-grid">
          <div>
            <div className="hero-eyebrow-serif">
              <span className="eyebrow-dot" />
              Entorno Virtual de Aprendizaje · B-Learning y Flipped Classroom · 1.º ESO · 04MTIC · VIU
            </div>

            <h1 className="hero-h1">
              UN VIAJE POR EL PATRIMONIO
              <span>DE LA ANTIGÜEDAD.</span>
            </h1>

            <p className="hero-sub">
              {HERITAGE_CONTENT.portadaTitulo} Recorre los 8 apartados y 10 monumentos en 3D, profundiza con nuestros 4
              vídeos interactivos en Edpuzzle, supera la línea de tiempo en Genially y culmina la misión en clase con
              Wayground.
            </p>

            <div className="hero-cta-row">
              <button
                type="button"
                className="btn-gold"
                onMouseEnter={() => setHeroPose("point")}
                onMouseLeave={() => setHeroPose("wave")}
                onClick={() => document.getElementById("ruta-flipped")?.scrollIntoView({ behavior: "smooth" })}
              >
                Iniciar Ruta Flipped (4 fases)
                <ArrowUpRight size={16} />
              </button>
              <button
                type="button"
                className="btn-hero-outline"
                onMouseEnter={() => setHeroPose("ask")}
                onMouseLeave={() => setHeroPose("wave")}
                onClick={() => document.getElementById("ocho-apartados")?.scrollIntoView({ behavior: "smooth" })}
              >
                Ver los 8 apartados y 3D
                <ArrowDown size={16} />
              </button>
            </div>

            <div className="hero-scene-switcher" role="tablist" aria-label="Cambiar escenario y guía histórico">
              {HISTORICAL_GUIDES.map((g, idx) => (
                <button
                  key={g.id}
                  type="button"
                  role="tab"
                  aria-selected={heroGuideIdx === idx}
                  className={`scene-switch-btn ${heroGuideIdx === idx ? "active" : ""}`}
                  onClick={() => {
                    guideVoice.stop();
                    setHeroGuideIdx(idx);
                    setHeroPose("wave");
                  }}
                >
                  {g.numero} · {ERA_META[g.era].shortLabel}
                </button>
              ))}
            </div>
          </div>

          <div className="hero-character-col">
            <div className="hero-speech-tag">
              <div
                style={{
                  display: "flex",
                  alignItems: "center",
                  justifyContent: "space-between",
                  gap: "0.5rem",
                  marginBottom: "0.28rem",
                }}
              >
                <strong style={{ margin: 0 }}>{heroGuide.nombre}</strong>
                <button
                  type="button"
                  className={`btn-voice-historical ${isHeroSpeaking ? "speaking" : ""}`}
                  style={{
                    padding: "0.26rem 0.62rem",
                    fontSize: "0.64rem",
                    background: isHeroSpeaking
                      ? undefined
                      : "linear-gradient(180deg, #431d10 0%, #2a140c 100%)",
                  }}
                  onClick={() => guideVoice.play(heroGuide, heroPose, true)}
                >
                  {isHeroSpeaking ? <Square size={10} fill="currentColor" /> : <Volume2 size={12} />}
                  {isHeroSpeaking ? "Detener" : "Escuchar"}
                </button>
              </div>
              {heroPose === "point"
                ? heroGuide.indicacionClic
                : heroPose === "ask"
                  ? heroGuide.preguntaGuia
                  : heroGuide.saludo}
            </div>
            <div
              className="hero-sprite-stage"
              onClick={() => guideVoice.play(heroGuide, heroPose, true)}
              title="Haz clic para escuchar al guía"
            >
              <GuideSprite guide={heroGuide} pose={heroPose} speaking={isHeroSpeaking} size={350} />
            </div>
          </div>
        </div>
      </section>

      {/* 2. RUTA B-LEARNING / FLIPPED CLASSROOM EN 4 FASES */}
      <section id="ruta-flipped" className="eva-section eva-section-tinted">
        <div className="eva-container">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "1rem", alignItems: "flex-end" }}>
            <div>
              <div className="eva-kicker">
                <Compass size={14} /> Itinerario Didáctico · Modalidad B-Learning + Flipped Classroom
              </div>
              <h2 className="eva-title">Tu Hoja de Ruta en 4 Fases Coherentes</h2>
              <p className="eva-lead">
                Cada herramienta cumple una función pedagógica distinta: primero exploras y comprendes a tu ritmo en
                casa (fases 1 a 3) y luego aplicamos, debatimos y evaluamos activamente en el aula presencial (fase 4).
              </p>
            </div>
            <div
              style={{
                background: "var(--surface)",
                border: "1px solid var(--sage-line)",
                borderRadius: "10px",
                padding: "0.85rem 1.15rem",
                minWidth: "230px",
              }}
            >
              <div style={{ fontSize: "0.72rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--quiet)" }}>
                Progreso del itinerario
              </div>
              <div style={{ fontFamily: "var(--display)", fontSize: "1.45rem", fontWeight: 900, color: "var(--brand)" }}>
                {completedPhases.length} / 4 fases · {exploredIds.length} / 10 obras 3D
              </div>
            </div>
          </div>

          <div className="flipped-grid">
            {FLIPPED_PHASES.map((phase) => {
              const isDone = completedPhases.includes(phase.id);
              const isAula = phase.momento.includes("aula");
              return (
                <article
                  key={phase.id}
                  className={`flipped-card ${isDone ? "is-done" : ""} ${isAula ? "is-aula" : ""}`}
                >
                  <div className="flipped-card-head">
                    <span className="flipped-num">FASE {phase.numero}</span>
                    <span className="flipped-moment-pill">{phase.momento}</span>
                  </div>
                  <h3 style={{ margin: 0, fontFamily: "var(--display)", fontSize: "1.14rem", lineHeight: 1.22 }}>
                    {phase.titulo}
                  </h3>
                  <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--quiet)", lineHeight: 1.58 }}>
                    {phase.descripcion}
                  </p>
                  <div className="flipped-meta-row">
                    <span className="flipped-meta-tag">⏱ {phase.duracion}</span>
                    <span className="flipped-meta-tag">{phase.cuadrante}</span>
                    <span className="flipped-meta-tag">{phase.herramienta}</span>
                  </div>
                  <div style={{ fontSize: "0.76rem", color: "var(--quiet)" }}>
                    <strong>Equipo:</strong> {phase.responsables}
                  </div>
                  <div className="flipped-actions">
                    <button
                      type="button"
                      className="eva-btn-primary"
                      onClick={() => {
                        if (phase.ruta === "#recorrido") {
                          document.getElementById("ocho-apartados")?.scrollIntoView({ behavior: "smooth" });
                        } else {
                          onNavigate(phase.ruta.replace(/^#/, ""));
                        }
                      }}
                    >
                      {phase.cta} <ArrowUpRight size={14} />
                    </button>
                    <button
                      type="button"
                      className="eva-btn-outline"
                      onClick={() => onTogglePhase(phase.id)}
                      title="Marcar fase como completada"
                    >
                      {isDone ? <CheckCircle2 size={15} color="#168f7f" /> : <Circle size={15} />}
                      {isDone ? "Hecho" : "Marcar"}
                    </button>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 3. APARTADO 1 DE CONSTANZA: PRESENTACIÓN Y SABERES BÁSICOS */}
      <section className="eva-section">
        <div className="eva-container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(300px, 1fr))", gap: "2rem", alignItems: "start" }}>
            <div>
              <div className="eva-kicker">
                <BookOpen size={14} /> Apartado 1 · Portada y Enfoque Curricular (1.º ESO)
              </div>
              <h2 className="eva-title">{HERITAGE_CONTENT.portadaTitulo}</h2>
              <p style={{ fontSize: "0.98rem", lineHeight: 1.75, color: "var(--charcoal)" }}>
                {HERITAGE_CONTENT.portadaIntro}
              </p>
              <div className="curious-callout" style={{ marginTop: "1rem" }}>
                <strong>Pregunta guía de la unidad:</strong> «{HERITAGE_CONTENT.portadaPregunta}»
              </div>
            </div>

            <div
              style={{
                background: "var(--surface)",
                border: "1px solid var(--sage-line)",
                borderRadius: "12px",
                padding: "1.5rem",
                boxShadow: "var(--shadow-card)",
              }}
            >
              <div className="eva-kicker" style={{ marginBottom: "0.5rem" }}>
                <Landmark size={14} /> Saberes Básicos Trabajados (RD 217/2022 · D. 65/2022)
              </div>
              <ul style={{ margin: "0.6rem 0 0", paddingLeft: "1.2rem", display: "grid", gap: "0.55rem", fontSize: "0.9rem", color: "var(--charcoal)" }}>
                {SABERES_BASICOS_CONSTANZA.map((saber, i) => (
                  <li key={i}>{saber}</li>
                ))}
              </ul>
            </div>
          </div>
        </div>
      </section>

      {/* 4. LOS 8 APARTADOS DEL RECORRIDO DE CONSTANZA */}
      <section id="ocho-apartados" className="eva-section eva-section-tinted">
        <div className="eva-container">
          <div className="eva-kicker">
            <Sparkles size={14} /> Estructura Oficial de Contenidos (Constanza · 8 Apartados)
          </div>
          <h2 className="eva-title">Los 8 Apartados del Recorrido Histórico</h2>
          <p className="eva-lead">
            Pulsa sobre cualquier apartado para filtrar sus monumentos en 3D, ver su vídeo temático o saltar al cierre
            patrimonial.
          </p>

          <div className="constanza-grid">
            {CONSTANZA_SECTIONS.map((sec) => (
              <button
                key={sec.slug}
                type="button"
                className="constanza-card"
                onClick={() => {
                  if (sec.tipo === "capitulo" && sec.chapterKey) {
                    jumpToChapter(sec.chapterKey);
                  } else if (sec.tipo === "cierre") {
                    document.getElementById("guardianes-patrimonio")?.scrollIntoView({ behavior: "smooth" });
                  } else {
                    document.getElementById("ruta-flipped")?.scrollIntoView({ behavior: "smooth" });
                  }
                }}
              >
                <div className="constanza-num">
                  <span>Apartado {sec.numero}</span>
                  <span>·</span>
                  <span>
                    {sec.monumentosIds.length > 0
                      ? `${sec.monumentosIds.length} ${sec.monumentosIds.length === 1 ? "monumento 3D" : "monumentos 3D"}`
                      : sec.tipo === "cierre"
                        ? "Compromiso cívico"
                        : "Introducción"}
                  </span>
                </div>
                <h3>{sec.titulo}</h3>
                <p>{sec.resumen}</p>
                <div style={{ marginTop: "auto", paddingTop: "0.45rem", fontSize: "0.78rem", fontWeight: 800, color: "var(--brand)", display: "inline-flex", alignItems: "center", gap: "0.3rem" }}>
                  Explorar apartado <ArrowUpRight size={13} />
                </div>
              </button>
            ))}
          </div>
        </div>
      </section>

      {/* 5. CATÁLOGO INTERACTIVO DE LOS 10 MONUMENTOS EN 3D */}
      <section id="catalogo-monumentos" className="eva-section">
        <div className="eva-container">
          <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", alignItems: "flex-end", gap: "1rem", marginBottom: "1.4rem" }}>
            <div>
              <div className="eva-kicker">
                <Landmark size={14} /> Fase 1 · Exploración 3D Interactiva (10 Monumentos + 3 Detalles de Capitel)
              </div>
              <h2 className="eva-title">Explora los 10 Monumentos de la Antigüedad</h2>
            </div>
            <div style={{ fontSize: "0.84rem", fontWeight: 700, color: "var(--quiet)" }}>
              Inspeccionados: <strong style={{ color: "var(--brand)" }}>{exploredIds.length}/10 ({progressPct} %)</strong>
            </div>
          </div>

          {/* Filter pills + search */}
          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.55rem", alignItems: "center", justifyContent: "space-between", marginBottom: "1.4rem" }}>
            <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
              <button
                type="button"
                className={selectedChapter === "all" ? "eva-btn-primary" : "eva-btn-outline"}
                onClick={() => setSelectedChapter("all")}
              >
                Todos (10)
              </button>
              {CHAPTER_CONTEXTS.map((ch) => (
                <button
                  key={ch.key}
                  type="button"
                  className={selectedChapter === ch.key ? "eva-btn-primary" : "eva-btn-outline"}
                  onClick={() => setSelectedChapter(ch.key)}
                >
                  {ch.numero} · {ch.label}
                </button>
              ))}
            </div>

            <div style={{ position: "relative", minWidth: "240px", flex: "0 1 300px" }}>
              <Search size={15} style={{ position: "absolute", left: "0.8rem", top: "50%", transform: "translateY(-50%)", color: "var(--quiet)" }} />
              <input
                type="search"
                value={query}
                onChange={(e) => setQuery(e.target.value)}
                placeholder="Buscar monumento o civilización..."
                style={{
                  width: "100%",
                  padding: "0.62rem 0.9rem 0.62rem 2.2rem",
                  borderRadius: "8px",
                  border: "1.5px solid var(--sage-line)",
                  background: "var(--surface)",
                  color: "var(--charcoal)",
                  fontSize: "0.88rem",
                }}
              />
            </div>
          </div>

          {/* Contextual chapter banner when a chapter is selected */}
          {activeChapterObj && (
            <div
              style={{
                background: "var(--oatmeal)",
                border: "1px solid var(--sage-line)",
                borderLeft: "4px solid var(--brand)",
                borderRadius: "10px",
                padding: "1.25rem 1.45rem",
                marginBottom: "1.5rem",
              }}
            >
              <div className="eva-kicker" style={{ marginBottom: "0.3rem" }}>
                {activeChapterObj.apartadoConstanza} · {activeChapterObj.subtitulo}
              </div>
              <h3 style={{ margin: "0 0 0.45rem", fontFamily: "var(--display)", fontSize: "1.3rem" }}>
                {activeChapterObj.titulo}
              </h3>
              <p style={{ margin: "0 0 0.65rem", fontSize: "0.94rem", color: "var(--charcoal)", lineHeight: 1.65 }}>
                {activeChapterObj.intro}
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.85rem", alignItems: "center", justifyContent: "space-between" }}>
                <span style={{ fontSize: "0.86rem", fontStyle: "italic", color: "var(--brand-deep)", fontWeight: 700 }}>
                  Pregunta clave: {activeChapterObj.preguntaClave}
                </span>
                <button
                  type="button"
                  className="eva-btn-outline"
                  onClick={() => onNavigate("videos")}
                >
                  <Film size={14} /> Ver vídeo 5 min + Edpuzzle de este bloque
                </button>
              </div>
            </div>
          )}

          {/* Monument cards grid */}
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fill, minmax(290px, 1fr))", gap: "1.35rem" }}>
            {filteredStructures.map((item) => {
              const isExplored = exploredIds.includes(item.id);
              const eraMeta = ERA_META[item.era];
              return (
                <article
                  key={item.id}
                  style={{
                    background: "var(--surface)",
                    border: "1px solid var(--sage-line)",
                    borderRadius: "12px",
                    overflow: "hidden",
                    display: "flex",
                    flexDirection: "column",
                    boxShadow: "var(--shadow-card)",
                  }}
                >
                  <div
                    style={{ position: "relative", aspectRatio: "16 / 10", background: "#1b120d", overflow: "hidden", cursor: "pointer" }}
                    onClick={() => onOpenStructure(item.id)}
                  >
                    <img
                      src={item.preview}
                      alt={`${item.nombre} — ${item.referenciaHistorica}`}
                      style={{ width: "100%", height: "100%", objectFit: "cover", display: "block" }}
                    />
                    <span
                      style={{
                        position: "absolute",
                        top: "0.7rem",
                        left: "0.7rem",
                        padding: "0.24rem 0.6rem",
                        borderRadius: "999px",
                        background: "rgba(22, 13, 10, 0.85)",
                        color: "var(--gold)",
                        fontSize: "0.72rem",
                        fontWeight: 800,
                      }}
                    >
                      Monumento {String(item.orden).padStart(2, "0")} · 3D
                    </span>
                    {isExplored && (
                      <span
                        style={{
                          position: "absolute",
                          top: "0.7rem",
                          right: "0.7rem",
                          padding: "0.24rem 0.6rem",
                          borderRadius: "999px",
                          background: "#168f7f",
                          color: "#fff",
                          fontSize: "0.7rem",
                          fontWeight: 800,
                        }}
                      >
                        ✓ Explorado
                      </span>
                    )}
                  </div>

                  <div style={{ padding: "1.2rem", display: "flex", flexDirection: "column", gap: "0.5rem", flex: 1 }}>
                    <div style={{ fontSize: "0.72rem", fontWeight: 800, textTransform: "uppercase", letterSpacing: "0.09em", color: eraMeta.accent }}>
                      {item.civilizacion} · {item.cronologia}
                    </div>
                    <h3 style={{ margin: 0, fontFamily: "var(--display)", fontSize: "1.18rem", lineHeight: 1.2 }}>
                      {item.nombre}: {item.referenciaHistorica}
                    </h3>
                    <p style={{ margin: 0, fontSize: "0.87rem", color: "var(--quiet)", lineHeight: 1.56 }}>
                      {item.ficha.queEs}
                    </p>
                    <div style={{ marginTop: "auto", paddingTop: "0.75rem", display: "flex", gap: "0.55rem", flexWrap: "wrap" }}>
                      <button
                        type="button"
                        className="eva-btn-primary"
                        onClick={() => onOpenStructure(item.id)}
                      >
                        Abrir ficha y visor 3D <ArrowUpRight size={14} />
                      </button>
                    </div>
                  </div>
                </article>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. ESCENARIO DE LOS 4 GUÍAS HISTÓRICOS CON VOZ */}
      <section className="eva-section eva-section-tinted">
        <div className="eva-container">
          <div className="eva-kicker">
            <Volume2 size={14} /> Accesibilidad DUA · Acompañamiento Narrativo con Voz en Español
          </div>
          <h2 className="eva-title">Dialoga con Nuestros 4 Guías Históricos</h2>
          <p className="eva-lead">
            Cada bloque temático cuenta con un personaje guía que te lanza preguntas detonantes y te orienta antes de
            ver los vídeos en Edpuzzle.
          </p>

          <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem", marginTop: "1.3rem" }}>
            {HISTORICAL_GUIDES.map((g, idx) => (
              <button
                key={g.id}
                type="button"
                className={activeGuideIdx === idx ? "eva-btn-primary" : "eva-btn-outline"}
                onClick={() => {
                  guideVoice.stop();
                  setActiveGuideIdx(idx);
                  setGuidePose("wave");
                }}
              >
                {g.numero} · {g.nombreCorto}
              </button>
            ))}
          </div>

          <div className="timeline-stage-card" style={{ alignItems: "center" }}>
            <div style={{ position: "relative", borderRadius: "10px", overflow: "hidden", minHeight: "290px", display: "flex", justifyContent: "center", alignItems: "flex-end", background: "#1b120d" }}>
              <img
                src={activeGuide.sceneryImg}
                alt=""
                style={{ position: "absolute", inset: 0, width: "100%", height: "100%", objectFit: "cover", opacity: 0.6 }}
              />
              <div style={{ position: "relative", zIndex: 2 }}>
                <GuideSprite guide={activeGuide} pose={guidePose} speaking={isStageSpeaking} size={260} />
              </div>
            </div>

            <div style={{ display: "flex", flexDirection: "column", gap: "0.85rem" }}>
              <div className="eva-kicker" style={{ margin: 0 }}>{activeGuide.rol}</div>
              <h3 style={{ margin: 0, fontFamily: "var(--display)", fontSize: "1.5rem" }}>{activeGuide.nombre}</h3>
              <p style={{ margin: 0, fontSize: "0.98rem", lineHeight: 1.65, background: "var(--oatmeal)", padding: "1rem", borderRadius: "10px", borderLeft: "4px solid var(--brand)" }}>
                «{activeSpeech}»
              </p>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
                <button type="button" className="eva-btn-outline" onClick={() => { setGuidePose("wave"); guideVoice.play(activeGuide, "wave", true); }}>
                  Saludo
                </button>
                <button type="button" className="eva-btn-outline" onClick={() => { setGuidePose("ask"); guideVoice.play(activeGuide, "ask", true); }}>
                  <HelpCircle size={14} /> Pregunta
                </button>
                <button type="button" className="eva-btn-outline" onClick={() => { setGuidePose("celebrate"); guideVoice.play(activeGuide, "celebrate", true); }}>
                  <Sparkles size={14} /> Respuesta
                </button>
                <button type="button" className="eva-btn-outline" onClick={() => { setGuidePose("point"); guideVoice.play(activeGuide, "point", true); }}>
                  <MousePointerClick size={14} /> ¿Qué explorar?
                </button>
              </div>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.65rem", marginTop: "0.2rem" }}>
                <button type="button" className="eva-btn-primary" onClick={() => onOpenStructure(activeGuide.featuredStructureId)}>
                  Abrir obra destacada en 3D <ArrowUpRight size={14} />
                </button>
                <button type="button" className="eva-btn-outline" onClick={() => onNavigate("videos")}>
                  <Film size={14} /> Ir a Videoteca + Edpuzzle
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 7. APARTADO 8 DE CONSTANZA: LEGADO VIVO Y SOMOS GUARDIANES DEL PATRIMONIO */}
      <section id="guardianes-patrimonio" className="eva-section">
        <div className="eva-container">
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(310px, 1fr))", gap: "2rem", alignItems: "start" }}>
            <div>
              <div className="eva-kicker">
                <ShieldCheck size={14} /> Apartado 8 · El Patrimonio es Nuestra Memoria
              </div>
              <h2 className="eva-title">{HERITAGE_CONTENT.legadoTitulo}</h2>
              <p style={{ fontSize: "0.96rem", lineHeight: 1.72, color: "var(--charcoal)" }}>
                {HERITAGE_CONTENT.legadoTexto}
              </p>
              <h3 style={{ fontFamily: "var(--display)", fontSize: "1.22rem", marginTop: "1.4rem", marginBottom: "0.45rem" }}>
                {HERITAGE_CONTENT.guardianesTitulo}
              </h3>
              <p style={{ fontSize: "0.94rem", lineHeight: 1.7, color: "var(--quiet)" }}>
                {HERITAGE_CONTENT.guardianesTexto}
              </p>
            </div>

            <div
              style={{
                background: "var(--oatmeal)",
                border: "1px solid var(--sage-line)",
                borderRadius: "14px",
                padding: "1.5rem",
              }}
            >
              <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between", gap: "0.5rem" }}>
                <span className="eva-kicker" style={{ margin: 0 }}>
                  <Trophy size={14} /> Compromiso Interactivo
                </span>
                <span style={{ fontSize: "0.8rem", fontWeight: 800, color: allPledgesDone ? "#168f7f" : "var(--brand)" }}>
                  {pledgesChecked.length} / {HERITAGE_CONTENT.compromisos.length} asumidos
                </span>
              </div>
              <h3 style={{ margin: "0.45rem 0 0.25rem", fontFamily: "var(--display)", fontSize: "1.2rem" }}>
                ¿Cómo podemos convertirnos en Guardianes del Patrimonio?
              </h3>
              <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--quiet)" }}>
                Marca los cinco compromisos para activar tu sello y continuar hacia la Línea de Tiempo en Genially y el
                desafío en Wayground.
              </p>

              <div className="pledge-list">
                {HERITAGE_CONTENT.compromisos.map((txt, idx) => {
                  const checked = pledgesChecked.includes(idx);
                  return (
                    <button
                      key={idx}
                      type="button"
                      className={`pledge-item ${checked ? "checked" : ""}`}
                      onClick={() => onTogglePledge(idx)}
                    >
                      {checked ? (
                        <CheckCircle2 size={18} color="#168f7f" style={{ flexShrink: 0, marginTop: 2 }} />
                      ) : (
                        <Circle size={18} color="var(--quiet)" style={{ flexShrink: 0, marginTop: 2 }} />
                      )}
                      <span>{txt}</span>
                    </button>
                  );
                })}
              </div>

              {allPledgesDone && (
                <div
                  style={{
                    marginTop: "1rem",
                    padding: "0.9rem 1rem",
                    borderRadius: "10px",
                    background: "#168f7f",
                    color: "#fff",
                    fontWeight: 700,
                    fontSize: "0.88rem",
                  }}
                >
                  🛡️ ¡Compromiso completado! Ya eres Guardián del Patrimonio. Sigue ahora con la Fase 2 (Vídeos +
                  Edpuzzle) y la Fase 3 (Genially).
                </div>
              )}

              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.6rem", marginTop: "1.1rem" }}>
                <button type="button" className="eva-btn-primary" onClick={() => onNavigate("videos")}>
                  <Film size={14} /> Fase 2: Vídeos + Edpuzzle
                </button>
                <button type="button" className="eva-btn-outline" onClick={() => onNavigate("genially")}>
                  <Gamepad2 size={14} /> Fase 3: Genially Línea de Tiempo
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
};
