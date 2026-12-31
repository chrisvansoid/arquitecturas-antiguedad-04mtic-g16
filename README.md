# Grupo 16 · `04MTIC` — Un Viaje por el Patrimonio de la Antigüedad (B-Learning & Flipped Classroom)

Repositorio oficial del proyecto grupal de la asignatura **04MTIC · E-learning e Innovación Tecnológica** (Máster Universitario en TIC Aplicadas a la Educación · VIU · Dra. Andresa Sartor Harada).

## 1. Arquitectura del Ecosistema Educativo (`1.º ESO · Geografía e Historia`)

| Fase Flipped | Recurso / Plataforma | Responsables | Carpeta / Integración |
| :--- | :--- | :--- | :--- |
| **Fase 1 · Antes de clase (Asíncrono)** | **Web EVA Interactiva** (8 apartados + 10 monumentos 3D + 4 guías con voz) | Chris (Web/3D) y Constanza (Contenidos) | `web_app/` (GitHub Pages) |
| **Fase 2 · Antes de clase (Asíncrono)** | **4 Vídeos Explicativos (~5 min c/u)** en Remotion + **16 Pausas Edpuzzle** | Chris (Remotion) · Álvaro y Henry (Edpuzzle) | `videos_remotion/` + `web_app/src/data/integraciones.ts` |
| **Fase 3 · Repaso Gamificado (~10 min)** | **Juego Línea de Tiempo Genially Pro** (*Crononautas del Patrimonio*) | Chris (Genially Pro VIU) | [Ver Genially en abierto](https://view.genially.com/6b35a6da7ed18d77d6f962b0) + `integraciones.ts` |
| **Fase 4 · Aula Presencial Activa** | **Desafío Evaluativo Wayground** + Taller comparado 3D + Debate patrimonial | Rita y Maritza (Wayground) + Docente | `web_app/src/data/integraciones.ts` |
| **Fundamentación Académica** | **Plantilla Oficial `04MTIC`** (Coomey & Stephenson, Moore, B-Learning/Flipped) | Equipo Grupo 16 | `docs/documento_fundamentacion_04mtic.md` |

## 2. Cómo conectar enlaces finales del equipo (Edpuzzle, Genially, Wayground)

Todos los enlaces externos se centralizan en un único archivo:
[`web_app/src/data/integraciones.ts`](./web_app/src/data/integraciones.ts)

Al actualizar una URL y hacer `git push` a `main`, el flujo de **GitHub Actions** (`.github/workflows/deploy-pages.yml`) compila y publica automáticamente en **GitHub Pages**.

## 3. Desarrollo local

```bash
cd web_app
npm install
npm run dev
npm run build
```
