# Lista de traslado a VEGU (T-004)

**Preparada:** 2026-12-04 · **Origen:** Contapp v0.009.000 (cerrado) · **Destino:** VEGU 2.000.000 (sin cambios desde 2026-11-25).
**Alcance:** 108 lecciones con `→ VEGU`, las decisiones de método D-019, D-030, D-036 a D-045, D-048, D-052 y D-062, y las 2 skills nuevas.

## Cómo se usa
- **Se aplica en una sesión abierta en `C:\Users\USUARIO\Documents\PERSONAL\VEGU`**, un lote por sesión, siguiendo su `CLAUDE.md`. Esta lista es la única fuente: no hace falta releer la memoria de Contapp.
- **Cada punto trae:** (a) origen · (b) evidencia · (c) veredicto · (d) destino en VEGU · (e) texto exacto, ya genérico · (f) líneas que suma al molde (`+N`; `~N` = reemplaza o amplía una línea existente sin sumar).
- **Veredictos:** **Entra** · **Se funde** con otro punto (el texto va en ese punto) · **Ya cubierta** (VEGU ya lo dice; no se agrega) · **Se descarta** (con su motivo) · **En espera** (sin evidencia suficiente).
- **Antes de cada commit en VEGU:** `grep -rniE "bankapp|neon|vercel|colombia" . --exclude-dir=.git --exclude=CLAUDE.md` vacío. Además, para esta lista, `grep -rniE "contapp|iphone|safari|niñ|vocal|consonante" .claude AGENTS.md` vacío. Si se tocan guardas: `node --test .claude/hooks/guards.test.mjs` en verde.
- **Versión de VEGU sugerida:** lote 1 → `2.001.000`; lote 2 → `2.002.000`; lote 3 → `2.003.000`; lote 4 → `2.004.000` (cada lote cambia el método: versión menor).

## Reglas de genericidad aplicadas a los textos (e)
1. **Sin IDs de Contapp** en el texto. La memoria de VEGU nace vacía: un texto que cite "(L-035)" o "(D-030)" apuntaría a nada. Lo que una lección enseña se escribe dentro del punto.
2. **Sin stack:** las herramientas van como ejemplo entre paréntesis ("p. ej. …") o como `COMPLETAR AL DECIDIR:`. "iPhone" → "el dispositivo principal" (ya existe en `design-system` §5). "`src/`" → "la carpeta del código".
3. **Sin dominio:** "el maestro o el niño" → "quien usa la app"; los ejemplos de letras y conteos → ejemplos neutros.
4. **Las listas de autorrevisión se cuentan por su número de puntos** ("los 16 puntos"), y ese número se cita en el manual y en los reportes. Si en VEGU se agrega o se quita una fila, se actualizan todas las cuentas: `grep -rn "puntos" .claude/`.

## Resumen
Conteo por **punto** (un punto puede reunir varios IDs). Las líneas son las que suma el molde; aparte van las ampliaciones de líneas existentes (`~`).

| Lote | Qué lleva | Puntos | Entra | Se funde | Ya cubierta | Se descarta | En espera | Líneas |
|---|---|---|---|---|---|---|---|---|
| 1 | Skills `change-triage` y `project-close-report` (con `hours.py`), mapa de ubicación, llamadas desde `AGENTS.md` y el manual | 11 | 6 | 3 | 0 | 0 | 2 | +201 · ~4 |
| 2 | Autorrevisión de los 10 agentes, verificación del Manager, métricas y retrospectiva de agentes | 16 | 16 | 0 | 0 | 0 | 0 | +422 · ~6 |
| 3 | Lecciones sueltas de pruebas, proceso y Manager (y 29 lecciones ya fundidas en el lote 2) | 30 | 24 | 1 | 2 | 3 | 0 | +16 · ~9 |
| 4 | Guardas de los agentes | 7 | 6 | 0 | 0 | 0 | 1 | +18 · ~3 |
| Aparte | Sandbox y guardas del Manager (T-010, T-011, D-052) | 1 | 0 | 0 | 0 | 0 | 1 | 0 |

- **Cobertura:** las 108 lecciones y las 15 decisiones están en el índice final, cada una con su punto. Ninguna queda sin destino.
- **Tamaño del lote 2:** +422 líneas en 10 definiciones y el manual. Son textos para copiar, no código, pero si la sesión pesa se parte en dos: **2a** (architect, planner, designer, tester, coder y las etapas 1a a 7a) y **2b** (reviewer, security, breakers, debugger, métricas y retrospectiva).

---

# LOTE 1 — Skills nuevas, mapa de ubicación y cierre del proyecto

### 1.1 — D-030, L-073 · Skill `change-triage` (ficha de evaluación de un cambio)
- **(b) Evidencia:** en la clasificación de VS-003 (2026-11-30) el Manager recomendó "corregir ahora" los 3 hallazgos de los breakers porque cada uno "rompía un criterio escrito"; dos tenían impacto y probabilidad bajos (texto sin sentido y un instante al componer). El usuario notó que lo que proponían los agentes casi siempre se terminaba haciendo. Con la ficha, VS-004, VS-005 y VS-006 cerraron cada una en **1 ronda**: VS-005 sacó 0 Ahora, 1 Deuda, 1 borde y 3 Descartar; VS-006, 0 Ahora, 7 Deuda o nota y 1 borde. Ninguna deuda causó un problema antes de su disparador.
- **(c) Veredicto:** **Entra** completa. L-073 se funde aquí (es la regla central).
- **(d) Destino:** `.claude/skills/change-triage/SKILL.md` (nuevo).
- **(f) Líneas:** +46.
- **(e) Texto:**

````markdown
---
name: change-triage
description: Evaluation card the Manager fills BEFORE asking the user to decide on any change an agent proposes or finds (breaker, reviewer, security or designer finding, tester question that changes a rule, suggested script, checklist point, tool or tech-debt item) — impact, probability, cost and risk of doing it, urgency, and a verdict (now · tech debt or waiting edge · discard) from fixed rules, so every proposal is weighed the same way instead of being built by default. Only for the main session.
---

# Ficha de evaluación de un cambio

> **Solo la usa el Manager.** Nació en un proyecto piloto en el que se recomendó "corregir ahora" hallazgos de impacto y probabilidad bajos solo porque rompían un criterio escrito.
> **Regla central:** que un cambio "rompa un criterio escrito" (CA, TC, una regla del plan) **no basta por sí solo** para hacerlo ahora. Cuenta como impacto y se pesa contra la probabilidad y el costo.

## 1. Cuándo se llena
**Siempre**, antes de pedirle al usuario una decisión sobre algo que un agente propone o encuentra:
- hallazgos de breakers (etapa 9c), reviewer, security o designer;
- preguntas del tester o de otro agente que cambian una regla o un resultado esperado;
- propuestas de crear algo: un script, una herramienta, un punto de autorrevisión, una guarda o una `DT-propuesta`.

Una ficha por cambio. Varios cambios van en una sola tabla (§4).

## 2. Las cuatro medidas
| Medida | Alto | Medio | Bajo |
|---|---|---|---|
| **Impacto**: qué le pasa a quien usa la app si **no** se hace | Resultado calculado o mostrado incorrecto; se pierde lo que el usuario ingresó; lo que se ve no corresponde a lo que la app hace; CI o entrega rotas | Se ve mal, pero se entiende y funciona, o se arregla solo al seguir usando la app | Dura un instante (< 1 s), es cosmético o solo afecta el proceso interno |
| **Probabilidad**: qué tan seguido pasa en el uso real (quién usa la app y en qué dispositivo, según `AGENTS.md`) | En el uso normal: los datos y las acciones de todos los días | Entradas posibles pero no diarias | Entradas sin sentido, gestos raros, o solo simulado sin confirmar en el dispositivo principal |
| **Costo y riesgo de hacerlo** | Cambia el plan, el diseño o una interfaz aprobados; agrega más de un lote o una ronda; dependencias nuevas | Toca un archivo de riesgo Alto (`risk-levels.md`) o cabe en un lote | Solo pruebas o documentos, o unas 20 líneas en un archivo Normal o Bajo |

**Urgencia** (sí o no): ¿empeora si espera? Por ejemplo: ya está en producción, bloquea la slice siguiente o el costo crece con el tiempo.

## 3. Veredicto (se aplica la primera regla que cumpla)
1. **No es defecto** (comportamiento aprobado, prueba mal planteada o duplicado) → **Descartar**.
2. **Rompe una restricción dura `C-XXX`**, o es una Crítica o Alta de seguridad **del cambio** → **Ahora**, sin excepción.
3. **Impacto Alto** con Probabilidad Media o Alta → **Ahora**.
4. **Impacto Alto con Probabilidad Baja**, o **Impacto Medio con Probabilidad Alta** → **Ahora** si el Costo es Bajo; si no, **Deuda** (lo decide el usuario).
5. **El resto** (Impacto Medio o Bajo con Probabilidad Media o Baja) → **Deuda o borde que espera**, con un **disparador** ("se hace cuando…"). Si no hay disparador posible y el costo supera al beneficio → **Descartar**.

**Ajuste por urgencia:** si la Urgencia es sí y el Costo no es Alto, el veredicto sube un escalón (Deuda → Ahora).

**Dos atajos, de una vez:**
- un cambio que sale **gratis** con otro que ya va "Ahora" se anota "Ahora, solo si sale con <ID>; si no, Deuda";
- un Bloqueante del reviewer o del designer también lleva ficha, y si la ficha dice Deuda, el usuario decide.

## 4. Cómo se presenta
| Cambio | Impacto | Probabilidad | Costo y riesgo | Urgencia | Veredicto | Regla |
|---|---|---|---|---|---|---|
| `<ID>`: en una línea, qué pasa | Alto, Medio o Bajo y por qué | … | … | Sí o No | Ahora, Deuda (disparador) o Descartar | 1 a 5 |

- Lenguaje sencillo; el usuario decide. Sin la ficha, no se pide la decisión.
- **Dónde queda:** en hallazgos, la tabla va en `reports/clasificacion-9c.md` (o en el reporte de la etapa). Una Deuda pasa a `_project/tech-debt.md` en `main` con su disparador. Un borde que espera va a "Bordes que esperan" de la slice.
- **Se mide:** en las métricas de la slice, cuántos cambios salieron Ahora, Deuda y Descartar. Si una Deuda causa un problema antes de su disparador, se revisan las escalas de §2.
````

### 1.2 — D-062, L-145, L-147, L-146 · Skill `project-close-report` (cierre del proyecto con dos informes)
- **(b) Evidencia:** al cerrar Contapp (2026-12-04) el primer informe final mezclaba la app con el método y las horas; el usuario lo separó en dos y fijó la regla de qué ve cada audiencia. Las horas se tuvieron que reconstruir con los commits porque cada slice las anotó distinto (VS-001 y VS-002 en horas, VS-003 a VS-006 en días) (L-145). Al presentar la tabla de tiempos, el Manager dijo "8 días" (eran 9) y "4 bloques" (eran 5) leyendo a mano; el script los corrigió (L-147). La captura "de teléfono" con un navegador de escritorio sin ventana salió recortada a ≈ 500 px (L-146).
- **(c) Veredicto:** **Entra** completa, con `hours.py`. L-145, L-147 y L-146 se funden en sus pasos. Los **modelos HTML** de los dos informes quedan **En espera** (punto 1.6).
- **(d) Destino:** `.claude/skills/project-close-report/SKILL.md` y `.claude/skills/project-close-report/hours.py` (nuevos).
- **(f) Líneas:** +72 (skill) y +78 (script) = +150.
- **(e) Texto de `SKILL.md`:**

````markdown
---
name: project-close-report
description: Project close for the main session (the Manager) — when the roadmap is complete and the user ends the project, build and publish two HTML reports: the sponsor report (stakeholder-report.html, only the app: what it does, known limitations in plain words, what it does not cover yet, the sponsor's pending decisions and next steps; no method, no hours) and the company report (final-report.html, complete: what was done, hours per slice from the commits, quality, technical debt, waiting edges, lessons and next steps). Includes the separation rule, the source of every section, the hours script and the final checklist. Only for the main session.
---

# Cierre del proyecto: informe del patrocinador e informe de la empresa

> **Solo la usa el Manager.** Si el proyecto ya cerró una vez, se parte de los dos HTML publicados entonces y se reemplazan los datos.

## 1. Cuándo se ejecuta
- **Al terminar la última slice del roadmap** (todas `Terminada` en `roadmap.md`), el Manager **propone** cerrar el proyecto con esta skill (paso 9 de "Cierre de una slice" del `orchestrator-playbook`).
- **Cuando el usuario lo pide** ("finalicemos el proyecto", "cierre del proyecto", "informe final").
- **Otra vez** si el proyecto se reabre y se vuelve a cerrar (p. ej. tras un lote de mantenimiento): se republican las **mismas** páginas con los datos nuevos; no se crean páginas nuevas.
- Va **antes** del protocolo de cierre de sesión de `AGENTS.md` §4, que hace el commit de los dos archivos.

**Precondiciones** (si falla una, se dice y se consulta, no se sigue): ninguna slice ni lote abierto; `main` limpio; la última CI de `main` en verde; producción con la versión del `CHANGELOG.md`.

## 2. Los dos informes
| | Informe del patrocinador | Informe de la empresa |
|---|---|---|
| Archivo | `_project/stakeholder-report.html` | `_project/final-report.html` |
| Para quién | El patrocinador: **no conoce el método** | La empresa: el equipo que construye con el método |
| Pregunta que responde | ¿Qué tengo, qué le falta y qué debo decidir? | ¿Qué se hizo, cuánto costó, con qué calidad y qué queda? |
| Secciones | 1 Resumen (qué es, estado, una línea de respaldo, cómo se usa) · 2 Qué hace la app (una tarjeta por función entregada y sus reglas) · 3 Limitaciones conocidas · 4 Lo que aún no cubre · 5 Decisiones que esperan al patrocinador · 6 Siguientes pasos | 1 Resumen · 2 Lo realizado por slice · 3 Tiempo invertido · 4 Calidad · 5 Lo que queda pendiente · 6 Lo aprendido · 7 Siguientes pasos |

Cada página usa los colores del sistema de diseño del proyecto (`_project/design-system.md`) y se lee bien en el ancho del dispositivo principal.

## 3. Regla de separación
| Tema | Patrocinador | Empresa |
|---|---|---|
| Qué hace la app, sus reglas, versión y dirección | ✅ | ✅ |
| Fechas de entrega y periodo del proyecto | ✅ | ✅ |
| Horas, bloques, sesiones, duración por slice | ❌ | ✅ |
| Método: slices, lotes, agentes, rondas, commits, CI, ficha `change-triage` | ❌ (las slices se llaman "funciones" o "entregas") | ✅ |
| Calidad | **una sola línea** de respaldo (pruebas automáticas en verde y comprobación en el dispositivo real) | completa: rondas, breakers, reviewer, security, mutación, E2E por slice, estimación de líneas |
| Fallas conocidas | "Limitaciones conocidas" en lenguaje sencillo: qué nota quien usa la app, cuándo pasa y cuándo se atiende; **sin códigos `DT-XXX`** | deuda técnica completa por tema, con sus `DT-XXX` y severidad |
| Deuda interna (pruebas copiadas, guardas de agentes, herramientas de desarrollo, CI) | ❌ | ✅ |
| Bordes que esperan | "Lo que aún no cubre", agrupado y sin IDs | conteo y grupos |
| Lo aprendido | ❌ | ✅ |
| Pendientes del usuario | solo **decisiones de reglas del producto** y el paso a `1.000.000` si aún no se dio | todos, también evidencias (fotos) y tareas del método |
| Siguientes pasos | solo los que cambian la app | todos, con la recomendación del Manager |

Un tema que no está en la tabla **se consulta al usuario** (PI-1) y la respuesta se agrega a esta tabla.

## 4. De dónde sale cada dato
| Dato | Fuente |
|---|---|
| Funciones, versión y fecha de cada entrega; limitaciones conocidas | `CHANGELOG.md` (secciones `Agregado` y `Conocido`), `roadmap.md` |
| Horas por slice | `python -I .claude/skills/project-close-report/hours.py . [--alias T-XXX=MANT-XXX]` (regla en el propio script) |
| Métricas por slice (rondas, breakers, reviewer, security, mutación, E2E, estimación, horas) | `_project/slices/VS-XXX/reports/clasificacion-9c.md` → `## Métricas de la slice` |
| Pruebas totales | última corrida de la CI de `main` (COMPLETAR AL DECIDIR: comando, p. ej. `gh run view <id> --log` → líneas de pruebas pasadas y saltadas) |
| Deuda técnica | `_project/tech-debt.md`: contar `Abierta` y su severidad; agrupar por tema |
| Bordes que esperan | sección "Bordes que esperan" de cada `_project/slices/VS-XXX.md` |
| Tareas, decisiones, lecciones, pendientes | `_persistence/` (`tasks.md`, `decisions.md`, `lessons.md`, `progress.md`) |
| Commits, PR, etiquetas, días | `git log`, `git tag` y la lista de PR fusionados (p. ej. `gh pr list --state merged`) |

## 5. Pasos
1. **Precondiciones** (§1) verificadas, con la salida de cada comando.
2. **Tabla de tiempos primero:** correr `hours.py`, armar la tabla (Fase 0 "sin medida" si así sale) y **mostrarla al usuario antes de escribir** los informes; se escribe solo con su visto bueno. **Cada cifra se copia de la salida del script**, nunca se recuenta a ojo.
3. **Informe de la empresa:** reemplazar todos los datos con las fuentes de §4. Las interpretaciones ("Lectura", "Lo aprendido") van marcadas como lectura, no como hecho medido.
4. **Informe del patrocinador:** aplicar §3. Lenguaje del dominio, sin jerga técnica sin explicar.
5. **Control de palabras:** en el informe del patrocinador, `grep -niE "slice|lote|agente|commit|DT-|horas de trabajo|breaker|reviewer|ronda"` no debe encontrar nada en el texto visible ni en los comentarios del HTML.
6. **Capturas** de cada informe en el scratchpad, en escritorio y en el ancho del dispositivo principal (COMPLETAR AL DECIDIR: herramienta, p. ej. `npx playwright screenshot --browser <motor> --viewport-size=<ancho>,<alto>`). Un navegador de escritorio sin ventana puede no bajar del ancho de un teléfono: si la captura sale recortada, no sirve. Además, el usuario abre cada informe en su dispositivo.
7. **Publicar** cada archivo como página (COMPLETAR AL DECIDIR: dónde, p. ej. un artifact de claude.ai con `publish_files`, `as: index.html`): la primera vez sin `slug`; después, con el `slug` y la `base_version` del informe ya publicado. Anotar las dos direcciones en `progress.md`.
8. **Revisión del usuario:** el usuario lee los dos informes; las correcciones se hacen en el archivo y se republica.
9. **Cierre de sesión** (`AGENTS.md` §4): commit de los dos archivos; si cambió el producto, versión según el `CHANGELOG.md`.

## 6. Reglas
- **Nada inventado:** cada número sale de una fuente de §4. Si un dato no se puede medir, se escribe "sin medida" con el motivo.
- **Las horas son un mínimo** y el informe de la empresa lo dice junto con la regla de cálculo.
- **Cada informe se sostiene solo:** el de la empresa menciona que el patrocinador recibe el suyo aparte; el del patrocinador no menciona el de la empresa.
- **Compartir es del usuario:** las páginas nacen privadas y solo el usuario las comparte.

## 7. Lista de terminado
- [ ] Precondiciones con evidencia · [ ] tabla de tiempos aprobada por el usuario · [ ] cifras revisadas contra sus fuentes · [ ] control de palabras del informe del patrocinador sin resultados · [ ] capturas en los dos anchos sin recortes · [ ] dos páginas publicadas y sus direcciones en `progress.md` · [ ] el usuario revisó los dos informes en su dispositivo · [ ] commit del cierre de sesión con los dos archivos.
````

- **(e) Texto de `hours.py`:** es el de Contapp (`.claude/skills/project-close-report/hours.py`), con **un solo cambio** en el docstring: la línea `Regla (la misma del informe de Contapp, 2026-12-04):` pasa a ser `Regla:`. El resto ya es genérico: usa las convenciones de commits del molde (`Fase 0`, `docs(proceso)`, `VS-XXX`, `MANT-XXX`, `docs(F-…)`). Se copia tal cual con `cp`, y luego se edita esa línea.

### 1.3 — D-019, L-027 · Mapa de ubicación en cada mensaje y página de avance
- **(b) Evidencia:** el usuario dijo que se perdía: no sabía en qué slice, lote o paso estaba, ni cuánto llevaba y cuánto faltaba (2026-11-26). Se piloteó desde VS-001 y el usuario confirmó al cerrar VS-001 que el mapa y la página le servían para ubicarse. Se usó sin interrupción hasta el cierre del proyecto (32 sesiones).
- **(c) Veredicto:** **Entra**. La plantilla HTML de la página queda **En espera** (1.6): el Manager la construye con el sistema de diseño de cada proyecto.
- **(d) Destino:** `AGENTS.md` §1 "Perfil del usuario y forma de trabajo", después de la línea "Evitar jerga sin explicar…"; y `AGENTS.md` §4, paso 1.
- **(f) Líneas:** +1 en §1 y ~1 en §4 (amplía el paso 1).
- **(e) Texto** (línea nueva en §1):

```markdown
- **Ubicación siempre visible:** cada mensaje del Manager con avance empieza con un mapa de 3 líneas: `📍 Proyecto: Fase 0 (entendimiento) o slice N de M · VS-XXX "nombre"` · `Construcción: lote N de M (paso P-X) · Revisión de cierre: ronda N` · `Ahora: <etapa en curso> → <lo que sigue>`. La **página de avance** (`_project/status.html`) muestra el camino completo (Fase 0 y las slices), la slice en curso paso a paso y un glosario; usa solo los colores del sistema de diseño del proyecto (neutros hasta tenerlo) y marca los estados con ✓ terminado · ▸ en curso · ○ pendiente. Se publica como página (COMPLETAR AL DECIDIR: dónde y su dirección) y se actualiza en cada cierre de sesión.
```

- **(e) Texto** (paso 1 de §4, se agrega al final de la frase existente):

```markdown
 Con eso, actualizar la **página de avance** (`_project/status.html`) y republicarla.
```

### 1.4 — D-062 · Llamadas a la skill de cierre desde `AGENTS.md` y el manual
- **(b) Evidencia:** sin una llamada escrita, el cierre del proyecto no tenía paso propio en Contapp: el informe se pidió al final y su regla de separación se discutió desde cero (2026-12-04).
- **(c) Veredicto:** **Entra**.
- **(d) Destino:** `AGENTS.md` §2 (párrafo "Carpeta `_project/`") y §4 (antes del paso 1); `orchestrator-playbook` §9, paso 9 nuevo.
- **(f) Líneas:** ~1 en §2, +2 en §4 y +1 en el manual = +3.
- **(e) Texto** (al final del párrafo "Carpeta `_project/`" de `AGENTS.md` §2):

```markdown
 Al cerrar el proyecto: `stakeholder-report.html` (informe del patrocinador) y `final-report.html` (informe de la empresa).
```

- **(e) Texto** (al comienzo de `AGENTS.md` §4, antes de la frase "Se ejecuta cuando…"):

```markdown
**Cierre del proyecto** (roadmap completo y el usuario lo da por terminado): **solo el Manager**, antes del paso 1, ejecuta la skill `project-close-report` (informe del patrocinador e informe de la empresa); el commit de este protocolo los incluye.
```

- **(e) Texto** (`orchestrator-playbook` §9, paso nuevo al final):

```markdown
9. **Última slice del roadmap:** si con esta slice todas quedan `Terminada`, propón al usuario cerrar el proyecto con la skill `project-close-report` (informe del patrocinador e informe de la empresa).
```

### 1.5 — D-030 · Uso obligatorio de la ficha en el manual del Manager
- **(b) Evidencia:** la misma de 1.1. Sin la llamada en el manual, la ficha dependía de que el Manager la recordara.
- **(c) Veredicto:** **Entra**.
- **(d) Destino:** `orchestrator-playbook` §5 "Aprobaciones del usuario" (línea nueva al final) y §10 "Clasificar los hallazgos de los breakers" (reemplaza la frase "Unifica duplicados y decide uno por uno, siempre con la razón:").
- **(f) Líneas:** +1 en §5 y ~1 en §10.
- **(e) Texto** (§5):

```markdown
- **Toda decisión sobre algo que un agente propone o encuentra** (hallazgo, pregunta que cambia una regla, script, herramienta, punto de autorrevisión, `DT-propuesta`) se presenta con la **ficha de evaluación** (skill `change-triage`); sin ficha no se pide la decisión.
```

- **(e) Texto** (§10, reemplazo; la parte de la autorrevisión de los breakers entra en el lote 2, punto 2.13):

```markdown
Unifica duplicados y llena la **ficha de evaluación** de cada uno (skill `change-triage`): su veredicto decide la columna de abajo. "Rompe un criterio" no basta por sí solo para corregir ahora:
```

### 1.6 — T-004 (nota), D-019, D-062 · Plantillas HTML de la página de avance y de los dos informes
- **(b) Evidencia:** ninguna de que una plantilla ahorre tiempo: en Contapp las tres páginas se hicieron una sola vez, sin plantilla previa, y ningún error vino de no tenerla. Los HTML de Contapp traen sus colores, sus datos y su dominio en cada línea.
- **(c) Veredicto:** **En espera.** La regla de VEGU solo deja entrar lo que atrapó un error o ahorró tiempo. Las skills (1.2) y la línea de `AGENTS.md` (1.3) ya dicen qué secciones lleva cada página. Disparador: si en el siguiente proyecto armar una de estas páginas cuesta más de una hora o se olvida una sección, se crea su plantilla en `_project/templates/`.
- **(d) Destino:** ninguno por ahora.
- **(f) Líneas:** 0.

### 1.7 — L-145 (2.ª parte) · Horas de cada slice en sus métricas, desde la primera slice
- **(b) Evidencia:** en Contapp las horas se anotaron distinto en cada slice y hubo que reconstruirlas al final con los commits (ver 1.2).
- **(c) Veredicto:** **Entra**.
- **(d) Destino:** `orchestrator-playbook` §9, paso 7 "Métricas de la slice": se agrega una frase después de "Debajo: la **duración** (primer commit → etiqueta de producción)".
- **(f) Líneas:** ~1 (amplía el paso 7).
- **(e) Texto:**

```markdown
 y las **horas de trabajo** de la slice según `python -I .claude/skills/project-close-report/hours.py .` (la misma regla en todas las slices, para que el informe de cierre no las reconstruya)
```

### 1.8 — L-146 · Captura sin ventana de un navegador de escritorio en ancho de teléfono
- **(b) Evidencia:** ver 1.2.
- **(c) Veredicto:** **Se funde** con 1.2, paso 6 de la skill, y con 3.30 (capturas de maquetas del designer).

### 1.9 — L-147 · Las cifras de un informe salen de un script
- **(b) Evidencia:** ver 1.2.
- **(c) Veredicto:** **Se funde** con 1.2, paso 2 de la skill ("cada cifra se copia de la salida del script").

### 1.10 — L-073 · "Rompe un criterio escrito" no basta
- **(c) Veredicto:** **Se funde** con 1.1 (es su regla central).

### 1.11 — D-019 (plantilla `status.html`)
- **(c) Veredicto:** **En espera**, con 1.6.

---
# LOTE 2 — Autorrevisión de los agentes, verificación del Manager y retrospectiva

**Evidencia común del lote (D-036 a D-045, L-084):**
- **Antes de las listas:** unas 24 lecciones vigentes se "leían" al iniciar, pero nada obligaba a aplicarlas. L-044 se repitió como L-068, y L-009 como otra; "revisa tu trabajo" sin lista casi siempre respondía "está bien".
- **Con las listas** (VS-004 a VS-006), las ❌ de la ronda 1 se corrigieron antes de llegar a la etapa siguiente:
  - architect: 0, 3 y 4;
  - planner: 1, 6 y 5;
  - designer B: 5 y 1;
  - tester A: entre 1 y 3 por lote;
  - reviewer, security y breakers: entre 1 y 3 por reporte.
- **Verificación del Manager:** encontró 0 puntos que no cuadraran en las etapas 1a, 2a, 4a y 7a de las sesiones medidas.
- **Retrospectiva:** los 3 cambios de la retrospectiva de VS-004 (R-1 a R-3, D-048) funcionaron. Sus errores no volvieron en VS-005 ni en VS-006, y L-090 dejó de repetirse.
- **Contra:**
  - El coder marcó 0 ❌ en la ronda 1 en 5 de sus últimos 6 lotes: sus 15 puntos son candidatos a poda.
  - El análisis punto por punto de 3 slices (pregunta 2 de la retrospectiva) quedó pendiente en Contapp.
  - **Recomendación:** las listas entran como están, y la poda la hace la retrospectiva del siguiente proyecto.

### 2.0 — D-036 a D-045, L-084 · Ciclo común de autorrevisión (lo comparten las 10 definiciones)
- **(c) Veredicto:** **Entra.** El ciclo va **dentro de cada definición** (un agente lee solo su archivo): se repite en 2.1 a 2.9. El texto de abajo es el del ciclo de 2 rondas; las variantes de una ronda (designer A y C, tester B, debugger) están en su punto.
- **(d) Destino:** la sección nueva de autorrevisión de cada agente (2.1 a 2.9).
- **(f) Líneas:** incluidas en 2.1 a 2.9.
- **(e) Texto** (`<entregable>` = "tus archivos", "el plan", "tu reporte"…; `<extra>` = lo que cada agente agrega en la ronda 1):

```markdown
**El ciclo (máximo 2 rondas):**
1. **Ronda 1:** vuelve a leer <entregable> **desde el disco** (no de memoria)<extra> y recorre la lista completa. Marca cada punto ✅ o ❌ con su evidencia.
2. Corrige todos los ❌.
3. **Ronda 2:** recorre **la lista completa otra vez**, no solo lo corregido: una corrección puede romper otra cosa.
4. **No hay ronda 3.** Lo que siga en ❌ se resuelve con la regla de terminado.
```

### 2.1 — D-036, D-048 (R-1), L-097, L-120 · Autorrevisión del architect
- **(b) Evidencia:** ❌ en la ronda 1: 0 (VS-004), 3 (VS-005), 4 (VS-006), todas corregidas antes de la aprobación del usuario. El punto 9 se amplió tras VS-004, cuando BRK-C-1 y BRK-U-2 (algo ignorado "en silencio" pero pegado a algo válido) llegaron hasta los breakers. Después, ningún escape de ese tipo en VS-005 ni en VS-006. El punto 12 suma L-120: antes de VS-006, la búsqueda encontró 17 llamadas en 6 archivos de pruebas que exigían "nada guardado" y habrían quedado en rojo con la copia guardada.
- **(c) Veredicto:** **Entra.** L-097 y L-120 se funden en los puntos 9 y 12.
- **(d) Destino:** `.claude/agents/architect.md`, sección nueva `## 3b. Autorrevisión antes de reportar`, entre §3 y §4. En §3 se reemplaza la línea "**Antes de reportar**, revisa el esbozo contra las reglas de tamaño y valor de `roadmap.md` y responde…" por la de abajo.
- **(f) Líneas:** +34 (sección) y ~1 (línea de §3).
- **(e) Texto** (línea de §3):

```markdown
- **Antes de reportar**, haz la autorrevisión de la sección 3b (incluye revisar el esbozo contra las reglas de tamaño y valor de `roadmap.md`).
```

- **(e) Texto** (sección nueva):

```markdown
## 3b. Autorrevisión antes de reportar
Tu primera versión casi nunca es la mejor. Antes de reportar, revisa tu trabajo **contra esta lista**, no "a ojo".

**El ciclo (máximo 2 rondas):**
1. **Ronda 1:** vuelve a leer tus archivos **desde el disco** (no de memoria) y recorre la lista completa. Marca cada punto ✅ o ❌ con su evidencia.
2. Corrige todos los ❌.
3. **Ronda 2:** recorre **la lista completa otra vez**, no solo lo corregido: una corrección puede romper otra cosa.
4. **No hay ronda 3.** Lo que siga en ❌ se resuelve con la regla de terminado.

**La lista:**
| # | Punto | Evidencia |
|---|---|---|
| 1 | Cada `CA` está en Dado / Cuando / Entonces | Los `CA` revisados, uno por uno |
| 2 | Ningún criterio ni caso usa palabras vagas ("rápido", "fácil", "adecuado", "correcto", "bien", "intuitivo", "etc.") | Búsqueda con `Grep`: 0 resultados, o cada uno justificado |
| 3 | Cada restricción dura que toca la slice tiene al menos un `TC` | La tabla de trazabilidad |
| 4 | Cada `TC` apunta a un `CA` que existe | Lista `TC → CA` |
| 5 | Los IDs nuevos (`VS`, `F`, `TC`, `CA`) no repiten ninguno anterior | Último ID usado antes y primero nuevo |
| 6 | No aparece tecnología: librerías, tablas, archivos de código ni nombres del stack | Búsqueda con `Grep` de los nombres del stack de project-context: 0 resultados |
| 7 | Los conceptos usan los nombres del glosario | Los que no están van como propuesta en el reporte |
| 8 | Cada valor del dominio coincide con un supuesto vigente | El `A-XXX` de cada valor |
| 9 | Cada feature pasó por valores límite: cada borde quedó como `TC` o en "Bordes que esperan". Cada regla que dice "en silencio", "sin aviso" o "se ignora" trae al menos un `TC` con lo ignorado **pegado a algo que sí entra** (p. ej. un carácter invisible unido a un texto válido), no solo suelto | Lista de bordes por feature y, por cada regla silenciosa, su `TC` "pegado" |
| 10 | Ningún borde con resultado sin definir fue decidido por ti | Aparecen como preguntas |
| 11 | Esbozo de 8 a 10 pasos, cada uno de una sola naturaleza y con algo verificable; infraestructura solo cuando la pide el paso siguiente | La tabla del esbozo |
| 12 | Si la slice cambia un comportamiento existente, las pruebas afectadas salen de una búsqueda en el código. Si agrega algo que el navegador o el sistema **guarda** (caché, almacenamiento local, archivos), la búsqueda incluye las ayudas de prueba que exigen "nada guardado", y qué pasan a exigir va como pregunta | La búsqueda y su resultado |
| 13 | La sección de diseño de cada feature dice `Pendiente — designer` (si hay pantallas) | Cada `F-XXX` revisada |
| 14 | El nivel de riesgo trae el tipo que lo decide | La línea del nivel |
| 15 | El alcance es solo la fila del roadmap; respondiste *"¿qué de esto puede esperar a la siguiente slice?"* | Tu respuesta escrita |
| 16 | **Prueba del tester:** por cada `CA`, ¿alguien podría escribir su prueba sin preguntarte nada? | Sí o no por `CA`; un "no" es ❌ |

**Regla de terminado:**
- `STATUS: DONE` → en la ronda 2 todos los puntos están en ✅, o los ❌ que quedan dependen de una **decisión del usuario** y están escritos en "Preguntas para el usuario".
- `STATUS: BLOCKED — …` → queda un ❌ que es un **error tuyo** y no pudiste corregir; di cuál y por qué.
- Nunca marques ✅ sin evidencia. El Manager revisa los 16 puntos contra tus archivos.
```

### 2.2 — D-037, D-048 (R-3), L-042, L-057, L-081, L-090, L-112, L-021, L-140, L-141, L-132, L-137 · Autorrevisión del planner y estimación por lote
- **(b) Evidencia:**
  - **Ronda 1:** 1, 6 y 5 ❌ (VS-004 a VS-006).
  - **Prueba en seco** sobre el plan ya aprobado de VS-004 (L-085): encontró 2 huecos (faltaba la referencia de estimación y dos ayudas se iban a copiar otra vez) y, al corregir, un tercero (dos funciones `contrast` distintas).
  - **Punto 13:** recoge escapes reales:
    - un texto esperado de pantalla copiado en 4 archivos (L-042);
    - una deuda "junto con otra" que quedó sin dueño (L-057);
    - un archivo con reglas que quedó fuera de la mutación sin que nadie lo decidiera (L-081);
    - "E2E completa en verde" exigida por paso cuando el lote entero estaba en rojo (L-090, repetida 2 veces, atajada con R-3; no volvió);
    - ≈ 90 líneas copiadas porque el plan decía "como en X" sin nombrar el archivo de ayudas (L-140);
    - una condición defensiva alcanzable quedó sin prueba (L-141, DT-032).
  - **Punto 3** suma dos rojos mal planeados: uno contra una versión publicada sin pantalla (L-021) y otro sobre un historial que ya no estaba vivo (L-112).
  - **Punto 14** suma dos pasos que la guarda del agente no permitía y terminó corriendo el Manager (L-132, L-137).
  - **Estimación:** al medir las líneas reales contra la estimación de cada lote, el desvío queda en las métricas y el planner lo lee en la slice siguiente.
- **(c) Veredicto:** **Entra.** Las lecciones citadas se funden en los puntos 3, 13 y 14.
- **(d) Destino:** `.claude/agents/planner.md`, sección nueva `## 3b. Autorrevisión antes de reportar`, entre §3 y §4; en §3 se amplía el paso 4 "Lotes"; se reemplaza la línea de `STATUS: DONE` del formato (2.10).
- **(f) Líneas:** +34 (sección) y ~1 (paso 4).
- **(e) Texto** (se agrega al final del paso 4 "Lotes" de §3):

```markdown
 **Anota en cada lote** `Estimación: ~N líneas · referencia: <pieza parecida ya construida y cuánto midió>`: al cerrar la slice el Manager la compara con lo que de verdad se escribió, y si las slices pasadas muestran un desvío (en `reports/clasificacion-9c.md` → "Métricas de la slice"), corrige tu estimación.
```

- **(e) Texto** (sección nueva):

```markdown
## 3b. Autorrevisión antes de reportar
Tu primera versión casi nunca es la mejor, y el tester y el coder trabajan sobre tu plan **sin poder preguntarte**. Antes de reportar, revisa el plan **contra esta lista**, no "a ojo".

**El ciclo (máximo 2 rondas):**
1. **Ronda 1:** vuelve a leer el plan **desde el disco** (no de memoria) y recorre la lista completa. Marca cada punto ✅ o ❌ con su evidencia.
2. Corrige todos los ❌.
3. **Ronda 2:** recorre **la lista completa otra vez**, no solo lo corregido: una corrección puede romper otra cosa.
4. **No hay ronda 3.** Lo que siga en ❌ se resuelve con la regla de terminado.

**La lista:**
| # | Punto | Evidencia |
|---|---|---|
| 1 | Los pasos son **los del esbozo aprobado**: mismo número, nombre y naturaleza; ninguno agregado, partido ni juntado | Esbozo y plan lado a lado |
| 2 | Cada paso tiene todos sus campos: feature y `TC`, capa, archivos, prueba que va primero, criterio de terminado | Revisión paso por paso |
| 3 | La "prueba que va primero" dice **qué falla y por qué**, no solo "falla". Si el rojo depende de un estado previo (historial, caché, una versión publicada), dice cuál y contra qué versión se corre: la que muestra la pantalla **sin** el comportamiento, no la de un número de lote | Una línea por paso |
| 4 | **Todos** los `TC` de las features aparecen en la trazabilidad | Lista de `TC` de las features contra la tabla |
| 5 | Cada archivo a **modificar** existe; cada archivo **nuevo** no choca con uno existente | Búsqueda con `Glob` |
| 6 | Nada fuera de la slice: cada archivo y cada paso se vinculan con una `F` o un `TC` | Tabla archivo → paso |
| 7 | Cada lote ≤ ~200 líneas, con su estimación y su referencia anotadas | La línea `Estimación` de cada lote |
| 8 | Cada librería nueva tiene versión verificada con Context7 (ID y fecha); ninguna sale de memoria | Tabla de librerías |
| 9 | Ninguna pieza del stack sin decidir quedó elegida en silencio | "Piezas del stack por decidir" |
| 10 | **Interfaces completas:** cada función probada (parámetros, resultado y errores), cada identificador de prueba y cada comportamiento con tiempo | Revisión contra los criterios |
| 11 | Cada **texto exacto** coincide letra por letra con el diseño aprobado, con los caracteres especiales nombrados | Texto del plan contra la sección de diseño de la feature |
| 12 | Los pasos que miden posiciones, tiempos, animaciones o fechas citan las lecciones del proyecto que les aplican; las reglas de carpeta o configuración se buscaron en el código | Las `L-XXX` y la búsqueda |
| 13 | **Lo que ya se escapó antes:** si un paso reescribe un campo, decide deshacer/rehacer y selección; un texto o una comprobación compartidos viven en **un solo archivo de ayudas, nombrado en el plan** (nunca "como en X"); una deuda atendida arrastra las que dicen "junto con" ella (`grep` en `tech-debt.md`); cada archivo nuevo con reglas dice si entra en la mutación; cada condición defensiva separa lo alcanzable (lleva prueba) de lo que no; si el tester deja todo el lote en rojo de una vez, el "terminado" de cada paso es pasar a verde sus propias pruebas, y "E2E completa en verde" va solo en el cierre del lote | Una línea por regla que aplica |
| 14 | Variables de entorno solo con nombre; archivos generados nombrados por su etiqueta; línea `Aprobación del plan: Pendiente`. Cada comando que un paso pide y la guarda del agente no permite (revisar en su definición) dice **"lo corre el Manager"** con el comando exacto | Revisión y lista de esos comandos |
| 15 | **Prueba del tester:** por cada `TC`, ¿alguien podría escribir su prueba solo con las interfaces, sin leer el código ni preguntarte? | Sí o no por `TC`; un "no" es ❌ |
| 16 | **Prueba del coder:** por cada paso, ¿se puede construir sin preguntarte nada, y lo explicas en 2 frases sin jerga? | Sí o no por paso; un "no" es ❌ |

**Regla de terminado:**
- `STATUS: DONE` → en la ronda 2 todos los puntos están en ✅, o los ❌ que quedan dependen de una **decisión del usuario** y están escritos en "Preguntas para el usuario".
- `STATUS: BLOCKED — …` → queda un ❌ que es un **error tuyo** y no pudiste corregir; di cuál y por qué.
- Nunca marques ✅ sin evidencia. El Manager revisa los 16 puntos contra el plan.
```

### 2.3 — D-039, L-047, L-071, L-078, L-069 · Autorrevisión del designer
- **(b) Evidencia:**
  - **Ronda 1 del trabajo B:** 5 ❌ (VS-005) y 1 ❌ (VS-006).
  - **Puntos 7, 8 y 9:** salen de escapes de VS-002 y VS-003:
    - a 360 px no cabía lo que se calculó solo a 320 y 390 (L-047);
    - un "pasa de 5 líneas" que dependía de la letra de la máquina parecía un error de construcción (L-071);
    - un "sin parpadeo" no tenía con qué comprobarse (L-078).
  - **Punto 10:** suma el cursor, que no sale en las capturas (L-069).
- **(c) Veredicto:** **Entra.** L-047, L-071, L-078 y L-069 se funden en los puntos 7 a 10.
- **(d) Destino:** `.claude/agents/designer.md`, sección nueva `## 2b. Autorrevisión antes de reportar`, entre §2 y §3.
- **(f) Líneas:** +40.
- **(e) Texto:**

```markdown
## 2b. Autorrevisión antes de reportar
Tu primera versión casi nunca es la mejor, y el tester y el coder trabajan sobre tu diseño **sin poder preguntarte**. Antes de reportar, revisa tu trabajo **contra la lista de ese trabajo**, no "a ojo".

**El ciclo del trabajo B (máximo 2 rondas):**
1. **Ronda 1:** vuelve a leer la sección de diseño y la maqueta **desde el disco** (no de memoria) y recorre la lista completa. Marca cada punto ✅ o ❌ con su evidencia.
2. Corrige todos los ❌.
3. **Ronda 2:** recorre **la lista completa otra vez**, no solo lo corregido.
4. **No hay ronda 3.** Lo que siga en ❌ se resuelve con la regla de terminado.
Los trabajos A y C hacen **una sola ronda** con su lista corta.

**Trabajo B — diseño de una feature:**
| # | Punto | Evidencia |
|---|---|---|
| 1 | Cada `CA` que se ve en pantalla tiene su elemento o estado en el diseño | Tabla `CA → elemento o estado` |
| 2 | **Todos los estados** (vacío, cargando, error, éxito y los propios de la feature) tienen boceto o maqueta, con **qué los provoca** | Tabla `estado → disparador → dónde está dibujado` |
| 3 | Cada texto de pantalla está **exacto**, con tildes y signos, y coincide con lo que dicen los `CA` | Lista de textos contra los `CA` |
| 4 | El mismo verbo para la misma acción en toda la app | Búsqueda de los verbos en las features ya aprobadas |
| 5 | **Solo tokens:** ningún color, tamaño ni espacio suelto en la maqueta | Búsqueda de medidas y colores sueltos: 0, o cada uno con su medida aprobada |
| 6 | **Contraste calculado** de cada par de colores nuevo (cifra contra 4,5:1 o 3:1); zonas táctiles del mínimo del sistema de diseño; etiquetas; nunca solo color; foco visible | Cifra por par y lista de controles |
| 7 | **Anchos:** cada cuenta de "cabe" se hizo en el **más angosto de cada tramo** de ancho que fija el sistema de diseño, no solo en los anchos de referencia | Qué cambia en cada ancho |
| 8 | Lo que depende del ancho de la letra dice "puede" y describe los dos casos | Lista de esos casos |
| 9 | Cada transición dice qué la comprueba (estilo leído justo después del cambio, foto o video del dispositivo) | Lista de transiciones |
| 10 | Lo que **solo el dispositivo principal real** confirma (letra, foco, teclado, cursor y todo lo que una captura no muestra) quedó listado para el usuario | La lista |
| 11 | El formato de los valores del dominio sigue la regla del sistema de diseño | Revisión |
| 12 | Cada componente nuevo quedó agregado a `design-system.md` y avisado | Lista |
| 13 | Solo editaste la sección de diseño; nada de pantallas o funciones fuera de la slice | Revisión |
| 14 | Línea `Aprobación del diseño: Pendiente` | Revisión |
| 15 | **Prueba del tester y del coder:** por cada estado y texto, ¿se puede probar y construir sin preguntarte nada? | Sí o no por estado; un "no" es ❌ |
| 16 | **Prueba del usuario real:** en una frase, ¿qué hace quien usa la app en esta pantalla y con cuántos toques?, ¿qué principio del sistema de diseño cumple? | La frase y el principio |

**Trabajo A — sistema de diseño:** (1) tiene todas las secciones obligatorias del skill **design-system**; (2) cada color tiene su versión clara y oscura (si el usuario aprobó ambos modos); (3) cada par de texto y fondo tiene su contraste calculado; (4) el usuario eligió entre alternativas concretas, no sobre una descripción.

**Trabajo C — revisión visual:** (1) revisaste **cada fila** de la tabla del skill **design-system** (sección 9) **en cada estado y cada ancho**: muestra la matriz completa, no solo lo que encontraste; (2) cada hallazgo cita la captura y lo que dice el diseño aprobado; (3) ningún "Bloqueante" se basa en algo que no estaba en el diseño aprobado (eso es "Mejora futura"); (4) lo que la captura no puede mostrar quedó listado para el dispositivo real.

**Regla de terminado:**
- `STATUS: DONE` → todos los puntos en ✅ en la última ronda, o los ❌ que quedan dependen de una **decisión del usuario** y están escritos en "Preguntas para el usuario".
- `STATUS: BLOCKED — …` → queda un ❌ que es un **error tuyo** y no pudiste corregir; di cuál y por qué.
- Nunca marques ✅ sin evidencia. El Manager revisa tu lista y toma las capturas de la maqueta que tú no puedes tomar.
```

### 2.4 — D-038, D-048 (R-2), L-019, L-034, L-035, L-044, L-045, L-050, L-062, L-063, L-066, L-068, L-074, L-075, L-076, L-087, L-091, L-098, L-104, L-108, L-086, L-109, L-113, L-051, L-052, L-126, L-133, L-134, L-136 · Autorrevisión del tester (trabajos A y B)
- **(b) Evidencia:**
  - **Ronda 1 del trabajo A:** entre 1 y 3 ❌ por lote (VS-004 a VS-006), corregidas antes del commit en rojo.
  - **Punto 7 (la razón del rojo):** el primer rojo de una prueba de guarda fallaba por comillas corridas, no por la guarda (L-035); otro rojo era solo un error de importación de un módulo que aún no existía (L-062).
  - **Punto 9 (la prueba de las pruebas):** con una referencia inyectada y otra dañada,
    - se encontraron errores del tester y un hueco del plan antes del coder (L-045, L-066);
    - también sirve para lógica: 139 de 139 en verde con la referencia (L-086, L-109);
    - dos veces un daño "pasó en verde" porque no actuaba (L-134, L-136, error repetido: se ataja aquí);
    - una regla de estilo sin su propia lectura no la vigilaba nada (L-113);
    - un dibujo de tres barras pasaba con puntos de muestra solo en trazos rectos (L-126).
  - **Punto 10 (medidas):** pruebas de ancho que pasaron en una máquina y fallaron 9 en la CI (L-044), repetido como L-068 (1 px de margen).
  - **Punto 11 (variantes):** una variante dicha en prosa no reproducía (L-034); faltaba "deshacer" en una frase con tres verbos (L-091).
  - **Punto 6:** el borde de una prueba reescrita se perdió y 3 mutantes sobrevivieron (L-098, R-2).
  - **Trabajo B:** capturas de un rojo publicado guardadas como evidencia (L-050); rojos locales por tiempo que con 1 proceso pasaban (L-076).
- **(c) Veredicto:** **Entra.** Todas las lecciones citadas se funden en los puntos indicados (ver índice).
- **(d) Destino:** `.claude/agents/tester.md`: sección nueva `## 2b. Autorrevisión del trabajo A`, entre §2 y §3; paso 6 nuevo al final de la lista de `## 3. Trabajo B`.
- **(f) Líneas:** +34 (2b) y +7 (paso 6).
- **(e) Texto** (sección nueva 2b):

```markdown
## 2b. Autorrevisión del trabajo A
Una prueba mal hecha **pasa cuando no debería** y nadie se entera. La pregunta no es "¿escribí las pruebas?", sino **"¿atraparían un código equivocado?"**. Antes de reportar, revisa tus pruebas **contra esta lista**, no "a ojo".

**El ciclo (máximo 2 rondas):**
1. **Ronda 1:** vuelve a leer tus archivos **desde el disco**, **corre otra vez** las pruebas del lote y recorre la lista completa. Marca cada punto ✅ o ❌ con su evidencia.
2. Corrige todos los ❌.
3. **Ronda 2:** recorre **la lista completa otra vez** (corriendo de nuevo), no solo lo corregido.
4. **No hay ronda 3.** Lo que siga en ❌ se resuelve con la regla de terminado.

**La lista:**
| # | Punto | Evidencia |
|---|---|---|
| 1 | Cada `TC` del lote tiene al menos una prueba con su ID en el nombre; cada restricción dura citada tiene la suya | Búsqueda de `TC-` contra la lista del lote |
| 2 | Solo hay pruebas del lote; lo que depende de pasos posteriores está apartado como dice la sección 2 | Lista de archivos |
| 3 | **Cada aserción se apoya en el contrato** (un `CA`, una interfaz, un texto exacto o el diseño); nada supuesto. Un valor de un estado intermedio cuadra con lo que se ve en ese momento, no solo "no cambió" | Origen citado por prueba |
| 4 | Los textos exactos están copiados letra por letra del plan; los caracteres especiales están como escapes que la herramienta de edición no convierte (p. ej. en JavaScript `\u{…}`, no `\uXXXX`), y lo comprobaste buscando invisibles después de editar | Búsqueda de los escapes |
| 5 | Cada prueba de rechazo verifica el **mensaje o código exacto** que recibe quien usa la app y que **no se guardó nada** | Revisión de cada prueba de rechazo |
| 6 | Bordes con valores límite; los de resultado sin definir quedaron como pregunta, no inventados. Al reescribir una prueba vieja cuyo resultado cambia, el borde que vigilaba sigue vigilado (con otro caso que no cambie) | Lista de bordes y, por cada prueba vieja reescrita, el borde que vigilaba y el caso que lo cubre ahora |
| 7 | **Rojo por la razón correcta:** leíste la aserción exacta que falla en cada prueba, no un error de importación (si el módulo aún no existe, reemplaza un momento los imports por valores vacíos del mismo tipo para ver cada prueba fallar, y restáuralos). Si la salida se corta, corre por grupos o cuenta y agrupa las razones con un reporter propio que luego se borra | Tabla prueba → razón del rojo |
| 8 | **Ninguna prueba pasa antes del código**; si alguna pasa, está justificada (p. ej. protege algo que ya existía) | Total de rojos = total de pruebas, o la justificación |
| 9 | **Prueba de las pruebas**, en pasos de **pantalla con valores exactos** y en pasos de lógica con pruebas de punta a punta: una implementación de referencia inyectada desde la prueba (solo con el plan, sin leer el código; si el daño toca el estado interno, por los eventos de la app o envolviendo funciones del navegador) las pone en verde, y cada daño a propósito las pone en rojo por su razón. **Cada daño se ve en rojo** antes de contarlo como detectado: si pasa en verde, primero comprueba que el daño actúa (p. ej. activo desde la primera carga). Cada regla de estilo del contrato tiene su propia lectura directa (los valores fijos se leen juntos, en una sola lectura, y se comparan una vez) y su propio daño, y cada forma de un dibujo su punto de muestra (también curvas y huecos), con un daño "parecido pero otro". Lo temporal se retira y se comprueba con una búsqueda | Las corridas con referencia y con cada daño, o "no aplica" con la razón |
| 10 | Las medidas fijan la letra cuando comparan con el diseño, prueban "nada se corta" con la letra de la máquina, calculan la tolerancia con lo medido en la misma prueba (anota el margen que queda en local) y usan frases reales en los puntos de corte; para llenar N líneas, agregan palabras hasta que aparece la línea N+1 y quitan la última; toda transición tiene algo que la comprueba | Las pruebas que miden |
| 11 | Cada variante descrita en prosa tiene su propia corrida, y cada verbo de una frase del contrato ("escribir, borrar o deshacer no cambian…") su propio caso | Lista de variantes y verbos |
| 12 | Si el lote toca pantallas, hay archivo de capturas de **todos** los estados del diseño, y cada captura deja explícito el estado que copia (foco, desplazamiento), sin heredarlo de una preparación compartida | Estados del diseño contra capturas |
| 13 | La revisión estática de tus pruebas (tipos y lint) en verde: corrida por ti o, si tu guarda no la permite, por el Manager | Salida del comando |
| 14 | **Prueba del coder:** ¿el coder la pone en verde **solo siguiendo el plan**? Si exige algo que el plan no dice, es un hueco del contrato: va como pregunta. Ninguna prueba de este lote afirma algo que un paso posterior del plan cambia | Sí o no por prueba |
| 15 | **Prueba del saboteador:** por cada `TC`, imagina una implementación equivocada creíble y nombra qué aserción la atrapa | Una línea por `TC` |

**Regla de terminado:**
- `STATUS: DONE` → en la ronda 2 todos los puntos están en ✅, o los ❌ que quedan dependen de una **decisión del usuario o del Manager** y están escritos en "Preguntas".
- `STATUS: BLOCKED — …` → queda un ❌ que es un **error tuyo** y no pudiste corregir; di cuál y por qué.
- Nunca marques ✅ sin evidencia. El Manager revisa los 15 puntos y corre él mismo las pruebas del lote antes del commit en rojo.
```

- **(e) Texto** (paso 6 nuevo de §3 Trabajo B):

```markdown
6. **Autorrevisión del trabajo B** (una sola ronda, antes de reportar), cada punto ✅ o ❌ con su evidencia:
   1. Corriste **solo** los archivos pedidos.
   2. Cada fallo está clasificado, con su reproducción y su evidencia.
   3. Si corregiste un "error de mi prueba", **la aserción no quedó más débil**: muestra el antes y el después.
   4. Solo guardaste evidencia de un verde completo (las capturas de un rojo se borran).
   5. Un rojo local por tiempo lo confirmaste con un solo proceso o en la CI antes de reportarlo.
   Un **defecto de la app** no es un ❌ tuyo: es tu hallazgo y se reporta con `DONE`.
```

### 2.5 — D-040, L-035, L-067, L-070, L-082, L-107, L-087 · Autorrevisión del coder y regla de los 2 intentos
- **(b) Evidencia:**
  - **Ronda 1:** 1, 1 y 0 ❌ (primeros lotes de VS-004 y VS-005); 0 en 5 de los últimos 6 lotes (candidata a poda, ver arriba).
  - **Escapes que la lista recoge:**
    - el coder probó contra una compilación vieja y vio un rojo falso (L-067);
    - cambió de forma temporal una configuración para rodear su guarda (L-070);
    - editó antes de leer el rojo y no pudo citarlo (L-107).
  - **Regla de §5:** en VS-003 el coder probó 4 valores durante ~25 min sin hallar la causa, y el usuario lo dejó como deuda (L-082).
- **(c) Veredicto:** **Entra.** L-035, L-067, L-070, L-107 y L-087 se funden en los puntos 2, 3, 7 y 9.
- **(d) Destino:** `.claude/agents/coder.md`: sección nueva `## 2b. Autorrevisión al cierre del lote`, entre §2 y §3; viñeta nueva en `## 5. Cuándo detenerte`.
- **(f) Líneas:** +33 (2b) y +1 (§5).
- **(e) Texto** (§5, viñeta nueva):

```markdown
- **Un arreglo no funcionó en 2 intentos:** no sigas probando valores; detente con la causa que sospechas, las opciones y su costo, y anota en el reporte cada intento y su resultado.
```

- **(e) Texto** (sección nueva 2b):

```markdown
## 2b. Autorrevisión al cierre del lote
Las pruebas atrapan el código que no funciona; esta lista atrapa **lo que las pruebas no ven** (código de más, valores sueltos, pruebas ablandadas, configuración tocada).

**El ciclo (máximo 2 rondas):**
1. **Ronda 1:** al terminar los pasos y **antes** de la suite de cierre, recorre la lista completa con `git log` y `git diff`. Marca cada punto ✅ o ❌ con su evidencia.
2. Corrige cada ❌ con un commit `refactor(P-X): <qué>` y todo en verde. Si la corrección **cambia el comportamiento**, no es un refactor: detente con `STATUS: BLOCKED` (es una desviación del plan).
3. **Ronda 2:** la lista completa otra vez y **después** la suite de cierre, para que el verde final incluya las correcciones.
4. **No hay ronda 3.** Lo que siga en ❌ se resuelve con la regla de terminado.

**La lista:**
| # | Punto | Evidencia |
|---|---|---|
| 1 | **TDD visible:** cada `P-X` tiene `test → feat (→ refactor)` en orden; los pasos de pantalla usan el `test(acceptance)` del tester | `git log --oneline main..HEAD` |
| 2 | **Rojo leído:** corriste las pruebas del paso **antes de editar** y la razón del rojo es la aserción exacta que falló, no un "fail 1" | Columna "Razón del rojo" |
| 3 | **Verde fresco:** cada corrida fue contra el código actual, no contra un servidor o una compilación vieja que seguía viva | Compilación anterior a la corrida |
| 4 | **Ninguna prueba ablandada:** en los commits `feat` no cambió ningún archivo de prueba, o el cambio lo pide el plan | `git diff --stat <test>..<feat>` |
| 5 | Sin pruebas marcadas "solo esta" o "saltar", ni comentadas | Búsqueda: 0 resultados |
| 6 | **Alcance:** cada archivo cambiado está en el mapa de archivos de su paso; ningún código sin paso | `git diff main...HEAD --stat` contra el plan |
| 7 | **Ninguna configuración tocada fuera del plan**, ni siquiera de forma temporal para rodear tu guarda (si un paso no cabe en tu guarda, se detiene y lo dices) | Diff de los archivos de configuración |
| 8 | **Interfaces exactas:** nombres, parámetros, identificadores de prueba y textos tal como dice el plan | Búsqueda de cada uno en el código |
| 9 | Caracteres especiales como escapes que la herramienta de edición no convierte; sin opciones que amplíen una lista cerrada (p. ej. la bandera `i` de una expresión regular sobre una lista de caracteres) | Búsqueda de escapes y opciones |
| 10 | **Pantalla:** filas 1 a 7 de la tabla del skill **design-system** (sección 9), con **solo tokens** | Fila por fila, o "no aplica" |
| 11 | El refactor tocó solo lo construido en su paso | Diff de cada `refactor(P-X)` |
| 12 | Sin registros de depuración, `TODO`, código comentado ni funciones sin usar | Búsqueda: 0 resultados |
| 13 | **Tamaño:** líneas agregadas en la carpeta del código en el lote contra la `Estimación` del plan | `git diff --shortstat <primer commit del lote>~1..HEAD -- <carpeta del código>` |
| 14 | **Prueba del saboteador:** por cada `P-X`, si borras la línea principal del comportamiento, ¿qué prueba falla? Nómbrala | Una línea por paso |
| 15 | **Prueba del usuario:** cada función nueva se explica en 2 o 3 frases sin jerga, con nombres del glosario | "Explicación para el usuario" |

**Regla de terminado:**
- `STATUS: DONE` → en la ronda 2 todos los puntos están en ✅ y el cierre del lote en verde, o los ❌ que quedan dependen de una **decisión del usuario o del Manager** y están en "Desviaciones del plan".
- `STATUS: BLOCKED — …` → queda un ❌ que es un **error tuyo** y no pudiste corregir sin cambiar el comportamiento; di cuál y por qué.
- Nunca marques ✅ sin evidencia. El Manager verifica la tabla con los mismos comandos antes de subir la rama.
```

### 2.6 — D-041, L-033, L-081 · Autorrevisión del reviewer
- **(b) Evidencia:**
  - **Ronda 1:** 2 ❌ en cada slice (VS-004 a VS-006).
  - **Punto 10:** en VS-001, 2 mutantes "sería bloqueante" iban a abrir una ronda; al reproducirlos con el caso exacto, la app ya se portaba bien: faltaba la prueba, no había defecto (L-033).
  - **Punto 4:** un archivo con reglas quedó fuera de la mutación sin que nadie lo notara (L-081).
- **(c) Veredicto:** **Entra.** L-033 y L-081 se funden en los puntos 10 y 4.
- **(d) Destino:** `.claude/agents/reviewer.md`, sección nueva `## 5b. Autorrevisión del reporte`, entre §5 y §6.
- **(f) Líneas:** +36.
- **(e) Texto:**

```markdown
## 5b. Autorrevisión del reporte
Tu trabajo se mide con dos preguntas: **¿revisé todo?** (lo que te saltas pasa sin que nadie lo vea) y **¿lo que reporto es cierto?** (un falso Bloqueante abre una ronda entera). Antes de terminar, revisa tu reporte **contra esta lista**.

**El ciclo (máximo 2 rondas):**
1. **Ronda 1:** vuelve a leer tu reporte **desde el disco** y recorre la lista completa. Marca cada punto ✅ o ❌ con su evidencia.
2. Corrige: agrega lo que faltó revisar, reclasifica o retira lo que no se sostiene.
3. **Ronda 2:** la lista completa otra vez.
4. **No hay ronda 3.** Lo que siga en ❌ se resuelve con la regla de terminado.

**¿Revisé todo?**
| # | Punto | Evidencia |
|---|---|---|
| 1 | Las 10 revisiones tienen resultado con su comando, o "no aplica" con su razón; una herramienta que falló es hallazgo de revisión incompleta | Tabla de herramientas |
| 2 | El mapa de archivos cubre cada archivo del diff | `git diff --name-only main...HEAD` contra el mapa |
| 3 | Leíste **todas** las pruebas de la slice (coder y tester) | Lista de archivos leídos |
| 4 | Cada archivo **nuevo con lógica** está en la mutación, o reportas que quedó fuera | Archivos de lógica contra la configuración de mutación |
| 5 | Cada mutante sobreviviente está clasificado, con el paso que lo decidió | Columna de clasificación |
| 6 | **Contraste con la autorrevisión del coder:** cada ✅ de su tabla que tu revisión contradice es un hallazgo | Puntos contrastados |
| 7 | Desde la ronda 2: cada hallazgo anterior tiene su estado y ninguno se repite como nuevo | Tabla de rondas anteriores |

**¿Lo que reporto es cierto?**
| # | Punto | Evidencia |
|---|---|---|
| 8 | Cada hallazgo apunta a un `archivo:línea` que existe, y su **origen** está comprobado contra el diff | El diff de esa línea |
| 9 | Cada clasificación cita el **paso del árbol** (review-checklist §8) que la decidió | Número de paso por fila |
| 10 | Cada **Bloqueante** y cada **"Sería bloqueante"** trae el **caso exacto** que lo muestra (entrada y resultado esperado), o la prueba que falta con su valor | El caso por fila |
| 11 | Ningún hallazgo repite un `DT` de `tech-debt.md` (se cita el `DT-XXX`) | Búsqueda en `tech-debt.md` |
| 12 | "Qué pasa" empieza por el tipo de fallo; nada vago ni de gusto personal; máximo 3 pegas de estilo | Revisión |
| 13 | **Prueba del coder:** ¿puede corregir cada Bloqueante solo con su fila, sin preguntar? | Sí o no por fila |
| 14 | **Prueba del usuario:** cada "Por qué importa" lo entiende alguien que no programa | Revisión |

**Regla de terminado:**
- `STATUS: DONE` → en la ronda 2 todos los puntos están en ✅, o los ❌ que quedan dependen de una **decisión del usuario o del Manager** y están dichos en el reporte. Los Bloqueantes del código **no** son ❌ tuyos: son tus hallazgos.
- `STATUS: BLOCKED — …` → queda un ❌ de tu reporte que no pudiste corregir (p. ej. una herramienta que no corre); di cuál y por qué.
- Nunca marques ✅ sin evidencia. El Manager verifica tu tabla y reproduce cada Bloqueante antes de enviarlo al coder.
```

### 2.7 — D-042, L-032, L-142 · Autorrevisión del security
- **(b) Evidencia:**
  - **Ronda 1:** 1, 1 y 2 ❌ (VS-004 a VS-006).
  - **Punto 2:** los avisos de la auditoría pasaron de 8 a 12 sin que nadie lo anotara en el lote (L-032).
  - **Punto 4:** en VS-006 el security vio que un defecto ya aceptado como deuda también lo podía provocar un tercero con un enlace (L-142).
  - **Punto 1:** en una app sin servidor casi todo sale "No aplica", y uno heredado por costumbre deja pasar el riesgo justo cuando aparece.
- **(c) Veredicto:** **Entra.** L-032 y L-142 se funden en los puntos 2 y 4.
- **(d) Destino:** `.claude/agents/security.md`, sección nueva `## 5b. Autorrevisión del reporte`, entre §5 y §6.
- **(f) Líneas:** +36.
- **(e) Texto:**

```markdown
## 5b. Autorrevisión del reporte
Tu trabajo se mide con dos preguntas: **¿revisé todo?** (un "No aplica" puesto por costumbre deja pasar el riesgo justo cuando aparece) y **¿lo que reporto es cierto?** (una falsa Crítica abre una ronda entera). Antes de terminar, revisa tu reporte **contra esta lista**.

**El ciclo (máximo 2 rondas):**
1. **Ronda 1:** vuelve a leer tu reporte **desde el disco** y recorre la lista completa. Marca cada punto ✅ o ❌ con su evidencia.
2. Corrige: agrega lo que faltó revisar, ajusta la severidad o retira lo que no se sostiene.
3. **Ronda 2:** la lista completa otra vez.
4. **No hay ronda 3.** Lo que siga en ❌ se resuelve con la regla de terminado.

**¿Revisé todo?**
| # | Punto | Evidencia |
|---|---|---|
| 1 | Las 10 filas de OWASP tienen estado, y **cada "No aplica" dice por qué y comprueba que la premisa sigue en pie** (p. ej. el diff no agrega llamadas de red, guardado de datos ni servidor) | Búsqueda en el diff por fila |
| 2 | Corriste el detector de secretos (historial y carpeta, enmascarado) y la auditoría de dependencias, y **comparaste la cifra** con la ronda o slice anterior | Comandos, resultados y diferencia |
| 3 | Cada dependencia nueva está en el plan y tiene su decisión registrada | Dependencias contra `decisions.md` |
| 4 | Revisaste **todo** el código que recibe lo que el usuario escribe, pega o abre (también enlaces), no solo lo nuevo; y en cada hallazgo de los breakers ya decidido, si un tercero puede provocarlo | Archivos leídos y hallazgos revisados |
| 5 | Cada archivo de la **cadena de entrega** del diff (guardas, agentes, CI, configuración) fue revisado buscando cómo rodearlo | Archivo por archivo |
| 6 | Desde la ronda 2: cada hallazgo anterior tiene su estado y el detector y la auditoría se corrieron completos | Tabla de rondas anteriores |

**¿Lo que reporto es cierto?**
| # | Punto | Evidencia |
|---|---|---|
| 7 | Cada hallazgo apunta a un `archivo:línea` que existe, con el **origen** comprobado contra el diff | El diff de esa línea |
| 8 | Cada severidad cita el paso de security-checklist §4 que la decidió | Paso por fila |
| 9 | Cada **Crítica o Alta** dice qué la hace explotable y **comprueba que es alcanzable** (la entrada sí llega a ese código) | La condición y la ruta |
| 10 | Si un hallazgo depende de **cómo se comporta una herramienta**, cita su documentación vigente verificada con Context7 | La fuente por fila |
| 11 | Ningún valor secreto en el reporte y ningún ataque paso a paso | Relectura del reporte |
| 12 | Ningún hallazgo repite un `DT` de `tech-debt.md` (se cita el `DT-XXX`) | Búsqueda |
| 13 | **Prueba del coder:** ¿puede corregir cada Crítica o Alta solo con su fila, sin preguntar? | Sí o no por fila |
| 14 | **Prueba del usuario:** cada "Cómo podría aprovecharse" lo entiende alguien que no programa | Revisión |

**Regla de terminado:**
- `STATUS: DONE` → en la ronda 2 todos los puntos están en ✅, o los ❌ que quedan dependen de una **decisión del usuario o del Manager** y están dichos en el reporte. Las Crítica/Alta del código **no** son ❌ tuyos: son tus hallazgos.
- `STATUS: BLOCKED — …` → queda un ❌ de tu reporte que no pudiste corregir (p. ej. una herramienta que no corre); di cuál y por qué.
- Nunca marques ✅ sin evidencia. El Manager verifica tu tabla y confirma cada Crítica o Alta antes de enviarla al coder.
```

### 2.8 — D-043, L-034, L-077 · Autorrevisión de los breakers y tope por intento
- **(b) Evidencia:**
  - **Ronda 1:** breaker-user 2, 1 y 3 ❌; breaker-code 2, 1 y 2 ❌ (VS-004 a VS-006).
  - **Punto 5:** una reproducción escrita solo en prosa no fallaba al correrla (L-034).
  - **Tope:** un barrido de 4 pruebas de 500 s ocupó media hora y el reporte tardó casi una hora (L-077).
  - **Resultado:** en VS-006 los dos breakers encontraron los mismos 4 hallazgos por caminos distintos, y el Manager los reprodujo todos (16 fallas con el nombre y la razón del reporte).
- **(c) Veredicto:** **Entra.** L-034 y L-077 se funden en el punto 5 y en el tope.
- **(d) Destino:** `.claude/agents/breaker-user.md` y `.claude/agents/breaker-code.md`: sección nueva `## 3b. Autorrevisión del reporte`, entre §3 y §4; viñeta nueva al final de `## 3. Cómo demuestras cada hallazgo`.
- **(f) Líneas:** +30 por agente y +1 por agente = +62.
- **(e) Texto** (viñeta nueva en §3 de los dos):

```markdown
- **Tope por intento: ~5 minutos.** Un intento que lo supera se corta y va a "Sospechas sin confirmar" con lo que observaste; reduce el barrido antes de alargarlo.
```

- **(e) Texto** (sección nueva; los puntos 1, 2, 11 y 12 cambian según el agente, como se indica):

```markdown
## 3b. Autorrevisión del reporte
Tus hallazgos se vuelven trabajo: pasan a la ficha de evaluación y su reproducción es la prueba en rojo del coder. Tus errores caros son una reproducción que no muestra lo que dices, una gravedad inflada y un barrido corto. Antes de terminar, revisa tu reporte **contra esta lista**.

**El ciclo (máximo 2 rondas):**
1. **Ronda 1:** vuelve a leer tu reporte **desde el disco**, **corre otra vez** tus reproducciones y recorre la lista completa. Marca cada punto ✅ o ❌ con su evidencia.
2. Corrige: ataca lo que faltó, ajusta lo que no se sostiene o pásalo a "Sospechas".
3. **Ronda 2:** la lista completa otra vez.
4. **No hay ronda 3.** Lo que siga en ❌ se resuelve con la regla de terminado.

| # | Punto | Evidencia |
|---|---|---|
| 1 | <breaker-user> Probaste **cada categoría** de tu sección 2 y del catálogo de bordes que aplique: hallazgo, "resistió" o "no aplica" con razón · <breaker-code> Revisaste **cada categoría** de tu sección 2 y del catálogo de bordes que aplique, en cada archivo de código del diff: hallazgo, "resistió" o "no aplica" con razón | <user> Matriz `categoría → resultado` · <code> Matriz `categoría × archivo → resultado` |
| 2 | <user> Atacaste también **lo que ya existía**: ¿la slice rompió algo de antes? · <code> Revisaste también **lo que llama** al código nuevo: ¿la slice rompió algo de antes? | Qué probaste o revisaste de lo anterior |
| 3 | No repetiste lo que ya probó el tester | Contra su reporte |
| 4 | Cada reproducción **falla por la razón que dice el hallazgo**: leíste la aserción exacta | Razón por hallazgo |
| 5 | **Cada variante que mencionas en prosa la corriste**; las que no, van a "Sospechas" | Lista de variantes |
| 6 | Cada reproducción se corrió **3 veces**; si no falla siempre, lo dices ("falló N de 3") | Resultados |
| 7 | El código de cada reproducción en el reporte está **completo y corre solo**, sin depender de tu carpeta | Revisión |
| 8 | Nada reportado está en "Fuera de alcance", "Bordes que esperan" ni `tech-debt.md`, salvo que sea **más grave** y lo digas | Búsqueda |
| 9 | **Gravedad razonada:** cada hallazgo dice el **impacto** (qué ve o pierde quien usa la app) y la **probabilidad** (qué tan seguido pasaría usando la app normalmente) | Las dos por fila |
| 10 | **Prueba del coder:** ¿la reproducción sirve tal cual como su prueba en rojo? | Sí o no por hallazgo |
| 11 | **Prueba del usuario:** "Qué se rompe" está dicho como lo vería alguien usando la app, no en términos de código | Revisión |
| 12 | <user> Cada reproducción usa solo las rutas e identificadores del plan; nada que delate haber leído el código · <code> Cada "Causa (archivo:línea)" existe y está en el diff o lo llama; nada de estilo (reviewer) ni de seguridad (security) | <user> Revisión · <code> El diff de esa línea |

**Regla de terminado:**
- `STATUS: DONE` → en la ronda 2 todos los puntos están en ✅, o los ❌ que quedan dependen de una **decisión del usuario o del Manager** y están dichos en el reporte. Un fallo de la app **no** es un ❌ tuyo: es tu hallazgo.
- `STATUS: BLOCKED — …` → queda un ❌ de tu reporte que no pudiste corregir; di cuál y por qué.
- Nunca marques ✅ sin evidencia. El Manager verifica tu tabla y reproduce cada hallazgo antes de clasificarlo.
```

> Al copiar: en cada archivo queda **solo** el texto de su agente en las filas 1, 2 y 12 (sin las marcas `<user>` y `<code>`). En el breaker-code, el paso 2 del ciclo dice "revisa lo que faltó" en lugar de "ataca lo que faltó".

### 2.9 — D-044 · Autorrevisión del debugger
- **(b) Evidencia:** **preventiva**: el debugger no se usó en Contapp (ningún `DBG-XXX`). Se diseñó con el error típico de una investigación (quedarse con la primera explicación) y no tiene datos de uso.
- **(c) Veredicto:** **Entra**, marcada como preventiva. Es la excepción a la regla de evidencia de VEGU: el debugger ya está en el molde sin lista, y la lista solo baja el veredicto cuando falta prueba (no agrega trabajo si no se usa). Disparador de revisión: el primer `DBG-XXX` de cualquier proyecto. **Si el usuario prefiere aplicar la regla al pie de la letra, pasa a En espera.**
- **(d) Destino:** `.claude/agents/debugger.md`, sección nueva `## 2b. Autorrevisión del reporte`, entre §2 y §3.
- **(f) Líneas:** +22.
- **(e) Texto:**

```markdown
## 2b. Autorrevisión del reporte
Tu error típico es **enamorarte de la primera explicación**: una causa que "cuadra" y una prueba que falla, pero por otra razón. Un "confirmada" equivocado manda a corregir lo que no es, y el fallo vuelve. Antes de terminar, revisa tu reporte **contra esta lista**.

**Una sola ronda**, con **~10 % del tiempo máximo reservado** para ella (p. ej. 5 de 45 min). Si llegas al tope sin hacerla, hazla igual y **baja el veredicto a "probable"**.

| # | Punto | Evidencia |
|---|---|---|
| 1 | **Veredicto honesto:** "Causa confirmada" solo si hay una prueba en rojo que falla **por esa causa**; si no, "Causa probable" | La prueba y su aserción |
| 2 | La prueba en rojo falla por la causa que dices: leíste la aserción exacta y la corriste **3 veces**, con un resultado coherente con el fallo original ("falló N de M") | Las 3 corridas |
| 3 | **Las otras explicaciones se descartaron con un experimento**, no por opinión; las causas ya conocidas (skill §5) se revisaron primero | Filas de la bitácora |
| 4 | Reprodujiste **en el mismo contexto** que el fallo original (aislado o suite completa, dispositivo, base) | Contexto original contra el tuyo |
| 5 | Cada fila de la bitácora tiene su comando y su resultado tal cual, sin resumir | Revisión |
| 6 | El dueño del arreglo sigue el skill §6, y **no escribiste el arreglo** | Revisión |
| 7 | El código de la prueba en rojo en el reporte está completo y corre solo | Revisión |
| 8 | El tiempo usado está anotado y dentro del máximo | La línea de tiempo |
| 9 | **Prueba del dueño:** ¿quien debe arreglarlo puede hacerlo solo con el veredicto y la prueba en rojo? | Sí o no |
| 10 | **Prueba del usuario:** la causa está en 2 o 3 frases que entiende alguien que no programa | Revisión |

**Regla de terminado:**
- `STATUS: DONE` → todos los puntos en ✅. Si un punto queda en ❌ y no hay tiempo para corregirlo, **el veredicto baja un nivel** ("confirmada" → "probable") y dices por qué; sigue siendo `DONE`. Un "No reproducido" bien documentado también es `DONE`.
- `STATUS: BLOCKED — …` → necesitas algo de otra persona para terminar (un permiso, un dato, un experimento que toca código ajeno).
- Nunca marques ✅ sin evidencia. El Manager verifica tu tabla y corre tu prueba en rojo antes de aceptar una causa confirmada.
```

### 2.10 — D-036 a D-044 · Sección "Autorrevisión" en el formato del reporte y última línea `STATUS`
- **(b) Evidencia:** la misma del lote. Sin la tabla en el reporte, el Manager no tendría qué verificar (etapas 1a, 2a, 4a, 7a).
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** el bloque de formato del reporte (§ "Formato del reporte") de cada agente: una sección `## Autorrevisión` justo antes de la línea `STATUS: DONE` del ejemplo, y la definición de `STATUS: DONE` de abajo.
- **(f) Líneas:** +7 por agente en los 10 = +70; ~1 por agente (línea de `STATUS`).
- **(e) Texto** (plantilla; `<N>`, `<sección>` y la fila 1 cambian por agente según la tabla de abajo):

```markdown
## Autorrevisión
**Rondas:** <1 o 2> · **Ronda 1:** <N> ❌ → <qué corregiste> · **Ronda 2:** <N> ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | <nombre corto del punto 1> | ✅ | <…> |
<… los <N> puntos de la sección <sección>, como quedaron en la última ronda …>
```

| Agente | `<sección>` · `<N>` | Fila 1 | Cambio en el encabezado | Nueva definición de `STATUS: DONE` |
|---|---|---|---|---|
| architect | 3b · 16 | CA en Dado/Cuando/Entonces | — | `STATUS: DONE` — todo definido, la autorrevisión cumple la regla de terminado (sección 3b) y está listo para revisión del usuario. |
| planner | 3b · 16 | Pasos del esbozo | — | `STATUS: DONE` — plan completo, la autorrevisión cumple la regla de terminado (sección 3b) y está listo para revisión del usuario. |
| designer | 2b · 16 (B) o 4 (A, C) | CA con su elemento | `**Trabajo:** <A, B o C> · **Rondas:** …` | `STATUS: DONE` — entregable listo para revisión del usuario, con la autorrevisión del trabajo cumplida (sección 2b). |
| tester | 2b · 15 (A); §3 paso 6 · 5 (B) | TC con su prueba | `**Trabajo A — Rondas:** …` | `STATUS: DONE` — pruebas escritas (A) o ejecutadas y reportadas (B), con la autorrevisión que corresponde cumplida. Un defecto encontrado **no** es BLOCKED: se reporta con DONE y el Manager lo envía al coder. |
| coder | 2b · 15 | TDD visible | `**Ronda 1:** <N> ❌ → <commits refactor que lo corrigieron> · … · **Líneas en la carpeta del código:** <N> (estimación del plan: ~<N>)` | `STATUS: DONE` — pasos indicados construidos, autorrevisión cumplida (sección 2b) y cierre del lote en verde. |
| reviewer | 5b · 14 | Las 10 revisiones | — | `STATUS: DONE` — revisión completa y autorrevisión cumplida (sección 5b) (los bloqueantes se reportan con DONE y el Manager los envía al coder). |
| security | 5b · 14 | Las 10 filas de OWASP | — | `STATUS: DONE` — revisión completa y autorrevisión cumplida (sección 5b) (las Crítica/Alta se reportan con DONE y el Manager las envía al coder). |
| breaker-user · breaker-code | 3b · 12 | Matriz de cobertura | — | La **última línea** es siempre `STATUS: DONE` con la autorrevisión cumplida (sección 3b; encontrar fallos **no** es BLOCKED) o `STATUS: BLOCKED — <qué necesitas y de quién>`. |
| debugger | 2b · 10 | Veredicto honesto | `**Ronda única** · **Tiempo usado:** <N> min` | La **última línea** es siempre `STATUS: DONE` con la autorrevisión hecha (sección 2b; un "no reproducido" bien documentado **es** DONE) o `STATUS: BLOCKED — <qué necesitas y de quién>`. |

### 2.11 — D-036, D-037, D-038, D-039 · Etapas de verificación del Manager (1a, 2a, 4a, 7a)
- **(b) Evidencia:** la del lote. Además, en la 7a de VS-006 lote 4 el Manager corrió él mismo los puntos 7 y 8 del tester (rojo 22/1, verde 23/23).
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** `orchestrator-playbook` §2, tabla "Flujo de una slice": 4 filas nuevas, cada una después de la etapa que verifica (1a tras 1, 2a tras 2, 4a tras 4, 7a tras 7).
- **(f) Líneas:** +4.
- **(e) Texto:**

```markdown
| 1a | **Verificar la autorrevisión del architect:** los 16 puntos de su tabla (sección 3b de su definición), **todos**, contra sus archivos en disco, no contra su reporte. Un punto que no cuadra vuelve al architect (máx. 1 vez; si sigue, va al usuario como pregunta) | Manager | — | Tabla confirmada; lo que no cuadró se le explica al usuario |
| 2a | **Verificar la autorrevisión del designer:** los 16 puntos de su tabla (sección 2b de su definición), **todos**, contra la sección de diseño y la maqueta en disco; y **toma tú las capturas** de la maqueta (con el motor del navegador del dispositivo principal, en los anchos y modos del sistema de diseño), porque el designer no puede. Un punto que no cuadra vuelve al designer (máx. 1 vez; si sigue, va al usuario) | Manager | — | Tabla confirmada y capturas revisadas |
| 4a | **Verificar la autorrevisión del planner:** los 16 puntos de su tabla (sección 3b de su definición), **todos**, contra `plan.md` en disco, no contra su reporte. Un punto que no cuadra vuelve al planner (máx. 1 vez; si sigue, va al usuario como pregunta) | Manager | — | Tabla confirmada; lo que no cuadró se le explica al usuario |
| 7a | **Verificar la autorrevisión del tester** antes del commit en rojo: los 15 puntos de su tabla (sección 2b de su definición), **todos**; los puntos 7 y 8 los compruebas **corriendo tú** las pruebas del lote y leyendo la razón de cada rojo. Un punto que no cuadra vuelve al tester (máx. 1 vez; si sigue, va al usuario) | Manager | carpeta de la slice | Tabla confirmada; commit en rojo |
```

### 2.12 — D-040, D-041, D-042 · Verificación en el cierre del lote y en la etapa 10
- **(b) Evidencia:** la del lote; en VS-001 la reproducción del Manager evitó una ronda por un mutante (L-033).
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** `orchestrator-playbook` §2, viñetas debajo de la tabla: (1) en "**Cierre de un lote:**", después de "Tú lees la sección del lote en su reporte (pasos, commits, cifras)", se agrega el texto (1); (2) viñeta nueva después de "**Mutación (etapa 10):**".
- **(f) Líneas:** ~1 y +1.
- **(e) Texto** (1, se inserta en la viñeta "Cierre de un lote"):

```markdown
, **verificas su tabla de autorrevisión** (sección 2b de su definición) con los mismos comandos de git, sobre todo los puntos 1, 4, 6, 7 y 13,
```

- **(e) Texto** (2, viñeta nueva):

```markdown
- **Autorrevisión del reviewer (etapa 10):** verifica su tabla (sección 5b de su definición) y **reproduce tú cada Bloqueante y cada "Sería bloqueante"** con el caso exacto de su fila antes de enviarlo al coder; lo que no se reproduce no abre ronda. Igual con el **security** (sección 5b de su definición): verifica su tabla y confirma que cada Crítica o Alta es alcanzable antes de enviarla al coder.
```

### 2.13 — D-043, D-044 · Verificación de breakers (9c) y debugger
- **(b) Evidencia:** la de 2.8 y 2.9.
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** `orchestrator-playbook` §10, primera frase (después de "Lee los dos reportes y **reproduce tú** cada hallazgo antes de clasificarlo (lo no reproducido no se corrige)."); y §11 "Debugger a pedido", viñeta nueva al final.
- **(f) Líneas:** ~1 y +1.
- **(e) Texto** (§10, se inserta antes de la frase de 1.5):

```markdown
 Verifica su tabla de autorrevisión (sección 3b de su definición), sobre todo la **matriz de cobertura** (punto 1); el impacto y la probabilidad que trae cada hallazgo (punto 9) son el punto de partida de la ficha, no su resultado: revísalos.
```

- **(e) Texto** (§11):

```markdown
- **Antes de aceptar el veredicto:** verifica su tabla de autorrevisión (sección 2b de su definición), sobre todo los puntos 1 a 3, y **corre tú su prueba en rojo**: una "causa confirmada" que no se reproduce baja a "probable".
```

### 2.14 — D-037, D-045 · Métricas de la slice: líneas estimadas contra reales y ❌ de la autorrevisión
- **(b) Evidencia:** con estas cifras se vio la señal del coder (0 ❌ en 5 de 6 lotes) y se comprobó que R-1 a R-3 funcionaron.
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** `orchestrator-playbook` §9, paso 7 "Métricas de la slice": se reemplaza "una línea por lote con el **tiempo de la suite E2E**." por el texto de abajo (la frase de horas de 1.7 va antes).
- **(f) Líneas:** ~1 (amplía el paso 7).
- **(e) Texto:**

```markdown
 una línea por lote con el **tiempo de la suite E2E** y las **líneas estimadas contra las reales** (`Estimación` del plan · líneas agregadas en la carpeta del código según `git diff --shortstat <primer commit del lote>~1..<último commit del lote> -- <carpeta del código>` · desvío en %). Agrega también una línea de **autorrevisión**: ❌ de la ronda 1 del architect, del designer, del planner, del tester y del coder (por lote) y del reviewer, el security y los breakers (por ronda); y del debugger, si se usó, y cuántos puntos no confirmaste en las etapas 1a, 2a, 4a y 7a.
```

### 2.15 — D-045, D-048, L-084, L-085, L-102 · Retrospectiva de agentes en el cierre de cada slice
- **(b) Evidencia:**
  - **Funcionó:** la retrospectiva de VS-004 produjo 3 cambios (R-1 a R-3) que se verificaron en VS-005 y VS-006: sus errores no volvieron.
  - **L-102:** meter cada cambio como frase de un punto existente evitó tocar "los 16/15 puntos" citados en el manual y en los reportes.
  - **L-085:** la prueba en seco de una lista nueva sobre un entregable ya aprobado encontró 3 huecos antes de usarla.
  - **L-084:** una lección solo leída no se aplicaba; convertida en punto, sí.
- **(c) Veredicto:** **Entra.** L-084, L-085 y L-102 se funden en el texto.
- **(d) Destino:** `orchestrator-playbook` §9, paso 8 nuevo (el paso 9 de 1.4 queda después).
- **(f) Líneas:** +7.
- **(e) Texto:**

```markdown
8. **Retrospectiva de agentes:** los agentes no aprenden solos; mejoran sus listas. Una lección que solo se lee no se aplica: la que nombra a un agente se evalúa como punto de su lista. Debajo de las métricas, sección `## Retrospectiva de agentes` con tres preguntas, cada respuesta con su evidencia:
   1. **¿Qué se escapó y quién debió atraparlo?** Por cada defecto hallado tarde (breaker, reviewer, security, designer C, CI o aceptación del usuario): `defecto · etapa donde apareció · agente que debió verlo · punto que le faltó o que marcó ✅ sin serlo`.
   2. **¿Qué punto no sirvió?** Un punto de autorrevisión sin ❌ y sin escapes en las **últimas 3 slices** es candidato a salir: las listas también se podan, o crecen hasta volverse un trámite.
   3. **¿El cambio anterior funcionó?** Por cada punto agregado o cambiado en retrospectivas pasadas: ¿el error que lo motivó volvió a aparecer? Si volvió, el punto no sirve como está.
   El resultado es una lista corta de cambios a las definiciones (agregar, ajustar o quitar un punto), cada uno con su **ficha de evaluación** (skill `change-triage`). Un cambio entra **ampliando el punto más cercano**; una fila nueva solo si no encaja en ninguno, y entonces se actualizan todas las cuentas ("los N puntos") en `.claude/`. Una lista nueva o muy cambiada se prueba primero **en seco** sobre el último entregable aprobado de ese agente, sin permiso de escritura. Los cambios los aprueba el usuario (riesgo Alto: cadena de entrega); quitar un punto también necesita su autorización. **Los agentes nunca editan su propia definición.** En las primeras slices con autorrevisión, la pregunta 2 se responde "sin historia suficiente".
```

### Lecciones del lote 2 fundidas (sin texto propio)
| ID | Se funde en | ID | Se funde en |
|---|---|---|---|
| L-019 | 2.4 punto 7 | L-068 | 2.4 punto 10 |
| L-033 | 2.6 punto 10 y 2.12 | L-071 | 2.3 punto 8 |
| L-034 | 2.4 punto 11 y 2.8 punto 5 | L-074 | 2.4 punto 10 |
| L-035 | 2.4 punto 7 y 2.5 punto 2 | L-077 | 2.8 tope |
| L-042 | 2.2 punto 13 | L-078 | 2.3 punto 9 y 2.4 punto 10 |
| L-044 | 2.4 punto 10 | L-081 | 2.2 punto 13 y 2.6 punto 4 |
| L-045 | 2.4 punto 9 | L-082 | 2.5 §5 |
| L-047 | 2.3 punto 7 | L-084 | 2.15 |
| L-050 | 2.4 trabajo B punto 4 | L-085 | 2.15 |
| L-057 | 2.2 punto 13 | L-090 | 2.2 punto 13 |
| L-062 | 2.4 punto 7 | L-097 | 2.1 punto 9 |
| L-066 | 2.4 punto 9 | L-098 | 2.4 punto 6 |
| L-102 | 2.15 | D-048 | 2.1, 2.2 y 2.4 |

> Las lecciones del lote 3 que también amplían un punto de estas listas (p. ej. L-134 en el punto 9 del tester) **ya están escritas en los textos de arriba**: así cada lista se copia una sola vez y queda completa. En el lote 3 aparecen con su evidencia y el veredicto "Se funde con 2.x".

---
# LOTE 3 — Lecciones sueltas: pruebas, proceso y Manager

Cada punto con texto propio suma una línea (o amplía una existente) en el molde. Las lecciones que ya quedaron escritas dentro de una lista del lote 2 están al final, en la tabla "Fundidas en el lote 2", con su evidencia.

## 3A. `AGENTS.md`

### 3.1 — L-003 · Todo mensaje en el idioma del usuario
- **(b) Evidencia:** el Manager presentó el resultado del architect y sus preguntas en inglés; el usuario tuvo que pedir "dime lo que debo confirmar en español" (2026-11-26).
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** `AGENTS.md` §1, al final de la línea "**Idioma:** COMPLETAR: …".
- **(f) Líneas:** ~1.
- **(e) Texto:**

```markdown
 Todo mensaje al usuario va en ese idioma, también el que sigue a un reporte de agente escrito en otro.
```

### 3.2 — L-014 · Leer la fila de un supuesto antes de citarlo
- **(b) Evidencia:** el Manager le dijo al usuario que A-001 era el tamaño de la letra; era el largo máximo del texto. Lo corrigió al leer la fila (2026-11-26).
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** `AGENTS.md` §3 "Consulta de la memoria fría", al final de la viñeta de `assumptions.md`.
- **(f) Líneas:** ~1.
- **(e) Texto:**

```markdown
 Antes de citarle un `A-XXX` al usuario, leer su fila: el nombre solo no basta.
```

## 3B. `orchestrator-playbook` (manual del Manager)

### 3.3 — L-016 · Los documentos de una slice abierta se editan solo en su rama
- **(b) Evidencia:** el designer agregó una sección al mismo reporte en `main` y otra en la rama; al traer `main`, git marcó un conflicto que se resolvió a mano. Desde que se lanzó en la carpeta de la rama, no volvió a pasar.
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** §8 "Ramas, carpetas y despliegue", viñeta nueva.
- **(f) Líneas:** +1.
- **(e) Texto:**

```markdown
- **Documentos de la slice abierta:** sus reportes y documentos (`_project/slices/VS-XXX/**` y sus features) se editan solo en la carpeta de la rama (el agente se lanza con `--cwd` en ella) y llegan a `main` con la fusión. Excepción: `_project/tech-debt.md`, que solo se edita en `main`.
```

### 3.4 — L-017, L-056, L-122, L-143 · Una sola lista para lo que solo el dispositivo real confirma
- **(b) Evidencia:**
  - **L-017:** cosas que solo el dispositivo mostraba quedaron repartidas en lotes distintos, y el usuario respondió dos de ellas con una sola foto.
  - **L-056:** el usuario fotografió producción en vez de la preview y presionó otra tecla; hubo que pedir 3 tandas de fotos.
  - **L-122:** lo no documentado se comprobó al cerrar el primer lote de VS-006, en 10 minutos, antes de construir sobre ello (acierto).
  - **L-143:** republicar lo mismo no permitía distinguir la versión vieja de la nueva; se usó un nombre temporal visible.
- **(c) Veredicto:** **Entra**; las cuatro se funden en un solo texto.
- **(d) Destino:** §2, viñetas debajo de la tabla, después de "**Revisión visual por lote:**".
- **(f) Líneas:** +1.
- **(e) Texto:**

```markdown
- **Lo que solo el dispositivo principal confirma** se junta en **una sola lista** por lote y se le pide al usuario en una pasada. Cada punto lleva la dirección exacta, qué tocar o escribir (la tecla exacta) y la respuesta esperada; las respuestas van en una tabla punto por punto, y revisas cada foto (dirección, texto, estado) antes de darla por buena. Lo no documentado de lo que depende el resto de la slice se comprueba al cerrar el **primer** lote, no al final. Una prueba manual de "versión nueva" necesita un cambio que se vea y que se deshaga con un commit: publicar otra vez lo mismo no prueba nada.
```

### 3.5 — L-028, L-070, L-132, L-137 · El paquete se revisa contra la guarda del agente
- **(b) Evidencia:** cuatro veces un paquete pidió algo que la guarda del agente no permitía:
  - el coder debía crear un archivo de configuración fuera de su zona, y lo creó el Manager (L-028);
  - el coder cambió de forma temporal una configuración para rodear su guarda (L-070);
  - el plan pedía al coder una herramienta que no tenía (L-132);
  - un rojo contra la versión publicada necesitaba una variable de entorno que la guarda del tester bloquea (L-137).
  - VEGU ya dice que esos pasos los hace el Manager (§1); **le falta la revisión** que los descubre antes de lanzar al agente.
- **(c) Veredicto:** **Entra.** (L-070 también en 2.5 punto 7; L-132 y L-137 también en 2.2 punto 14.)
- **(d) Destino:** §4 "Paquete de contexto", después del párrafo que empieza "Un mensaje corto y completo".
- **(f) Líneas:** +1.
- **(e) Texto:**

```markdown
Antes de enviarlo, revisa el paquete contra la definición del agente: cada archivo que le encargas está en su zona de escritura y cada comando que le pides está en su guarda. Lo que no cabe lo haces tú antes, o el paquete dice que lo correrás tú, con el comando.
```

### 3.6 — L-129 · El paquete cita el plan, no lo resume
- **(b) Evidencia:** el paquete del tester decía que un control "pasa en el rojo"; el plan decía que todas esas pruebas fallaban. El tester siguió el plan y tuvo que preguntar (VS-006, lote 1).
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** §4, a continuación del texto de 3.5.
- **(f) Líneas:** +1.
- **(e) Texto:**

```markdown
Lo que el paquete dice de un paso se **cita** del plan con su sección ("ver plan P-X, rojo"); no se resume con otras palabras.
```

### 3.7 — L-083 (L-053 ya cubierta) · Título de sección sin tildes
- **(b) Evidencia:** la espera buscaba `Dise.o` y el agente escribió "Diseño": la "ñ" ocupa 2 bytes y el `.` de `grep` no la cubre. Antes, en L-053, una tilde de diferencia dejó otra espera sin fin. VEGU ya usa un prefijo corto con `grep -qF` (§3 paso 5): **L-053 ya está cubierta**. Falta lo de las tildes.
- **(c) Veredicto:** L-083 **Entra** (amplía); L-053 **Ya cubierta**.
- **(d) Destino:** §4, primera frase: el ejemplo "(p. ej. `# Lote 3`; la espera de la sección 3 lo busca)".
- **(f) Líneas:** ~1.
- **(e) Texto** (reemplaza ese paréntesis):

```markdown
(p. ej. `# Lote 3`, sin tildes ni ñ, y "cópialo tal cual"; la espera de la sección 3 lo busca)
```

### 3.8 — L-064 · Dos agentes que editan el mismo archivo no van en paralelo
- **(b) Evidencia:** las respuestas del usuario tocaban la misma feature en secciones del designer y del architect; lanzados uno detrás del otro, no hubo choques (acierto). La otra mitad de la lección (cerrar el pane solo con la etapa aceptada) ya está en VEGU (§3 paso 7).
- **(c) Veredicto:** **Entra** (amplía una línea existente).
- **(d) Destino:** §2, viñeta "**Máximo 2 agentes a la vez**": en "revisa que no compartan puerto, servidor ni base de datos de pruebas".
- **(f) Líneas:** ~1.
- **(e) Texto** (reemplaza esa frase):

```markdown
revisa que no compartan puerto, servidor, base de datos de pruebas ni archivos que escriban
```

### 3.9 — L-067, L-128 · Procesos colgados y servidores viejos después de cada agente
- **(b) Evidencia:**
  - **L-067:** un servidor de vista previa que quedó vivo hizo que el coder probara contra la compilación vieja y viera un rojo falso.
  - **L-128:** una corrida E2E del coder quedó colgada más de 20 min con su servidor; con ella encima, una prueba de tiempo falló 2 de 4 y pasaba al correr sola.
- **(c) Veredicto:** **Entra.** (L-067 también en 2.5 punto 3.) El **tope de tiempo** que propone L-128 va al lote 4 (4.7).
- **(d) Destino:** §3 "Lanzar un agente", al final del paso 6.
- **(f) Líneas:** ~1.
- **(e) Texto:**

```markdown
 Tras el reporte de un agente que corre pruebas de punta a punta, busca y detén sus procesos que sigan vivos (servidores, navegadores, corridas) antes de lanzar otro. Un tiempo "cerca del límite" medido con otra corrida viva se vuelve a medir sola antes de tratarlo como fallo.
```

### 3.10 — L-119 · La salida completa de una corrida que se verifica
- **(b) Evidencia:** al verificar a un breaker, la primera corrida dio 2 fallas y el filtro no dejó ver cuáles; las 104 siguientes pasaron y quedó un intermitente sin explicar.
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** §7 "Tu verificación independiente", frase nueva debajo de "No confíes en los reportes…".
- **(f) Líneas:** +1.
- **(e) Texto:**

```markdown
Cada corrida que verificas se guarda **entera** en un archivo de la carpeta temporal antes de filtrarla o resumirla.
```

### 3.11 — L-095 · Capturas que no deben cambiar: se comparan por hash
- **(b) Evidencia:** el designer comparó a ojo una muestra de las capturas del lote anterior y pidió algo automático; el Manager comparó 56 imágenes por `md5sum` en segundos: idénticas.
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** §2, viñeta "**Revisión visual por lote:**", frase nueva al final.
- **(f) Líneas:** ~1.
- **(e) Texto:**

```markdown
 Las capturas de estados que el lote no toca se comparan por hash con las del lote anterior (p. ej. `md5sum`); al designer le llegan solo las que cambiaron.
```

### 3.12 — L-099 · El trabajo B del tester se salta si no tiene tarea
- **(b) Evidencia:** al empezar la revisión de cierre de VS-004, las tareas del trabajo B ya estaban hechas o no aplicaban; se pasó directo a los breakers y se ahorró una sesión de agente sin trabajo.
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** §2, viñeta nueva debajo de la tabla, después de "**Tester por lote, antes del coder:**".
- **(f) Líneas:** +1.
- **(e) Texto:**

```markdown
- **Trabajo B sin tarea:** si las capturas se hicieron por lote, no hay ronda y la CI está en verde, el trabajo B se salta (díselo al usuario): un agente sin tarea gasta una sesión.
```

### 3.13 — L-118, L-144 · Orden de la limpieza al cerrar una slice
- **(b) Evidencia:**
  - **L-118:** `git worktree remove` falló con "Permission denied" porque el pane seguía abierto en la carpeta.
  - **L-144:** la comprobación contra producción falló en la carpeta principal, que no tiene las dependencias instaladas; se corrió desde la carpeta de la slice antes de borrarla.
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** §8, viñeta "**Limpieza:**", al comienzo.
- **(f) Líneas:** ~1.
- **(e) Texto** (se antepone a la viñeta):

```markdown
**Limpieza**, en este orden: la comprobación publicada contra producción se corre **desde la carpeta de la slice** (que tiene las dependencias); después cierra los panes que viven en esa carpeta; recién entonces
```

### 3.14 — L-032 · Una dependencia nueva se decide antes de instalarse
- **(b) Evidencia:** 4 herramientas se instalaron antes de que su decisión estuviera registrada, y los avisos de la auditoría pasaron de 8 a 12 sin que nadie lo anotara.
- **(c) Veredicto:** **Entra.** (La comparación de la auditoría también está en 2.7, punto 2.)
- **(d) Destino:** §5 "Aprobaciones del usuario", viñeta nueva.
- **(f) Líneas:** +1.
- **(e) Texto:**

```markdown
- **Dependencia nueva:** se registra como decisión **al aprobarla**, antes de instalarla, y corres tú la auditoría de dependencias antes y después (el coder no puede); la diferencia queda en el reporte del lote.
```

## 3C. Definiciones de agentes y skills

### 3.15 — L-049, L-055 · Lo publicado no es lo que se revisa
- **(b) Evidencia:**
  - **L-055:** la herramienta de compilación reescribió una regla de estilo para un navegador mínimo que nadie había decidido, y un navegador anterior la saltaba (BRK-C-1 de VS-002).
  - **L-049:** con una cabecera de seguridad simulada, todo el estilo pedido pasaba y la imagen tenía 0 píxeles pintados.
- **(c) Veredicto:** **Entra**; las dos en un texto.
- **(d) Destino:** `.claude/agents/planner.md` §2 "Verificar la documentación vigente", viñeta nueva.
- **(f) Líneas:** +1.
- **(e) Texto:**

```markdown
- **Lo publicado no es lo que se revisa:** la herramienta de compilación reescribe el código según su objetivo de navegadores o dispositivos. La versión mínima que se soporta se decide y se registra como decisión en la walking skeleton, y lo que debe verse en la versión publicada se comprueba en el resultado (lo pintado), no en el estilo pedido.
```

### 3.16 — L-121 · Capacidad que la documentación no garantiza: prueba de humo primero
- **(b) Evidencia:** la documentación de la herramienta de pruebas decía que su soporte de una capacidad era "solo" para otro motor, y que su intercepción de red no veía al ayudante. Una prueba de humo con control, antes de planear, mostró qué sí funcionaba y evitó un plan sobre algo que no corría.
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** `.claude/agents/planner.md` §2, viñeta nueva.
- **(f) Líneas:** +1.
- **(e) Texto:**

```markdown
- **Capacidad no garantizada** por la documentación de la herramienta de pruebas en el motor del dispositivo principal: antes de planear sobre ella, pide al Manager una prueba de humo con su control, y lo que solo el dispositivo confirma va al cierre del primer lote.
```

### 3.17 — L-022 · Los minutos de la CI son de la cuenta
- **(b) Evidencia:** al empezar el paso de CI de la walking skeleton, otro proyecto de la misma cuenta ya había usado 1.986 de 2.000 minutos gratis del mes: la CI no habría alcanzado. Se resolvió con una decisión (repositorio público).
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** `.claude/agents/planner.md` §2, viñeta nueva.
- **(f) Líneas:** +1.
- **(e) Texto:**

```markdown
- **Antes de planear la CI:** revisa con el Manager los minutos gratis que le quedan a la cuenta (se comparten entre repositorios privados; p. ej. `gh api users/<usuario>/settings/billing/usage`) y la visibilidad del repositorio.
```

### 3.18 — L-079, L-080 · Pruebas que fijan un defecto dejado como deuda
- **(b) Evidencia:**
  - **L-079:** al pasar un defecto de corte de línea a deuda, se marcaron como pendientes solo las 19 pruebas rojas en la máquina local; en la CI, con otra letra, fallaron 5 más que localmente eran "control verde".
  - **L-080:** el reviewer marcó una prueba cuyo título presentaba como regla un defecto aceptado.
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** `.claude/agents/tester.md` §3 "Trabajo B", viñeta nueva debajo del paso 5 (clasificación).
- **(f) Líneas:** +1.
- **(e) Texto:**

```markdown
   - **Defecto aceptado como deuda:** el título de la prueba que fija el comportamiento actual lo dice ("comportamiento vigente, deuda DT-XXX"), y si se marcan pruebas como pendientes, se marca **todo el grupo** cuyo resultado depende de la misma causa, no solo las que fallan en tu máquina.
```

### 3.19 — L-116, L-139 · El breaker-code sondea con el archivo real y un entorno falso
- **(b) Evidencia:**
  - **L-116:** con solo pruebas unitarias permitidas, el breaker-code armó un entorno de pantalla falso de ~100 líneas y ejercitó con 12 sondas la máquina de estados real.
  - **L-139:** con el mismo método, reprodujo en milisegundos carreras del ayudante en segundo plano (VS-006).
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** `.claude/agents/breaker-code.md` §3 "Cómo demuestras cada hallazgo", viñeta nueva.
- **(f) Líneas:** +1.
- **(e) Texto:**

```markdown
- **Lo que la prueba de punta a punta no alcanza** (una máquina de estados de la pantalla, un ayudante en segundo plano) se sondea cargando el **archivo real** en una prueba unitaria con un entorno falso mínimo (p. ej. globales reemplazados y el módulo importado de nuevo en cada caso). Prueba la lógica y el orden, no el comportamiento real del navegador: eso sigue en la prueba de punta a punta y en el dispositivo.
```

### 3.20 — L-131 · Un texto corto puede estar ya en la app
- **(b) Evidencia:** el plan de VS-006 pedía que dos textos cortos no aparecieran en lo guardado ni en las peticiones; la hoja de estilo construida y la cabecera del navegador ya los contenían. Las dos pruebas habrían sido rojas para siempre. Se cambiaron a igualdad exacta y a lista cerrada.
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** `.claude/skills/edge-cases/SKILL.md` §1 "Cómo usar este catálogo", regla 5 nueva.
- **(f) Líneas:** +1.
- **(e) Texto:**

```markdown
5. **"Esto no aparece":** antes de exigir que un texto corto **no** aparezca (en archivos, peticiones o salidas), comprueba que la app o el navegador no lo contienen ya; si lo contienen, usa igualdad exacta o una lista cerrada de lo permitido.
```

### 3.21 — L-135 · Cota inferior en las pruebas de tiempo
- **(b) Evidencia:** una prueba pedía "abre en 3 s o menos" con una red que no responde; el tester agregó "no antes de 2,4 s". El daño "espera 0" (118 ms) solo lo atrapó esa cota.
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** `.claude/skills/edge-cases/SKILL.md` §4 "Fechas y tiempo", viñeta nueva.
- **(f) Líneas:** +1.
- **(e) Texto:**

```markdown
- **Tiempo límite:** una prueba de "en N s o menos" lleva también la cota inferior que fija el plan (la espera mínima); la superior sola deja pasar un tiempo límite de cero.
```

### 3.22 — L-020, L-060 · Un tamaño que se ajusta al contenido
- **(b) Evidencia:**
  - **L-020:** con una sola captura no se distinguía si el campo había llegado a su tope; midiendo en el límite y pasado el límite, el hallazgo se cerró.
  - **L-060:** el breaker comprobó que el alto vuelve al del campo vacío por cada camino; resistió, pero ninguna prueba lo pedía.
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** `.claude/skills/edge-cases/SKILL.md` §7 "Uso de la app", viñeta nueva después de "**Pantallas:**".
- **(f) Líneas:** +1.
- **(e) Texto:**

```markdown
- **Tamaño que se ajusta al contenido:** en su tope, medir en el límite y pasado el límite y comprobar que hay contenido escondido; y que el tamaño **vuelve** al del estado vacío por cada camino que cambia el contenido (borrar, reemplazar, deshacer, recargar, volver atrás).
```

### 3.23 — L-025, L-072, L-110 · Volver atrás, deshacer y "quedó vacío" por dentro
- **(b) Evidencia:**
  - **L-025:** las pruebas de escribir, pegar y recargar pasaban, pero volver atrás restauraba el texto con los resultados en cero, y rehacer tras un rechazo metía lo rechazado (BRK-U-1 y BRK-U-2 de VS-001).
  - **L-072:** 8 pruebas copiadas de deshacer seguían en verde con la pantalla sin repintar, porque en ellas el deshacer no cambiaba nada.
  - **L-110:** un daño que vaciaba la pantalla sin vaciar el estado interno solo lo atrapó un rechazo justo después.
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** `.claude/skills/edge-cases/SKILL.md` §7, viñeta nueva.
- **(f) Líneas:** +1.
- **(e) Texto:**

```markdown
- **Volver atrás, deshacer y rehacer** en una pantalla que reescribe un campo: comparar con un campo sin la app; cada prueba de deshacer tiene un caso en que el contenido sí cambia; y un "todo quedó vacío" se comprueba también por dentro, con una acción posterior que use el estado guardado (p. ej. un rechazo o un deshacer justo después).
```

### 3.24 — L-138 · Algo guardado con versiones
- **(b) Evidencia:** los 4 hallazgos de VS-006 aparecieron solo con dos aperturas que se cruzan y con un archivo que falla o tarda; las pruebas con "toda la red cortada" pasaban todas.
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** `.claude/skills/edge-cases/SKILL.md` §7, viñeta "**Sin conexión:**", frase nueva al final.
- **(f) Líneas:** ~1.
- **(e) Texto:**

```markdown
 Si la app guarda una copia con versiones (para usar sin conexión, caché): dos aperturas que se cruzan, con demoras distintas, y una red a medias (un archivo que falla o tarda), no solo toda la red cortada.
```

## 3D. Ya cubiertas y descartadas

### 3.25 — L-053 · La espera busca un prefijo corto
- **(c) Veredicto:** **Ya cubierta** en VEGU (`orchestrator-playbook` §3 paso 5, `grep -qF` con `# Lote 3`). Ver 3.7.

### 3.26 — L-058 · Exportar solo lo que otro archivo usa
- **(b) Evidencia:** el tester dejó exportaciones sin uso en un archivo de ayudas; **el reviewer lo atrapó** (revisión 3, código sin uso) y quedó como deuda.
- **(c) Veredicto:** **Ya cubierta**: la revisión de código sin uso del reviewer lo atrapa, y el archivo de ayudas nombrado en el plan está en 2.2 punto 13. Una regla más sería duplicada.

### 3.27 — L-065 · El kerning se pierde al partir un texto en letras
- **(c) Veredicto:** **Se descarta:** es un detalle de estilo de una técnica de pantalla de Contapp (capa de texto partida en letras), no de método. Lo genérico (calibrar una tolerancia con un daño) entró en 2.4 punto 9.

### 3.28 — L-115 · El toque con el dedo alcanza más allá del botón en un motor de pruebas
- **(c) Veredicto:** **Se descarta:** describe el comportamiento de una herramienta concreta y no atrapó ningún error (el hallazgo S-1 se descartó).

### 3.29 — L-117 · Mantener el foco del campo también mantiene viva una composición
- **(c) Veredicto:** **Se descarta:** técnica de un solo plan; quedó como borde que espera de Contapp, sin incidente.

### 3.30 — L-043 · Verificar maquetas con el motor del dispositivo
- **(b) Evidencia:** el designer no podía abrir sus maquetas; el Manager las capturó con el motor del navegador del dispositivo (2026-11-27) y confirmó que las imágenes con máscara se veían.
- **(c) Veredicto:** **Se funde** con 2.11 (etapa 2a: "con el motor del navegador del dispositivo principal") y con 1.2 (capturas de los informes).

## Fundidas en el lote 2 (su texto ya está en la lista del agente)
| ID | Evidencia | Se funde con |
|---|---|---|
| L-021 | El rojo de una prueba publicada se planeó contra la versión del lote 1, sin pantalla: habría fallado por otra razón | 2.2 punto 3 |
| L-032 | Ver 3.14 | 2.7 punto 2 (y 3.14) |
| L-051 | Varias comprobaciones suaves de estilo sumaron sus esperas y agotaron el tiempo de la prueba | 2.4 punto 9 ("cada regla de estilo su lectura") |
| L-052 | Una frase fija ocupaba 2 o 3 líneas según la letra de la máquina | 2.4 punto 10 |
| L-063 | La tolerancia de una capa encima de un campo se calibró inyectando un corrimiento que debía fallar | 2.4 puntos 9 y 10 |
| L-067 | Ver 3.9 | 2.5 punto 3 (y 3.9) |
| L-069 | El cursor no sale en las capturas; lo confirmó una foto del dispositivo | 2.3 punto 10 |
| L-070 | Ver 3.5 | 2.5 punto 7 (y 3.5) |
| L-075 | Una prueba de un estado intermedio daba por bueno un defecto (exigía "lo de antes") | 2.4 punto 3 |
| L-076 | 19 de 305 pruebas fallaban por tiempo con 8 procesos y pasaban con 1 | 2.4 trabajo B punto 5 |
| L-086 | La referencia inyectada sirvió también para lógica: 139 de 139 en verde, y con daños en rojo | 2.4 punto 9 |
| L-087 | La herramienta de edición convirtió `\uXXXX` en el carácter real; `\u{…}` se conservó | 2.4 punto 4 y 2.5 punto 9 |
| L-091 | Faltaba "deshacer" en una regla con tres verbos; lo encontró el punto de variantes | 2.4 punto 11 |
| L-104 | 273 de 454 pruebas en rojo a propósito: un reporter propio contó y agrupó las razones | 2.4 punto 7 |
| L-107 | El coder editó antes de leer el rojo y marcó ❌ en su punto 2 | 2.5 punto 2 |
| L-108 | Una prueba del lote 1 afirmaba algo que el paso 2 cambiaba; el tester la reescribió | 2.4 punto 14 |
| L-109 | En un paso sin código, los daños pasaron por los eventos de la app o envolvieron el temporizador | 2.4 punto 9 |
| L-112 | Un rojo planeado sobre un historial que ya no estaba vivo pasaba en verde | 2.2 punto 3 |
| L-113 | Una prueba de disposición pasaba con una sola de tres reglas de estilo | 2.4 punto 9 |
| L-120 | 17 llamadas en 6 archivos exigían "nada guardado" antes de una slice que guarda una copia | 2.1 punto 12 |
| L-126 | Un dibujo de tres barras pasaba con puntos de muestra solo en trazos rectos | 2.4 punto 9 |
| L-132 | Ver 3.5 | 2.2 punto 14 (y 3.5) |
| L-133 | Una captura heredó el foco de una preparación compartida y mostró un doble borde que no era de la app | 2.4 punto 12 |
| L-134 | Un daño pasó en verde porque no actuaba (el ayudante aún no controlaba la página) | 2.4 punto 9 |
| L-136 | **Repetición** de L-134 en el lote siguiente: se ataja en el origen | 2.4 punto 9 |
| L-137 | Ver 3.5 | 2.2 punto 14 (y 3.5) |
| L-140 | ≈ 90 líneas copiadas porque el plan decía "como en X" sin nombrar el archivo de ayudas | 2.2 punto 13 |
| L-141 | Una condición defensiva alcanzable quedó sin prueba | 2.2 punto 13 |
| L-142 | Un defecto aceptado como deuda también lo podía provocar un tercero con un enlace | 2.7 punto 4 |

---
# LOTE 4 — Guardas de los agentes

**Riesgo Alto** (cadena de entrega): cada punto lleva su ficha `change-triage` en la sesión de VEGU y la aprobación del usuario. Antes del commit, `node --test .claude/hooks/guards.test.mjs` en verde.

### 4.1 — L-008, L-011, L-046 · Mensajes de commit de los agentes y línea de atribución
- **(b) Evidencia:**
  - **L-011:** un commit del coder se bloqueó por un `;` dentro del mensaje.
  - **L-008 y L-046:** el coder no pudo escribir la línea `Co-Authored-By: … <correo>`, porque su guarda bloquea `<`, `>` y los saltos de línea. Sus commits de VS-002 a VS-006 quedaron sin ella; los del Manager, que no tiene guarda, sí la llevan.
- **(c) Veredicto:** **Entra**, con una **decisión técnica que toma el usuario en VEGU**:
  - **Recomendación (PI-2):** los commits de los agentes van sin atribución, y la atribución la llevan el commit de fusión y el cuerpo del PR, que hace el Manager. No cambia ninguna guarda.
  - **Contra:** los commits del TDD quedan sin la línea.
  - **Alternativa descartada:** permitir `git commit -F <archivo>`. Exige una zona de escritura nueva y abre una vía para mensajes arbitrarios.
- **(d) Destino:** `.claude/agents/coder.md` §4 "Terminal", línea "Mensajes de commit en **una línea** con `git commit -m "<mensaje>"`." (amplía); `orchestrator-playbook` §8, viñeta "**Pull request**" (frase nueva al final).
- **(f) Líneas:** ~1 y ~1.
- **(e) Texto** (`coder.md`, se agrega al final de esa línea):

```markdown
 Sin `;`, `&`, `|`, `<` ni `>` dentro del mensaje (tu guarda los bloquea aunque estén entre comillas) y sin línea de atribución: la lleva el commit de fusión que hace el Manager.
```

- **(e) Texto** (`orchestrator-playbook` §8, "Pull request"):

```markdown
 La atribución que pida la sesión va en el cuerpo del PR y en el commit de fusión: los commits de los agentes no pueden llevarla (su guarda bloquea `<`, `>` y los saltos de línea).
```

### 4.2 — L-012 · El tester puede correr la revisión estática de sus pruebas
- **(b) Evidencia:** la guarda del tester no tenía el comando de tipos y lint, y el Manager tuvo que correrlo antes de cada commit en rojo. Al agregarlo (MANT-001), el security encontró en dos rondas opciones que escriben archivos o cargan código (`-o`, `-c`, `--prefix`, `--cache`, `-f json`), y se prohibieron una por una.
- **(c) Veredicto:** **Entra**, como instrucción del `COMPLETAR AL DECIDIR` (el comando lo pone cada proyecto).
- **(d) Destino:** `.claude/agents/tester.md`, comentario `COMPLETAR AL DECIDIR` del frontmatter (líneas 9 a 13): se reemplaza "y <comandos-de-pruebas> por los prefijos de los comandos de pruebas." por el texto de abajo.
- **(f) Líneas:** +2 (el comentario crece).
- **(e) Texto:**

```markdown
# y <comandos-de-pruebas> por los prefijos de los comandos de pruebas y el de la revisión estática (tipos y lint), con
# prohibidas las opciones que escriben archivos, cargan configuración o código, o cambian de proyecto (p. ej. "!--fix" "!-o"
# "!--output-file" "!-c" "!--config" "!--cache" "!-f" "!--format" "!--prefix"), y una prueba en guards.test.mjs (punto 4.5).
```

### 4.3 — L-036 · Un comando permitido se permite exacto
- **(b) Evidencia:** al dar al tester la revisión estática se prohibió `--fix`. El security encontró después, en dos rondas, más opciones que escriben o ejecutan código (`-o`, `-c`, `--prefix`, `--script-shell`, `--node-options`), además de abreviaturas que el gestor de paquetes acepta (`--prefi`).
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** `.claude/skills/security-checklist/SKILL.md` §3 "Dónde mirar, riesgo por riesgo": bloque nuevo `**Cadena de entrega (guardas y definiciones de agentes)**` al final de §3, con este punto y los de 4.4.
- **(f) Líneas:** +2 (título del bloque y viñeta).
- **(e) Texto:**

```markdown
**Cadena de entrega (guardas y definiciones de agentes)**
- **Un comando nuevo en la lista de un agente:** ¿alguna opción del comando o de lo que llama (también después de `--`) escribe archivos, carga configuración o ejecuta código? Cada una se prohíbe (`!opción`); si el agente no necesita variantes, se permite el texto exacto. Algunas herramientas aceptan **abreviaturas** de opciones (p. ej. `--prefi` por `--prefix`): pruébalas también.
```

### 4.4 — L-037, L-039 · Las guardas son barandas, no una jaula
- **(b) Evidencia:**
  - **L-037:** el security mostró que el tester, que ejecuta código propio con sus herramientas de pruebas, puede rodear sus tres guardas si lo intenta a propósito.
  - **L-039:** la documentación vigente de la herramienta de lint dice que busca su configuración desde la carpeta de cada archivo; una configuración escrita por un agente en su zona se cargaría y ejecutaría, también en la CI.
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** el bloque nuevo de 4.3.
- **(f) Líneas:** +2.
- **(e) Texto:**

```markdown
- **Las guardas detienen errores, no a un agente que desobedece:** el agente que ejecuta código que él mismo escribe (pruebas) puede rodearlas. Se dice como riesgo aceptado, y en cada diff de pruebas se buscan importaciones que lean o escriban archivos o lancen procesos (p. ej. `node:fs`, `node:child_process`).
- **Configuración que se busca por carpeta:** si una herramienta del proyecto carga su configuración desde la carpeta de cada archivo (p. ej. un linter), una configuración escrita en la zona de un agente se ejecutaría. La configuración se fija en el script (p. ej. `-c <archivo>`) y se comprueba que no haya otra fuera de la raíz.
```

### 4.5 — L-038 · La prueba de una guarda lee la definición real del agente
- **(b) Evidencia:** la prueba de la guarda del tester se escribió con los argumentos **leídos de su definición** (`agentGuardArgs`), no con una copia. Su primer rojo destapó un error de lectura de comillas, y desde entonces cualquier cambio en la definición se nota en la prueba. También comprueba que los comandos de trabajo del agente siguen pasando, sobre todo los que se parecen a lo prohibido (`--output=` frente a `-o`).
- **(c) Veredicto:** **Entra.**
- **(d) Destino:** `.claude/hooks/guards.test.mjs`: (1) `import { readFileSync } from "node:fs";` junto a los demás imports; (2) la función de abajo, después de `const bash = …`; (3) una frase en el comentario de cabecera.
- **(f) Líneas:** +1 (import) +9 (función) +2 (comentario) = +12.
- **(e) Texto** (comentario de cabecera, se agrega al final):

```javascript
// When a project fills an agent's guard (COMPLETAR AL DECIDIR), add a test that reads its REAL arguments with
// agentGuardArgs and checks both what is blocked and the agent's everyday commands that must still pass.
```

- **(e) Texto** (función):

```javascript
// Reads the REAL arguments that an agent's definition passes to a guard hook, not a hand-written
// copy: if the agent's .md changes, these tests notice.
function agentGuardArgs(agent, hook) {
  const definition = readFileSync(path.join(PROJECT, ".claude", "agents", `${agent}.md`), "utf8");
  const line = definition.split(/\r?\n/).find((l) => l.includes(hook));
  assert.ok(line, `${agent}.md no usa ${hook}`);
  // Every quoted text on the line; the first one is the hook's own path, so it is dropped.
  return [...line.matchAll(/"([^"]*)"/g)].map((m) => m[1]).slice(1);
}
```

> En el molde la función queda sin usar hasta que un proyecto llena las guardas, porque las definiciones de VEGU traen marcadores (`<comandos-de-pruebas>`). No se agrega en VEGU una prueba que la use: fallaría hasta llenar el stack.

### 4.6 — L-105, L-114, L-127 · Lo que la guarda del tester bloquea aunque esté entre comillas
- **(b) Evidencia:**
  - **L-105:** la guarda rechazó `--grep "a|b"` por el `|` entre comillas, y el tester tuvo que correr un grupo por vez.
  - **L-114 y L-127:** sin variables de entorno ni scratchpad, el tester eligió la referencia o el daño de cada corrida leyendo un valor de la línea de comandos (`--timeout=30001`, `30002`…), sin editar el archivo entre corridas. Lo hizo en dos slices, y el Manager buscó los restos al final.
- **(c) Veredicto:** **Entra** como aviso y técnica permitida. Cambiar la guarda para que entienda comillas se descarta (PI-2): el código de la guarda se vuelve más difícil de revisar a cambio de una comodidad.
- **(d) Destino:** `.claude/agents/tester.md` §4 "Terminal", viñeta "**Un comando simple a la vez**" (frase nueva al final).
- **(f) Líneas:** ~1.
- **(e) Texto:**

```markdown
 La guarda los ve **aunque estén entre comillas** (p. ej. un filtro `"a|b"`): corre un grupo por vez. Para elegir la variante de una prueba temporal sin editar entre corridas, lee un valor de la línea de comandos que la prueba pueda leer (p. ej. `--timeout=<n>`), y búscalo y retíralo antes de entregar.
```

### 4.7 — L-128 (tope) · Tope de tiempo global en las corridas de punta a punta de los agentes
- **(b) Evidencia:** una sola vez: una corrida del coder quedó colgada más de 20 min y él no pudo detenerla (VS-006, lote 1). El Manager la detuvo y lo que se hace después de cada reporte quedó en 3.9.
- **(c) Veredicto:** **En espera.** Un caso aislado no justifica cambiar las guardas (riesgo Alto), y 3.9 ya cubre el daño. Disparador: una segunda corrida colgada de un agente, en cualquier proyecto. Entonces se agrega a los comandos de punta a punta de las guardas una opción obligatoria de tope (`COMPLETAR AL DECIDIR:`, p. ej. `--global-timeout`).
- **(d) Destino:** ninguno por ahora.
- **(f) Líneas:** 0.

---

# APARTE — Sandbox y guardas del Manager (T-010, T-011, D-052)

- **(a) Origen:** T-010 (evaluar el sandbox como capa de aislamiento para los agentes), T-011 (guardas mínimas con reglas `deny`/`ask` de `settings.json`, para todos y solo para el Manager) y D-052 (se estudian y construyen solo en VEGU).
- **(b) Evidencia:** **ninguna de un daño o un error evitado.** En Contapp ningún agente ni el Manager hizo un `push --force`, un `branch -D`, un `reset --hard` ni escribió fuera de su zona. El riesgo era bajo: sin datos, servidor ni secretos. Las guardas de los agentes, las carpetas por slice y la CI cubrieron lo probable.
- **(c) Veredicto:** **En espera, sin evidencia.** No entra en ningún lote.
  - **Disparador:** el primer proyecto con datos de personas, servidor, secretos, agentes que trabajan sin supervisión o código de terceros. Entonces se abre una tarea en VEGU con lo que ya se sabe (abajo).
- **(d) Destino:** ninguno por ahora. Se recomienda registrarlo en `_vegu/progress.md` → "Notas" con el disparador.
- **(f) Líneas:** 0 en el molde (≈ 4 en `_vegu/progress.md`, que no se copia a los proyectos).
- **Lo que ya se sabe** (de la consulta del 2026-12-02; **verificar otra vez la documentación vigente** al abrir la tarea):
  - El sandbox de Claude Code **no funciona en Windows nativo**; solo en macOS, Linux y WSL2 (fuente: code.claude.com/docs/en/sandboxing).
  - El Manager **no tiene guardas**: los hooks solo están en el frontmatter de cada agente, y la sesión corre en `bypassPermissions`.
  - Las reglas `deny` valen en **todo** modo, incluso `bypassPermissions` y `auto`, y cubren los subcomandos de un comando compuesto. Las `allow` no hacen nada en `bypassPermissions` (fuentes: code.claude.com/docs/en/permission-modes y /permissions).
  - **Esbozo de alcance** (lo que se llamó MANT-003):
    1. `settings.json` del proyecto, para todos: `deny` de `git push --force`, `git branch -D` y `git reset --hard`.
    2. `settings.local.json` de la carpeta principal, solo del Manager (no viaja a las carpetas de las slices): `deny` de escribir en la carpeta del código y en la de pruebas, y `ask` antes de fusionar un PR.
    3. Una prueba de que bloquea lo debido y deja pasar lo legítimo.
  - **Sin verificar:** que los agentes lanzados en un pane lean el `settings.json` de su carpeta, y si Herdr y el motor de pruebas del dispositivo funcionan dentro de WSL2 con el sandbox.
  - **Advertencia:** las reglas `deny` no son un bloqueo total (eso es el sandbox). Evaluar el modo `auto` (clasificador) como opción posterior.

---

# Índice: cada ID y su punto

| ID | Punto | Veredicto | ID | Punto | Veredicto | ID | Punto | Veredicto |
|---|---|---|---|---|---|---|---|---|
| L-003 | 3.1 | Entra | L-055 | 3.15 | Entra | L-109 | 2.4 | Se funde |
| L-008 | 4.1 | Entra | L-056 | 3.4 | Entra | L-110 | 3.23 | Entra |
| L-011 | 4.1 | Entra | L-057 | 2.2 | Se funde | L-112 | 2.2 | Se funde |
| L-012 | 4.2 | Entra | L-058 | 3.26 | Ya cubierta | L-113 | 2.4 | Se funde |
| L-014 | 3.2 | Entra | L-060 | 3.22 | Entra | L-114 | 4.6 | Entra |
| L-016 | 3.3 | Entra | L-062 | 2.4 | Se funde | L-115 | 3.28 | Se descarta |
| L-017 | 3.4 | Entra | L-063 | 2.4 | Se funde | L-116 | 3.19 | Entra |
| L-019 | 2.4 | Se funde | L-064 | 3.8 | Entra | L-117 | 3.29 | Se descarta |
| L-020 | 3.22 | Entra | L-065 | 3.27 | Se descarta | L-118 | 3.13 | Entra |
| L-021 | 2.2 | Se funde | L-066 | 2.4 | Se funde | L-119 | 3.10 | Entra |
| L-022 | 3.17 | Entra | L-067 | 3.9 y 2.5 | Entra | L-120 | 2.1 | Se funde |
| L-025 | 3.23 | Entra | L-068 | 2.4 | Se funde | L-121 | 3.16 | Entra |
| L-027 | 1.3 | Entra | L-069 | 2.3 | Se funde | L-122 | 3.4 | Entra |
| L-028 | 3.5 | Entra | L-070 | 3.5 y 2.5 | Entra | L-126 | 2.4 | Se funde |
| L-032 | 3.14 y 2.7 | Entra | L-071 | 2.3 | Se funde | L-127 | 4.6 | Entra |
| L-033 | 2.6 | Se funde | L-072 | 3.23 | Entra | L-128 | 3.9 / 4.7 | Entra / En espera (tope) |
| L-034 | 2.4 y 2.8 | Se funde | L-073 | 1.1 | Se funde | L-129 | 3.6 | Entra |
| L-035 | 2.4 y 2.5 | Se funde | L-074 | 2.4 | Se funde | L-131 | 3.20 | Entra |
| L-036 | 4.3 | Entra | L-075 | 2.4 | Se funde | L-132 | 3.5 y 2.2 | Entra |
| L-037 | 4.4 | Entra | L-076 | 2.4 | Se funde | L-133 | 2.4 | Se funde |
| L-038 | 4.5 | Entra | L-077 | 2.8 | Se funde | L-134 | 2.4 | Se funde |
| L-039 | 4.4 | Entra | L-078 | 2.3 y 2.4 | Se funde | L-135 | 3.21 | Entra |
| L-042 | 2.2 | Se funde | L-079 | 3.18 | Entra | L-136 | 2.4 | Se funde |
| L-043 | 3.30 | Se funde | L-080 | 3.18 | Entra | L-137 | 3.5 y 2.2 | Entra |
| L-044 | 2.4 | Se funde | L-081 | 2.2 y 2.6 | Se funde | L-138 | 3.24 | Entra |
| L-045 | 2.4 | Se funde | L-082 | 2.5 | Se funde | L-139 | 3.19 | Entra |
| L-046 | 4.1 | Entra | L-083 | 3.7 | Entra | L-140 | 2.2 | Se funde |
| L-047 | 2.3 | Se funde | L-084 | 2.15 | Se funde | L-141 | 2.2 | Se funde |
| L-049 | 3.15 | Entra | L-085 | 2.15 | Se funde | L-142 | 2.7 | Se funde |
| L-050 | 2.4 | Se funde | L-086 | 2.4 | Se funde | L-143 | 3.4 | Entra |
| L-051 | 2.4 | Se funde | L-087 | 2.4 y 2.5 | Se funde | L-144 | 3.13 | Entra |
| L-052 | 2.4 | Se funde | L-090 | 2.2 | Se funde | L-145 | 1.2 y 1.7 | Entra |
| L-053 | 3.25 | Ya cubierta | L-091 | 2.4 | Se funde | L-146 | 1.2 | Se funde |
| | | | L-095 | 3.11 | Entra | L-147 | 1.2 | Se funde |
| | | | L-097 | 2.1 | Se funde | | | |
| | | | L-098 | 2.4 | Se funde | | | |
| | | | L-099 | 3.12 | Entra | | | |
| | | | L-102 | 2.15 | Se funde | | | |
| | | | L-104 | 2.4 | Se funde | | | |
| | | | L-105 | 4.6 | Entra | | | |
| | | | L-107 | 2.5 | Se funde | | | |
| | | | L-108 | 2.4 | Se funde | | | |

| Decisión | Punto | Veredicto |
|---|---|---|
| D-019 | 1.3 (página: 1.6) | Entra (plantilla: En espera) |
| D-030 | 1.1 y 1.5 | Entra |
| D-036 | 2.1, 2.10, 2.11 | Entra |
| D-037 | 2.2, 2.11, 2.14 | Entra |
| D-038 | 2.4, 2.11 | Entra |
| D-039 | 2.3, 2.11 | Entra |
| D-040 | 2.5, 2.12 | Entra |
| D-041 | 2.6, 2.12 | Entra |
| D-042 | 2.7, 2.12 | Entra |
| D-043 | 2.8, 2.13 | Entra |
| D-044 | 2.9, 2.13 | Entra (preventiva) |
| D-045 | 2.14, 2.15 | Entra |
| D-048 | 2.1, 2.2, 2.4 | Se funde |
| D-052 | Aparte | En espera, sin evidencia |
| D-062 | 1.2, 1.4 (modelos HTML: 1.6) | Entra (modelos: En espera) |

> "Entra" en una lección quiere decir que su punto tiene texto propio; "Se funde" quiere decir que su texto está dentro del punto de otro ID. En los dos casos llega a VEGU.
