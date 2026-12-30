import React, { useEffect, useMemo, useRef, useState } from "react";
import "@google/model-viewer";
import { Box, Copy, Maximize2, Move3d, Pause, Play, RotateCcw, Smartphone, X } from "lucide-react";
import { StructureItem } from "../data/catalogo";

declare module "react" {
  namespace JSX {
    interface IntrinsicElements {
      "model-viewer": React.DetailedHTMLProps<React.HTMLAttributes<HTMLElement>, HTMLElement> & {
        src?: string;
        poster?: string;
        alt?: string;
        ar?: boolean;
        "ar-modes"?: string;
        "ar-scale"?: string;
        "ar-placement"?: string;
        "camera-controls"?: boolean;
        "auto-rotate"?: boolean;
        "shadow-intensity"?: string;
        "shadow-softness"?: string;
        exposure?: string;
        "environment-image"?: string;
        "touch-action"?: string;
        "interaction-prompt"?: string;
      };
    }
  }
}

interface ModelViewerElement extends HTMLElement {
  canActivateAR?: boolean;
  activateAR?: () => void;
  cameraOrbit?: string;
  cameraTarget?: string;
  fieldOfView?: string;
}

interface Props {
  structure: StructureItem;
  initialDetailMode?: boolean;
}

export const ModelViewerStage: React.FC<Props> = ({ structure, initialDetailMode = false }) => {
  const viewerRef = useRef<ModelViewerElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);
  const [showDetail, setShowDetail] = useState(Boolean(initialDetailMode && structure.detalle));
  const [autoRotate, setAutoRotate] = useState(true);
  const [showArModal, setShowArModal] = useState(false);
  const [copiedUrl, setCopiedUrl] = useState(false);

  useEffect(() => {
    setShowDetail(Boolean(initialDetailMode && structure.detalle));
  }, [structure.id, initialDetailMode, structure.detalle]);

  const activeSrc = showDetail && structure.detalle ? structure.detalle.glb : structure.glb;
  const activeSizeMb = showDetail && structure.detalle ? structure.detalle.tamanoMb : structure.tamanoGlbMb;
  const activeAlt =
    showDetail && structure.detalle
      ? `${structure.nombre} — ${structure.detalle.descripcion}`
      : `${structure.nombre} — ${structure.referenciaHistorica}`;

  // Resolve absolute HTTPS URL so Google ARCore Scene Viewer never fails on hash/subpath QR deep links
  const absoluteGlbUrl = useMemo(() => {
    if (typeof window === "undefined") return activeSrc;
    try {
      const basePath = `${window.location.origin}${window.location.pathname.replace(/\/[^/]*\.html$/, "/")}`;
      const normalizedBase = basePath.endsWith("/") ? basePath : `${basePath}/`;
      return new URL(activeSrc.replace(/^\.\//, ""), normalizedBase).href;
    } catch {
      return activeSrc;
    }
  }, [activeSrc]);

  // Official Google ARCore Scene Viewer Android Intent (full rotate, move, pinch-scale & real floor shadow)
  const androidSceneViewerIntent = useMemo(() => {
    if (typeof window === "undefined" || !absoluteGlbUrl.startsWith("https://")) return null;
    const title = encodeURIComponent(
      showDetail && structure.detalle
        ? `${structure.nombre} (Capitel) · 1.º ESO`
        : `${structure.nombre} · ${structure.referenciaHistorica}`
    );
    const pageLink = encodeURIComponent(window.location.href);
    return (
      `intent://arvr.google.com/scene-viewer/1.0?file=${encodeURIComponent(absoluteGlbUrl)}` +
      `&mode=ar_preferred&resizable=true&title=${title}&link=${pageLink}` +
      `#Intent;scheme=https;package=com.google.android.googlequicksearchbox;` +
      `action=android.intent.action.VIEW;S.browser_fallback_url=${pageLink};end;`
    );
  }, [absoluteGlbUrl, showDetail, structure.detalle, structure.nombre, structure.referenciaHistorica]);

  const isAndroid = typeof navigator !== "undefined" && /Android/i.test(navigator.userAgent);

  const handleResetCamera = () => {
    const el = viewerRef.current;
    if (!el) return;
    el.cameraOrbit = "auto auto auto";
    el.cameraTarget = "auto auto auto";
    el.fieldOfView = "auto";
  };

  const handleFullscreen = () => {
    const container = stageRef.current;
    if (!container) return;
    if (document.fullscreenElement) {
      document.exitFullscreen().catch(() => {});
    } else {
      container.requestFullscreen?.().catch(() => {});
    }
  };

  const handleLaunchAR = () => {
    const el = viewerRef.current;
    // 1. Direct Android Google ARCore Scene Viewer launch (works reliably even inside QR/WhatsApp in-app browsers)
    if (isAndroid && androidSceneViewerIntent) {
      if (el && el.canActivateAR && typeof el.activateAR === "function") {
        el.activateAR();
      } else {
        window.location.href = androidSceneViewerIntent;
      }
      return;
    }

    // 2. Native <model-viewer> AR activation (iOS AR Quick Look / WebXR devices)
    if (el && el.canActivateAR && typeof el.activateAR === "function") {
      el.activateAR();
      return;
    }

    // 3. Desktop fallback guide modal with exact Google ARCore instructions & link copy
    setShowArModal(true);
  };

  const handleCopyCurrentLink = () => {
    if (typeof window === "undefined") return;
    navigator.clipboard
      ?.writeText(window.location.href)
      .then(() => {
        setCopiedUrl(true);
        window.setTimeout(() => setCopiedUrl(false), 2400);
      })
      .catch(() => {});
  };

  return (
    <div className="viewer-card">
      <div className="viewer-stage" ref={stageRef}>
        <model-viewer
          key={absoluteGlbUrl}
          ref={viewerRef as React.RefObject<HTMLElement>}
          src={absoluteGlbUrl}
          poster={structure.preview}
          alt={activeAlt}
          camera-controls
          auto-rotate={autoRotate || undefined}
          ar
          ar-modes="scene-viewer quick-look webxr"
          ar-placement="floor"
          ar-scale="auto"
          shadow-intensity="1.15"
          shadow-softness="0.75"
          exposure="1.05"
          touch-action="pan-y"
          interaction-prompt="auto"
        >
          {/* Official native AR slot button (automatically revealed by Chrome Android ARCore & Safari iOS Quick Look) */}
          <button slot="ar-button" type="button" className="ar-native-slot-btn">
            <Smartphone size={15} />
            Proyectar en RA (Google ARCore)
          </button>
        </model-viewer>

        <div className="viewer-overlay-top">
          <div
            className="card-num-badge"
            style={{ position: "static", fontFamily: "var(--body)", fontStyle: "normal", fontSize: "0.72rem", fontWeight: 700 }}
          >
            3D GLB · {activeSizeMb.toFixed(1)} MB · 0,40 m · Y=0 · ARCore
          </div>

          {structure.detalle && (
            <div className="viewer-toggle-group" role="tablist" aria-label="Cambiar vista 3D">
              <button
                type="button"
                role="tab"
                aria-selected={!showDetail}
                className={`viewer-toggle-btn ${!showDetail ? "active" : ""}`}
                onClick={() => setShowDetail(false)}
              >
                Templo completo
              </button>
              <button
                type="button"
                role="tab"
                aria-selected={showDetail}
                className={`viewer-toggle-btn ${showDetail ? "active" : ""}`}
                onClick={() => setShowDetail(true)}
              >
                Detalle capitel
              </button>
            </div>
          )}
        </div>
      </div>

      <div className="viewer-controls">
        <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem" }}>
          <button type="button" className="btn-editorial-outline" onClick={() => setAutoRotate((v) => !v)}>
            {autoRotate ? <Pause size={14} /> : <Play size={14} />}
            {autoRotate ? "Pausar giro" : "Girar 360°"}
          </button>
          <button type="button" className="btn-editorial-outline" onClick={handleResetCamera}>
            <RotateCcw size={14} />
            Centrar
          </button>
          <button type="button" className="btn-editorial-outline" onClick={handleFullscreen}>
            <Maximize2 size={14} />
            Ampliar
          </button>
        </div>

        <button
          type="button"
          className="btn-gold"
          style={{ minHeight: 42, padding: "0.58rem 1.15rem", gap: "0.58rem" }}
          onClick={handleLaunchAR}
        >
          <Smartphone size={15} />
          Ver en RA (Google ARCore)
        </button>
      </div>

      {showArModal && (
        <div className="modal-backdrop" onClick={() => setShowArModal(false)}>
          <div
            className="modal-box"
            role="dialog"
            aria-modal="true"
            aria-label="Realidad Aumentada Google ARCore"
            onClick={(e) => e.stopPropagation()}
          >
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", gap: "1rem" }}>
              <h3 style={{ margin: 0, fontFamily: "var(--display)", fontSize: "1.18rem", color: "var(--forest)" }}>
                Realidad Aumentada · Google ARCore
              </h3>
              <button
                type="button"
                className="btn-editorial-outline"
                style={{ padding: "0.35rem" }}
                onClick={() => setShowArModal(false)}
                aria-label="Cerrar"
              >
                <X size={16} />
              </button>
            </div>

            <p style={{ color: "var(--quiet)", lineHeight: 1.62, fontSize: "0.89rem", marginTop: "0.85rem" }}>
              Estás navegando desde un ordenador sin sensor de Realidad Aumentada. Para proyectar{" "}
              <strong>{structure.nombre}</strong> a escala normalizada (<code className="code-pill">0,40 m</code>, base
              en el suelo <code className="code-pill">Y=0</code>) sobre tu pupitre con movimiento libre:
            </p>

            <ol style={{ lineHeight: 1.68, fontSize: "0.87rem", paddingLeft: "1.25rem", margin: "0.65rem 0 1rem" }}>
              <li>
                Escanea el <strong>código QR</strong> de esta obra desde un teléfono Android (con{" "}
                <strong>Google ARCore</strong>) o iPhone y pulsa <strong>«Ver en RA (Google ARCore)»</strong>.
              </li>
              <li>
                Mueve lentamente el teléfono apuntando a tu mesa hasta detectar el plano real.
              </li>
              <li>
                <Move3d size={13} style={{ verticalAlign: "middle", marginRight: 4, color: "var(--brand)" }} />
                <strong>Interacción en RA:</strong> arrastra con <strong>1 dedo</strong> para mover, gira{" "}
                <strong>360°</strong> para inspeccionar detalles constructivos y pellizca con <strong>2 dedos</strong>{" "}
                para escalar.
              </li>
            </ol>

            <div style={{ display: "flex", flexWrap: "wrap", justifyContent: "space-between", gap: "0.6rem", marginTop: "1rem" }}>
              <div style={{ display: "flex", flexWrap: "wrap", gap: "0.5rem" }}>
                <button type="button" className="btn-editorial-outline" onClick={handleCopyCurrentLink}>
                  <Copy size={14} />
                  {copiedUrl ? "¡Enlace copiado!" : "Copiar enlace para móvil"}
                </button>
                {androidSceneViewerIntent && (
                  <a
                    href={androidSceneViewerIntent}
                    className="btn-editorial-outline"
                    style={{ textDecoration: "none" }}
                  >
                    <Smartphone size={14} />
                    Abrir en ARCore (Android)
                  </a>
                )}
              </div>
              <button
                type="button"
                className="btn-gold"
                style={{ minHeight: 40, padding: "0.52rem 1.05rem", gap: "0.5rem" }}
                onClick={() => setShowArModal(false)}
              >
                <Box size={15} />
                Seguir en 3D
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
