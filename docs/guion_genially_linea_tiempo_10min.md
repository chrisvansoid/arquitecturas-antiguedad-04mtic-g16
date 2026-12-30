# Guion de Diseño · Juego de Línea de Tiempo en Genially Pro (~10 min)
## «Crononautas del Patrimonio: Un Viaje por la Antigüedad» (`04MTIC` · Grupo 16)

- **Herramienta:** Genially Pro (Licencia institucional VIU)
- **Tipo de plantilla editable recomendada en Genially:** *Gamificación → Quiz / Breakout / Línea de Tiempo Interactiva* (p. ej. *Línea del tiempo historia*, *Viaje en el tiempo*, *Escape / Quiz cronológico*, *Mapa del tiempo gamificado*).
- **Duración estimada de juego:** **10 minutos** (6 paradas cronológicas · 10 monumentos · 6 datos curiosos · 6 mini-retos · Insignia final).
- **Coherencia con el EVA:** Se integra en la pestaña **Fase 3 · Genially Tiempo** de la web (`web_app/src/data/integraciones.ts`) después de los 4 vídeos de Remotion/Edpuzzle y antes del Wayground de Rita y Maritza.

---

## Estructura de Diapositivas / Escenas para Montar en Genially Pro

### Diapositiva 1 · Portada y Misión (~45 s)
- **Título:** *CRONONAUTAS DEL PATRIMONIO: Un viaje por la Antigüedad*
- **Subtítulo:** *1.º ESO · Geografía e Historia · Misión interactiva de 10 minutos*
- **Narrativa:** «El Archivo del Tiempo ha desordenado diez monumentos esenciales de la Antigüedad. Recorre 6 épocas históricas, descubre sus secretos curiosos y supera un mini-reto en cada parada para ganar tu sello de **Guardián del Patrimonio**.»
- **Botón interactivo:** `EMPEZAR VIAJE →` (salta al mapa de la Línea de Tiempo).

### Diapositiva 2 · Línea de Tiempo Maestra (Hub Interactivo)
- Eje cronológico horizontal con **6 paradas clicables** (de izquierda a derecha):
  1. `c. 4200–2900 a. C.` — **Prehistoria** (Irlanda)
  2. `c. 2570–2340 a. C.` — **Antiguo Egipto** (Guiza y Saqqara)
  3. `s. VI a. C.` — **Mesopotamia** (Babilonia)
  4. `s. VI a. C.–s. II d. C.` — **Antigua Grecia** (Atenas y Éfeso)
  5. `70–312 d. C.` — **Antigua Roma** (Roma)
  6. `s. I d. C. → Hoy` — **Hispania Romana y Patrimonio Vivo** (Segovia y tu ciudad)
- Botón adicional en cada parada: **«💡 ¿Sabías qué...?»** (ventana emergente) + **«🎯 Mini-reto»** (diapositiva interactiva).

### Parada 1 · Prehistoria (`c. 4200–2900 a. C.`) — ~1:30 min
- **Monumento:** Dolmen de Poulnabrone (Irlanda).
- **Resumen:** Losas verticales (*ortostatos*) y losa horizontal (*dintel*) levantadas en seco, sin cemento ni maquinaria.
- **Ventana emergente «¿Sabías qué...?»:** En 1986 la arqueóloga Ann Lynch halló bajo la cámara restos de más de 30 personas enterradas durante seis siglos junto a puntas de flecha y colgantes de hueso.
- **Mini-reto 1:** *¿Qué nombre reciben las grandes losas verticales que sostienen la cubierta de un dolmen?* → **Ortostatos** (distractores: Dovelas / Volutas).

### Parada 2 · Antiguo Egipto (`c. 2570–2340 a. C.`) — ~1:30 min
- **Monumentos:** Pirámides de Guiza y Mastaba de Mereruka (Saqqara).
- **Resumen:** Creencia en la vida eterna y poder del faraón; evolución desde la mastaba rectangular con muros en talud hasta las grandes pirámides.
- **Ventana emergente «¿Sabías qué...?»:** Las pirámides brillaban originalmente en blanco puro por la caliza pulida de Tura; la mastaba del visir Mereruka tiene más de 30 salas con relieves de pesca, agricultura y música.
- **Mini-reto 2:** *¿Cómo se disponían los muros exteriores de una mastaba egipcia para dar estabilidad?* → **En talud (ligeramente inclinados hacia adentro)**.

### Parada 3 · Mesopotamia (`s. VI a. C.`) — ~1:30 min
- **Monumento:** Zigurat Etemenanki (Babilonia).
- **Resumen:** Torre escalonada de adobe y ladrillo cocido con rampas exteriores, símbolo de conexión entre ciudad y dioses (Marduk).
- **Ventana emergente «¿Sabías qué...?»:** Superaba los 90 m de altura, remataba en un santuario de ladrillo vidriado azul e inspiró el célebre relato de la Torre de Babel.
- **Mini-reto 3:** *¿Qué diferencia a un zigurat de una iglesia actual?* → **Era una torre maciza de plataformas escalonadas sin gran sala interior abierta**.

### Parada 4 · Antigua Grecia (`s. VI a. C. – s. II d. C.`) — ~1:45 min
- **Monumentos:** Partenón (Dórico), Templo de Artemisa en Éfeso (Jónico) y Templo de Zeus Olímpico (Corintio).
- **Resumen:** Sistema adintelado, búsqueda de la proporción y los tres órdenes clásicos reconocibles en 3 segundos por su base y su capitel.
- **Ventana emergente «¿Sabías qué...?»:** El Partenón usa ilusiones ópticas curvando sus escalones; Artemisa fue una de las 7 Maravillas; Zeus Olímpico tardó más de 600 años en terminarse.
- **Mini-reto 4:** *Empareja correctamente cada orden griego:* → **Dórico = sin basa · Jónico = volutas · Corintio = hojas de acanto**.

### Parada 5 · Antigua Roma (`70 – 312 d. C.`) — ~1:30 min
- **Monumentos:** Coliseo Romano y Basílica de Majencio y Constantino.
- **Resumen:** Ingeniería urbana práctica con hormigón romano, arcos de medio punto (dovelas + piedra clave), bóveda de cañón y bóveda de arista.
- **Ventana emergente «¿Sabías qué...?»:** El Coliseo desalojaba a 50.000 personas en 15 minutos gracias a sus 80 accesos; los casetones de Majencio aligeraban toneladas de peso.
- **Mini-reto 5:** *¿Qué cubierta nace al prolongar un arco de medio punto a lo largo de un pasillo?* → **Bóveda de cañón**.

### Parada 6 · Hispania Romana y Patrimonio Vivo (`s. I d. C. → Hoy`) — ~1:30 min
- **Monumentos:** Acueducto de Segovia + Cierre *Guardianes del Patrimonio*.
- **Resumen:** Romanización e ingeniería hidráulica en la península ibérica; el patrimonio es nuestra memoria compartida y debemos protegerlo.
- **Ventana emergente «¿Sabías qué...?»:** Encaja más de 20.000 sillares de granito a hueso (sin cemento) llevando agua durante 15 km por pura gravedad por el canal *specus*.
- **Mini-reto 6:** *¿Qué actitud define a un verdadero Guardián del Patrimonio?* → **Respetar las normas, no dañar ni ensuciar los monumentos y compartir su valor histórico**.

### Diapositiva Final · Insignia y Puente a Fase 4 (Wayground) (~30 s)
- **Título:** `🛡️ ¡INSIGNIA DESBLOQUEADA: GUARDIÁN DEL PATRIMONIO!`
- **Texto:** «Has recorrido casi seis mil años de arquitectura. Regresa a la página web del proyecto para enfrentarte al desafío final en clase con **Wayground**.»
- **Enlace de retorno:** `https://chrisvansoid.github.io/arquitecturas-antiguedad-04mtic-g16/#wayground`
