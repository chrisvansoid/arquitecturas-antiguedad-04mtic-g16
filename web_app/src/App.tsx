import React, { useCallback, useEffect, useMemo, useState } from "react";
import {
  ArrowUpRight,
  Compass,
  Download,
  Film,
  Gamepad2,
  GraduationCap,
  Moon,
  Sun,
  Trophy,
  Type,
  Volume2,
  VolumeX,
} from "lucide-react";
import { EraKey, getStructureById, STRUCTURES } from "./data/catalogo";
import { REPO_METADATA } from "./data/integraciones";
import { HomeEvaPage } from "./pages/HomeEvaPage";
import { StructureDetailPage } from "./pages/StructureDetailPage";
import { VideosEdpuzzlePage } from "./pages/VideosEdpuzzlePage";
import { GeniallyTimelinePage } from "./pages/GeniallyTimelinePage";
import { WaygroundClassroomPage } from "./pages/WaygroundClassroomPage";
import { DocentePedagogiaPage } from "./pages/DocentePedagogiaPage";
import { FloatingGuideWidget } from "./components/FloatingGuideWidget";
import { guideVoice, useGuideVoice } from "./utils/guideVoice";

interface BeforeInstallPromptEvent extends Event {
  prompt: () => Promise<void>;
  userChoice: Promise<{ outcome: "accepted" | "dismissed" }>;
}

type RouteState =
  | { page: "home" }
  | { page: "monumento"; id: string; detailMode?: boolean }
  | { page: "videos" }
  | { page: "genially" }
  | { page: "wayground" }
  | { page: "docente" };

function parseRouteFromLocation(): RouteState {
  const params = new URLSearchParams(window.location.search);
  const qId = params.get("id");
  if (qId) {
    const clean = qId.replace(/_detalle$/, "");
    if (getStructureById(clean)) {
      return { page: "monumento", id: clean, detailMode: qId.endsWith("_detalle") };
    }
  }

  const rawHash = window.location.hash.replace(/^#\/?/, "");
  if (rawHash.startsWith("videos")) return { page: "videos" };
  if (rawHash.startsWith("genially")) return { page: "genially" };
  if (rawHash.startsWith("wayground")) return { page: "wayground" };
  if (rawHash.startsWith("docente")) return { page: "docente" };

  const match = rawHash.match(/(?:monumento|estructura)\/([a-z0-9_]+)/i);
  if (match) {
    const rawId = match[1];
    const baseId = rawId.replace(/_detalle$/, "");
    if (getStructureById(baseId)) {
      return { page: "monumento", id: baseId, detailMode: rawId.endsWith("_detalle") };
    }
  }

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
  const [scrolled, setScrolled] = useState(false);
  const [theme, setTheme] = useState<"light" | "dark">(() => {
    return (localStorage.getItem("eva04_theme") as "light" | "dark") || "light";
  });
  const [largeFont, setLargeFont] = useState<boolean>(() => localStorage.getItem("eva04_font") === "large");
  const [checkedItems, setCheckedItems] = useState<string[]>(() => loadJsonArray<string>("eva04_checked"));
  const [completedPhases, setCompletedPhases] = useState<string[]>(() => loadJsonArray<string>("eva04_phases"));
  const [watchedVideos, setWatchedVideos] = useState<string[]>(() => loadJsonArray<string>("eva04_videos"));
  const [pledgesChecked, setPledgesChecked] = useState<number[]>(() => loadJsonArray<number>("eva04_pledges"));
  const [bestQuizScore, setBestQuizScore] = useState<number | null>(() => {
    const raw = localStorage.getItem("eva04_quiz_best");
    return raw !== null ? Number(raw) : null;
  });
  const [installPrompt, setInstallPrompt] = useState<BeforeInstallPromptEvent | null>(null);
  const [toast, setToast] = useState<string | null>(null);
  const voiceState = useGuideVoice();

  const showToast = useCallback((msg: string) => {
    setToast(msg);
    window.setTimeout(() => {
      setToast((curr) => (curr === msg ? null : curr));
    }, 3000);
  }, []);

  useEffect(() => {
    document.documentElement.setAttribute("data-theme", theme);
    localStorage.setItem("eva04_theme", theme);
  }, [theme]);

  useEffect(() => {
    document.documentElement.setAttribute("data-font", largeFont ? "large" : "normal");
    localStorage.setItem("eva04_font", largeFont ? "large" : "normal");
  }, [largeFont]);

  useEffect(() => {
    localStorage.setItem("eva04_checked", JSON.stringify(checkedItems));
  }, [checkedItems]);

  useEffect(() => {
    localStorage.setItem("eva04_phases", JSON.stringify(completedPhases));
  }, [completedPhases]);

  useEffect(() => {
    localStorage.setItem("eva04_videos", JSON.stringify(watchedVideos));
  }, [watchedVideos]);

  useEffect(() => {
    localStorage.setItem("eva04_pledges", JSON.stringify(pledgesChecked));
  }, [pledgesChecked]);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 36);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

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

  useEffect(() => {
    const handler = (e: Event) => {
      e.preventDefault();
      setInstallPrompt(e as BeforeInstallPromptEvent);
    };
    window.addEventListener("beforeinstallprompt", handler);
    return () => window.removeEventListener("beforeinstallprompt", handler);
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

  const openStructure = useCallback(
    (id: string) => {
      navigateHash(`monumento/${id}`);
    },
    [navigateHash]
  );

  const toggleCheck = useCallback((structureId: string, idx: number) => {
    const key = `${structureId}:${idx}`;
    setCheckedItems((prev) => (prev.includes(key) ? prev.filter((k) => k !== key) : [...prev, key]));
  }, []);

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
        showToast(exists ? "Vídeo desmarcado" : "¡Bloque audiovisual marcado como visto!");
        return exists ? prev.filter((v) => v !== bloqueId) : [...prev, bloqueId];
      });
    },
    [showToast]
  );

  const togglePledge = useCallback((idx: number) => {
    setPledgesChecked((prev) => (prev.includes(idx) ? prev.filter((i) => i !== idx) : [...prev, idx]));
  }, []);

  const exploredIds = useMemo(() => {
    return STRUCTURES.filter((s) =>
      s.ficha.elementosInspeccion.some((_, idx) => checkedItems.includes(`${s.id}:${idx}`))
    ).map((s) => s.id);
  }, [checkedItems]);

  const handleInstallPwa = async () => {
    if (!installPrompt) {
      navigateHash("docente");
      return;
    }
    await installPrompt.prompt();
    const res = await installPrompt.userChoice;
    if (res.outcome === "accepted") {
      showToast("¡EVA instalado en tu dispositivo!");
      setInstallPrompt(null);
    }
  };

  const handleCompleteQuiz = (score: number) => {
    setBestQuizScore((prev) => {
      const next = prev === null ? score : Math.max(prev, score);
      localStorage.setItem("eva04_quiz_best", String(next));
      return next;
    });
  };

  const activeStructure = route.page === "monumento" ? getStructureById(route.id) : undefined;
  const currentGuideEra: EraKey =
    activeStructure?.era ||
    (route.page === "wayground" ? "roma" : route.page === "videos" ? "grecia" : route.page === "genially" ? "fluviales" : "prehistoria");

  return (
    <div className="app-shell">
      <header className={`site-header ${scrolled || route.page !== "home" ? "solid" : ""}`}>
        <div className="header-inner">
          <button type="button" className="brand-btn" onClick={() => navigateHash("/")}>
            <img src="./icons/icon.svg" alt="Emblema Patrimonio 04MTIC" className="brand-mark" />
            <div>
              <div className="brand-wordmark">PATRIMONIO</div>
              <div className="brand-tagline">EVA FLIPPED · 1.º ESO · 04MTIC</div>
            </div>
          </button>

          <nav className="desktop-nav" aria-label="Navegación principal">
            <button
              type="button"
              className={`nav-link ${route.page === "home" || route.page === "monumento" ? "active" : ""}`}
              onClick={() => navigateHash("/")}
            >
              1. Recorrido 3D
            </button>
            <button
              type="button"
              className={`nav-link ${route.page === "videos" ? "active" : ""}`}
              onClick={() => navigateHash("videos")}
            >
              2. Vídeos + Edpuzzle
            </button>
            <button
              type="button"
              className={`nav-link ${route.page === "genially" ? "active" : ""}`}
              onClick={() => navigateHash("genially")}
            >
              3. Genially Tiempo
            </button>
            <button
              type="button"
              className={`nav-link ${route.page === "wayground" ? "active" : ""}`}
              onClick={() => navigateHash("wayground")}
            >
              4. Wayground + Aula
            </button>
            <button
              type="button"
              className={`nav-link ${route.page === "docente" ? "active" : ""}`}
              onClick={() => navigateHash("docente")}
            >
              Guía 04MTIC
            </button>
          </nav>

          <div className="header-actions">
            <button
              type="button"
              className="header-tool-btn"
              onClick={() => {
                guideVoice.toggleMuted();
                showToast(voiceState.muted ? "Voces de los guías activadas" : "Voces de los guías silenciadas");
              }}
              title="Activar o silenciar las voces de los guías históricos"
            >
              {voiceState.muted ? <VolumeX size={14} /> : <Volume2 size={14} />}
              {voiceState.muted ? "OFF" : "Voz"}
            </button>
            <button
              type="button"
              className="header-tool-btn"
              onClick={() => setLargeFont((v) => !v)}
              title="Accesibilidad DUA: tamaño de letra"
            >
              <Type size={14} />
              {largeFont ? "A-" : "A+"}
            </button>
            <button
              type="button"
              className="header-tool-btn"
              onClick={() => setTheme((t) => (t === "light" ? "dark" : "light"))}
              title="Cambiar entre modo claro editorial y modo oscuro"
            >
              {theme === "light" ? <Moon size={14} /> : <Sun size={14} />}
            </button>
            {installPrompt ? (
              <button type="button" className="header-cta" onClick={handleInstallPwa}>
                Instalar <Download size={14} />
              </button>
            ) : (
              <button type="button" className="header-cta" onClick={() => navigateHash("videos")}>
                Empezar <ArrowUpRight size={14} />
              </button>
            )}
          </div>
        </div>
      </header>

      <main style={{ flex: 1 }}>
        {route.page === "home" && (
          <HomeEvaPage
            exploredIds={exploredIds}
            completedPhases={completedPhases}
            pledgesChecked={pledgesChecked}
            onTogglePhase={togglePhase}
            onTogglePledge={togglePledge}
            onOpenStructure={openStructure}
            onNavigate={navigateHash}
          />
        )}

        {route.page === "monumento" && activeStructure && (
          <StructureDetailPage
            structure={activeStructure}
            initialDetailMode={route.detailMode}
            checkedItems={checkedItems}
            onToggleCheck={toggleCheck}
            onOpenStructure={openStructure}
            onNavigate={navigateHash}
          />
        )}

        {route.page === "videos" && (
          <VideosEdpuzzlePage
            watchedVideos={watchedVideos}
            onToggleWatched={toggleWatched}
            onOpenStructure={openStructure}
            onNavigate={navigateHash}
          />
        )}

        {route.page === "genially" && (
          <GeniallyTimelinePage onOpenStructure={openStructure} onNavigate={navigateHash} />
        )}

        {route.page === "wayground" && (
          <WaygroundClassroomPage
            bestScore={bestQuizScore}
            onCompleteQuiz={handleCompleteQuiz}
            onOpenStructure={openStructure}
            onNavigate={navigateHash}
          />
        )}

        {route.page === "docente" && <DocentePedagogiaPage />}
      </main>

      <FloatingGuideWidget
        era={currentGuideEra}
        onOpenStructure={openStructure}
        onNavigate={navigateHash}
      />

      <footer className="site-footer">
        <div className="footer-grid">
          <div className="footer-col">
            <div style={{ display: "flex", alignItems: "center", gap: "0.75rem", marginBottom: "0.85rem" }}>
              <img src="./icons/icon.svg" alt="" className="brand-mark" />
              <div>
                <div className="brand-wordmark">PATRIMONIO ANTIGUO</div>
                <div className="brand-tagline">GRUPO 16 · 04MTIC · VIU</div>
              </div>
            </div>
            <p style={{ margin: 0, fontSize: "0.84rem", color: "rgba(250,246,238,0.76)", maxWidth: "42ch", lineHeight: 1.65 }}>
              Entorno Virtual de Aprendizaje (EVA) B-Learning y Flipped Classroom para 1.º ESO de Geografía e Historia.
              {` ${REPO_METADATA.actividad}.`}
            </p>
          </div>

          <div className="footer-col">
            <h4>Fases de la Ruta Flipped</h4>
            <div className="footer-links">
              <button type="button" className="footer-link-btn" onClick={() => navigateHash("/")}>
                Fase 1 · Los 8 apartados y 10 modelos 3D
              </button>
              <button type="button" className="footer-link-btn" onClick={() => navigateHash("videos")}>
                Fase 2 · 4 Vídeos Remotion (~5 min) + Edpuzzle
              </button>
              <button type="button" className="footer-link-btn" onClick={() => navigateHash("genially")}>
                Fase 3 · Línea de Tiempo Gamificada Genially
              </button>
              <button type="button" className="footer-link-btn" onClick={() => navigateHash("wayground")}>
                Fase 4 · Desafío Wayground + Aula Presencial
              </button>
              <button type="button" className="footer-link-btn" onClick={() => navigateHash("docente")}>
                Guía Docente y Fundamentación 04MTIC
              </button>
            </div>
          </div>

          <div className="footer-col">
            <h4>Marco Curricular y Modalidad</h4>
            <p style={{ margin: "0 0 0.4rem", fontSize: "0.82rem", color: "rgba(250,246,238,0.78)" }}>
              Real Decreto 217/2022 (BOE núm. 76)
            </p>
            <p style={{ margin: "0 0 0.4rem", fontSize: "0.82rem", color: "rgba(250,246,238,0.78)" }}>
              Decreto 65/2022 Comunidad de Madrid (BOCM núm. 176)
            </p>
            <p style={{ margin: 0, fontSize: "0.78rem", color: "var(--gold)" }}>
              B-Learning · Flipped Classroom · Acceso público abierto
            </p>
          </div>
        </div>

        <div className="footer-bottom">
          <span>{REPO_METADATA.grupo} · {REPO_METADATA.asignatura} · {REPO_METADATA.docente}</span>
          <span>8 Apartados · 10 Monumentos 3D · 4 Vídeos Remotion/Edpuzzle · Genially · Wayground</span>
        </div>
      </footer>

      <nav className="bottom-nav" aria-label="Menú inferior móvil">
        <button
          type="button"
          className={`bottom-tab ${route.page === "home" || route.page === "monumento" ? "active" : ""}`}
          onClick={() => navigateHash("/")}
        >
          <Compass size={19} />
          <span>Ruta 3D</span>
        </button>
        <button
          type="button"
          className={`bottom-tab ${route.page === "videos" ? "active" : ""}`}
          onClick={() => navigateHash("videos")}
        >
          <Film size={19} />
          <span>Vídeos</span>
        </button>
        <button
          type="button"
          className={`bottom-tab ${route.page === "genially" ? "active" : ""}`}
          onClick={() => navigateHash("genially")}
        >
          <Gamepad2 size={19} />
          <span>Genially</span>
        </button>
        <button
          type="button"
          className={`bottom-tab ${route.page === "wayground" ? "active" : ""}`}
          onClick={() => navigateHash("wayground")}
        >
          <Trophy size={19} />
          <span>Aula</span>
        </button>
        <button
          type="button"
          className={`bottom-tab ${route.page === "docente" ? "active" : ""}`}
          onClick={() => navigateHash("docente")}
        >
          <GraduationCap size={19} />
          <span>04MTIC</span>
        </button>
      </nav>

      {toast && (
        <div className="toast" role="status" aria-live="polite">
          {toast}
        </div>
      )}
    </div>
  );
};
