import React, { useState } from "react";
import { Award, CheckCircle2, Compass, Droplets, FlaskConical, ShieldCheck, Sparkles } from "lucide-react";
import { AMENAZAS_PATRIMONIO, COMPROMISOS_GUARDIAN } from "../data/contenidosConstanza";

export type LabKind = "prehistoria" | "fluviales" | "grecia" | "roma" | "hispania" | "guardianes";

interface LabProps {
  kind: LabKind;
  pledgesChecked?: number[];
  onTogglePledge?: (idx: number) => void;
}

/* =========================================================================
   1. LABORATORIO MEGALÍTICO (PREHISTORIA · APARTADO 2)
   ========================================================================= */
const PrehistoriaLab: React.FC = () => {
  const [step, setStep] = useState(1);
  const [classified, setClassified] = useState<Record<number, "paleolitico" | "neolitico">>({});

  const stepsInfo = [
    {
      titulo: "Fase 1 · Excavación de zanjas",
      detalle:
        "La comunidad excava fosas profundas en el terreno calizo para encajar y estabilizar las grandes piedras verticales (ortostatos) con palancas de madera.",
    },
    {
      titulo: "Fase 2 · Rampa de tierra apisonada",
      detalle:
        "Se levanta una rampa inclinada de tierra y piedras hasta la altura superior de los ortostatos, formando un plano inclinado firme.",
    },
    {
      titulo: "Fase 3 · Tracción sobre troncos rodantes",
      detalle:
        "Decenas de personas tiran con cuerdas vegetales para deslizar la enorme losa horizontal (dintel) sobre rodillos de madera hasta coronar la cámara.",
    },
    {
      titulo: "Fase 4 · Retirada de tierra y equilibrio en seco",
      detalle:
        "Al despejar la rampa queda la cámara funeraria abierta: el dolmen se sostiene únicamente por equilibrio y peso propio, sin cemento ni mortero.",
    },
  ];

  const cards = [
    { id: 0, texto: "Pinturas de bisontes y ciervos en cuevas con pigmentos minerales", correcto: "paleolitico" as const },
    { id: 1, texto: "Dólmenes megalíticos como Poulnabrone levantados por aldeas organizadas", correcto: "neolitico" as const },
    { id: 2, texto: "Pequeñas esculturas portátiles de grupos cazadores-recolectores nómadas", correcto: "paleolitico" as const },
    { id: 3, texto: "Agricultura, vida sedentaria y tumbas colectivas de piedra en el paisaje", correcto: "neolitico" as const },
  ];

  const correctCount = cards.filter((c) => classified[c.id] === c.correcto).length;
  const activeStep = stepsInfo[step - 1];

  return (
    <div className="lab-box">
      <div className="kicker" style={{ marginBottom: "0.3rem" }}>
        <FlaskConical size={14} /> Laboratorio Interactivo 1 · Ingeniería Megalítica en Seco
      </div>
      <h3 style={{ margin: "0 0 0.35rem", fontFamily: "var(--display)", fontSize: "1.18rem" }}>
        ¿Cómo levantaron la gran losa del Dolmen de Poulnabrone sin grúas?
      </h3>
      <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--muted)" }}>
        Desliza el control del paso 1 al 4 para simular el proceso técnico de construcción comunitaria en el Neolítico.
      </p>

      <div className="lab-stage">
        <svg viewBox="0 0 640 230" width="100%" aria-label="Simulador constructivo del Dolmen de Poulnabrone">
          {/* Sky & Ground */}
          <rect x="0" y="0" width="640" height="175" fill="#1c2230" rx="8" />
          <rect x="0" y="175" width="640" height="55" fill="#5e4733" rx="0" />
          <line x1="0" y1="175" x2="640" y2="175" stroke="#c89e64" strokeWidth="2" />

          {/* Earthen Ramp in Steps 2 & 3 */}
          {(step === 2 || step === 3) && (
            <polygon points="45,175 295,105 395,105 420,175" fill="#7d5d3b" opacity="0.88" />
          )}

          {/* Left & Right Orthostats */}
          <rect x="305" y={step >= 1 ? 105 : 155} width="26" height="75" fill="#b9b0a1" stroke="#3c342b" strokeWidth="2" rx="3" />
          <rect x="378" y={step >= 1 ? 105 : 155} width="26" height="75" fill="#a89e8f" stroke="#3c342b" strokeWidth="2" rx="3" />
          <rect x="342" y={step >= 1 ? 112 : 160} width="22" height="68" fill="#8f8577" stroke="#3c342b" strokeWidth="1.5" rx="2" />

          {/* Timber rollers in Step 3 */}
          {step === 3 && (
            <g fill="#c98542">
              <circle cx="170" cy="139" r="5" />
              <circle cx="205" cy="129" r="5" />
              <circle cx="240" cy="119" r="5" />
            </g>
          )}

          {/* Capstone (Losa horizontal) animated across steps */}
          {step === 1 && (
            <g>
              <rect x="60" y="150" width="128" height="24" fill="#d4cab8" stroke="#3c342b" strokeWidth="2" rx="4" />
              <text x="124" y="142" textAnchor="middle" fill="#f2b749" fontSize="11" fontWeight="700">
                Losa en espera
              </text>
            </g>
          )}
          {step === 2 && (
            <g>
              <rect x="65" y="148" width="128" height="24" fill="#d4cab8" stroke="#3c342b" strokeWidth="2" rx="4" />
              <text x="200" y="120" textAnchor="middle" fill="#f2b749" fontSize="11" fontWeight="700">
                Rampa de tierra compactada
              </text>
            </g>
          )}
          {step === 3 && (
            <g>
              <g transform="translate(155, 114) rotate(-15)">
                <rect x="0" y="0" width="132" height="24" fill="#dfd5c3" stroke="#3c342b" strokeWidth="2" rx="4" />
              </g>
              <line x1="280" y1="95" x2="455" y2="95" stroke="#f2b749" strokeWidth="2.5" strokeDasharray="6 4" />
              <text x="470" y="99" fill="#f2b749" fontSize="11" fontWeight="700">
                ← Tracción comunitaria
              </text>
            </g>
          )}
          {step === 4 && (
            <g>
              <rect x="282" y="81" width="148" height="25" fill="#e6dcc9" stroke="#3c342b" strokeWidth="2" rx="4" />
              {/* Downward equilibrium vectors */}
              <line x1="318" y1="92" x2="318" y2="165" stroke="#3ce0c8" strokeWidth="2.5" />
              <line x1="391" y1="92" x2="391" y2="165" stroke="#3ce0c8" strokeWidth="2.5" />
              <text x="356" y="68" textAnchor="middle" fill="#3ce0c8" fontSize="12" fontWeight="800">
                Equilibrio adintelado en seco (sin cemento)
              </text>
            </g>
          )}

          {/* Labels */}
          <text x="355" y="206" textAnchor="middle" fill="#faf6f0" fontSize="12" fontWeight="700">
            Ortostatos (piedras verticales) + Cámara funeraria interior
          </text>
        </svg>

        <div style={{ marginTop: "0.75rem", display: "flex", flexWrap: "wrap", alignItems: "center", gap: "0.9rem" }}>
          <label htmlFor="dolmen-step" style={{ fontSize: "0.82rem", fontWeight: 800, color: "var(--gold)" }}>
            Paso {step} / 4
          </label>
          <input
            id="dolmen-step"
            type="range"
            min={1}
            max={4}
            value={step}
            onChange={(e) => setStep(Number(e.target.value))}
            style={{ flex: 1, minWidth: 160, accentColor: "#e04a14" }}
          />
          <div style={{ display: "flex", gap: "0.35rem" }}>
            {[1, 2, 3, 4].map((n) => (
              <button
                key={n}
                type="button"
                className={`lab-pill-btn ${step === n ? "active" : ""}`}
                onClick={() => setStep(n)}
                style={{ padding: "0.28rem 0.65rem" }}
              >
                {n}
              </button>
            ))}
          </div>
        </div>
        <div style={{ marginTop: "0.75rem", fontSize: "0.86rem", color: "#f3ece2" }}>
          <strong style={{ color: "var(--gold)" }}>{activeStep.titulo}:</strong> {activeStep.detalle}
        </div>
      </div>

      {/* Mini classifier Paleolítico vs Neolítico */}
      <div style={{ marginTop: "1.15rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "0.55rem", flexWrap: "wrap", gap: "0.4rem" }}>
          <strong style={{ fontSize: "0.9rem" }}>Reto relámpago: clasifica cada rasgo (Paleolítico vs. Neolítico)</strong>
          <span className="tag teal">Aciertos: {correctCount} / {cards.length}</span>
        </div>
        <div style={{ display: "grid", gap: "0.5rem" }}>
          {cards.map((c) => {
            const pick = classified[c.id];
            const ok = pick === c.correcto;
            return (
              <div
                key={c.id}
                style={{
                  background: "var(--surface)",
                  border: `1.5px solid ${pick ? (ok ? "var(--teal)" : "#c93b2b") : "var(--line)"}`,
                  borderRadius: "10px",
                  padding: "0.65rem 0.85rem",
                  display: "flex",
                  flexWrap: "wrap",
                  justifyContent: "space-between",
                  alignItems: "center",
                  gap: "0.6rem",
                }}
              >
                <span style={{ fontSize: "0.86rem", fontWeight: 600 }}>{c.texto}</span>
                <div style={{ display: "flex", gap: "0.4rem" }}>
                  <button
                    type="button"
                    className={`lab-pill-btn ${pick === "paleolitico" ? "active" : ""}`}
                    onClick={() => setClassified((prev) => ({ ...prev, [c.id]: "paleolitico" }))}
                  >
                    Paleolítico
                  </button>
                  <button
                    type="button"
                    className={`lab-pill-btn ${pick === "neolitico" ? "active" : ""}`}
                    onClick={() => setClassified((prev) => ({ ...prev, [c.id]: "neolitico" }))}
                  >
                    Neolítico
                  </button>
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   2. COMPARADOR DE CIVILIZACIONES FLUVIALES (APARTADOS 3 Y 4)
   ========================================================================= */
const FluvialesLab: React.FC = () => {
  const [selected, setSelected] = useState<"zigurat" | "mastaba" | "piramide">("zigurat");

  const specs = {
    zigurat: {
      nombre: "Zigurat Etemenanki (Mesopotamia)",
      rio: "Entre los ríos Tigris y Éufrates (Babilonia)",
      material: "Ladrillos de adobe, ladrillos cocidos y ladrillo vidriado azul (escaseaba la piedra)",
      funcion: "Religiosa: conexión simbólica entre el cielo y la tierra dedicada al dios Marduk",
      forma: "Torre maciza de terrazas escalonadas decrecientes con escalinatas exteriores",
    },
    mastaba: {
      nombre: "Mastaba de Mereruka (Antiguo Egipto)",
      rio: "Valle del río Nilo (Saqqara)",
      material: "Bloques de piedra caliza y ladrillo con muros exteriores inclinados en talud",
      funcion: "Tumba de altos funcionarios/nobles con capillas y relieves de la vida cotidiana",
      forma: "Planta rectangular maciza, techo plano y cámara funeraria subterránea",
    },
    piramide: {
      nombre: "Pirámides de Guiza (Antiguo Egipto)",
      rio: "Meseta de Guiza junto al Nilo",
      material: "Millones de bloques de piedra caliza (originalmente revestidos en caliza blanca pulida)",
      funcion: "Tumba real de los faraones Keops, Kefrén y Micerinos para asegurar la vida eterna",
      forma: "Base cuadrada y cuatro caras triangulares convergentes en un vértice superior",
    },
  }[selected];

  return (
    <div className="lab-box">
      <div className="kicker" style={{ marginBottom: "0.3rem" }}>
        <FlaskConical size={14} /> Laboratorio Interactivo 2 · Comparador Arquitectónico Fluvial
      </div>
      <h3 style={{ margin: "0 0 0.35rem", fontFamily: "var(--display)", fontSize: "1.18rem" }}>
        Zigurat vs. Mastaba vs. Pirámide: perfil técnico y función social
      </h3>
      <div className="lab-controls">
        <button type="button" className={`lab-pill-btn ${selected === "zigurat" ? "active" : ""}`} onClick={() => setSelected("zigurat")}>
          Zigurat (Mesopotamia)
        </button>
        <button type="button" className={`lab-pill-btn ${selected === "mastaba" ? "active" : ""}`} onClick={() => setSelected("mastaba")}>
          Mastaba (Egipto · Nobles)
        </button>
        <button type="button" className={`lab-pill-btn ${selected === "piramide" ? "active" : ""}`} onClick={() => setSelected("piramide")}>
          Pirámide (Egipto · Faraones)
        </button>
      </div>

      <div className="lab-stage">
        <svg viewBox="0 0 640 220" width="100%" aria-label={`Corte esquemático de ${specs.nombre}`}>
          <rect x="0" y="0" width="640" height="175" fill="#18202c" rx="8" />
          <rect x="0" y="175" width="640" height="45" fill="#523f2c" />

          {selected === "zigurat" && (
            <g>
              <rect x="130" y="135" width="380" height="40" fill="#b86b3a" stroke="#f2b749" strokeWidth="1.5" />
              <rect x="175" y="102" width="290" height="33" fill="#c77844" stroke="#f2b749" strokeWidth="1.5" />
              <rect x="220" y="72" width="200" height="30" fill="#d48854" stroke="#f2b749" strokeWidth="1.5" />
              <rect x="268" y="34" width="104" height="38" fill="#1d6fa5" stroke="#8ad4ff" strokeWidth="2" />
              <polygon points="300,175 320,72 340,72 360,175" fill="#e6a86e" opacity="0.85" />
              <text x="320" y="24" textAnchor="middle" fill="#8ad4ff" fontSize="11" fontWeight="800">
                Santuario superior de ladrillo vidriado azul (Marduk)
              </text>
              <text x="320" y="201" textAnchor="middle" fill="#faf6f0" fontSize="11.5" fontWeight="700">
                Núcleo macizo de adobe y ladrillo · Escalinatas exteriores · Sin gran sala interior
              </text>
            </g>
          )}

          {selected === "mastaba" && (
            <g>
              <polygon points="180,175 208,92 432,92 460,175" fill="#d2b484" stroke="#f2b749" strokeWidth="2" />
              {/* Subterranean burial shaft & chamber */}
              <rect x="308" y="92" width="24" height="106" fill="#2d241c" stroke="#f2b749" strokeWidth="1.5" />
              <rect x="262" y="182" width="116" height="30" fill="#1f1812" stroke="#3ce0c8" strokeWidth="1.5" />
              <text x="320" y="201" textAnchor="middle" fill="#3ce0c8" fontSize="11" fontWeight="700">
                Cámara funeraria subterránea
              </text>
              <text x="148" y="135" textAnchor="middle" fill="#f2b749" fontSize="11" fontWeight="700">
                Muro en talud →
              </text>
              <text x="320" y="76" textAnchor="middle" fill="#faf6f0" fontSize="12" fontWeight="700">
                Cubierta plana + salas interiores con relieves de la vida cotidiana
              </text>
            </g>
          )}

          {selected === "piramide" && (
            <g>
              <polygon points="145,175 320,30 495,175" fill="#d9bc82" stroke="#f2b749" strokeWidth="2" />
              {/* White Tura limestone cap */}
              <polygon points="282,62 320,30 358,62" fill="#f7f2e6" stroke="#ffffff" strokeWidth="1.5" />
              {/* Inner corridor & royal chamber */}
              <line x1="215" y1="118" x2="320" y2="128" stroke="#2a140c" strokeWidth="4" />
              <rect x="304" y="114" width="38" height="24" fill="#2a140c" stroke="#3ce0c8" strokeWidth="1.5" />
              <text x="455" y="48" textAnchor="middle" fill="#ffffff" fontSize="11" fontWeight="700">
                ← Caliza blanca pulida
              </text>
              <text x="320" y="201" textAnchor="middle" fill="#faf6f0" fontSize="11.5" fontWeight="700">
                Base cuadrada + 4 caras triangulares · Cámara real protegida en el interior
              </text>
            </g>
          )}
        </svg>

        <div className="grid-2" style={{ marginTop: "0.9rem", gap: "0.65rem", fontSize: "0.84rem" }}>
          <div style={{ background: "rgba(255,255,255,0.06)", padding: "0.65rem 0.8rem", borderRadius: "8px" }}>
            <strong style={{ color: "var(--gold)" }}>Entorno fluvial:</strong> {specs.rio}
          </div>
          <div style={{ background: "rgba(255,255,255,0.06)", padding: "0.65rem 0.8rem", borderRadius: "8px" }}>
            <strong style={{ color: "var(--gold)" }}>Materiales:</strong> {specs.material}
          </div>
          <div style={{ background: "rgba(255,255,255,0.06)", padding: "0.65rem 0.8rem", borderRadius: "8px" }}>
            <strong style={{ color: "var(--gold)" }}>Función social y religiosa:</strong> {specs.funcion}
          </div>
          <div style={{ background: "rgba(255,255,255,0.06)", padding: "0.65rem 0.8rem", borderRadius: "8px" }}>
            <strong style={{ color: "var(--gold)" }}>Geometría:</strong> {specs.forma}
          </div>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   3. TALLER DE LOS 3 ÓRDENES GRIEGOS (APARTADO 5)
   ========================================================================= */
const GreciaOrdersLab: React.FC = () => {
  const [order, setOrder] = useState<"dorico" | "jonico" | "corintio">("dorico");
  const [part, setPart] = useState<"capitel" | "fuste" | "basa">("capitel");
  const [quizPick, setQuizPick] = useState<string | null>(null);

  const info = {
    dorico: {
      monumento: "Partenón de Atenas",
      capitel: "Capitel sencillo y geométrico: equino redondeado + ábaco cuadrado.",
      fuste: "Robusto, acanalado con arista viva; transmite fuerza y solidez clásica.",
      basa: "¡Sin basa! La columna apoya directamente sobre los escalones del templo.",
    },
    jonico: {
      monumento: "Templo de Artemisa (Éfeso)",
      capitel: "Dos elegantes espirales laterales llamadas volutas, inconfundibles a simple vista.",
      fuste: "Más alto, fino y esbelto que el dórico; transmite ligereza y armonía.",
      basa: "Sí tiene basa moldurada que eleva y estiliza el arranque de la columna.",
    },
    corintio: {
      monumento: "Templo de Zeus Olímpico (Atenas)",
      capitel: "El más ornamentado: cesta vegetal tallada con hojas de acanto.",
      fuste: "Muy alto y estilizado, preferido más tarde también por la arquitectura romana.",
      basa: "Basa moldurada alta y decorada que refuerza su carácter monumental.",
    },
  }[order];

  return (
    <div className="lab-box">
      <div className="kicker" style={{ marginBottom: "0.3rem" }}>
        <FlaskConical size={14} /> Laboratorio Interactivo 3 · Entrena tu «Ojo de Arquitecto»
      </div>
      <h3 style={{ margin: "0 0 0.35rem", fontFamily: "var(--display)", fontSize: "1.18rem" }}>
        Inspector interactivo de columnas griegas: Dórico, Jónico y Corintio
      </h3>

      <div className="lab-controls">
        <button type="button" className={`lab-pill-btn ${order === "dorico" ? "active" : ""}`} onClick={() => setOrder("dorico")}>
          Orden Dórico (Partenón)
        </button>
        <button type="button" className={`lab-pill-btn ${order === "jonico" ? "active" : ""}`} onClick={() => setOrder("jonico")}>
          Orden Jónico (Artemisa)
        </button>
        <button type="button" className={`lab-pill-btn ${order === "corintio" ? "active" : ""}`} onClick={() => setOrder("corintio")}>
          Orden Corintio (Zeus Olímpico)
        </button>
      </div>

      <div className="lab-stage">
        <div className="grid-2" style={{ alignItems: "center" }}>
          <svg viewBox="0 0 260 270" width="100%" style={{ maxHeight: 255 }} aria-label={`Esquema de columna orden ${order}`}>
            {/* Stylobate steps */}
            <rect x="35" y="236" width="190" height="16" fill="#9a8f7e" rx="2" />
            <rect x="20" y="252" width="220" height="14" fill="#7c7364" rx="2" />

            {/* Basa (only Ionic & Corinthian) */}
            {order !== "dorico" && (
              <g onClick={() => setPart("basa")} style={{ cursor: "pointer" }}>
                <rect x="82" y="222" width="96" height="14" fill={part === "basa" ? "#f2b749" : "#d8ccb8"} stroke="#2a140c" strokeWidth="1.5" rx="3" />
                <rect x="92" y="212" width="76" height="10" fill={part === "basa" ? "#f2b749" : "#e5dbc9"} stroke="#2a140c" strokeWidth="1.5" rx="2" />
              </g>
            )}

            {/* Shaft (Fuste) */}
            <g onClick={() => setPart("fuste")} style={{ cursor: "pointer" }}>
              <rect
                x={order === "dorico" ? 96 : 104}
                y="76"
                width={order === "dorico" ? 68 : 52}
                height={order === "dorico" ? 160 : 136}
                fill={part === "fuste" ? "#f5d79b" : "#ebe2d2"}
                stroke="#3a2f26"
                strokeWidth="1.8"
              />
              {[0.25, 0.5, 0.75].map((r, i) => {
                const x = (order === "dorico" ? 96 : 104) + (order === "dorico" ? 68 : 52) * r;
                return <line key={i} x1={x} y1="78" x2={x} y2={order === "dorico" ? 234 : 210} stroke="#8f816d" strokeWidth="1.2" />;
              })}
            </g>

            {/* Capital (Capitel) */}
            <g onClick={() => setPart("capitel")} style={{ cursor: "pointer" }}>
              {order === "dorico" && (
                <>
                  <rect x="78" y="42" width="104" height="15" fill={part === "capitel" ? "#f2b749" : "#dfd4c0"} stroke="#2a140c" strokeWidth="1.8" />
                  <polygon points="84,57 176,57 164,76 96,76" fill={part === "capitel" ? "#e04a14" : "#cbbca4"} stroke="#2a140c" strokeWidth="1.8" />
                </>
              )}
              {order === "jonico" && (
                <>
                  <rect x="86" y="42" width="88" height="12" fill={part === "capitel" ? "#f2b749" : "#dfd4c0"} stroke="#2a140c" strokeWidth="1.8" />
                  <circle cx="88" cy="64" r="15" fill={part === "capitel" ? "#e04a14" : "#e6dac4"} stroke="#2a140c" strokeWidth="2" />
                  <circle cx="88" cy="64" r="6" fill="none" stroke="#faf6f0" strokeWidth="2" />
                  <circle cx="172" cy="64" r="15" fill={part === "capitel" ? "#e04a14" : "#e6dac4"} stroke="#2a140c" strokeWidth="2" />
                  <circle cx="172" cy="64" r="6" fill="none" stroke="#faf6f0" strokeWidth="2" />
                  <rect x="98" y="54" width="64" height="22" fill={part === "capitel" ? "#f2b749" : "#d8ccb7"} stroke="#2a140c" strokeWidth="1.5" />
                </>
              )}
              {order === "corintio" && (
                <>
                  <rect x="80" y="34" width="100" height="12" fill={part === "capitel" ? "#f2b749" : "#dfd4c0"} stroke="#2a140c" strokeWidth="1.8" />
                  <polygon points="88,46 172,46 158,76 102,76" fill={part === "capitel" ? "#e04a14" : "#d8c8a8"} stroke="#2a140c" strokeWidth="1.8" />
                  <path d="M104,76 Q114,52 124,76 Q130,48 136,76 Q146,52 156,76" fill="none" stroke="#3ce0c8" strokeWidth="2.5" />
                </>
              )}
            </g>

            {/* Interactive hotspot tags */}
            <g onClick={() => setPart("capitel")} style={{ cursor: "pointer" }}>
              <circle cx="212" cy="58" r="11" fill={part === "capitel" ? "#e04a14" : "#2f384d"} stroke="#f2b749" strokeWidth="1.5" />
              <text x="212" y="62" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">1</text>
            </g>
            <g onClick={() => setPart("fuste")} style={{ cursor: "pointer" }}>
              <circle cx="212" cy="145" r="11" fill={part === "fuste" ? "#e04a14" : "#2f384d"} stroke="#f2b749" strokeWidth="1.5" />
              <text x="212" y="149" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">2</text>
            </g>
            <g onClick={() => setPart("basa")} style={{ cursor: "pointer" }}>
              <circle cx="212" cy="226" r="11" fill={part === "basa" ? "#e04a14" : "#2f384d"} stroke="#f2b749" strokeWidth="1.5" />
              <text x="212" y="230" textAnchor="middle" fill="#fff" fontSize="10" fontWeight="800">3</text>
            </g>
          </svg>

          <div style={{ display: "flex", flexDirection: "column", gap: "0.7rem" }}>
            <div style={{ fontSize: "0.78rem", fontWeight: 800, color: "var(--gold)", textTransform: "uppercase" }}>
              Monumento modelo · {info.monumento}
            </div>
            <div style={{ display: "flex", gap: "0.4rem", flexWrap: "wrap" }}>
              <button type="button" className={`lab-pill-btn ${part === "capitel" ? "active" : ""}`} onClick={() => setPart("capitel")}>
                1. Capitel
              </button>
              <button type="button" className={`lab-pill-btn ${part === "fuste" ? "active" : ""}`} onClick={() => setPart("fuste")}>
                2. Fuste
              </button>
              <button type="button" className={`lab-pill-btn ${part === "basa" ? "active" : ""}`} onClick={() => setPart("basa")}>
                3. Basa
              </button>
            </div>
            <div style={{ background: "rgba(255,255,255,0.08)", borderRadius: "10px", padding: "0.95rem", fontSize: "0.9rem", lineHeight: 1.6 }}>
              {info[part]}
            </div>
            <div style={{ fontSize: "0.8rem", color: "#3ce0c8", fontWeight: 700 }}>
              Truco en 3 segundos: ¿Sin basa? → Dórico · ¿Volutas? → Jónico · ¿Hojas de acanto? → Corintio.
            </div>
          </div>
        </div>
      </div>

      {/* 3-Second challenge */}
      <div style={{ marginTop: "1rem", background: "var(--surface)", border: "1px solid var(--line)", borderRadius: "10px", padding: "0.95rem" }}>
        <strong style={{ fontSize: "0.88rem", display: "block", marginBottom: "0.5rem" }}>
          Prueba rápida: Ves una fachada con columnas esbeltas sobre basa y dos espirales en el capitel. ¿Qué orden es?
        </strong>
        <div className="lab-controls" style={{ marginTop: 0 }}>
          {["Dórico", "Jónico", "Corintio"].map((opt) => (
            <button
              key={opt}
              type="button"
              className={`lab-pill-btn ${quizPick === opt ? "active" : ""}`}
              onClick={() => setQuizPick(opt)}
            >
              {opt}
            </button>
          ))}
        </div>
        {quizPick && (
          <div style={{ marginTop: "0.6rem", fontSize: "0.84rem", fontWeight: 700, color: quizPick === "Jónico" ? "var(--teal)" : "#c93b2b" }}>
            {quizPick === "Jónico"
              ? "✓ ¡Acertaste! Las dos espirales (volutas) + basa son la firma inconfundible del orden jónico."
              : "↺ Fíjate en la pista de arriba: las dos espirales laterales se llaman volutas y pertenecen al orden jónico."}
          </div>
        )}
      </div>
    </div>
  );
};

/* =========================================================================
   4. LABORATORIO DE INGENIERÍA ROMANA: ARCO Y BÓVEDAS (APARTADO 6)
   ========================================================================= */
const RomaIngenieriaLab: React.FC = () => {
  const [mode, setMode] = useState<"dintel" | "arco" | "bovedas">("arco");

  return (
    <div className="lab-box">
      <div className="kicker" style={{ marginBottom: "0.3rem" }}>
        <FlaskConical size={14} /> Laboratorio Interactivo 4 · Física de la Ingeniería Romana
      </div>
      <h3 style={{ margin: "0 0 0.35rem", fontFamily: "var(--display)", fontSize: "1.18rem" }}>
        ¿Por qué el arco de medio punto y las bóvedas revolucionaron la arquitectura?
      </h3>

      <div className="lab-controls">
        <button type="button" className={`lab-pill-btn ${mode === "dintel" ? "active" : ""}`} onClick={() => setMode("dintel")}>
          1. Límite del dintel recto
        </button>
        <button type="button" className={`lab-pill-btn ${mode === "arco" ? "active" : ""}`} onClick={() => setMode("arco")}>
          2. Arco de medio punto (Coliseo)
        </button>
        <button type="button" className={`lab-pill-btn ${mode === "bovedas" ? "active" : ""}`} onClick={() => setMode("bovedas")}>
          3. Bóveda de cañón vs. arista (Majencio)
        </button>
      </div>

      <div className="lab-stage">
        <svg viewBox="0 0 640 220" width="100%" aria-label="Simulador de empujes estructurales en Roma">
          <rect x="0" y="0" width="640" height="220" fill="#171d29" rx="8" />

          {mode === "dintel" && (
            <g>
              <rect x="130" y="90" width="44" height="110" fill="#c9beab" />
              <rect x="466" y="90" width="44" height="110" fill="#c9beab" />
              <rect x="120" y="62" width="400" height="28" fill="#ddd2bf" />
              {/* Fracture crack at center */}
              <path d="M320,62 L314,75 L325,84 L318,90" stroke="#ff5a3c" strokeWidth="3.5" fill="none" />
              <line x1="320" y1="22" x2="320" y2="56" stroke="#ff5a3c" strokeWidth="3" />
              <polygon points="313,50 327,50 320,60" fill="#ff5a3c" />
              <text x="320" y="138" textAnchor="middle" fill="#ff856d" fontSize="13" fontWeight="800">
                ¡Tensión excesiva en el centro! Si el vano es muy ancho, la piedra se parte.
              </text>
            </g>
          )}

          {mode === "arco" && (
            <g>
              <rect x="150" y="128" width="48" height="72" fill="#c9beab" stroke="#2a140c" />
              <rect x="442" y="128" width="48" height="72" fill="#c9beab" stroke="#2a140c" />
              {/* Semicircular arch ring */}
              <path
                d="M174,128 A146,100 0 0,1 466,128"
                fill="none"
                stroke="#e0ccb0"
                strokeWidth="30"
              />
              {/* Keystone (Piedra clave) highlighted */}
              <polygon points="306,12 334,12 328,44 312,44" fill="#e04a14" stroke="#f2b749" strokeWidth="2" />
              {/* Force transfer arrows curving down to piers */}
              <path d="M312,28 Q210,40 174,158" fill="none" stroke="#3ce0c8" strokeWidth="3" strokeDasharray="6 4" />
              <path d="M328,28 Q430,40 466,158" fill="none" stroke="#3ce0c8" strokeWidth="3" strokeDasharray="6 4" />
              <text x="320" y="68" textAnchor="middle" fill="#f2b749" fontSize="12" fontWeight="800">
                Piedra clave (cierra y bloquea las dovelas)
              </text>
              <text x="320" y="160" textAnchor="middle" fill="#3ce0c8" fontSize="12" fontWeight="700">
                El peso viaja por compresión hacia los pilares laterales → fachadas más altas y abiertas
              </text>
            </g>
          )}

          {mode === "bovedas" && (
            <g>
              {/* Left: Bóveda de cañón */}
              <rect x="48" y="34" width="250" height="154" fill="rgba(255,255,255,0.04)" stroke="#4c5569" rx="8" />
              <path d="M85,155 A88,72 0 0,1 261,155" fill="none" stroke="#f2b749" strokeWidth="4" />
              <path d="M115,130 A88,72 0 0,1 285,130" fill="none" stroke="#e04a14" strokeWidth="2.5" strokeDasharray="5 4" />
              <line x1="173" y1="83" x2="200" y2="58" stroke="#f2b749" strokeWidth="2.5" />
              <text x="173" y="176" textAnchor="middle" fill="#faf6f0" fontSize="12" fontWeight="800">
                Bóveda de cañón (arco prolongado)
              </text>

              {/* Right: Bóveda de arista */}
              <rect x="342" y="34" width="250" height="154" fill="rgba(255,255,255,0.04)" stroke="#4c5569" rx="8" />
              <rect x="392" y="64" width="150" height="86" fill="none" stroke="#8a96ad" strokeWidth="2" />
              <line x1="392" y1="64" x2="542" y2="150" stroke="#3ce0c8" strokeWidth="3.5" />
              <line x1="542" y1="64" x2="392" y2="150" stroke="#3ce0c8" strokeWidth="3.5" />
              <circle cx="392" cy="64" r="5" fill="#f2b749" />
              <circle cx="542" cy="64" r="5" fill="#f2b749" />
              <circle cx="392" cy="150" r="5" fill="#f2b749" />
              <circle cx="542" cy="150" r="5" fill="#f2b749" />
              <text x="467" y="176" textAnchor="middle" fill="#3ce0c8" fontSize="12" fontWeight="800">
                Bóveda de arista (2 cañones cruzados)
              </text>
            </g>
          )}
        </svg>

        <div style={{ marginTop: "0.75rem", fontSize: "0.86rem", color: "#f3ece2" }}>
          {mode === "dintel" &&
            "En los sistemas adintelados, una viga horizontal de piedra soporta mal las luces muy anchas. Por eso las columnas griegas debían colocarse cerca unas de otras."}
          {mode === "arco" &&
            "El arco de medio punto (como los del Coliseo) convierte el peso vertical en empujes laterales guiados por dovelas en cuña hacia gruesos pilares."}
          {mode === "bovedas" &&
            "En la Basílica de Majencio y Constantino, combinar hormigón romano, bóvedas de cañón y bóvedas de arista permitió cubrir espacios inmensos para justicia y comercio."}
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   5. SIMULADOR HIDRÁULICO DEL ACUEDUCTO DE SEGOVIA (APARTADO 7)
   ========================================================================= */
const HispaniaAcueductoLab: React.FC = () => {
  const [slope, setSlope] = useState(1); // 0 = 0%, 1 = 0.5%-1% óptimo, 2 = >5% erosivo

  const status =
    slope === 0
      ? { label: "Pendiente 0 % · Agua estancada", color: "#f2b749", desc: "Sin inclinación el agua no avanza por el canal superior (specus) y no llega a las fuentes de la ciudad." }
      : slope === 1
        ? { label: "Pendiente ~0,5 % – 1 % · ¡Flujo romano óptimo!", color: "#3ce0c8", desc: "¡Exacto! La doble arquería de granito mantiene una caída suave y constante para llevar agua limpia 15 km por pura gravedad." }
        : { label: "Pendiente > 5 % · ¡Demasiada velocidad!", color: "#ff7a5c", desc: "Una caída brusca erosiona el canal, desborda el specus y hace incontrolable la distribución urbana." };

  const yRight = slope === 0 ? 64 : slope === 1 ? 82 : 124;

  return (
    <div className="lab-box">
      <div className="kicker" style={{ marginBottom: "0.3rem" }}>
        <Droplets size={14} /> Laboratorio Interactivo 5 · Ingeniería Hidráulica en Hispania
      </div>
      <h3 style={{ margin: "0 0 0.35rem", fontFamily: "var(--display)", fontSize: "1.18rem" }}>
        Simulador de gravedad del Acueducto de Segovia (sin bombas eléctricas)
      </h3>

      <div className="lab-controls">
        <button type="button" className={`lab-pill-btn ${slope === 0 ? "active" : ""}`} onClick={() => setSlope(0)}>
          Pendiente plana (0 %)
        </button>
        <button type="button" className={`lab-pill-btn ${slope === 1 ? "active" : ""}`} onClick={() => setSlope(1)}>
          Pendiente romana exacta (~1 %)
        </button>
        <button type="button" className={`lab-pill-btn ${slope === 2 ? "active" : ""}`} onClick={() => setSlope(2)}>
          Pendiente excesiva (6 %)
        </button>
      </div>

      <div className="lab-stage">
        <svg viewBox="0 0 640 215" width="100%" aria-label="Simulador de pendiente del Acueducto de Segovia">
          <rect x="0" y="0" width="640" height="215" fill="#17202b" rx="8" />
          {/* Valley floor */}
          <path d="M0,185 Q320,215 640,185 L640,215 L0,215 Z" fill="#5c4936" />

          {/* Double tier arches */}
          {[95, 195, 295, 395, 495].map((x) => (
            <g key={x}>
              <rect x={x} y="128" width="18" height="62" fill="#bfb5a3" />
              <path d={`M${x + 18},150 A41,30 0 0,1 ${x + 100},150`} fill="none" stroke="#bfb5a3" strokeWidth="14" />
              <rect x={x + 4} y="82" width="12" height="48" fill="#cfc5b4" />
              <path d={`M${x + 16},102 A42,26 0 0,1 ${x + 100},102`} fill="none" stroke="#cfc5b4" strokeWidth="11" />
            </g>
          ))}

          {/* Top channel (Specus) */}
          <line x1="40" y1="64" x2="600" y2={yRight} stroke="#dfd5c3" strokeWidth="18" strokeLinecap="round" />
          {/* Animated water inside specus */}
          <line
            x1="44"
            y1="62"
            x2="596"
            y2={yRight - 2}
            stroke={slope === 2 ? "#ff7a5c" : "#3dc4f2"}
            strokeWidth="8"
            className={slope > 0 ? "water-stream" : ""}
            strokeLinecap="round"
          />

          <text x="58" y="42" fill="#faf6f0" fontSize="11" fontWeight="700">
            Manantial en la sierra
          </text>
          <text x="545" y="42" textAnchor="end" fill="#f2b749" fontSize="11" fontWeight="700">
            Ciudad romana (Segovia) →
          </text>
        </svg>

        <div style={{ marginTop: "0.75rem", fontSize: "0.88rem" }}>
          <strong style={{ color: status.color }}>{status.label}:</strong>{" "}
          <span style={{ color: "#f3ece2" }}>{status.desc}</span>
        </div>
      </div>
    </div>
  );
};

/* =========================================================================
   6. TALLER CÍVICO: SOMOS GUARDIANES DEL PATRIMONIO (APARTADO 8)
   ========================================================================= */
const GuardianesLab: React.FC<{ pledgesChecked: number[]; onTogglePledge: (idx: number) => void }> = ({
  pledgesChecked,
  onTogglePledge,
}) => {
  const [activeThreat, setActiveThreat] = useState(0);
  const [studentName, setStudentName] = useState("");
  const unlocked = pledgesChecked.length === COMPROMISOS_GUARDIAN.length;

  return (
    <div className="lab-box">
      <div className="kicker" style={{ marginBottom: "0.3rem" }}>
        <ShieldCheck size={14} /> Laboratorio Interactivo 6 · Diagnóstico de Amenazas y Credencial Cívica
      </div>
      <h3 style={{ margin: "0 0 0.45rem", fontFamily: "var(--display)", fontSize: "1.18rem" }}>
        ¿Qué amenaza al patrimonio y cómo puedes protegerlo tú?
      </h3>

      {/* 5 Threats explorer */}
      <div className="lab-controls">
        {AMENAZAS_PATRIMONIO.map((a, idx) => (
          <button
            key={a.nombre}
            type="button"
            className={`lab-pill-btn ${activeThreat === idx ? "active" : ""}`}
            onClick={() => setActiveThreat(idx)}
          >
            {idx + 1}. {a.nombre}
          </button>
        ))}
      </div>
      <div className="callout-gold" style={{ marginTop: "0.75rem" }}>
        <strong>Amenaza seleccionada — {AMENAZAS_PATRIMONIO[activeThreat].nombre}:</strong>{" "}
        {AMENAZAS_PATRIMONIO[activeThreat].detalle}
      </div>

      {/* 5 Commitments checklist */}
      <div style={{ marginTop: "1rem" }}>
        <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: "0.4rem", marginBottom: "0.55rem" }}>
          <strong style={{ fontSize: "0.94rem" }}>Marca tus 5 compromisos como Guardián del Patrimonio:</strong>
          <span className="tag teal">{pledgesChecked.length} / 5 compromisos firmados</span>
        </div>

        <div style={{ display: "grid", gap: "0.5rem" }}>
          {COMPROMISOS_GUARDIAN.map((text, idx) => {
            const done = pledgesChecked.includes(idx);
            return (
              <button
                key={idx}
                type="button"
                className={`choice-btn ${done ? "ok" : ""}`}
                onClick={() => onTogglePledge(idx)}
                style={{ display: "flex", alignItems: "center", gap: "0.65rem" }}
              >
                <CheckCircle2 size={18} color={done ? "#147d6f" : "#9c8f86"} style={{ flexShrink: 0 }} />
                <span>{text}</span>
              </button>
            );
          })}
        </div>

        <div style={{ marginTop: "0.85rem", display: "flex", gap: "0.6rem", flexWrap: "wrap", alignItems: "center" }}>
          <label htmlFor="guardian-name" style={{ fontSize: "0.84rem", fontWeight: 700 }}>
            Tu nombre para la credencial:
          </label>
          <input
            id="guardian-name"
            type="text"
            placeholder="Ej. Lucía / Mateo (1.º ESO)"
            value={studentName}
            onChange={(e) => setStudentName(e.target.value)}
            style={{
              padding: "0.48rem 0.75rem",
              borderRadius: "8px",
              border: "1.5px solid var(--line)",
              background: "var(--surface)",
              color: "var(--ink)",
              fontSize: "0.88rem",
              minWidth: "230px",
            }}
          />
        </div>

        {unlocked && (
          <div className="guardian-badge">
            <div style={{ display: "flex", alignItems: "center", gap: "0.8rem", flexWrap: "wrap" }}>
              <Award size={38} color="var(--gold)" />
              <div>
                <div style={{ fontSize: "0.72rem", fontWeight: 800, letterSpacing: "0.1em", textTransform: "uppercase", color: "var(--gold)" }}>
                  <Sparkles size={12} style={{ display: "inline", verticalAlign: "middle" }} /> Credencial Oficial · 04MTIC · 1.º ESO
                </div>
                <div style={{ fontFamily: "var(--display)", fontSize: "1.28rem", fontWeight: 900 }}>
                  Guardián del Patrimonio: {studentName.trim() || "Estudiante de 1.º ESO"}
                </div>
                <div style={{ fontSize: "0.84rem", opacity: 0.9 }}>
                  Has asumido los 5 compromisos de protección del patrimonio histórico-artístico de la Antigüedad.
                </div>
              </div>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};

export const ArchitecturalLab: React.FC<LabProps> = ({ kind, pledgesChecked = [], onTogglePledge = () => {} }) => {
  switch (kind) {
    case "prehistoria":
      return <PrehistoriaLab />;
    case "fluviales":
      return <FluvialesLab />;
    case "grecia":
      return <GreciaOrdersLab />;
    case "roma":
      return <RomaIngenieriaLab />;
    case "hispania":
      return <HispaniaAcueductoLab />;
    case "guardianes":
      return <GuardianesLab pledgesChecked={pledgesChecked} onTogglePledge={onTogglePledge} />;
    default:
      return (
        <div className="callout-teal">
          <Compass size={15} /> Explora los apartados del cuaderno para activar su laboratorio interactivo.
        </div>
      );
  }
};
