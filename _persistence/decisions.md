# Decisiones del proyecto
**Última actualización:** 2026-12-04
**Último ID usado:** D-063

> **Reglas del archivo:**
> - Dos capas: (1) *Índice de decisiones vigentes*, una línea `D-XXX — decisión`, máx. ~30 líneas, se lee al inicio; (2) *Registro completo*, se consulta por demanda, siempre antes que el resto de la memoria fría.
> - Formato del registro: `### D-XXX — fecha — título` + `Decisión` · `Razón` · `Alternativas descartadas` · `Estado` (`Vigente` / `Reemplazada por D-YYY (fecha)`) · `Relacionada con`.
> - **Solo se agrega.** Única edición permitida: el campo `Estado`. Al reemplazar una decisión, sale del índice y entra la nueva.
> - **El agente propone durante la sesión y registra en el cierre lo no objetado, sin volver a preguntar.** Solo decisiones con impacto (alcance, modelo, metodología, herramientas, reglas de trabajo). Los IDs nunca se reutilizan.
> - Si el índice pasa de ~30 líneas, se resume agrupando decisiones del mismo tema en una línea.

## Índice de decisiones vigentes (memoria caliente — leer al inicio)
- D-001 — Código en inglés; texto de pantalla en español de Colombia (C-013), con glosario en `project-context`
- D-002 — Roadmap: VS-001 a VS-006 con features F-001 a F-009; descartados sonidos, juegos y otros idiomas de pantalla
- D-003 — Se usan todos los agentes de VEGU, lanzados en panes de Herdr
- D-004 — Repositorio en GitHub `jdrodriguez1000/CONTAPP`, rama principal `main`
- D-005 — En VS-001 una letra de otro idioma simplemente no entra al texto, sin aviso; el aviso llega en VS-004 (F-006)
- D-006 — Desde VS-004, una letra de otro idioma muestra un mensaje lindo al niño y borra todo el texto para escribirlo de nuevo
- D-007 — El carácter 101 se ignora en silencio, sin aviso; se retira F-005 del roadmap (ajusta D-002)
- D-008 — La app se publica como dirección web que se abre en el navegador del celular (sin tienda de apps)
- D-009 — Dispositivo de las pruebas de punta a punta: iPhone con Safari; en el campo se apagan corrector y sugerencias del teclado
- D-011 — Stack: TypeScript + Vite (sin framework), Vitest, Playwright (WebKit), GitHub Actions, Vercel (preview por rama), ESLint, gitleaks; código en `src/`; rama por slice y PR con commit de fusión
- D-012 — Plan de VS-001 aprobado (5 lotes); herramientas de calidad (duplicación, sin uso, mutación) se deciden al llegar a la etapa 10
- D-010 — Estilo visual: propuesta C2 "Pizarra con fichas" (claro y oscuro, sigue el modo del celular); nombre "Contapp"; mayúscula automática apagada
- D-013 — Previews de Vercel sin protección (abren sin iniciar sesión); producción en `contapp-tawny.vercel.app`
- D-014 — Medidas fijas aprobadas sin token en `design-system.md` §4; cada una se vuelve token al usarse en un segundo lugar
- D-015 — En VS-001 no se cambia la pantalla porque el teclado tape la 2.ª fila de fichas (medido en el iPhone); se resuelve en VS-002 y F-001 §5.5 lleva la medida real
- D-016 — El repositorio `jdrodriguez1000/CONTAPP` es público (minutos de GitHub Actions gratis; la bolsa privada la usa BankApp)
- D-017 — Al volver atrás a la app (o restaurarse la página), el campo queda vacío y los 4 conteos en 0, como al recargar
- D-018 — Una tilde combinable pegada sola entra solo si forma con la letra anterior una letra del español; si no, no entra y lo demás sí (amplía C-015)
- D-019 — Ubicación siempre visible (piloto → VEGU): mapa de 3 líneas en cada mensaje con avance y página `_project/status.html` (Fase 0 + slices, colores de la app, estados con ✓ ▸ ○)
- D-020 — Herramientas del reviewer: jscpd 5.4.3, knip 6.45.1 y Stryker 10.1.1 (vitest-runner), dependencias de desarrollo exactas; mutación solo de `src/counting.ts` y `src/inputFilter.ts`
- D-021 — Alcance de VS-002: entra el teclado (4 grupos a la vista con hasta 2 líneas y 50 caracteres; mandan las 2 líneas), DT-008 y DT-009; fuera DT-004, DT-017, el total y otros tamaños; sin botones
- D-022 — Diseño de VS-002: imágenes opción B (boca que canta, rompecabezas, mano que cuenta, carita feliz) al lado del número, colores juego 1 que sirven también como letra (4,5:1), letra del iPhone
- D-023 — Plan de VS-002 aprobado (7 pasos, 4 lotes): imagen con `::before` y máscara SVG en el CSS, prueba aproximada del teclado (≤ 417 px) y revisión de cierre en Alta
- D-024 — Pruebas de "cabe": la letra de cada máquina prueba que nada se corte (CA-21); las medidas del diseño se prueban con letra fijada (Arial/Liberation, peso 700) y guarda de la letra
- D-025 — Pantallas de 360 a ≈ 369 px y la letra real a 320 px quedan como bordes que esperan de VS-002 (slice "Ver bien en otros tamaños")
- D-026 — La app se soporta desde iOS 16.4 (objetivo por defecto de Vite 8); un Safari anterior no es defecto
- D-027 — Diseño de VS-003: color en el propio campo; espacios sin color, otros en morado, emojis (también 1️⃣) con sus colores; solo color, sin marca (excepción del principio 4 solo en el campo); cursor en `--color-text`
- D-028 — Plan de VS-003 aprobado (8 pasos, 4 lotes): "capa de colores" encima del `<textarea>`, sin dependencias; ajuste solo del iPhone aprobado de antemano; los conteos esperan a la letra a medio componer
- D-029 — Ajustes al plan de VS-003 en la construcción: `font-kerning: none` en campo y capa; TC-070 E2E en el lote 3; el lote 3 arrancó antes de las fotos; `findPending` da `undefined` si solo se borró
- D-030 — Ficha de evaluación (skill `change-triage`): todo cambio que un agente propone o encuentra se pesa por impacto, probabilidad, costo y urgencia antes de decidir; "rompe un criterio" no basta. VS-003 ronda 1: BRK-U-1 ahora, BRK-U-2 si sale con él, BRK-C-1 deuda (DT-021)
- D-031 — El ícono que abre la app sin barra de Safari se hace en VS-006, sin adelantarla; tener en cuenta el interruptor "Abrir como app web" de iOS 26
- D-032 — VS-003 cierra sin corregir BRK-U-1/BRK-U-2 (deuda DT-023): sus pruebas en `test.fixme` para todo el grupo expuesto; las 6 propuestas del reviewer y security, como deuda (DT-022, DT-024 y notas)
- D-033 — Alcance de VS-004: toda letra o acento de otro idioma (también en el carácter 101, en dos piezas y casos raros) avisa y borra todo; lo que no es letra sigue en silencio; el aviso se queda sus 5 s aunque el niño escriba y otra letra lo reinicia; el teclado sigue abierto (aclara D-006 y D-007)
- D-034 — Diseño de VS-004: "¡Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez 😊", debajo del campo encima de Vocales/Consonantes, sin botón ni animación, VoiceOver lee el emoji; token `--size-card-min-height`
- D-035 — Plan de VS-004 aprobado (9 pasos, 3 lotes): `hasForeignLetter` reutiliza la condición del filtro, borrado en `applyInput` con `notice: true`, región `role="status"` siempre presente, tiempo con `page.clock`, `src/notice.ts` fuera de la mutación; incluye prueba del cambio de modo con el aviso
- D-036 a D-045 — Autorrevisión de los 10 agentes (lista con evidencia por punto, máx. 2 rondas, regla de terminado) verificada completa por el Manager; ciclo largo de estimación del planner; retrospectiva de agentes en cada cierre de slice; los agentes no editan su propia definición → VEGU
- D-046 — Plan de VS-004 corregido tras la prueba en seco del planner: referencia de estimación por lote, `contrast` y `KEYBOARD_LIMIT` compartidas (corte 0.04045), manda la tabla de §5.2 (ª y º no avisan); `cross-spawn` como deuda DT-025
- D-047 — VS-004 cierra en una ronda sin correcciones: BRK-C-1/BRK-U-2, BRK-U-1 y el borde perdido de TC-047 como deuda (DT-026 a DT-028); C-016 reemplazada por C-018; aceptada sin fotos
- D-048 — Retrospectiva de VS-004 aplicada: R-1 architect (punto 9, regla "en silencio" con caso pegado), R-2 tester (punto 6, conservar el borde de una prueba reescrita), R-3 planner (punto 13, "E2E completa" al cierre del lote, L-090)
- D-049 — Alcance de VS-005: solo F-007, DT-003 fuera; lo borrado no se recupera; sin confirmación; botón igual con el campo vacío; el aviso se queda sus A-002 s; cursor en el campo y teclado abierto; zoom por doble toque espera a la foto
- D-050 — Diseño de VS-005: `ClearButton` "Borrar" con borrador en la fila del título (`TitleRow`, opción A); verbo "Borrar"; 4 tokens nuevos; opción B descartada
- D-051 — Plan de VS-005 aprobado (9 pasos, 3 lotes): `clearAll` en `src/main.ts`, foco con `mousedown` + `preventDefault` y `focus()` en `click` (MDN), marca de historial tras borrar (deshacer apagado aceptado); sin dependencias
- D-052 — Sandbox y guardas del Manager con reglas `deny`/`ask` de `settings.json` se estudian y construyen solo en VEGU (T-010, T-011); en Contapp todo sigue igual hasta entonces
- D-053 — VS-005 cierra en una ronda sin correcciones (breakers, reviewer y security sin bloqueantes): S-2 (composición que sigue después de Borrar) como borde que espera; S-1, S-3 y la captura en dos líneas descartadas; H1 a DT-022; aceptada en `f6b08c2` sin fotos (v0.008.000)
- D-054 — Alcance de VS-006: nombre `Contapp`, el usuario elige entre 2 o 3 dibujos del designer; con internet se abre la última versión, sin internet la última abierta, nunca mezcla; sin avisos de conexión; sin Android; volver sin cerrar deja todo igual; DT-004 fuera; A-003 = 3 s
- D-055 — C-010 permite que el celular guarde una copia de la app para usarla sin internet; nunca lo escrito
- D-056 — Diseño de VS-006: ícono «a b 1» de colores (opción C); pantalla igual a pantalla completa (título a 55 px en 390 y 28 en 320); pantalla lisa al abrir; a 320 con teclado basta `Borrar` y la línea (4 fichas a 320: borde que espera); TC-117 con límite 486
- D-057 — Plan de VS-006 aprobado (10 pasos, 4 lotes): ayudante (service worker) propio sin dependencias, `NETWORK_WAIT_MS` = 2500, `offlineCopy.ts` a la mutación (amplía D-020), versión de prueba `Contapp 2` temporal; WebKit corre el ayudante en Windows, Linux se comprueba en el lote 2
- D-058 — El destello blanco al abrir desde el ícono en modo oscuro (visto en el iPhone) queda como borde que espera: sin imágenes de arranque hasta que haya documentación vigente o moleste a los niños
- D-059 — Lote 2 de VS-006: comprobaciones de lo escrito de P-5/P-6 ajustadas (copia idéntica byte por byte y lista cerrada de peticiones, por `solid` y `Safari`); el `blur()` de las capturas F-009 estado 1 va con el tester del lote 3
- D-060 — Lote 3 de VS-006: solo manifiesto o ícono cambiado, R-5 al instalarse y corte entre guardar y borrar la copia quedan como bordes que esperan (`VS-006.md` §6); no se construyen en la slice
- D-061 — VS-006 cierra en una ronda sin correcciones: los 4 hallazgos de los breakers esperan (DT-029 a DT-031, red siempre lenta en §6); reviewer y security a deuda (DT-032 y notas); P-10 con "Contapp 2" temporal; aceptada en `929fee9` (v0.009.000)
- D-062 — Cierre del proyecto con la skill `project-close-report`: dos informes HTML, del patrocinador (solo la app, sin método, horas ni VEGU) y de la empresa (completo); horas medidas con los commits → VEGU
- D-063 — Lo aprendido en Contapp quedó en VEGU 2.005.000 (lista `para-vegu.md`, lotes 1 a 4); en espera con disparador: plantillas HTML, lista de 10 puntos del debugger, tope de tiempo de las corridas E2E, sandbox y guardas del Manager

## Registro completo (memoria fría — consultar por demanda)

### D-001 — 2026-11-25 — Idioma del código
- **Decisión:** el código (archivos, variables, funciones, pruebas) va en inglés; el texto que se ve en pantalla, en español de Colombia. El glosario de `project-context` relaciona cada término con su nombre en código.
- **Razón:** las herramientas, librerías y ejemplos están en inglés; el glosario evita que el usuario se pierda.
- **Alternativas descartadas:** código en español (mezcla constante con nombres de librerías en inglés).
- **Estado:** Vigente
- **Relacionada con:** C-013

### D-002 — 2026-11-25 — Roadmap de vertical slices
- **Decisión:** VS-001 Contar en el celular (F-001) · VS-002 Imágenes y diseño para niños (F-002, F-003) · VS-003 Ver cada letra en su grupo (F-004) · VS-004 Avisos amables (F-005, F-006) · VS-005 Borrar y empezar de nuevo (F-007) · VS-006 Instalar y usar sin internet (F-008, F-009). Se descartan sonidos, juegos o ejercicios y otros idiomas de pantalla.
- **Razón:** cada slice deja algo usable el mismo día; VS-001 a VS-003 llevan cerca de la versión de uso real con los niños.
- **Alternativas descartadas:** sonidos, juegos y otro idioma de pantalla (el usuario no los quiere).
- **Estado:** Vigente
- **Relacionada con:** `_project/roadmap.md`, C-009

### D-003 — 2026-11-25 — Agentes y Herdr
- **Decisión:** se usan todos los agentes de VEGU; las revisiones de cada entrega las decide su nivel de riesgo. Los agentes se lanzan en panes de Herdr.
- **Razón:** la app no guarda datos ni maneja cuentas, así que casi todo será riesgo bajo o normal y las revisiones pesadas correrán poco; Herdr ya está instalado.
- **Alternativas descartadas:** quitar breaker-code o security (se pierde la red de seguridad cuando una entrega sí sea de riesgo alto).
- **Estado:** Vigente
- **Relacionada con:** `.claude/rules/risk-levels.md`

### D-004 — 2026-11-25 — Repositorio remoto
- **Decisión:** el repositorio vive en GitHub, `https://github.com/jdrodriguez1000/CONTAPP.git`, rama principal `main`. Las ramas de cada slice y la forma de fusionar se deciden con el stack en la VS-001.
- **Razón:** el usuario ya creó el repositorio; `gh` está autenticado.
- **Alternativas descartadas:** ninguna planteada.
- **Estado:** Vigente
- **Relacionada con:** `engineering-proyecto.md` (equivalencia "PR a `main`")

### D-005 — 2026-11-25 — Letras de otros idiomas antes de VS-004
- **Decisión:** desde VS-001 la app cumple C-011: una letra o acento de otro idioma no entra al texto ni cambia el conteo, sin mostrar aviso. El aviso amable se construye en VS-004 (F-006).
- **Razón:** C-011 es dura y debe cumplirse desde la primera slice; el aviso es una mejora que puede esperar.
- **Alternativas descartadas:** construir el aviso ya en VS-001 (agranda la walking skeleton).
- **Estado:** Vigente
- **Relacionada con:** C-011, VS-004

### D-006 — 2026-11-25 — Qué pasa con una letra de otro idioma desde VS-004
- **Decisión:** desde VS-004 (F-006), al escribir o pegar una letra de otro idioma se muestra un mensaje muy lindo para el niño, que le dice que esa letra es de otro idioma y que vuelva a escribir la palabra o frase. Se borra **todo** el texto y los conteos vuelven a 0, también al pegar un texto mezclado ("façade"). Antes de VS-004 sigue D-005 (no entra, sin aviso).
- **Razón:** el usuario quiere que el niño entienda qué pasó y empiece de nuevo; el mensaje necesita el diseño didáctico de VS-002.
- **Alternativas descartadas:** mostrar el mensaje ya en VS-001 (agranda la walking skeleton); conservar lo escrito y quitar solo la letra.
- **Estado:** Vigente
- **Relacionada con:** C-011, D-005, VS-004

### D-007 — 2026-11-25 — El carácter 101 se ignora en silencio
- **Decisión:** al intentar escribir o pegar más de 100 caracteres (A-001), lo que sobra no entra, el conteo no cambia y no se muestra ningún aviso, ni ahora ni después. Se retira **F-005** (aviso al llegar al largo máximo) de VS-004; su ID no se reutiliza. Ajusta D-002 solo en ese punto.
- **Razón:** decisión del usuario, experto del dominio.
- **Alternativas descartadas:** un aviso amable en VS-004.
- **Estado:** Vigente
- **Relacionada con:** A-001, D-002, VS-004

### D-008 — 2026-11-25 — Cómo se publica la app
- **Decisión:** la app es una página web que se abre con una dirección en el navegador del celular. La plataforma concreta y las tecnologías las propone el planner con documentación vigente y las aprueba el usuario.
- **Razón:** sin tienda de apps ni cuentas de desarrollador; hay planes gratis; encaja con VS-006 (ícono y uso sin internet).
- **Alternativas descartadas:** app de tienda (Google Play / App Store): más lenta y costosa.
- **Estado:** Vigente
- **Relacionada con:** VS-001, VS-006, C-010

### D-009 — 2026-11-25 — Dispositivo de prueba y teclado
- **Decisión:** las pruebas de punta a punta se hacen en iPhone con Safari, el celular que el usuario usa con los niños. El campo de texto apaga el corrector y las sugerencias del teclado.
- **Razón:** regla 6 del roadmap (un solo dispositivo); el corrector podría cambiar lo que escribe el niño y los conteos.
- **Alternativas descartadas:** Android con Chrome.
- **Estado:** Vigente
- **Relacionada con:** VS-001, C-009

### D-010 — 2026-11-26 — Estilo visual de la app
- **Decisión:** la base del sistema de diseño es la propuesta C2 "Pizarra con fichas" (`_project/design/propuestas/propuesta-c2.html`): colores y letra de C, 4 grupos en fichas 2 × 2 con el número grande arriba, borde punteado. Modo claro y oscuro, siguiendo el modo del celular sin botón. Nombre en pantalla "Contapp"; etiqueta "Escribe una palabra o frase"; campo de 2 a 5 líneas; mayúscula automática apagada (además del corrector, D-009).
- **Razón:** elección del usuario tras comparar las propuestas A, B, C y C2.
- **Alternativas descartadas:** A "Cuaderno limpio", B "Recreo", C "Pizarra" (lista con insignias).
- **Estado:** Vigente
- **Relacionada con:** D-009, VS-001, VS-002

### D-011 — 2026-11-26 — Stack de la app
- **Decisión:** página web estática, sin servidor ni base de datos (C-010): **TypeScript** + **Vite** sin framework; pruebas unitarias con **Vitest**; punta a punta con **Playwright** en **WebKit** (motor de Safari, D-009); CI con **GitHub Actions**; publicación en **Vercel** (plan gratis, uso no comercial) con preview por rama; **ESLint** y revisión de tipos; **gitleaks** para secretos. Código en `src/`. Ramas `feature/VS-XXX-<slug>`, un PR por slice en GitHub, fusión con commit de fusión (nunca squash ni rebase). Las versiones exactas las verifica el planner con documentación vigente y quedan en el plan.
- **Razón:** lo mínimo para una sola pantalla sin datos (PI-2); todo gratis y bien documentado; la preview por rama permite la aceptación del usuario en el iPhone antes de fusionar.
- **Alternativas descartadas:** React u otro framework (complejidad innecesaria); GitHub Pages (sin preview por rama).
- **Estado:** Vigente
- **Relacionada con:** D-004, D-008, D-009, C-010

### D-012 — 2026-11-26 — Plan de VS-001 y herramientas de calidad
- **Decisión:** se aprueba `_project/slices/VS-001/plan.md` (10 pasos en 5 lotes, versiones verificadas por el planner). Las herramientas de duplicación, código sin uso y mutación del reviewer se deciden al llegar a la etapa 10. El usuario ya tiene cuenta en Vercel.
- **Razón:** aprobación del usuario; las herramientas de calidad no hacen falta para construir.
- **Alternativas descartadas:** decidir ahora jscpd, knip y Stryker.
- **Estado:** Vigente
- **Relacionada con:** D-011, VS-001

### D-013 — 2026-11-26 — Previews de Vercel sin protección
- **Decisión:** se apaga "Vercel Authentication" (*Settings → Deployment Protection*) en el proyecto `contapp`: las previews por rama abren sin iniciar sesión (opción B de la pregunta 1 del plan). Producción: `https://contapp-tawny.vercel.app`. Preview de VS-001 (estable para toda la rama): `https://contapp-git-feature-vs-00-588149-jdrodriguez1000-8207s-projects.vercel.app`.
- **Razón:** el usuario abre la preview en su iPhone sin cuenta y `test:published` corre sin secretos; la app no guarda datos (C-010), así que un enlace abierto no expone nada.
- **Alternativas descartadas:** opción A (dejar la protección y usar `VERCEL_AUTOMATION_BYPASS_SECRET`): agrega un secreto y obliga a iniciar sesión en el iPhone.
- **Estado:** Vigente
- **Relacionada con:** D-008, D-011, C-010, plan VS-001 R-1

### D-014 — 2026-11-26 — Medidas fijas del sistema de diseño
- **Decisión:** opción A del hallazgo 2 de la revisión visual del lote 2: `design-system.md` §4 lleva una lista de "medidas fijas aprobadas" (104 px alto mínimo de la ficha, anillo de foco 3 px separado 2 px, 2 px entre número y nombre, 480 px de ancho máximo, altos de línea 1,1 / 1,2 / 1,3) que pueden ir sin token; cada una se vuelve token cuando se use en un segundo lugar; toda otra medida nueva se pide como token. También se corrige la maqueta de F-001 (`14px` → `var(--space-3)`).
- **Razón:** el código ya usa esos valores aprobados; crear tokens para medidas de un solo uso agrega nombres y obliga a tocar un CSS en verde.
- **Alternativas descartadas:** opción B (8 tokens nuevos ya).
- **Estado:** Vigente
- **Relacionada con:** D-010, D-011, `_project/design-system.md`, reporte del designer (trabajo C, lote 2)

### D-015 — 2026-11-26 — El teclado tapa la segunda fila de fichas: se resuelve en VS-002
- **Decisión:** en VS-001 no se cambia la pantalla. Con el teclado abierto en el iPhone con Safari, aun con el campo en 2 líneas, la segunda fila de fichas queda cortada (se ven los números, no los nombres "Números" y "Otros"); "Listo" cierra el teclado y muestra las 4. Se resuelve en VS-002, en el borde que espera "Teclado abierto tapando los conteos". F-001 §5.5 se corrigió con la medida real y la foto `_project/slices/VS-001/evidence/lote3-iphone-estado2-teclado.jpg`.
- **Razón:** el borde ya estaba asignado a VS-002, donde se rediseña la pantalla para niños; arreglarlo ahora agranda la walking skeleton.
- **Alternativas descartadas:** un paso pequeño de diseño y CSS dentro de VS-001.
- **Estado:** Vigente
- **Relacionada con:** F-001 §5.5, VS-002, L-010, L-015, hallazgo 1 del designer (trabajo C, lote 3)

### D-016 — 2026-11-26 — Repositorio público
- **Decisión:** `jdrodriguez1000/CONTAPP` pasa de privado a público (hecho por el Manager con `gh repo edit` a pedido del usuario). La CI corre en cada push, como dice el plan §P-9.
- **Razón:** los 2.000 minutos gratis de GitHub Actions son por cuenta y BankApp ya había usado 1.986 en noviembre de 2026; en repositorios públicos los minutos son gratis. Se revisó antes: el correo del usuario no aparece en el historial (los commits usan `@users.noreply.github.com`) y gitleaks salió limpio.
- **Alternativas descartadas:** esperar al 1 de diciembre para P-9; pagar por uso con tope (~US$ 1 al mes); GitHub Pro (US$ 4 al mes).
- **Estado:** Vigente
- **Relacionada con:** D-004, D-011, plan VS-001 §P-9

### D-017 — 2026-11-26 — Volver atrás deja la app vacía
- **Decisión:** si el navegador restaura la página al volver atrás (o por cualquier otra vía) con texto en el campo, la app arranca con el campo vacío y los 4 conteos en 0, igual que al recargar. Amplía CA-7 de F-001.
- **Razón:** hallazgo BRK-U-1: el texto reaparecía con los conteos en 0 (conteo falso). Vaciar encaja con C-010 (la app no guarda nada) y es lo más simple de explicar.
- **Alternativas descartadas:** mostrar el texto restaurado con su conteo correcto (contradice CA-7).
- **Estado:** Vigente
- **Relacionada con:** CA-7, C-010, `reports/clasificacion-9c.md` (ronda 1)

### D-018 — 2026-11-26 — Tildes combinables sobre algo que no es letra
- **Decisión:** una tilde combinable que llega pegada solo entra si forma con la letra anterior una letra del español (á é í ó ú ü ñ, en mayúscula o minúscula). Si no, la tilde no entra y lo demás sí: espacio + tilde → queda el espacio; "1" + tilde → "1" (cuenta como número); "?" + 2.000 tildes → "?". Amplía C-015.
- **Razón:** hallazgos BRK-U-4 y BRK-C-5: la regla no definía el caso, y las tildes amontonadas pueden tapar la pantalla (A-001).
- **Alternativas descartadas:** dejarlas entrar como "otro" (riesgo de tildes amontonadas).
- **Estado:** Vigente
- **Relacionada con:** C-011, C-015, A-001, `reports/clasificacion-9c.md` (ronda 1)

### D-019 — 2026-11-26 — Ubicación siempre visible para el usuario
- **Decisión:** cada mensaje del Manager con avance empieza con un mapa de 3 líneas (proyecto: Fase 0 o slice N de M · construcción y revisión · ahora → sigue). La página `_project/status.html`, publicada como artifact (`https://claude.ai/artifact/GkYgfLAmdVDan5trEmSDhE`), muestra el camino completo (Fase 0 de entendimiento y las slices), la slice en curso paso a paso y un glosario; usa solo los colores del sistema de diseño de la app y marca los estados con símbolos (✓ terminado · ▸ en curso · ○ pendiente). Se actualiza en cada cierre de sesión. Piloto en Contapp que se lleva a VEGU.
- **Razón:** el usuario se perdía entre slices, lotes, pasos y rondas, y no sabía cuánto llevaba ni cuánto faltaba.
- **Alternativas descartadas:** solo `progress.md` (no lo lee el usuario); colores propios para los estados (el usuario pidió los de la app).
- **Estado:** Vigente
- **Relacionada con:** L-027, `AGENTS.md` §1 → VEGU

### D-020 — 2026-11-26 — Herramientas de calidad del reviewer
- **Decisión:** duplicación con `npx jscpd src tests --min-lines 10` (jscpd 5.4.3), código sin uso con `npx knip` (knip 6.45.1, sin configuración; los archivos de `.claude/hooks/` y `jscpd` son falsos positivos conocidos) y mutación con `npx stryker run` (Stryker 10.1.1 + `@stryker-mutator/vitest-runner` 10.1.1, `stryker.config.json` limitado a `src/counting.ts` y `src/inputFilter.ts`, solo unitarias, sin umbral). Las cuatro como dependencias de desarrollo con versión exacta. Cumple lo que D-012 dejó para la etapa 10.
- **Razón:** el reviewer no podía correr esas revisiones; versiones con más de 2 semanas publicadas, verificadas en npm y Context7.
- **Alternativas descartadas:** correr jscpd y knip con `npx` sin instalar (descarga en cada revisión y no queda en el archivo de versiones).
- **Estado:** Vigente
- **Relacionada con:** D-012, DT-005, `.claude/skills/review-checklist/SKILL.md`

### D-021 — 2026-11-27 — Alcance de VS-002
- **Decisión:** VS-002 = F-002 + F-003. Entra el borde "teclado abierto tapando los conteos": con el teclado abierto en el iPhone con Safari se ven completos los 4 grupos (imagen, número y nombre) y la línea donde se escribe, con el campo vacío o hasta 50 caracteres en hasta 2 líneas; si una frase de hasta 50 ocupa 3 líneas, mandan las 2 líneas (CA-20). Entran DT-008 y DT-009. Quedan fuera DT-004 (mantenimiento), DT-017, el total de caracteres, celular girado/pequeño/computador y la frase de 51 a 100 con el teclado (bordes que esperan, slice propuesta "Ver bien en otros tamaños"). Los nombres escritos se quedan junto a la imagen; no se crea ningún botón (la regla de tamaño queda en `design-system.md` para VS-005); se permiten figuras de un solo carácter como imagen. Se quita el paso 5 del esbozo (textos): quedan 7 pasos.
- **Razón:** decisiones del usuario; la slice queda pequeña y resuelve lo que se nota a diario con los niños. Amplía D-015.
- **Alternativas descartadas:** exigir el teclado hasta 100 caracteres (obligaba a romper D-010 o la letra grande); que manden los 50 caracteres (quitar el título o bajar la letra del campo); incluir DT-004 (subía el riesgo).
- **Estado:** Vigente
- **Relacionada con:** D-015, D-010, `_project/slices/VS-002.md`, F-002, F-003

### D-022 — 2026-11-27 — Diseño de VS-002: imágenes, colores y letra
- **Decisión:** imágenes de la opción B "Lo que hace cada grupo": vocales = boca abierta que canta, consonantes = ficha de rompecabezas, números = mano que cuenta, otros = carita feliz (catálogo GRP-001 a GRP-004). La imagen va al lado del número; el color del grupo va en la imagen, el número y el borde. Colores juego 1 "Salón clásico" (`--color-vowel`, `--color-consonant`, `--color-digit`, `--color-other`; claro/oscuro `#C62828`/`#FF7B72`, `#1565C0`/`#82B1FF`, `#A84B00`/`#FFB74D`, `#7B1FA2`/`#CE93D8`), que pasan 4,5:1 también como letra sobre `--color-input-bg` (pensando en VS-003). Letra del iPhone; Andika puede volver a proponerse en VS-003.
- **Razón:** elección del usuario sobre 3 maquetas; cabe con el teclado abierto sin bajar letras ni cambiar D-010.
- **Alternativas descartadas:** opciones A "Letras gorditas" y C "Juguetes del salón"; juego de colores 2 "Crayolas"; imagen encima del número (no cabía con el teclado); letra escolar Andika en VS-002.
- **Estado:** Vigente
- **Relacionada con:** D-010, D-021, `_project/design-system.md`, F-002 §5, F-003 §5

### D-023 — 2026-11-27 — Plan de VS-002
- **Decisión:** plan de 7 pasos en 4 lotes (`_project/slices/VS-002/plan.md`): lote 1 P-1 deuda + P-2 colores · lote 2 P-3 imágenes + P-4 tamaños · lote 3 P-5 teclado · lote 4 P-6 versión publicada + P-7 iPhone. La imagen se pinta con `.count dd::before` y una máscara SVG escrita en `src/styles.css` (`-webkit-mask` y `mask`), sin archivos ni dependencias. Se incluye una E2E aproximada del teclado (2.ª fila ≤ 417 px con el campo activo). Desde P-1, `published.spec.ts` guarda su evidencia en `_project/slices/VS-002/evidence/`. La revisión de cierre queda en **Alta** aunque `src/main.ts` solo cambie un comentario: el usuario no la baja.
- **Razón:** ~65 líneas de app en total, sin dependencias; la prueba aproximada protege los espacios; el usuario prefiere todas las revisiones.
- **Alternativas descartadas:** `<svg>` en el marcado (cambiaba `src/main.ts` y pruebas); solo la foto para el teclado; bajar la revisión a Normal.
- **Estado:** Vigente
- **Relacionada con:** D-021, D-022, `.claude/rules/risk-levels.md`

### D-024 — 2026-11-27 — Cómo se prueba que algo "cabe" en la pantalla
- **Decisión:** las pruebas de "cabe" tienen dos comprobaciones: (1) con la letra de la máquina, lo que exige CA-21 (fichas dentro de la pantalla, nombre y número completos y sin cortes, sin desplazamiento horizontal); (2) con una letra fijada por la prueba (Arial o Liberation Sans, números en peso 700), las medidas del diseño (columnas de 138 ±1 a 320 px y 173 a 390, margen de 16 px), precedidas de una guarda que comprueba que esa letra se aplicó. La referencia de la letra real sigue siendo el iPhone (D-009).
- **Razón:** la CI (Linux) usa una letra más ancha y falló en 9 pruebas que exigían las medidas del diseño con cualquier letra (CI 46009483415); la app no se veía cortada.
- **Alternativas descartadas:** solo la comprobación (1) (deja de detectar una columna que se ensancha); achicar la app para la letra de Linux (rompe CA-18 por una letra que los niños no verán); relajar el margen de ±1 a ±7.
- **Estado:** Vigente
- **Relacionada con:** L-010, L-044, `tests/e2e/didactic-screen.spec.ts` (commit `c96b277`, rama de VS-002)

### D-025 — 2026-11-27 — Pantallas de 360 a 369 px: borde que espera
- **Decisión:** no se cambia el límite del ajuste angosto (sigue en menos de 360 px). Las pantallas de 360 a ≈ 369 px, donde "100" con su imagen podría quedar pegado al borde de la ficha, y la falta de comprobación con la letra real a 320 px, se anotan en "Bordes que esperan" de VS-002 para la slice "Ver bien en otros tamaños".
- **Razón:** el iPhone de referencia (390 px, y 375 en los modelos pequeños) no se ve afectado; cambiar el límite rompe una regla aprobada del diseño y pide ajustar plan y pruebas.
- **Alternativas descartadas:** subir el ajuste angosto a menos de 375 px (achica la letra en esos anchos y abre ronda con planner y tester).
- **Estado:** Vigente
- **Relacionada con:** L-047, `_project/slices/VS-002.md` §6, D-021

### D-026 — 2026-11-27 — Versión mínima de iOS: 16.4
- **Decisión:** la app se soporta desde iOS / Safari 16.4, el objetivo por defecto de Vite 8 (`build.target` "baseline-widely-available"). Lo que falle en un Safari anterior no es defecto. BRK-C-1 (el ajuste de 320 px se publica como `@media (width<=359px)`, que Safari < 16.4 no lee) se descarta como fuera de soporte.
- **Razón:** solo el iPhone SE de 1.ª generación (2016, máximo iOS 15.8) queda fuera, y en él la pantalla se corre 1 px a 320 px sin tapar nada; el iPhone del usuario tiene un iOS reciente. Soportar iOS 15 exige configurar `build.cssTarget` en un `vite.config.ts` (cambio de cadena de entrega, riesgo Alto).
- **Alternativas descartadas:** fijar `build.cssTarget: "safari15"` (más configuración y revisión para un celular de 2016); dejarlo como borde que espera sin decidir.
- **Estado:** Vigente
- **Relacionada con:** BRK-C-1 (`_project/slices/VS-002/reports/breaker-code.md`), L-055, D-011, D-009

### D-027 — 2026-11-29 — Cómo se ven las letras pintadas (VS-003, F-004)
- **Decisión:** cada carácter que se cuenta se pinta **en el propio campo** donde se escribe, con el token de su grupo. Espacios, tabulaciones y saltos de línea, sin color ni marca. Otros (signos, ², ½, tildes sueltas, ©®™ sin selector) en `--color-other`. Lo que el iPhone dibuja como emoji (también 1️⃣ y ©️®️™️ con selector) conserva sus colores y suma 1 en Otros; ❤ y ☺ sin selector quedan como borde que espera (las pruebas automáticas cubren solo los casos claros). **Solo color, sin marca extra:** el principio 4 de `design-system.md` §1 ("nunca se distingue un grupo solo por el color") se exceptúa solo para las letras del campo; las fichas siguen con nombre e imagen. Cursor en `--color-text`; se deja el resaltado de selección del iPhone (3,9–4,4:1 en 5 casos, por encima de 3:1 para letra grande). La letra a medio componer va sin color de grupo hasta que entra. Copiar a otra app lleva solo el texto. Sin Andika en VS-003. El usuario validó la sección 0 de la maqueta (cada letra de ejemplo en su grupo).
- **Razón:** el niño mira un solo lugar y une cada letra con la ficha de su color; el cursor azul se confundía con el azul de Consonantes; un emoji no toma el color de la letra.
- **Alternativas descartadas:** vista aparte con el texto repetido (no cabe con el teclado abierto y duplica el texto); marca por grupo (subrayado); emoji con pista morada; color de selección propio (`--color-selection`).
- **Estado:** Vigente
- **Relacionada con:** F-004 §5, `_project/design/F-004/mockup.html`, `design-system.md` §1, §2, §5, §9; C-017; D-022

### D-028 — 2026-11-29 — Plan de VS-003 aprobado
- **Decisión:** 8 pasos en 4 lotes (lote 1: P-1 DT-010 y P-2 grupo de cada carácter; lote 2: P-3 letras pintadas; lote 3: P-4 y P-5 editar, componer, desplazar y límites; lote 4: P-6 a P-8 cambio de modo, publicada e iPhone). Técnica: una **capa de colores** (`colored-text`, `aria-hidden`, `pointer-events: none`, armada con `textContent`) encima del `<textarea>`, que no cambia de elemento ni de atributos; su texto va con `-webkit-text-fill-color: transparent`. Cero dependencias. Si las 3 fotos del lote 2 muestran la capa corrida, se aprueba de antemano un ajuste solo del iPhone (`@supports (-webkit-touch-callout: none)`); si no basta, se consulta antes del lote 3. Mientras el teclado compone una letra, los conteos muestran los del texto ya aceptado (CA-33; hoy suman la letra a medio componer). `isEmoji` = trae U+FE0F, U+20E3, `Emoji_Presentation` o `Regional_Indicator`. DT-010 entra; DT-019 no.
- **Razón:** es la única opción que conserva teclado, cursor, pegar, deshacer, tildes y corrector apagado de F-001 sin librerías.
- **Alternativas descartadas:** `contenteditable` (cambia el campo y pierde el deshacer nativo); CSS Custom Highlight API (no llega al texto de un `<textarea>`); la librería highlight-within-textarea (trae jQuery, riesgo Alto 6).
- **Estado:** Vigente
- **Relacionada con:** `_project/slices/VS-003/plan.md`, D-027, DT-003, DT-010, TC-044

### D-029 — 2026-11-30 — Ajustes al plan de VS-003 durante la construcción
- **Decisión:** (1) el selector compartido `.field, .colored-text` lleva `font-kerning: none` (plan §2.3 y §5.1); (2) la prueba E2E de TC-070 va en el lote 3 con P-5, no en el lote 2; (3) el lote 3 arrancó antes de las 3 fotos del iPhone, por decisión del usuario (las fotos llegaron después y salieron bien, sin ajuste); (4) `findPending` devuelve `undefined` también cuando el campo solo perdió caracteres (p. ej. `("casa", "cas")`), y se confirma con el teclado real en P-8.
- **Razón:** (1) con una letra por `span` la capa pierde el kerning y la frase de 50 a 320 px se desalineaba 4,8 % (límite 3 %); (2) el detalle del plan ya la ponía en P-5, que construye el desplazamiento; (3) el usuario prefirió avanzar mientras tomaba las fotos, aceptando rehacer parte si mostraban un problema; (4) sin rango que esperar, lo coherente es pintar y contar el texto del campo (CA-23).
- **Alternativas descartadas:** (1) aflojar la tolerancia de alineación; (3) esperar las fotos con el lote 3 detenido; (4) mostrar los conteos de antes con los colores del texto nuevo (no cuadran).
- **Estado:** Vigente
- **Relacionada con:** D-028, `_project/slices/VS-003/plan.md`, reportes del tester (lotes 2 y 3)

### D-030 — 2026-11-30 — Ficha de evaluación de todo cambio propuesto (skill `change-triage`)
- **Decisión:** antes de pedir al usuario una decisión sobre algo que un agente propone o encuentra (hallazgo de breaker, reviewer, security o designer; pregunta que cambia una regla; script, herramienta, checklist, hook o `DT-propuesta`), el Manager llena la ficha de `.claude/skills/change-triage/SKILL.md`: impacto, probabilidad, costo y riesgo (escalas fijas), urgencia y veredicto por 5 reglas en orden (Ahora · Deuda o borde con disparador · Descartar). "Rompe un criterio escrito" cuenta como impacto, no basta para corregir ahora. Aplicada a VS-003 ronda 1: BRK-U-1 **Ahora**; BRK-U-2 **Ahora solo si sale con BRK-U-1**; BRK-C-1 **Deuda** (DT-021): se retiran sus pruebas, TC-083 queda como estaba y el plan no cambia.
- **Razón:** el usuario notó que lo que proponen los agentes casi siempre se termina haciendo sin evaluar impacto, riesgo, importancia ni urgencia; ese mismo día el Manager recomendó "corregir ahora" para BRK-U-2 y BRK-C-1, de impacto y probabilidad bajos. El usuario pidió que fuera una skill para que se trabaje siempre igual.
- **Alternativas descartadas:** una regla solo en el manual del Manager (se olvida); mantener la gravedad sola (no pesa probabilidad ni costo).
- **Estado:** Vigente
- **Relacionada con:** `.claude/skills/change-triage/SKILL.md`, manual del Manager §5 y §10, `VS-003/reports/clasificacion-9c.md`, DT-021, L-073 → VEGU

### D-031 — 2026-11-30 — La app sin barra de Safari espera a VS-006
- **Decisión:** que el ícono de inicio abra Contapp sin la barra de dirección (manifiesto de app web) se construye en VS-006 (F-008), sin adelantarla. Mientras tanto, en iOS 26 basta con dejar encendido "Abrir como app web" al agregar a inicio.
- **Razón:** el usuario lo preguntó al usar la app; prefirió no desviar VS-003 ni adelantar VS-006. Resuelve la decisión pendiente (b) de `progress.md`.
- **Alternativas descartadas:** meterlo en VS-003 (fuera del alcance aprobado); adelantar VS-006 después de VS-003.
- **Estado:** Vigente
- **Relacionada con:** D-002, D-008, VS-006, F-008

### D-032 — 2026-11-30 — VS-003 cierra con BRK-U-1 y BRK-U-2 como deuda
- **Decisión:** BRK-U-1 (guion + número al final de una línea: la capa parte la línea en otro sitio que el campo) y BRK-U-2 (signos y emojis mezclados) no se corrigen en VS-003; quedan como DT-023, con disparador "un texto real de clase que lo muestre en el iPhone". Sus pruebas pasan a `test.fixme` en todo el grupo expuesto (las frases letra por letra y la de varias líneas a los dos anchos), no solo las rojas de una máquina. Las 6 propuestas del reviewer y security de la etapa 10 quedan como deuda (DT-022, DT-024 y notas en DT-001, DT-017, DT-019, DT-020, DT-021, DT-023).
- **Razón:** el coder llevaba ~25 min probando solo CSS sin resolverlo; la corrección probable cambia la técnica de la capa (plan §2.3). Urgencia no (no estaba en producción), probabilidad media y sin comprobar en el iPhone; el usuario prefirió publicar VS-003 ya. El grupo entero en fixme porque en Linux fallaron otras frases (CI 46482141092, L-044).
- **Alternativas descartadas:** seguir con el coder o rehacer la capa (otro lote y cambio del plan); probar antes en el iPhone (propuesta del Manager, el usuario no la quiso); marcar solo los rojos de Windows (la CI en Linux falló con otras frases).
- **Estado:** Vigente
- **Relacionada con:** D-028, D-030, DT-021, DT-023, `VS-003/reports/clasificacion-9c.md`

### D-033 — 2026-11-30 — Alcance de VS-004: qué dispara el aviso y cómo convive con lo demás
- **Decisión:** disparan el aviso (y el borrado de todo) solo las letras y acentos de otros idiomas (C-011): al escribir, pegar o terminar de componer, también en el carácter 101 o en la parte de un pegado que no cabría, una letra en dos piezas ("è" = e + tilde grave) y casos raros (letra con signo de tecla, letra de otro alfabeto delante de un emoji, İ, ı, ſ, "á" con segunda tilde). Siguen en silencio: números de otros alfabetos (٣), invisibles, tilde combinable suelta (también detrás de una letra ya escrita), tilde sobre espacio o número (D-018) y el carácter 101 que no es de otro idioma (D-007). Las tildes de teclado ´ ¨ ` ^ entran como otros. Con el aviso a la vista las letras del español entran y se cuentan; el aviso se queda hasta su tiempo (A-002); otra letra ajena borra de nuevo y reinicia el tiempo, un solo aviso. Al aparecer el aviso el teclado sigue abierto y el cursor queda en el campo vacío.
- **Razón:** una sola regla ("si trae una letra de otro idioma, hay aviso") es la que el niño debe aprender y la más fácil de explicar y probar.
- **Alternativas descartadas:** silencio en el 101 (dos reglas); el aviso se va con la primera letra; cerrar el teclado.
- **Estado:** Vigente
- **Relacionada con:** D-006, D-007, D-018, C-011, C-014, C-015, C-016, A-002, F-006

### D-034 — 2026-11-30 — Diseño de VS-004 (F-006)
- **Decisión:** componente `Notice` ("aviso para el niño"): tarjeta con borde `--color-primary` y fondo `--color-bg`, debajo del campo y encima de Vocales y Consonantes, sin ocupar alto (baja si el campo crece), sin botón ni animación, 5 s (A-002). Texto exacto: `¡Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez 😊`. El lector de pantalla lo anuncia una vez, emoji incluido. Token nuevo `--size-card-min-height` (104 px). Maqueta: `_project/design/F-006/mockup-a.html`.
- **Razón:** siempre se ve con el teclado abierto (≈ 140 px de margen) y es la frase del usuario; lo que se oye es igual a lo que se ve (CA-42).
- **Alternativas descartadas:** aviso encima de Números y Otros (opción B: a ≈ 23 px del teclado, se esconde con 3 líneas); variantes 2 y 3 del texto (la 3, decir cuál letra fue, queda como mejora futura); que VoiceOver no lea el emoji.
- **Estado:** Vigente
- **Relacionada con:** D-010, D-022, D-027, `design-system.md` §5, §6, §8, §9

### D-035 — 2026-11-30 — Plan de VS-004 aprobado
- **Decisión:** 9 pasos del esbozo en 3 lotes (1: P-1 a P-3, Alto; 2: P-4, P-5, Alto; 3: P-6 a P-9, Normal), ~85 líneas de app, sin dependencias nuevas. La regla del aviso es `hasForeignLetter` en `src/inputFilter.ts`, con la misma condición del filtro; el borrado va en `applyInput` (`{ text: "", cursor: 0, notice: true }`); el aviso es una región `role="status"` siempre presente y vacía, sin `display: none`; el tiempo se prueba con el reloj simulado de Playwright (`page.clock`); `src/notice.ts` queda fuera de Stryker. Respuestas del usuario: "a" + signo de tecla (U+20E3) avisa; DT-011 (a) entra en P-1 y (b) va al próximo lote de mantenimiento; se agrega en P-6 la prueba del cambio de modo claro/oscuro con el aviso a la vista.
- **Razón:** una sola condición evita que filtro y aviso discrepen; el reloj simulado evita esperas reales frágiles (L-076).
- **Alternativas descartadas:** esperas reales de 5 s en las E2E; mutar `src/notice.ts` (se prueba con E2E).
- **Estado:** Vigente
- **Relacionada con:** D-033, D-034, L-042, L-076, L-081, DT-011

### D-036 — 2026-11-30 — Autorrevisión del architect
- **Decisión:** el architect revisa su trabajo contra una lista de 16 puntos (§3b de su definición), con evidencia por punto, máximo 2 rondas (relee desde el disco y recorre la lista completa cada vez) y regla de terminado: `DONE` si todo está en ✅ o lo que queda son preguntas del usuario; `BLOCKED` si queda un error propio. Incluye la "prueba del tester" (¿se puede escribir la prueba de cada `CA` sin preguntar?). El Manager verifica los 16 puntos contra los archivos en la etapa 1a; todos, no al azar (el usuario lo pidió: las slices son pequeñas).
- **Razón:** la primera versión de un agente no es la mejor; "revisa tu trabajo" sin lista casi siempre responde "está bien". La lista vuelve comprobables las reglas que ya tenía la §3.
- **Alternativas descartadas:** revisión del Manager al azar (seguridad a medias para ahorrar poco); ciclo sin tope de rondas (pulido sin fin).
- **Estado:** Vigente
- **Relacionada con:** `.claude/agents/architect.md` §3b, manual del Manager §2 etapa 1a, commit ce98c2d → VEGU

### D-037 — 2026-11-30 — Autorrevisión del planner y ciclo largo de la estimación
- **Decisión:** el planner revisa el plan contra 16 puntos (§3b), con la "prueba del tester" y la "prueba del coder"; el punto 13 recoge lo que ya se escapó (L-031, L-042, L-057, L-081). Cada lote anota `Estimación: ~N líneas · referencia`; al cerrar la slice el Manager la compara con las líneas reales de `src/` y el desvío queda en las métricas, que el planner lee en la slice siguiente. Verificación del Manager en la etapa 4a.
- **Razón:** el tester y el coder trabajan sobre el plan sin poder preguntar; la estimación solo se puede corregir si se mide después.
- **Alternativas descartadas:** sin ciclo largo (la estimación nunca se calibra).
- **Estado:** Vigente
- **Relacionada con:** `.claude/agents/planner.md` §3 y §3b, manual §2 etapa 4a y §9.7, commit ce98c2d → VEGU

### D-038 — 2026-11-30 — Autorrevisión del tester
- **Decisión:** trabajo A: 15 puntos (§2b) en 2 rondas, corriendo otra vez las pruebas; incluye rojo por la razón correcta, "prueba del coder" y "prueba del saboteador". La prueba de las pruebas (referencia inyectada y dañada, L-045, L-066) solo en pasos de pantalla con valores exactos. Trabajo B: 5 puntos en una ronda (sin ablandar aserciones, evidencia solo de verde completo, rojo por tiempo confirmado). El Manager verifica en la etapa 7a y corre él las pruebas del lote.
- **Razón:** una prueba mal hecha pasa cuando no debe y nadie se entera; es el agente con más lecciones de pruebas, y corre con un modelo más liviano.
- **Alternativas descartadas:** prueba de las pruebas en todos los pasos (costo alto donde nunca falló).
- **Estado:** Vigente
- **Relacionada con:** `.claude/agents/tester.md` §2b y §3.6, manual §2 etapa 7a, commit ce98c2d → VEGU

### D-039 — 2026-11-30 — Autorrevisión del designer
- **Decisión:** trabajo B: 16 puntos (§2b) en 2 rondas (estados con disparador, textos exactos, solo tokens, contraste calculado, anchos 320/360/390, "puede" en lo que depende de la letra, transiciones comprobables, "prueba del usuario real"); trabajos A y C: 4 puntos en una ronda (C muestra la matriz completa fila × estado × ancho). El Manager verifica en la etapa 2a y toma las capturas de la maqueta, porque el designer no puede; darle ese comando va aparte (MANT-002, T-008).
- **Razón:** el trabajo B no tenía ninguna revisión propia, y el designer diseña sin poder ver su maqueta.
- **Alternativas descartadas:** dar las capturas en el mismo cambio (se prueba cada cosa por su lado).
- **Estado:** Vigente
- **Relacionada con:** `.claude/agents/designer.md` §2b, manual §2 etapa 2a, T-008, commit 21d8010 → VEGU

### D-040 — 2026-11-30 — Autorrevisión del coder
- **Decisión:** al cierre del lote, 15 puntos (§2b) sobre lo que las pruebas no ven (TDD visible, ninguna prueba ablandada, alcance contra el plan, configuración sin tocar, interfaces exactas, escapes, solo tokens, líneas reales contra la estimación, "prueba del saboteador"); correcciones como `refactor(P-X)`, y si cambian el comportamiento, `BLOCKED`. Regla de conducta: tras 2 intentos fallidos de arreglo, detenerse con diagnóstico (L-082). El Manager verifica la tabla con git al cierre de cada lote.
- **Razón:** el TDD atrapa el código que no funciona, no el código de más ni los atajos.
- **Alternativas descartadas:** dejarlo todo al reviewer (corregir al final de la slice cuesta más que en cada lote).
- **Estado:** Vigente
- **Relacionada con:** `.claude/agents/coder.md` §2b y §5, manual §2 "Cierre de un lote", commit 1e0c34d → VEGU

### D-041 — 2026-11-30 — Autorrevisión del reviewer
- **Decisión:** 14 puntos (§5b) en dos preguntas: ¿revisé todo? (10 revisiones, mapa completo, todas las pruebas leídas, archivos con lógica en la mutación, contraste con la autorrevisión del coder) y ¿lo que reporto es cierto? (origen comprobado, paso del árbol, caso exacto en cada Bloqueante). El Manager reproduce cada Bloqueante y "Sería bloqueante" antes de enviarlo al coder (L-033).
- **Razón:** un falso Bloqueante abre una ronda entera; contrastar la tabla del coder mide si su lista funciona.
- **Alternativas descartadas:** ninguna planteada.
- **Estado:** Vigente
- **Relacionada con:** `.claude/agents/reviewer.md` §5b, manual §2 etapa 10, commit c10878a → VEGU

### D-042 — 2026-11-30 — Autorrevisión del security
- **Decisión:** 14 puntos (§5b); el central: ningún "No aplica" de OWASP sin comprobar que su premisa sigue en pie (la app no tiene servidor ni datos, C-010). Además: cifra de la auditoría comparada (L-032), cadena de entrega revisada buscando cómo rodearla, Crítica/Alta alcanzable y documentación verificada si depende de una herramienta. El Manager confirma cada Crítica/Alta antes de enviarla al coder.
- **Razón:** en una app sin servidor casi todo sale "No aplica", y uno heredado por costumbre deja pasar el riesgo justo cuando aparece.
- **Alternativas descartadas:** ninguna planteada.
- **Estado:** Vigente
- **Relacionada con:** `.claude/agents/security.md` §5b, manual §2 etapa 10, commit e02ace9 → VEGU

### D-043 — 2026-11-30 — Autorrevisión de los breakers
- **Decisión:** breaker-user y breaker-code: 12 puntos (§3b) en 2 rondas, corriendo otra vez las reproducciones: matriz de cobertura por categoría, cada variante en prosa corrida (L-034), 3 corridas por reproducción, código completo que corre solo, gravedad razonada con impacto y probabilidad (alimenta la ficha, D-030); un punto propio para cada uno. Tope de ~5 min por intento (L-077). El Manager verifica la matriz en la 9c y revisa impacto y probabilidad como punto de partida, no como resultado.
- **Razón:** sus hallazgos se vuelven trabajo directo; los errores caros son la reproducción que no muestra lo dicho, la gravedad inflada y el barrido corto.
- **Alternativas descartadas:** ninguna planteada.
- **Estado:** Vigente
- **Relacionada con:** `.claude/agents/breaker-user.md` y `breaker-code.md` §3b, manual §10, commit e494de5 → VEGU

### D-044 — 2026-11-30 — Autorrevisión del debugger
- **Decisión:** 10 puntos (§2b) en una sola ronda con ~10 % del tiempo máximo reservado; el central: las otras explicaciones se descartan con un experimento. Si un punto queda en ❌ sin tiempo, el veredicto baja un nivel ("confirmada" → "probable"). El Manager corre la prueba en rojo antes de aceptar una causa confirmada. Es preventiva (aún no hay `DBG`): se revisa tras el primero.
- **Razón:** el error típico de una investigación es quedarse con la primera explicación; un "confirmada" equivocado manda a corregir lo que no es.
- **Alternativas descartadas:** 2 rondas (se comen el tope de tiempo).
- **Estado:** Vigente
- **Relacionada con:** `.claude/agents/debugger.md` §2b, manual §11, commit 2042c36 → VEGU

### D-045 — 2026-11-30 — Retrospectiva de agentes en el cierre de cada slice
- **Decisión:** los agentes no aprenden solos (el modelo no cambia entre sesiones); mejora lo que leen. En cada cierre de slice (manual §9.8): (1) qué se escapó y qué agente debió atraparlo; (2) qué punto no sirvió (sin ❌ ni escapes en 3 slices → candidato a salir: las listas también se podan); (3) si el cambio anterior funcionó. Los cambios a las definiciones llevan ficha de evaluación y los aprueba el usuario; quitar un punto también. Los agentes nunca editan su propia definición.
- **Razón:** cerrar el ciclo con evidencia (las métricas de autorrevisión) en vez de solo acumular lecciones y puntos.
- **Alternativas descartadas:** que cada agente reescriba sus instrucciones (se ablanda a sí mismo y se deforma sin que nadie lo note).
- **Estado:** Vigente
- **Relacionada con:** manual §9.7 y §9.8, D-030, commit 33f62ab → VEGU

### D-046 — 2026-12-01 — Corrección del plan de VS-004 tras la prueba en seco de la autorrevisión
- **Decisión:** antes de construir, el planner pasó su lista de 16 puntos sobre el plan aprobado, sin cambiarlo (14 ✅, 2 ❌). El usuario aprobó corregir: (A) cada lote trae `Estimación · referencia` con piezas medidas por el Manager con `git show --shortstat` (a6f81c6, dfb5ba4, de855b0, 812bfc8); (B) `contrast` (con su `luminance` privada y el corte sRGB `0.04045`) pasa a `tests/e2e/color-helpers.ts` y `KEYBOARD_LIMIT = 417` a `tests/e2e/field-helpers.ts`, y las copias viejas (`group-look`, `colored-text`, `didactic-screen`) las importan; (C) F-006 §3 y VS-004.md §8 dicen que el cambio de modo con el aviso entra en P-6. Aclaración del Manager en la construcción (pregunta del tester): en plan §5.2 manda la tabla, `ª` y `º` no avisan y `hasForeignLetter` reutiliza la condición del filtro. Las 8 ideas del planner sobre su propia lista van a la retrospectiva de VS-004. `cross-spawn` crítico (solo desarrollo) queda como deuda DT-025.
- **Razón:** fichas D-030: A, B y C "Ahora" por urgencia y costo bajo (antes de construir); las ideas sobre la lista y la dependencia, "Deuda" (riesgo Alto, sin urgencia).
- **Alternativas descartadas:** exportar las ayudas desde donde estaban y dejar la duplicación como deuda; quitar `cross-spawn` antes del lote 1 en un cambio aparte.
- **Estado:** Vigente
- **Relacionada con:** D-035, D-038, D-030, L-042, commits 52fcee7 (main) y 50040f7 (rama), DT-025

### D-047 — 2026-12-01 — Cierre de VS-004: hallazgos a deuda y C-016 reemplazada
- **Decisión:** VS-004 se fusiona (PR #5, `cf84411`, v0.007.000) después de 1 ronda y sin correcciones: BRK-C-1 = BRK-U-2 (invisible raro pegado a una letra) → DT-026; BRK-U-1 (tono de piel suelto) → DT-027, con la regla por definir; H1 del reviewer (borde perdido de TC-047) → DT-028; H2 se suma a DT-022. C-016 sale y la reemplaza C-018 (letra ajena → no entra nada, aviso y se borra todo); C-011 cambia su "Cómo se aplica". A-002 (5 s) queda validado. La aceptación es del commit `b7d598c`, sin fotos del iPhone (las respuestas del usuario punto por punto son la evidencia).
- **Razón:** fichas D-030: impacto alto o bajo, probabilidad baja y costo medio o bajo, sin urgencia (reglas 4 y 5). Los hallazgos ya existían en `main` como pérdida de una letra en silencio. C-016 tenía `Revisar el: Al construir VS-004` (D-006, D-033).
- **Alternativas descartadas:** corregir BRK-C-1 en una ronda 2 (~1 línea en `inputFilter.ts`, riesgo Alto) antes del reviewer.
- **Estado:** Vigente
- **Relacionada con:** D-030, D-032, D-033, D-006, C-016, C-018, DT-026, DT-027, DT-028, `VS-004/reports/clasificacion-9c.md`

### D-048 — 2026-12-02 — Cambios de la retrospectiva de VS-004 a las definiciones de los agentes
- **Decisión:** se amplían tres puntos existentes de autorrevisión, sin agregar filas: architect punto 9 (cada regla "en silencio", "sin aviso" o "se ignora" lleva un `TC` con lo ignorado pegado a algo que sí entra); tester punto 6 (al reescribir una prueba vieja cuyo resultado cambia, el borde que vigilaba sigue vigilado con otro caso); planner punto 13 (con el lote entero en rojo, el "terminado" de cada paso es su propio verde y "E2E completa en verde" va al cierre del lote).
- **Razón:** fichas de `VS-004/reports/clasificacion-9c.md` (R-1 y R-2 regla 4; R-3 por fallo repetido, §9.6). Ampliar un punto mantiene "los 16/15 puntos" que citan el playbook y los reportes.
- **Alternativas descartadas:** filas nuevas (obligan a cambiar las cuentas en 6 lugares); dejarlo solo como lecciones (L-090 ya se había repetido).
- **Estado:** Vigente
- **Relacionada con:** D-045, L-090, L-098, DT-026, DT-027, DT-028, commit ebc26c8

### D-049 — 2026-12-02 — Alcance de VS-005
- **Decisión:** solo F-007 (botón grande para borrar todo); DT-003 queda fuera como deuda con disparador. P-1 lo borrado no se recupera (deshacer y rehacer no cambian nada); P-2 sin confirmación; P-3 con el campo vacío el botón se ve igual y tocarlo no cambia nada; P-4 el aviso se queda hasta cumplir A-002 desde que apareció y el botón nunca lo dispara ni lo reinicia; P-5 siempre cursor en el campo vacío y teclado abierto; P-6 el zoom por doble toque espera a la foto de TC-114.
- **Razón:** slice pequeña y de valor inmediato; todas según la recomendación del architect.
- **Alternativas descartadas:** atender DT-003 aquí (ficha D-030: impacto Medio, probabilidad Baja, costo Alto); un botón "recuperar" (otra feature).
- **Estado:** Vigente
- **Relacionada con:** F-007, `VS-005/reports/architect.md`, DT-003, D-033, D-017, commit ee41f17

### D-050 — 2026-12-02 — Diseño de VS-005
- **Decisión:** `ClearButton` con el texto `Borrar` y un borrador de tablero (`ICONS.eraser`), arriba a la derecha en la fila del título (`TitleRow`, la etiqueta pegada a la fila); verbo "Borrar" para toda la app; presionado en `--color-text` / `--color-bg`; tokens `--size-touch-button`, `--size-button-icon`, `--focus-ring-width` y `--focus-ring-offset`. La opción B (al lado del campo) queda descartada y su maqueta solo como registro.
- **Razón:** la opción A es la única que mantiene la frase de 50 en 2 líneas y los 4 grupos a la vista con el teclado abierto (D-021), con ≈ 10 px de margen; el aviso nunca tapa el botón.
- **Alternativas descartadas:** opción B (≈ 40 caracteres en 2 líneas); `Borrar todo` (justo a 320 px); papelera (se lee como "botar a la basura").
- **Estado:** Vigente
- **Relacionada con:** F-007 §5, `design-system.md`, D-021, D-034, commit 4b08f5f

### D-051 — 2026-12-02 — Plan de VS-005 aprobado
- **Decisión:** 9 pasos en 3 lotes (P-1 · P-2 a P-4 · P-5 a P-9), ~85 líneas de app, sin dependencias ni archivos nuevos en `src/`. `clearAll()` en `src/main.ts` vacía el campo, `acceptedText` y la selección y marca `isHistoryStale`; el foco se mantiene con `mousedown` + `preventDefault()` y `textField.focus()` en `click` (MDN, Context7); si eso impide ver el presionado, manda P-5. Comprobación temprana en el iPhone al cerrar el lote 2. El usuario acepta que deshacer quede apagado después del primer `Borrar` (consecuencia de P-1 y DT-003).
- **Razón:** el plan pasó la autorrevisión de 16 puntos y la verificación del Manager (etapa 4a).
- **Alternativas descartadas:** partir el lote 3 en dos (una sesión más sin ganancia).
- **Estado:** Vigente
- **Relacionada con:** D-049, D-050, L-090, DT-003, commit e85265b

### D-052 — 2026-12-02 — Sandbox y guardas del Manager: solo en VEGU
- **Decisión:** el sandbox (T-010) y las guardas mínimas con reglas `deny`/`ask` de `settings.json`, para todos y solo para el Manager (T-011, lo que se esbozó como MANT-003), se trabajan exclusivamente en VEGU. En Contapp no se cambia nada (ni modo de permisos ni `settings.json`) hasta que VEGU lo entregue.
- **Razón:** el riesgo real de Contapp es bajo (sin datos, servidor ni secretos); las guardas de los agentes, los worktrees y la CI ya cubren lo probable, y la regla sirve para todos los proyectos. Hallazgos: el sandbox de Claude Code no funciona en Windows nativo; las reglas `deny` valen en todo modo, incluso `bypassPermissions`.
- **Alternativas descartadas:** MANT-003 en Contapp después de VS-005; migrar a WSL2 para usar el sandbox (mudanza grande sin cambio de riesgo).
- **Estado:** Vigente
- **Relacionada con:** T-010, T-011, code.claude.com/docs/en/permission-modes, /permissions, /sandboxing

### D-053 — 2026-12-03 — Cierre de VS-005
- **Decisión:** VS-005 se cierra en la ronda 1 sin volver al coder. Fichas D-030 aprobadas por el usuario: S-2 (un teclado que sigue componiendo después de `Borrar` podría devolver la letra) queda como borde que espera junto al dictado (`VS-005.md` §6); S-1 (toque al lado del botón en WebKit de Playwright, cubierto por el riesgo aceptado "Toque accidental") y S-3 (pegado sintético con saltos, no es de VS-005) se descartan; la captura del botón en dos líneas que propuso el designer se descarta (TC-112 lo mide). H1 del reviewer (`openUntouched` copia `openApp`) se suma a DT-022. El usuario aceptó la slice en el commit `f6b08c2` con la comprobación del iPhone 8 de 8 de palabra, sin fotos, y la versión 0.008.000.
- **Razón:** ningún hallazgo confirmado; las sospechas son de probabilidad baja o del navegador, sin arreglo verificado; la fusión no cambia lo que el usuario probó.
- **Alternativas descartadas:** un mini-lote para S-2 (sin técnica verificada ni forma de probarlo fuera del iPhone con otro teclado); pedir fotos antes de aceptar (como en D-047, el usuario confirmó de palabra).
- **Estado:** Vigente
- **Relacionada con:** D-030, D-047, D-051, `VS-005/reports/clasificacion-9c.md`, PR #6 (fusión `2b13652`)

### D-054 — 2026-12-03 — Alcance de VS-006
- **Decisión:** VS-006 con F-008 y F-009 y un esbozo de 10 pasos (el paso 7, wifi sin internet, se queda). P-1 nombre bajo el ícono `Contapp`; P-2 el designer trae 2 o 3 opciones de dibujo con el estilo C2 y el usuario elige; P-3 con internet, al abrir se ve siempre la última versión publicada; sin internet, la última abierta con internet; nunca cambia mientras está abierta y nunca una mezcla de versiones; P-4 sin aviso de "sin conexión"; P-5 sin Android (borde que espera); P-6 al volver desde otra app sin cerrarla, todo queda como estaba; P-8 entra solo "con la copia guardada, las 4 imágenes siempre se ven" y el corte a mitad de la primera carga espera; P-9 DT-004 fuera. A-003 = 3 s.
- **Razón:** slice pequeña, centrada en el iPhone del usuario y sin texto nuevo en la pantalla del niño; todas según la recomendación del architect.
- **Alternativas descartadas:** abrir siempre con la copia y ver la versión nueva la vez siguiente (confunde en la aceptación); aviso de versión nueva o de sin conexión (más texto para el niño); paso manual en Android; pagar DT-004 aquí.
- **Estado:** Vigente
- **Relacionada con:** F-008, F-009, `VS-006/reports/architect.md`, D-031, A-003, commit 5b8690e

### D-055 — 2026-12-03 — C-010 permite guardar una copia de la app
- **Decisión:** para usarla sin internet, el celular puede guardar una copia de la app (sus archivos, todos de la dirección de la app); nunca lo escrito. Aclara C-010, no la cambia: las pruebas de "no se guardó nada" pasan a exigir copias solo de la app y sin lo escrito, y lo demás (almacenamiento, cookies, bases de datos) en 0.
- **Razón:** sin una copia en el celular es imposible abrir sin internet; C-010 trata de no guardar lo escrito ni tener cuentas.
- **Alternativas descartadas:** no guardar nada y sacar F-009 del roadmap.
- **Estado:** Vigente
- **Relacionada con:** C-010, F-009 (CA-72, TC-125), `VS-006.md` §7 (`expectNothingStored`)

### D-056 — 2026-12-03 — Diseño de VS-006
- **Decisión:** ícono `AppIcon` opción C «a b 1» (a roja, b azul, 1 naranja sobre la pizarra oscura, 180 × 180 sin transparencias); la pantalla no cambia, a pantalla completa empieza debajo de la zona de la hora (título y `Borrar` a 55 px en 390 y a 28 px en 320); mientras abre, pantalla lisa de `--color-bg` sin destello; sin textos nuevos. P-D2 (a): a 320 px con el teclado abierto se exigen `Borrar` y la línea donde se escribe; las 4 fichas a 320 son borde que espera ("Ver bien en otros tamaños"). TC-117: límite del teclado a 390 de 532 a 486 px (barra ⌃ ⌄ Listo) y 298 a 320.
- **Razón:** la C dice lo que hace la app con los colores que el niño ya conoce; achicar todo para 320 cambia D-010 y D-022 por un caso de probabilidad baja (fichas D-030).
- **Alternativas descartadas:** A «Aa 1» (se parece a muchas apps de texto), B las cuatro fichas (muy cargada a 60 px); exigir las 4 fichas a 320.
- **Estado:** Vigente
- **Relacionada con:** F-008 §5, F-009 §5, `design-system.md` §5, §7, §9, commits 6f506d1 y 75ea26f

### D-057 — 2026-12-03 — Plan de VS-006
- **Decisión:** plan de 10 pasos en 4 lotes (~145 líneas): lote 1 manifiesto, `apple-touch-icon` y `theme-color` por modo; lote 2 ayudante propio (`src/serviceWorker.ts` → `/sw.js`, `src/offlineCopy.ts`, `vite.config.ts`) que guarda la copia entera de cada versión; lote 3 espera máxima `NETWORK_WAIT_MS` = 2500 ms y versión nueva; lote 4 prueba publicada y lista del iPhone. Respuestas del usuario: Q-1 WebKit corre el ayudante en Windows (prueba de humo del Manager), Linux se comprueba con la primera subida del lote 2; Q-2 `src/offlineCopy.ts` entra a la mutación (amplía D-020); Q-3 versión de prueba temporal `Contapp 2` en la preview para el iPhone; Q-4 2500 ms. Zona del coder ampliada con `public` y `vite.config.ts`.
- **Razón:** sin dependencias (vite-plugin-pwa abre por defecto con la copia, P-3 b descartada); 2500 ms deja 0,5 s para dibujar dentro de A-003.
- **Alternativas descartadas:** `vite-plugin-pwa`; imágenes de arranque sin documentación vigente (las decide la grabación del lote 1); `setOffline`/`route` de Playwright.
- **Estado:** Vigente
- **Relacionada con:** `VS-006/plan.md`, `VS-006/evidence/humo-service-worker.md`, D-020, A-003, commits 2814ab7 y 0dbf733

### D-058 — 2026-12-04 — Destello blanco en oscuro como borde que espera
- **Decisión:** el destello blanco que el usuario vio en su iPhone al abrir Contapp desde el ícono en modo oscuro (R-3, F-008 §5.5) no se corrige en VS-006: queda en "Bordes que esperan" (`VS-006.md` §6). Se hace cuando haya documentación vigente de Apple sobre las imágenes de arranque (`apple-touch-startup-image`) o si el usuario nota que molesta a los niños.
- **Razón:** ficha D-030: impacto Bajo (< 1 s, no cambia conteos ni pierde nada), probabilidad Alta (cada apertura en oscuro), costo Medio-alto (una imagen por tamaño de iPhone y modo, sin documentación vigente, podría no servir), sin urgencia. La escala de la ficha no tiene fila exacta para "Bajo con probabilidad Alta": el veredicto fue criterio del Manager, dicho al usuario.
- **Alternativas descartadas:** mini-lote de imágenes de arranque ahora.
- **Estado:** Vigente
- **Relacionada con:** D-056, F-008 §5.5, `VS-006/plan.md` R-3, `VS-006/evidence/comprobacion-iphone-lote1.md`, commit 3f07857

### D-059 — 2026-12-04 — Ajustes del lote 2 de VS-006
- **Decisión:** (1) P-5: TC-125 sin conexión usa `typed: ["casa"]` más la copia idéntica byte por byte a la tomada antes de escribir, en vez de `typed: ["casa", "sol"]`; (2) P-6: TC-126 exige ninguna petición con "casa" ni "sol" y que cada petición sea un `GET` sin cuerpo de `/`, `/sw.js` o un archivo que la página nombra, en vez de "sin ca ni sa"; (3) la mejora futura del designer (capturas `f009-estado-1-*` con el campo enfocado por la prueba) se corrige con `await app.field.blur()` en el trabajo A del tester del lote 3.
- **Razón:** la hoja de estilo construida contiene "sol" (`solid`) y toda petición lleva `Safari` en `User-Agent`: las comprobaciones del plan serían rojas para siempre; las nuevas son más estrictas. El `blur()` sale gratis con el lote 3, que vuelve a tocar `captures.spec.ts`.
- **Alternativas descartadas:** dejar el plan como estaba (pruebas imposibles); corregir el `blur()` en un mini-lote aparte.
- **Estado:** Vigente
- **Relacionada con:** `VS-006/plan.md` P-5 y P-6 (commit 0b76757), `VS-006/reports/tester.md` (Lote 2, preguntas 1 y 2), `VS-006/reports/designer.md` (Revisión visual lote 2, hallazgo 1)

### D-060 — 2026-12-04 — Preguntas del tester del lote 3 de VS-006 como bordes que esperan
- **Decisión:** las tres preguntas del tester A del lote 3 quedan como bordes que esperan en `VS-006.md` §6, sin construirse en VS-006: (1) una versión que cambia solo el manifiesto o el ícono con la misma página sigue entregando los viejos (disparador: cambiar el ícono o el nombre); (2) la primera copia, al instalarse el ayudante, solo exige `ok` y no `basic` ni misma dirección (R-5); (3) si el iPhone corta al ayudante entre guardar la copia nueva y borrar la vieja, quedan dos y sin internet podría abrir la anterior.
- **Razón:** fichas de evaluación con impacto Bajo o Medio y probabilidad Baja; la 3 salía barata con P-8, pero el usuario prefirió no ampliar el contrato del plan aprobado.
- **Alternativas descartadas:** construir la 3 junto con P-8 (recomendación del Manager: "Ahora, solo si sale con P-8").
- **Estado:** Vigente
- **Relacionada con:** `VS-006/reports/tester.md` (Lote 3, preguntas 1 a 3), `VS-006.md` §6 (commit 1a62d8a), D-057

### D-061 — 2026-12-04 — Cierre de VS-006 sin ronda 2
- **Decisión:** (1) Nivel Alto para la revisión de cierre. (2) Primero la revisión de cierre y después P-10 sobre la versión final. (3) Los 4 hallazgos de los breakers (iguales en caja negra y blanca) esperan: H1 → DT-029 (dos aperturas cruzadas dejan el celular sin copia), H2 → DT-030 (versión nueva sin sus archivos), H3 → DT-031 (abrir un archivo de la app en Safari), H4 → borde que espera en `VS-006.md` §6 (red siempre lenta); disparador común: antes de publicar una versión nueva después de VS-006. (4) Reviewer y security: R1 y R2 como notas en DT-020 y DT-022, R3 → DT-032 (prueba de `isAppPage`), S1 y S2 como notas en DT-031 y DT-004. (5) Punto 13 de P-10 con la opción A: versión temporal "Contapp 2" (`84e363a`, CI en rojo esperado) y vuelta en `36e3890`. (6) Aceptada en `929fee9`, fusionada en `ef48994` (PR #7), v0.009.000.
- **Razón:** fichas D-030: impacto Alto con probabilidad Baja y costo Medio (regla 4) o impacto Medio (regla 5); los hallazgos solo pasan al publicar una versión nueva, VS-006 es la última slice del roadmap y en producción ningún celular tenía copia vieja. El punto 13 con el mismo nombre no prueba nada (L-143).
- **Alternativas descartadas:** corregir H1 y H2 en un mini-lote (una ronda más y repetir breakers); P-10 antes de la revisión (repetirla si cambiaba código); punto 13 sin cambio visible, o solo con TC-128 automática.
- **Estado:** Vigente
- **Relacionada con:** D-030, D-054, D-055, D-057, D-058, D-060, DT-029 a DT-032, `VS-006/reports/clasificacion-9c.md`

### D-062 — 2026-12-04 — Cierre del proyecto con dos informes y la skill `project-close-report`
- **Decisión:** (1) Al cerrar el proyecto se hacen dos informes HTML: `_project/stakeholder-report.html` para el patrocinador, que no conoce el método (solo la app: qué hace, limitaciones conocidas en lenguaje sencillo, lo que aún no cubre, sus decisiones pendientes y siguientes pasos; sin horas, sin método, sin VEGU, con una sola línea de respaldo de calidad y con fechas de entrega), y `_project/final-report.html` para la empresa (completo: lo realizado, horas por slice, calidad, deuda, bordes, lecciones y siguientes pasos). (2) Las horas se miden con los commits: bloques separados por más de 1 hora, el tramo va al trabajo que nombra el segundo commit; son un mínimo y la Fase 0 sale "sin medida". (3) La skill `project-close-report` del Manager lo repite en el próximo cierre, con la regla de separación, las fuentes, `hours.py` y la lista de terminado; el `orchestrator-playbook` (§9, paso 9) la propone al terminar la última slice y `AGENTS.md` §4 la ejecuta antes del cierre de sesión. (4) Se lleva a VEGU (T-004).
- **Razón:** el usuario pidió el informe final y luego separarlo por audiencia; sin una regla escrita, la separación se volvería a discutir en cada proyecto. Las horas no estaban medidas igual en todas las slices (VS-001 y VS-002 en horas, VS-003 a VS-006 en días).
- **Alternativas descartadas:** un solo informe para todos (mezcla método y producto para quien no conoce el método); Word o PDF (el usuario eligió HTML); horas declaradas por el usuario (no había registro); poner un número a la Fase 0 (sería inventado).
- **Estado:** Vigente
- **Relacionada con:** D-019, `.claude/skills/project-close-report/`, T-004, L-145

### D-063 — 2026-12-04 — Traslado a VEGU de lo aprendido en Contapp (cierra T-004)
- **Decisión:** lo aprendido en Contapp (108 lecciones `→ VEGU`, D-019, D-030, D-036 a D-045, D-048, D-062 y las skills `change-triage` y `project-close-report`) se llevó a VEGU según la lista `para-vegu.md` (punto por punto: origen, evidencia, veredicto, destino, texto genérico, líneas), en VEGU 2.001.000 a 2.005.000 (lotes 1, 2a, 2b, 3 y 4). Quedan **en espera**, cada uno con su disparador en `VEGU/_vegu/progress.md`: plantillas HTML de la página de avance y de los informes (1.6), la lista de 10 puntos del debugger (2.9; queda una autorrevisión de ronda única contra su método), el tope de tiempo de las corridas E2E de los agentes (4.7) y el sandbox con las guardas del Manager (T-010, T-011, D-052). Los dos ejemplos que nombraban tecnologías quedaron genéricos.
- **Razón:** regla de VEGU: solo entra lo que atrapó un error o ahorró tiempo, con su evidencia; lo que no la tiene espera su disparador.
- **Alternativas descartadas:** copiar los archivos de `.claude/` de Contapp a VEGU (llevan el stack y el dominio); llevar todo sin evidencia (las listas crecen hasta volverse un trámite).
- **Estado:** Vigente
- **Relacionada con:** T-004, T-010, T-011, D-052, `para-vegu.md`, VEGU `v2.001.000` a `v2.005.000`
