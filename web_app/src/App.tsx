import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  BookOpen,
  Compass,
  Film,
  Gamepad2,
  GraduationCap,
  Moon,
  Sun,
  Trophy,
  Type,
} from "lucide-react";
import { APARTADOS_CONSTANZA } from "./data/contenidosConstanza";
import { REPO_METADATA } from "./data/integraciones";
import { HomePortadaPage } from "./pages/HomePortadaPage";
import { CuadernoRecorridoPage } from "./pages/CuadernoRecorridoPage";
import { VideosEdpuzzlePage } from "./pages/VideosEdpuzzlePage";
import { GeniallyTimelinePage } from "./pages/GeniallyTimelinePage";
import { WaygroundClassroomPage } from "./pages/WaygroundClassroomPage";
import { DocentePedagogiaPage } from "./pages/DocentePedagogiaPage";
import { ClioCompanion } from "./components/ClioCompanion";

type RouteState =
  | { page: "home" }
  | { page: "cuaderno"; slug: string }
  | { page: "videos" }
  | { page: "genially" }
  | { page: "wayground" }
  | { page: "docente" };

function parseRouteFromLocation(): RouteState {
  const rawHash = window.location.hash.replace(/^#\/?/, "");
  if (rawHash.startsWith("cuaderno")) {
    const parts = rawHash.split("/");
    const slug = parts[1] || "portada";
    const exists = APARTADOS_CONSTANZA.some((a) => a.slug === slug);
    return { page: "cuaderno", slug: exists ? slug : "portada" };
  }
  if (rawHash.startsWith("videos")) return { page: "videos" };
  if (rawHash.startsWith("genially")) return { page: "genially" };
  if (rawHash.startsWith("wayground")) return { page: "wayground" };
  if (rawHash.startsWith("docente")) return { page: "docente" };
  return { page: "home" };
}

function loadJsonArray<T>(key: string): T[] {
  try {
    const parsed = JSON.parse(localStorage.getItem(key) || "[]");
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export const App: React.FC = () => {
  const [route, setRoute] = useState<RouteState>(() => parseRouteFromLocation());
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    return (localStorage.getItem("eva04v2_theme") as "light" | "dark") || "light";
  });
  const [largeFont, setLargeFont] = useState<boolean>(() => localStorage.getItem("eva04v2_font") === "large");
  const [readSections, setReadSections] = useState<string[]>(() => loadJsonArray<string>("eva04v2_read"));
  const [completedPhases, setCompletedPhases] = useState<string[]>(() => loadJsonArray<string>("eva04v2_phases"));
  const [watchedVideos, setWatchedVideos] = useState<string[]>(() => loadJsonArray<string>("eva04v2_videos"));
  const [pledgesChecked, setPledgesChecked] = useState<number[]>(() => loadJsonArray<number>("eva04v2_pledges"));
  const [bestQuizScore, setBestQuizScore] = useState<number | null>(() => {
    const raw = localStorage.getItem("eva04v2_quiz_best");
    return raw !== null ? Number(raw) : null;
  });
  const [toast, setToast] = useState<string | null>(null);

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 2800);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("eva04v2_theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-font", largeFont ? "large" : "normal");
    localStorage.setItem("eva04v2_font", largeFont ? "large" : "normal");
  }, [largeFont]);

  useEffect(() => {
    localStorage.setItem("eva04v2_read", JSON.stringify(readSections));
  }, [readSections]);

  useEffect(() => {
    localStorage.setItem("eva04v2_phases", JSON.stringify(completedPhases));
  }, [completedPhases]);

  useEffect(() => {
    localStorage.setItem("eva04v2_videos", JSON.stringify(watchedVideos));
  }, [watchedVideos]);

  useEffect(() => {
    localStorage.setItem("eva04v2_pledges", JSON.stringify(pledgesChecked));
  }, [pledgesChecked]);

  useEffect(() => {
    const onRouteChange = () => {
      setRoute(parseRouteFromLocation());
      window.scrollTo({ top: 0, behavior: "auto" });
    };
    window.addEventListener("hashchange", onRouteChange);
    window.addEventListener("popstate", onRouteChange);
    return () => {
      window.removeEventListener("hashchange", onRouteChange);
      window.removeEventListener("popstate", onRouteChange);
    };
  }, []);

  const navigateHash = useCallback((target: string) => {
    if (target === "/" || target === "") {
      window.location.hash = "";
      setRoute({ page: "home" });
    } else {
      const clean = target.replace(/^#?\/?/, "");
      window.location.hash = clean;
      setRoute(parseRouteFromLocation());
    }
    window.scrollTo({ top: 0, behavior: "smooth" });
  }, []);

  const openSection = useCallback(
    (slug: string) => {
      navigateHash(`cuaderno/${slug}`);
    },
    [navigateHash]
  );

  const toggleRead = useCallback(
    (slug: string) => {
      setReadSections((prev) => {
        const exists = prev.includes(slug);
        showToast(exists ? "Apartado marcado como pendiente" : "¡Apartado completado en tu Cuaderno!");
        return exists ? prev.filter((s) => s !== slug) : [...prev, slug];
      });
    },
    [showToast]
  );

  const togglePhase = useCallback(
    (phaseId: string) => {
      setCompletedPhases((prev) => {
        const exists = prev.includes(phaseId);
        showToast(exists ? "Fase marcada como pendiente" : "¡Fase completada en tu ruta Flipped!");
        return exists ? prev.filter((p) => p !== phaseId) : [...prev, phaseId];
      });
    },
    [showToast]
  );

  const toggleWatched = useCallback(
    (bloqueId: string) => {
      setWatchedVideos((prev) => {
        const exists = prev.includes(bloqueId);
        showToast(exists ? "Vídeo desmarcado" : "¡Bloque de vídeo marcado como completado!");
        return exists ? prev.filter((v) => v !== bloqueId) : [...prev, bloqueId];
      });
    },
    [showToast]
  );

  const togglePledge = useCallback((idx: number) => {
    setPledgesChecked((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
  }, []);

  const handleCompleteQuiz = (score: number) => {
    setBestQuizScore((prev) => {
      const next = prev === null ? score : Math.max(prev, score);
      localStorage.setItem("eva04v2_quiz_best", String(next));
      return next;
    });
  };

  // Global course progress percentage (8 sections + 4 videos + 4 phases = 16 milestones)
  const overallProgress = useMemo(() => {
    const total = 16;
    const done = Math.min(total, readSections.length + watchedVideos.length + completedPhases.length);
    return Math.round((done / total) * 100);
  }, [readSections.length, watchedVideos.length, completedPhases.length]);

  // Contextual Clío mentor message
  const clioContext = useMemo(() => {
    if (route.page === "cuaderno") {
      const sec = APARTADOS_CONSTANZA.find((a) => a.slug === route.slug) || APARTADOS_CONSTANZA[0];
      return {
        title: `Apartado 0${sec.id} · ${sec.menuCorto}`,
        tip: sec.clioConsejo,
        nextLabel: sec.id < 8 ? "Siguiente apartado" : "Ir a Fase 2 · Vídeos",
        nextRoute: sec.id < 8 ? `cuaderno/${APARTADOS_CONSTANZA[sec.id].slug}` : "videos",
      };
    }
    if (route.page === "videos") {
      return {
        title: "Fase 2 · Videoteca y Edpuzzle",
        tip: "Puedes ver cada bloque de 5 minutos a tu ritmo, pausar para tomar notas y responder las 4 paradas de Edpuzzle. Tus respuestas ayudan al docente a preparar una clase a tu medida.",
        nextLabel: "Fase 3 · Genially",
        nextRoute: "genially",
      };
    }
    if (route.page === "genially") {
      return {
        title: "Fase 3 · Crononautas en Genially",
        tip: "Juega la línea de tiempo interactiva de Genially Pro, abre las cápsulas de «¿Sabías qué...?» y valida después las 6 paradas accesibles para ganar tu insignia.",
        nextLabel: "Fase 4 · Wayground",
        nextRoute: "wayground",
      };
    }
    if (route.page === "wayground") {
      return {
        title: "Fase 4 · Wayground + Aula Presencial",
        tip: "Antes del reto final en clase con Wayground (Rita y Maritza), prueba las 10 preguntas de entrenamiento de esta página y repasa en el Cuaderno cualquier duda.",
        nextLabel: "Guía Docente 04MTIC",
        nextRoute: "docente",
      };
    }
    if (route.page === "docente") {
      return {
        title: "Fundamentación 04MTIC · VIU",
        tip: "Aquí se sintetiza la alineación pedagógica con el Manual 04MTIC: Cuadrante de Coomey y Stephenson, Distancia Transaccional de Moore, Small Data y currículo de 1.º ESO.",
        nextLabel: "Volver al Cuaderno",
        nextRoute: "cuaderno/prehistoria",
      };
    }
    return {
      title: "Portada · Inicio de la Ruta",
      tip: APARTADOS_CONSTANZA[0].clioConsejo,
      nextLabel: "Abrir Cuaderno",
      nextRoute: "cuaderno/prehistoria",
    };
  }, [route]);

  return (
    <div className="eva-shell">
      <header className="top-bar">
        <div className="container top-bar-inner">
          <button type="button" className="brand-lockup" onClick={() => navigateHash("/")}>
            <div className="brand-badge">04</div>
            <div>
              <div className="brand-title">PATRIMONIO ANTIGUO</div>
              <div className="brand-sub">EVA FLIPPED · 1.º ESO · GRUPO 16</div>
            </div>
          </button>

          <nav className="nav-pills" aria-label="Navegación principal">
            <button
              type="button"
              className={`nav-pill ${route.page === "home" ? "active" : ""}`}
              onClick={() => navigateHash("/")}
            >
              <Compass size={14} /> Inicio
            </button>
            <button
              type="button"
              className={`nav-pill ${route.page === "cuaderno" ? "active" : ""}`}
              onClick={() => navigateHash("cuaderno/prehistoria")}
            >
              <BookOpen size={14} /> 1. Cuaderno y Labs
            </button>
            <button
              type="button"
              className={`nav-pill ${route.page === "videos" ? "active" : ""}`}
              onClick={() => navigateHash("videos")}
            >
              <Film size={14} /> 2. Vídeos + Edpuzzle
            </button>
            <button
              type="button"
              className={`nav-pill ${route.page === "genially" ? "active" : ""}`}
              onClick={() => navigateHash("genially")}
            >
              <Gamepad2 size={14} /> 3. Genially
            </button>
            <button
              type="button"
              className={`nav-pill ${route.page === "wayground" ? "active" : ""}`}
              onClick={() => navigateHash("wayground")}
            >
              <Trophy size={14} /> 4. Wayground + Aula
            </button>
            <button
              type="button"
              className={`nav-pill ${route.page === "docente" ? "active" : ""}`}
              onClick={() => navigateHash("docente")}
            >
              <GraduationCap size={14} /> Guía 04MTIC
            </button>
          </nav>

          <div className="top-tools">
            <button
              type="button"
              className="tool-chip"
              onClick={() => setLargeFont((v) => !v)}
              title="Accesibilidad DUA: aumentar o reducir tamaño de letra"
            >
              <Type size={14} /> {largeFont ? "A-" : "A+"}
            </button>
            <button
              type="button"
              className="tool-chip"
              onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
              title="Cambiar entre tema editorial claro y tema oscuro"
            >
              {theme === "light" ? <Moon size={14} /> : <Sun size={14} />}
            </button>
          </div>
        </div>

        <div className="progress-ribbon" title={`Avance en el itinerario Flipped: ${overallProgress}%`}>
          <div className="progress-ribbon-fill" style={{ width: `${Math.max(4, overallProgress)}%` }} />
        </div>
      </header>

      <main style={{ flex: 1 }}>
        {route.page === "home" && (
          <HomePortadaPage
            readSections={readSections}
            completedPhases={completedPhases}
            onTogglePhase={togglePhase}
            onOpenSection={openSection}
            onNavigate={navigateHash}
          />
        )}

        {route.page === "cuaderno" && (
          <CuadernoRecorridoPage
            activeSlug={route.slug}
            readSections={readSections}
            pledgesChecked={pledgesChecked}
            onSelectSection={openSection}
            onToggleRead={toggleRead}
            onTogglePledge={togglePledge}
            onNavigate={navigateHash}
          />
        )}

        {route.page === "videos" && (
          <VideosEdpuzzlePage
            watchedVideos={watchedVideos}
            onToggleWatched={toggleWatched}
            onOpenSection={openSection}
            onNavigate={navigateHash}
          />
        )}

        {route.page === "genially" && (
          <GeniallyTimelinePage onOpenSection={openSection} onNavigate={navigateHash} />
        )}

        {route.page === "wayground" && (
          <WaygroundClassroomPage
            bestScore={bestQuizScore}
            onCompleteQuiz={handleCompleteQuiz}
            onOpenSection={openSection}
            onNavigate={navigateHash}
          />
        )}

        {route.page === "docente" && <DocentePedagogiaPage />}
      </main>

      <ClioCompanion
        contextTitle={clioContext.title}
        tip={clioContext.tip}
        nextLabel={clioContext.nextLabel}
        nextRoute={clioContext.nextRoute}
        onNavigate={navigateHash}
      />

      <footer className="footer-main">
        <div className="container">
          <div className="footer-cols">
            <div>
              <div style={{ fontFamily: "var(--display)", fontWeight: 900, fontSize: "1.05rem", color: "#fff", marginBottom: "0.45rem" }}>
                PATRIMONIO DE LA ANTIGÜEDAD · 04MTIC
              </div>
              <p style={{ margin: 0, fontSize: "0.84rem", lineHeight: 1.65 }}>
                Entorno Virtual de Aprendizaje (EVA) B-Learning y Flipped Classroom para 1.º ESO de Geografía e
                Historia. {REPO_METADATA.actividad}.
              </p>
            </div>

            <div>
              <div style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: "0.82rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--gold)", marginBottom: "0.55rem" }}>
                Itinerario Flipped Classroom
              </div>
              <div style={{ display: "grid", gap: "0.35rem", fontSize: "0.84rem" }}>
                <button type="button" onClick={() => navigateHash("cuaderno/portada")} style={{ border: "none", background: "none", color: "inherit", textAlign: "left", padding: 0 }}>
                  Fase 1 · Cuaderno (8 apartados) y 6 Laboratorios SVG
                </button>
                <button type="button" onClick={() => navigateHash("videos")} style={{ border: "none", background: "none", color: "inherit", textAlign: "left", padding: 0 }}>
                  Fase 2 · 4 Vídeos Remotion (~5 min) + Edpuzzle
                </button>
                <button type="button" onClick={() => navigateHash("genially")} style={{ border: "none", background: "none", color: "inherit", textAlign: "left", padding: 0 }}>
                  Fase 3 · Juego Línea de Tiempo Genially Pro
                </button>
                <button type="button" onClick={() => navigateHash("wayground")} style={{ border: "none", background: "none", color: "inherit", textAlign: "left", padding: 0 }}>
                  Fase 4 · Desafío Wayground + Sesión Presencial
                </button>
                <button type="button" onClick={() => navigateHash("docente")} style={{ border: "none", background: "none", color: "inherit", textAlign: "left", padding: 0 }}>
                  Guía Docente y Fundamentación 04MTIC
                </button>
              </div>
            </div>

            <div>
              <div style={{ fontFamily: "var(--display)", fontWeight: 800, fontSize: "0.82rem", textTransform: "uppercase", letterSpacing: "0.08em", color: "var(--gold)", marginBottom: "0.55rem" }}>
                Marco Curricular (1.º ESO)
              </div>
              <p style={{ margin: "0 0 0.35rem", fontSize: "0.83rem" }}>Real Decreto 217/2022 (BOE núm. 76)</p>
              <p style={{ margin: "0 0 0.35rem", fontSize: "0.83rem" }}>Decreto 65/2022 Comunidad de Madrid (BOCM núm. 176)</p>
              <p style={{ margin: 0, fontSize: "0.79rem", color: "var(--gold)" }}>
                Diseño 100 % original para 04MTIC · Acceso público abierto
              </p>
            </div>
          </div>

          <div className="footer-bottom">
            <span>{REPO_METADATA.grupo} · {REPO_METADATA.asignatura} · {REPO_METADATA.docente}</span>
            <span>8 Apartados · 10 Monumentos · 6 Laboratorios SVG · Clío · Remotion/Edpuzzle · Genially · Wayground</span>
          </div>
        </div>
      </footer>

      {/* Mobile Bottom Navigation */}
      <nav className="mobile-bar" aria-label="Navegación móvil">
        <button
          type="button"
          className={`mobile-tab ${route.page === "home" || route.page === "cuaderno" ? "active" : ""}`}
          onClick={() => navigateHash("cuaderno/prehistoria")}
        >
          <BookOpen size={18} />
          <span>Cuaderno</span>
        </button>
        <button
          type="button"
          className={`mobile-tab ${route.page === "videos" ? "active" : ""}`}
          onClick={() => navigateHash("videos")}
        >
          <Film size={18} />
          <span>Vídeos</span>
        </button>
        <button
          type="button"
          className={`mobile-tab ${route.page === "genially" ? "active" : ""}`}
          onClick={() => navigateHash("genially")}
        >
          <Gamepad2 size={18} />
          <span>Genially</span>
        </button>
        <button
          type="button"
          className={`mobile-tab ${route.page === "wayground" ? "active" : ""}`}
          onClick={() => navigateHash("wayground")}
        >
          <Trophy size={18} />
          <span>Aula</span>
        </button>
        <button
          type="button"
          className={`mobile-tab ${route.page === "docente" ? "active" : ""}`}
          onClick={() => navigateHash("docente")}
        >
          <GraduationCap size={18} />
          <span>04MTIC</span>
        </button>
      </nav>

      {toast && (
        <div className="toast-bar" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
};
