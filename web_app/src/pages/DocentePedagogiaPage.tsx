import React from "react";
import { BookOpen, Compass, ExternalLink, GraduationCap, Layers, Users } from "lucide-react";
import {
  COOMEY_STEPHENSON_QUADRANTS,
  FLIPPED_PHASES,
  PRESENCIAL_VS_BLEARNING,
  TEAM_ROLES_04MTIC,
} from "../data/catalogo";
import { REPO_METADATA } from "../data/integraciones";

export const DocentePedagogiaPage: React.FC = () => {
  return (
    <div>
      <section className="page-header">
        <div className="container">
          <div className="kicker">
            <GraduationCap size={14} /> {REPO_METADATA.asignatura} · {REPO_METADATA.universidad}
          </div>
          <h1 className="section-title">Fundamentación Pedagógica y Guía Docente</h1>
          <p className="section-sub">
            Síntesis académica de la reconversión didáctica ({REPO_METADATA.actividad}) fundamentada en el Manual{" "}
            <strong>04MTIC</strong>: modalidad <strong>B-Learning + Flipped Classroom</strong>, cuadrante de{" "}
            <strong>Coomey y Stephenson</strong>, Distancia Transaccional de <strong>Moore (1993)</strong> y currículo
            de Geografía e Historia de 1.º ESO.
          </p>
        </div>
      </section>

      {/* 1. Cuadrante de Coomey y Stephenson */}
      <section className="section">
        <div className="container">
          <div className="kicker">
            <Compass size={14} /> Modelo Educativo · Unidad 2 (Capítulos 3 y 4 · 04MTIC)
          </div>
          <h2 className="section-title">Cuadrante de Coomey y Stephenson y Perfiles Docentes</h2>
          <p className="section-sub">
            Nuestra secuencia acompaña progresivamente al alumnado de 1.º ESO desde una estructura guiada (
            <strong>NO / NE</strong>) hacia la construcción activa y colaborativa en el aula (<strong>SO / SE</strong>),
            equilibrando la <strong>Distancia Transaccional</strong> (<em>Moore, 1993</em>) entre estructura, diálogo y
            autonomía.
          </p>

          <div className="quadrant-2x2">
            {COOMEY_STEPHENSON_QUADRANTS.map((q) => (
              <div key={q.id} className="card">
                <div style={{ display: "flex", flexWrap: "wrap", gap: "0.45rem", marginBottom: "0.55rem" }}>
                  <span className="tag">{q.label}</span>
                  <span className="tag teal">Rol docente: {q.rolDocente}</span>
                </div>
                <strong style={{ display: "block", fontFamily: "var(--display)", fontSize: "1.02rem", marginBottom: "0.4rem" }}>
                  {q.control}
                </strong>
                <p style={{ margin: 0, fontSize: "0.88rem", color: "var(--muted)" }}>{q.enNuestroProyecto}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 2. Presencial vs B-Learning */}
      <section className="section section-alt">
        <div className="container">
          <div className="kicker">
            <Layers size={14} /> Valor Añadido de la Reconversión Didáctica
          </div>
          <h2 className="section-title">Clase Presencial Tradicional vs. B-Learning Flipped Classroom</h2>
          <p className="section-sub">
            Siguiendo a <em>Borges (2008)</em>, la tecnología nunca sustituye al modelo pedagógico: lo potencia cuando
            permite pasar de un enfoque transmisivo/exógeno (<em>Kaplún, 1998</em>) a un aprendizaje práctico{" "}
            <em>learning by doing</em> (<em>Stephenson y Sangrà, 2008</em>; <em>Hwang et al., 2015</em>).
          </p>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Dimensión Pedagógica</th>
                  <th>Sesión Presencial Tradicional</th>
                  <th>Reconversión B-Learning + Flipped Classroom (Grupo 16)</th>
                </tr>
              </thead>
              <tbody>
                {PRESENCIAL_VS_BLEARNING.map((row, i) => (
                  <tr key={i}>
                    <td><strong>{row.dimension}</strong></td>
                    <td style={{ color: "var(--muted)" }}>{row.presencial}</td>
                    <td><strong>{row.blearning}</strong></td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </section>

      {/* 3. Secuencia + Roles del Grupo 16 */}
      <section className="section">
        <div className="container">
          <div className="kicker">
            <Users size={14} /> Organización de la Sesión y Equipo de Trabajo ({REPO_METADATA.grupo})
          </div>
          <h2 className="section-title">Estructura de la Sesión y Roles del Equipo</h2>

          <div className="table-wrap">
            <table className="data-table">
              <thead>
                <tr>
                  <th>Fase y Momento</th>
                  <th>Recurso / Plataforma</th>
                  <th>Duración</th>
                  <th>Cuadrante y Rol Docente</th>
                  <th>Responsables</th>
                </tr>
              </thead>
              <tbody>
                {FLIPPED_PHASES.map((ph) => (
                  <tr key={ph.id}>
                    <td>
                      <strong>Fase {ph.numero}: {ph.titulo}</strong>
                      <div style={{ fontSize: "0.78rem", color: "var(--muted)" }}>{ph.momento}</div>
                    </td>
                    <td>{ph.herramienta}</td>
                    <td>{ph.duracion}</td>
                    <td>
                      {ph.cuadrante}
                      <div style={{ fontSize: "0.78rem", color: "var(--muted)" }}>{ph.rolDocente}</div>
                    </td>
                    <td>{ph.responsables}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>

          <div className="grid-4" style={{ marginTop: "1.6rem" }}>
            {TEAM_ROLES_04MTIC.map((m) => (
              <div key={m.nombre} className="card">
                <span className="tag" style={{ marginBottom: "0.5rem" }}>{m.nombre}</span>
                <h3 style={{ margin: "0 0 0.45rem", fontFamily: "var(--display)", fontSize: "1.02rem" }}>{m.rol}</h3>
                <p style={{ margin: 0, fontSize: "0.86rem", color: "var(--muted)" }}>{m.aporte}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 4. Referencias Bibliográficas (APA 7.ª) */}
      <section className="section section-alt">
        <div className="container">
          <div className="kicker">
            <BookOpen size={14} /> Marco Curricular y Referentes Bibliográficos (APA 7.ª)
          </div>
          <h2 className="section-title">Fuentes Científicas y Normativa Aplicada</h2>
          <div className="card" style={{ marginTop: "1.1rem" }}>
            <ul style={{ margin: 0, paddingLeft: "1.2rem", display: "grid", gap: "0.55rem", fontSize: "0.88rem" }}>
              <li>Binali, T., Tsai, C. C., &amp; Chang, H. Y. (2021). University students&apos; profiles of online learning and metacognitive regulation. <em>Computers &amp; Education</em>, 175. (Manual 04MTIC, VIU).</li>
              <li>Borges, F. (2008). <em>El estudiante de entornos virtuales</em>. UOC. (Citado en Manual 04MTIC, VIU).</li>
              <li>Comunidad de Madrid. (2022). Decreto 65/2022, de 20 de julio, currículo de la ESO. <em>BOCM</em>, 176, 513–530.</li>
              <li>Coomey, M., &amp; Stephenson, J. (2001). Online learning: It is all about dialogue, involvement, support and control. En <em>Teaching &amp; Learning Online</em>. Kogan Page.</li>
              <li>España. (2022). Real Decreto 217/2022, de 29 de marzo, enseñanzas mínimas de la ESO. <em>BOE</em>, 76, 41571–41789.</li>
              <li>Hwang, G. J., Lai, C. L., &amp; Wang, S. Y. (2015). Seamless flipped learning: a mobile technology-enhanced flipped classroom. <em>Journal of Computers in Education</em>, 2(4), 449–473.</li>
              <li>Kaplún, M. (1998). <em>Una pedagogía de la comunicación</em>. Ediciones de la Torre.</li>
              <li>Mendoza, A. (2014). <em>Modelos pedagógicos y entornos virtuales de aprendizaje</em>. (Manual 04MTIC, VIU).</li>
              <li>Montoya, L. A., et al. (2019). Integración pedagógica en modelos Blended Learning. (Manual 04MTIC, VIU).</li>
              <li>Moore, M. G. (1993). Theory of transactional distance. En D. Keegan (Ed.), <em>Theoretical Principles of Distance Education</em> (pp. 22–38). Routledge.</li>
              <li>Parrish, A. H., et al. (2022). Seamless learning frameworks inspired by TPACK. (Manual 04MTIC, VIU).</li>
              <li>Parsons, D., Ryu, H., &amp; Cranshaw, M. (2007). A design requirements framework for mobile learning environments. <em>Journal of Computers</em>, 2(4), 1–8.</li>
              <li>Qazi, M. A., et al. (2024). Instructional design and microlearning personalization. (Manual 04MTIC, VIU).</li>
              <li>Stephenson, J., &amp; Sangrà, A. (2008). <em>Modelos pedagógicos y e-learning</em>. Universitat Oberta de Catalunya.</li>
              <li>Universidad Internacional de Valencia (VIU). (2026). <em>Manual 04MTIC: E-learning e Innovación Tecnológica</em>.</li>
            </ul>
          </div>

          <div className="btn-row" style={{ marginTop: "1.25rem" }}>
            <a href={REPO_METADATA.repoUrl} target="_blank" rel="noreferrer" className="btn-outline">
              Repositorio GitHub del Proyecto 04MTIC <ExternalLink size={14} />
            </a>
          </div>
        </div>
      </section>
    </div>
  );
};
