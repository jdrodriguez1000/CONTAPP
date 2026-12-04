# Lecciones aprendidas
**Última actualización:** 2026-12-04
**Último ID usado:** L-147

> **Reglas del archivo:**
> - Dos capas: índice por categoría (una línea `L-XXX — lección` por vigente, máx. ~40 líneas) + registro completo (solo se agrega).
> - Categorías: Enseñanza y conteo · Producto y estructura · Herramienta · Datos y supuestos · Proceso y memoria.
> - Formato: `### L-XXX — fecha — título` + `Categoría` · `Etapa` (Construcción / Operación) · `Qué pasó` · `Lección` · `Por qué importa` · `Cómo aplicarla` · `Estado` · `Relacionada con`.
> - Estados: `Vigente` · `Obsoleta` · `Promovida a <AGENTS.md / C-XXX / D-XXX>`. Obsoletas y promovidas salen del índice. Única edición permitida: `Estado`.
> - Se registran errores **y aciertos**; el agente las propone **en el momento** en que ocurren y las registra en el cierre de sesión sin volver a preguntar.
> - Ante un problema, o antes de construir algo, leer el índice de la categoría que toca.
> - **Una lección escrita no basta contra un error que se repite:** si se repite, se ataja en el origen (una guarda, una prueba o una regla) y la lección pasa a `Promovida`.
> - **Marca `→ VEGU`:** toda lección o decisión **de método** (flujo de agentes, memoria, pruebas, proceso; no del dominio ni del stack) lleva `→ VEGU` al final. Al cerrar cada slice se revisan las marcadas y, si tienen evidencia, se llevan a VEGU.

## Índice por categoría (lecciones vigentes)

### Enseñanza y conteo
- L-030 — Toda expresión regular anclada (`^…$`) que juzga un grafema necesita una prueba con un carácter Prepend delante, y el pase completo define el Prepend para cada forma (emoji y tecla)
- L-023 — Un "pase libre" en un filtro (p. ej. "si trae emoji, entra completo") se define por lo que el carácter es en total, no por una parte
- L-001 — Una regla dicha en negativo ("nada de X") se confirma: ¿X no se permite o solo no cuenta en su grupo?
- L-097 — Una regla "solo las letras ajenas avisan; lo demás en silencio" se prueba también con lo que se **une** a una letra sin ser acento (invisibles raros, tono de piel suelto), no solo suelto → VEGU

### Producto y estructura
- L-052 — Para llenar "2 líneas" en una prueba sin depender de la letra, agregar palabras hasta que aparezca la 3.ª línea y quitar la última → VEGU
- L-040 — El espacio con el teclado se mide en la foto convertida a píxeles de la página y se calibra con lo ya construido (SF Pro suma ≈ 10 px)
- L-020 — Para probar un tope de alto en una captura, medir el alto en el límite y pasado el límite, y comprobar que hay texto escondido → VEGU
- L-061 — Antes de pintar texto con colores de grupo, revisar los colores que el sistema pone encima (cursor, selección, emojis a color): el cursor azul del iPhone se leía como una consonante
- L-063 — Una capa que copia la geometría de un campo se prueba comparando píxeles, con una tolerancia calibrada por un corrimiento inyectado que debe hacer fallar la prueba → VEGU
- L-065 — Partir un texto en un `span` por letra le quita el kerning: dos capas que deben coincidir llevan `font-kerning: none` en ambas, y se mide con frases reales en varios anchos → VEGU
- L-072 — Una prueba de deshacer o rehacer necesita un caso en que el texto sí cambie: si el deshacer está congelado, "todo estado es válido" pasa sin repintar → VEGU
- L-059 — Antes de poner una política de seguridad de contenido (CSP), inventariar las fuentes de imagen, también las `data:` dentro del CSS: una CSP estricta borra los dibujos sin error
- L-117 — Mantener el foco con `mousedown` + `preventDefault` también mantiene viva una composición → VEGU

### Herramienta
- L-146 — `msedge --headless` no dibuja más angosto que ≈ 500 px: una captura "de teléfono" a 390 sale recortada; para el ancho del iPhone, `npx playwright screenshot --browser webkit` (L-043) o el celular real → VEGU
- L-131 — Antes de exigir que un texto corto **no** aparezca en archivos o peticiones, comprobar que la propia app no lo contiene ("sol" en `solid`, "sa" en `Safari`); si no, igualdad byte por byte o lista cerrada → VEGU
- L-133 — Una captura que debe verse "igual que el estado X" deja el foco explícito, como en X: una preparación compartida que enfoca el campo produce diferencias que no son de la app → VEGU
- L-134 — Un daño en la referencia de un ayudante (service worker) puede quedar mudo en la primera apertura: cada daño se ve en rojo antes de contarlo como detectado → VEGU
- L-135 — Una prueba de "abre en N s o menos" lleva también la cota inferior que fija el plan: la superior sola deja pasar un tiempo límite de cero → VEGU
- L-086 — Un script inyectado antes de la app (un `input` en fase de captura) sirve al tester de implementación de referencia también para comportamiento: ve sus pruebas en verde sin leer `src/` y detecta contradicciones del plan → VEGU
- L-087 — La herramienta de edición convierte `\uXXXX` en el carácter real; `\u{…}` se conserva: usar siempre `\u{…}` y buscar invisibles después de editar → VEGU
- L-088 — Si la CI falla al instalar WebKit por red de Ubuntu (`apt`, "Resource temporarily unavailable"), es del entorno: se repite una vez con `gh run rerun <id> --failed`, sin tocar el código
- L-089 — La dirección estable de la preview de una rama sale con `vercel inspect <enlace de Vercel del estado del commit>` → "Aliases" (`contapp-git-feature-vs-00-<hash>-…`); ya no hace falta pedírsela al usuario (L-007)
- L-079 — Al dejar como deuda un defecto de corte de línea, se marca el grupo entero expuesto → VEGU
- L-048 — La barra de Vercel de las previews guarda claves en `sessionStorage` y pide a `vercel.live`: la prueba de "nada se guarda" falla por ella; se apaga en las previews, la prueba no se relaja
- L-049 — Un estilo calculado (`mask-image`) dice qué dibujo se pidió, no que se pinte: en la versión publicada se leen los píxeles → VEGU
- L-051 — Varias `expect.soft` con `toHaveCSS` suman sus esperas y pueden agotar el tiempo de la prueba: los valores fijos de estilo se leen juntos y se comparan una vez → VEGU
- L-029 — En `.gitignore`, una carpeta de la raíz va con barra inicial (`/reports/`); sin ella se ignoran todas las carpetas con ese nombre
- L-002 — Ediciones masivas con tildes, emojis y comillas: escribir un script en el scratchpad, no un heredoc en Bash
- L-004 — Las maquetas HTML se verifican con capturas de Edge sin ventana (`msedge --headless --screenshot`), porque el designer no puede abrir un navegador
- L-006 — Si la preview de Vercel "falla", mirar primero `curl -sI`: un 302 a `vercel.com/sso-api` es la protección encendida, no la app
- L-009 — Letras en dos piezas en pruebas: armarlas con `String.fromCharCode(0x0301)` y revisar con `\p{Mn}`
- L-010 — Las capturas simuladas (Windows) no usan SF Pro: lo que cabe se confirma en el iPhone real
- L-011 — La guarda de Bash del coder bloquea `;` en los mensajes de commit → VEGU
- L-015 — El espacio con el teclado abierto en el iPhone se mide restando también las barras de Safari (dirección y "⌃ ⌄ Listo"), no solo el teclado
- L-026 — La dirección única de la preview de un commit sale con `vercel ls contapp -m githubCommitSha=<sha completo>`
- L-039 — Desde ESLint 10, una carpeta donde un agente escribe puede traer su propio `eslint.config.*`: la configuración se fija con `-c` en el script (DT-015) → VEGU
- L-041 — En CSS, el ajuste de un componente para pantalla angosta va en un `@media` después del componente: con igual peso gana la regla que va después
- L-043 — Las maquetas que el designer no puede abrir se verifican con `npx playwright screenshot --browser webkit --full-page` (WebKit, como el iPhone) → VEGU
- L-046 — La guarda de Bash de los agentes no deja escribir la línea `Co-Authored-By` (bloquea `<`, `>` y saltos de línea): sus commits quedan sin atribución → VEGU
- L-054 — Apagar la barra de Vercel solo vale para lo que se publique después: la preview ya publicada se vuelve a publicar (`vercel redeploy`) y se confirma que no carga `feedback.js`
- L-055 — El CSS publicado no es el que se revisa: Vite 8 (Lightning CSS) reescribe `@media` y prefijos según `build.target`; la versión mínima del navegador se decide y se escribe (D-026) → VEGU
- L-058 — Al sacar ayudas de prueba a un archivo compartido, exportar solo lo que otro archivo importa y correr `npx knip` antes del commit → VEGU
- L-067 — Un `vite preview` que quedó vivo en el puerto 4173 hace que Playwright pruebe la compilación vieja (`reuseExistingServer`): antes de una E2E local, puerto libre o `npm run build`; el Manager detiene los servidores de sus corridas → VEGU
- L-069 — Playwright oculta el cursor en las capturas: lo que el diseño fija del cursor se respalda con el estilo calculado (`caret-color`) y una foto del dispositivo → VEGU
- L-075 — Una prueba de un estado intermedio no fija "el valor de antes" sin comprobar que cuadra con lo que se ve en ese momento: TC-083 daba por bueno el defecto BRK-C-1 → VEGU
- L-076 — En este equipo, la E2E completa con 8 procesos agota tiempos (19 de 305) que con 1 proceso pasan: un rojo local por tiempo en la corrida completa se confirma en la CI o con `--workers=1` antes de investigar
- L-083 — La espera del reporte busca un título ASCII exacto con `grep -F`, dicho en el paquete; nunca `.` en lugar de una ñ o una tilde → VEGU
- L-093 — Lo que el contrato pide y no se ve en pantalla (temporizador pendiente) se cuenta, y el contador se prueba primero donde sí hay algo que contar
- L-095 — Las capturas que no deben cambiar entre lotes se comparan por hash: cubre lo que la muestra a ojo del designer no cubre → VEGU
- L-092 — El reloj de Playwright prueba el borde exacto de un temporizador (4999 y 5000 ms) sin esperas: una medida de ±0,5 s deja pasar un aviso de 5,4 s
- L-096 — Una lista de caracteres escrita a mano ("invisibles") sale de la propiedad Unicode completa: un hueco inofensivo se vuelve grave cuando el rechazo cambia de consecuencia (de "no entra" a "borra todo")
- L-103 — WebKit de Playwright no da `-webkit-tap-highlight-color` como estilo calculado: se prueba leyendo el CSS servido y se confirma en el iPhone
- L-104 — Cuando casi toda la suite queda en rojo, un reporter compacto propio (cuenta y agrupa la razón) evita contar a ojo; el Manager borra el archivo temporal → VEGU
- L-105 — La guarda de Bash del tester bloquea `|` también dentro de `--grep "a|b"`: una corrida por grupo → VEGU
- L-106 — `npx knip` en la carpeta principal sin `node_modules` da un resultado falso: se compara en el worktree contra `git grep main`
- L-111 — Con poca memoria, Claude Code detiene las esperas en segundo plano: el agente sigue; se avisa al usuario y se relanza la espera solo si él lo pide
- L-114 — Cambiar de referencia o de daño sin editar entre corridas → VEGU
- L-115 — En WebKit de Playwright, el toque con el dedo alcanza un poco más allá del botón → VEGU
- L-116 — Sin DOM en Vitest, `main.ts` igual se puede sondear con un DOM falso → VEGU
- L-118 — Antes de borrar una carpeta de trabajo, cerrar el pane que vive en ella → VEGU
- L-121 — Playwright documenta service workers solo en Chromium y `route`/`setOffline` no ven al ayudante: antes de planear pruebas sin conexión en WebKit, prueba de humo con control sin ayudante, y la red se corta con un servidor de prueba propio → VEGU
- L-123 — Para una prueba de humo con la carpeta principal sin `node_modules`, se instala la misma versión de la herramienta en el scratchpad, fuera del proyecto
- L-124 — `context.request.get` no pasa por `page.route`/`context.route`: una referencia inyectada que deba verse también por esa vía se envuelve aparte
- L-125 — Un contexto que la prueba crea dentro del proyecto `iphone` hereda `isMobile`: para pintar una imagen de tamaño exacto, `isMobile: false`
- L-127 — La guarda del tester no deja escribir en el scratchpad: para cambiar de daño sin editar (L-114) sirve `--timeout=<n>` leído de `testInfo.timeout` → VEGU
- L-130 — `gh run watch --exit-status` puede salir antes de que termine la corrida: esperar la CI con sondeo de `gh run view --json status,conclusion`
- L-136 — El daño de una prueba de punta a punta sobre el ayudante se activa desde la primera carga: activado después de que el ayudante real se instaló, la prueba pasa en verde → VEGU
- L-138 — Una copia guardada se ataca con aperturas que se cruzan y con un archivo que falla o tarda, no solo con toda la red cortada → VEGU
- L-139 — Un service worker se revisa sin navegador cargándolo en Vitest con `self`, `caches` y `fetch` falsos → VEGU
- L-144 — La comprobación de producción con `test:published` se corre antes de borrar la carpeta de la slice → VEGU

### Datos y supuestos

### Proceso y memoria
- L-147 — Las cifras de un informe salen de un script que se pueda repetir, no de leer a mano una salida larga: así se escaparon "8 días" (eran 9) y "4 bloques" (eran 5) → VEGU
- L-145 — Un informe de cierre se separa por audiencia antes de escribirlo: quien no conoce el método recibe solo el producto; la medida de tiempo se define el primer día y no al final → VEGU
- L-132 — Si el plan pide consultar según el resultado de una herramienta que la guarda del agente no permite (`npx knip` al coder), el plan dice que la corre el Manager, o se ajusta la guarda (amplía L-070) → VEGU
- L-094 — Un control de "sigue igual N s después" necesita un daño que produzca el evento en esa ventana
- L-091 — Una frase del contrato con varios verbos ("escribir, borrar o deshacer no cambian el tiempo") lleva un caso por verbo: faltaba deshacer y lo encontró la autorrevisión del tester → VEGU
- L-085 — Con una lista de autorrevisión nueva, hacer una prueba en seco sobre un entregable ya aprobado antes de construir: el plan de VS-004 tenía 2 huecos y la corrección destapó un tercero (dos `contrast` distintas) → VEGU
- L-090 — Cuando el tester deja en rojo todo un lote en un solo commit, "E2E completa en verde" vale al cierre del lote, no al de cada paso: el plan lo dice así (candidato a punto del planner en la retrospectiva) → VEGU
- L-084 — Una lección que el agente solo lee al iniciar no garantiza que se aplique: se vuelve un punto de su autorrevisión, con evidencia, y otro (el Manager) lo verifica → VEGU
- L-080 — Una prueba que fija un defecto vigente lo dice en su título → VEGU
- L-070 — Si el paquete pide un paso que la guarda del agente no permite (compilar, revisar un puerto, borrar un archivo), el Manager lo hace antes o se ajusta la guarda: el coder llegó a editar `playwright.config.ts` de forma temporal para rodearlo → VEGU
- L-064 — Dos agentes que editan el mismo archivo van uno detrás del otro, y un pane se cierra solo con su etapa aprobada → VEGU
- L-053 — La espera del Manager busca solo el prefijo del título de la sección ("# Lote 3"), no el título completo: una tilde de diferencia la deja esperando sin fin → VEGU
- L-036 — Al permitirle un comando a un agente, se permite el texto exacto: una lista de opciones prohibidas no cierra un comando que pasa opciones a dos programas (npm acepta abreviaturas) → VEGU
- L-037 — Las guardas de Bash son barandas contra errores, no una jaula: un agente que ejecuta código propio las rodea; se dice como riesgo aceptado → VEGU
- L-038 — Una prueba de guarda lee los argumentos reales de la definición del agente y comprueba también que sus comandos de trabajo siguen pasando → VEGU
- L-028 — Antes de encargar un archivo nuevo a un agente, comprobar que está en su zona de escritura → VEGU
- L-032 — Una dependencia nueva se registra como decisión antes de instalarla, y se corre `npm audit` antes y después → VEGU
- L-021 — El rojo de una prueba sobre la versión publicada se corre contra la versión que muestra la pantalla sin el comportamiento, no por número de lote → VEGU
- L-022 — Antes de planear la CI, revisar los minutos de GitHub Actions de la cuenta (son compartidos entre repositorios privados) → VEGU
- L-025 — En una pantalla que reescribe un campo, atacar también "volver atrás" y deshacer/rehacer: escribir y pegar no pasan por el historial del navegador → VEGU
- L-003 — Todo mensaje al usuario va en español de Colombia, también los que siguen a un reporte de agente en otro idioma → VEGU
- L-008 — La guarda de Bash de los agentes bloquea `<` y `>`: sus commits salen sin `Co-Authored-By` → VEGU
- L-014 — Leer la fila de un supuesto en `assumptions.md` antes de citarlo al usuario → VEGU
- L-016 — Durante una slice, los reportes y documentos de la slice se editan solo en su rama: editarlos también en `main` choca al traer `main` → VEGU
- L-017 — Al cerrar cada lote, juntar en una sola lista lo que solo el dispositivo real puede confirmar y pedírselo al usuario en una pasada → VEGU
- L-027 — Un usuario con poca experiencia se pierde entre slices, lotes, pasos y rondas: mapa de ubicación en cada mensaje y página `status.html` con los colores de la app → VEGU
- L-056 — La lista manual del iPhone nombra la dirección exacta, la tecla exacta ("intro", "123") y pide una respuesta por punto; se revisa cada foto antes de darla por buena → VEGU
- L-060 — En un campo que crece, probar que el alto vuelve al del campo vacío por cada camino que cambia el texto (borrar, reemplazar, deshacer, volver atrás), no solo que crece → VEGU
- L-098 — Al reescribir una prueba vieja cuyo resultado pasa a "borra todo", se conserva el borde que vigilaba con un caso que no cambie (un rechazo silencioso); la mutación al cierre lo muestra → VEGU
- L-099 — El trabajo B del tester en la revisión inicial no tiene tarea si las capturas fueron por lote, el designer ya las revisó y la CI está en verde: se salta y se dice → VEGU
- L-100 — Antes de buscar sitio para un control nuevo, medir el espacio libre a los lados (fila del título, junto al campo), no solo abajo, donde el teclado se come el espacio
- L-101 — Al listar pruebas viejas que cambian por un control nuevo, buscar también las que miden espacios y posiciones del elemento que cambia de lugar, no solo las que cuentan controles
- L-120 — Antes de una slice que agrega algo que el navegador guarda, buscar las ayudas de prueba que exigen "nada guardado" (`caches`, `localStorage`): chocan con la feature aunque la regla siga intacta → VEGU
- L-102 — Un cambio de la retrospectiva se mete ampliando un punto existente de la lista: así no cambian las cuentas ("los 16 puntos") que citan el playbook y los reportes → VEGU
- L-107 — El coder corre primero el archivo de pruebas en rojo y lee la aserción; recién después edita (punto 2 de su autorrevisión) → VEGU
- L-108 — Una prueba de un paso que "todavía no hace nada" no termina afirmando lo que el paso siguiente cambia (soltar sobre el botón es un `click`) → VEGU
- L-109 — Para demostrar que una prueba de comportamiento con estado interno muerde, la referencia inyectada pasa por el camino de la app (`input`) o envuelve `setTimeout` (amplía L-086) → VEGU
- L-110 — Un "quedó vacío" se prueba también con un caso que depende del estado interno (un rechazo justo después), no solo con lo que se ve → VEGU
- L-112 — Un deshacer que ya pasó por una reescritura no tiene historial vivo → VEGU
- L-113 — Una prueba de disposición no vigila cada regla CSS del contrato → VEGU
- L-119 — Guardar la salida completa de una corrida que se verifica → VEGU
- L-122 — Lo que la documentación vigente no confirma del dispositivo (color de la zona de la hora, pantalla al abrir) se lleva a una comprobación temprana en el iPhone al cerrar el primer lote, antes de construir lo que depende de ello → VEGU
- L-126 — Los puntos de muestra de un dibujo van también en sus partes curvas: con solo los 5 del plan, tres barras sueltas pasaban por el ícono «a b 1» → VEGU
- L-128 — Tras el reporte de cada agente que corre E2E, el Manager busca y detiene sus procesos `playwright`/`vite` colgados (el agente no puede); un tiempo "cerca del límite" medido con una corrida colgada encima se vuelve a medir solo antes de tratarlo como lento → VEGU
- L-129 — El paquete de un agente cita el plan, no lo resume con otras palabras: un resumen del Manager contradijo el plan (control de P-6 "pasa en rojo") y el tester tuvo que elegir → VEGU
- L-137 — El paso que pide un rojo contra una versión publicada nombra quién lo corre según su guarda → VEGU
- L-140 — Si un paso pide que la prueba publicada "haga lo mismo que" una local, el plan nombra el archivo de ayudas compartido → VEGU
- L-141 — Una condición defensiva dejada a "revisión de código" se separa en lo alcanzable y lo que no: lo alcanzable lleva prueba en el mismo paso → VEGU
- L-142 — Ante un defecto ya aceptado como deuda, preguntar quién más puede provocarlo → VEGU
- L-143 — Una prueba manual de "versión nueva" necesita un cambio que se vea: republicar lo mismo no prueba nada → VEGU

## Registro completo

### L-001 — 2026-11-25 — Confirmar las reglas dichas en negativo
- **Categoría:** Enseñanza y conteo
- **Etapa:** Construcción
- **Qué pasó:** el usuario dijo "nada de letras de otros idiomas". El Manager lo registró como "cuentan como otros", pidió confirmación y el usuario aclaró que **no se permiten** (C-011).
- **Lección:** una regla en negativo admite dos lecturas: no se permite o solo no cuenta en su grupo. Se confirma con un ejemplo concreto ("ça" → ¿1 vocal y 1 otro, o no entra?).
- **Por qué importa:** cada lectura cambia el comportamiento y las pruebas de rechazo.
- **Cómo aplicarla:** ante una regla en negativo, mostrar al usuario el resultado de un ejemplo con cada lectura antes de registrarla.
- **Estado:** Vigente
- **Relacionada con:** C-011

### L-002 — 2026-11-25 — Ediciones masivas con caracteres especiales
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** un heredoc de Bash con un script Python que tenía tildes, emojis compuestos y comillas falló con `unexpected EOF while looking for matching '`; no se modificó nada.
- **Lección:** para ediciones de varios archivos con texto en español y símbolos, escribir el script con la herramienta de archivos en el scratchpad y ejecutarlo.
- **Por qué importa:** evita fallos de comillas y ediciones a medias.
- **Cómo aplicarla:** script en el scratchpad con reemplazos que verifican que el texto original exista (`assert`) antes de reemplazar.
- **Estado:** Vigente
- **Relacionada con:** —

### L-003 — 2026-11-26 — Hablar siempre en español
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** el Manager presentó el resultado del architect y sus preguntas en inglés; el usuario tuvo que pedir "dime lo que debo confirmar en español".
- **Lección:** el idioma del usuario (AGENTS.md: español de Colombia) aplica a todo mensaje, aunque el contexto técnico venga en otro idioma.
- **Por qué importa:** el usuario tiene poca experiencia técnica; un mensaje en otro idioma frena sus aprobaciones.
- **Cómo aplicarla:** antes de enviar un resumen o una pregunta, comprobar que está en español y sin jerga sin explicar.
- **Estado:** Vigente
- **Relacionada con:** AGENTS.md §1

### L-004 — 2026-11-26 — Verificar maquetas con capturas sin ventana
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** el designer no puede abrir navegadores y pidió al Manager confirmar que nada se cortaba. Con `msedge --headless=new --screenshot` y un recorte con PIL, el Manager revisó los estados en claro y oscuro.
- **Lección:** Edge sin ventana da capturas fiables de un HTML local en Windows, sin instalar nada.
- **Por qué importa:** la verificación independiente del Manager no depende de que el usuario abra cada archivo.
- **Cómo aplicarla:** `msedge --headless=new --disable-gpu --hide-scrollbars --window-size=1000,<alto> --screenshot=<png> file:///<ruta>`; recortar por partes si la página es larga.
- **Estado:** Vigente
- **Relacionada con:** VS-001 (diseño)

### L-005 — 2026-11-26 — Varias propuestas para el primer diseño
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** el usuario pidió tres propuestas con modo claro y oscuro; eligió la C y pidió combinarla con la disposición de la B (C2), que aprobó.
- **Lección:** para el sistema de diseño inicial, comparar propuestas concretas lado a lado lleva a una decisión rápida y propia del usuario.
- **Por qué importa:** el sistema de diseño marca todas las slices siguientes.
- **Cómo aplicarla:** en la primera slice con pantallas, pedir al designer 2–3 propuestas con los mismos tokens y ambos modos antes de escribir `design-system.md`.
- **Estado:** Promovida a D-039 (designer §2b, trabajo A punto 4) — 2026-11-30
- **Relacionada con:** D-010

### L-006 — 2026-11-26 — Distinguir la protección de Vercel de un fallo de la app
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** `test:published` contra la preview falló; `curl -sI` mostró `302` a `vercel.com/sso-api`: "Vercel Authentication" seguía encendida (viene encendida por defecto). Al apagarla, la prueba pasó.
- **Lección:** antes de clasificar un fallo de la prueba publicada, mirar la respuesta cruda de la dirección.
- **Por qué importa:** evita mandar al coder un "defecto" que es configuración de la plataforma.
- **Cómo aplicarla:** `curl -sI <dirección> | head -3` antes de `test:published`; `200` = sirve la app, `302` a `sso-api` = protección, `404` = no hay publicación.
- **Estado:** Vigente
- **Relacionada con:** D-013

### L-007 — 2026-11-26 — Cómo obtener la dirección de la preview y su rojo
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** el estado "Vercel" del commit en GitHub solo trae el enlace al panel privado; la dirección pública de la rama se trunca con un código (`contapp-git-feature-vs-00-588149-…`) y no se puede adivinar. Acierto: el rojo de P-2 se corrió contra producción recién importada (404), y el último commit se guardó sin subir para disparar la preview después.
- **Lección:** la dirección de la preview de rama se pide al usuario (panel → *Domains*) una vez; es la misma para todos los push de esa rama.
- **Por qué importa:** ahorra intentos y permite correr `test:published` en cada lote sin volver a preguntar.
- **Cómo aplicarla:** anotarla en la decisión o en `progress.md` al obtenerla; para un rojo "publicado" usar una dirección que aún no tenga la app.
- **Estado:** Obsoleta (2026-12-01): la dirección sale con `vercel inspect`, L-089
- **Relacionada con:** D-013, plan VS-001 P-2

### L-008 — 2026-11-26 — Commits de los agentes sin `Co-Authored-By`
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** el coder no pudo poner la línea `Co-Authored-By: … <correo>` porque la guarda de Bash prohíbe `<` y `>`; lo reportó y no intentó esquivarla.
- **Lección:** la guarda y la regla de atribución chocan; hoy los commits de agentes salen sin la línea (los del Manager sí la llevan).
- **Por qué importa:** la atribución queda dispareja; no afecta a la app.
- **Cómo aplicarla:** al revisar VEGU, decidir si los agentes llevan la línea (y permitirla en la guarda, p. ej. con `git commit -F <archivo>`) o si basta con la del Manager. → VEGU
- **Estado:** Vigente
- **Relacionada con:** `.claude/agents/coder.md`, reporte del coder lote 1

### L-009 — 2026-11-26 — Letras en dos piezas: construirlas con su código
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** al escribir `counting.test.ts`, la herramienta de archivos convirtió los escapes de las marcas combinables en el carácter real; el tester lo detectó buscando `\p{Mn}` y lo corrigió.
- **Lección:** en pruebas con letras en dos piezas, armar la marca con `String.fromCharCode(0x0301)` (o similar) y revisar después con una búsqueda de `\p{Mn}`.
- **Por qué importa:** una "á" en dos piezas se ve igual que en una; la prueba dejaría de probar lo que dice.
- **Cómo aplicarla:** complementa L-002; el tester y el coder lo aplican en cada prueba con tildes en dos piezas.
- **Estado:** Vigente
- **Relacionada con:** L-002, C-014, `tests/unit/counting.test.ts`

### L-010 — 2026-11-26 — Las capturas simuladas no usan la letra del iPhone
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** las capturas del lote 2 se tomaron con WebKit en Windows, que usa Segoe UI en vez de SF Pro; el designer pidió confirmar en el iPhone real que la frase de 100 caracteres cabe (cupo en 4 líneas).
- **Lección:** los saltos de renglón y lo que cabe a 320 px se confirman en la preview con el iPhone real (D-009); la captura simulada solo prueba colores, orden y medidas.
- **Por qué importa:** un texto que cabe en la captura puede cortarse en el celular.
- **Cómo aplicarla:** cuando un lote cambie textos o tamaños, pedir al usuario una prueba concreta en la preview (frase exacta y qué mirar).
- **Estado:** Vigente
- **Relacionada con:** D-009, A-001

### L-011 — 2026-11-26 — La guarda de Bash del coder bloquea `;` en los mensajes de commit
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** un commit del coder se bloqueó por un `;` dentro del mensaje.
- **Lección:** los mensajes de commit de los agentes se escriben sin `; & | < >`.
- **Por qué importa:** ahorra intentos fallidos al coder.
- **Cómo aplicarla:** recordarlo en el paquete del coder; revisar junto con L-008 si conviene `git commit -F <archivo>`. → VEGU
- **Estado:** Vigente
- **Relacionada con:** L-008, `.claude/agents/coder.md`

### L-012 — 2026-11-26 — El tester no puede correr `npm run check`
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** la guarda del tester no incluye `npm run check`, así que no pudo verificar tipos y lint de sus pruebas; el Manager lo corrió antes del commit en rojo (verde).
- **Lección:** antes del commit en rojo del tester, el Manager corre `npm run check` en la carpeta de la slice.
- **Por qué importa:** un rojo con tipos o lint rotos dejaría al coder con una revisión estática fallando que no puede arreglar (no toca `tests/`).
- **Cómo aplicarla:** hasta decidir si se agrega `npm run check` a la guarda del tester (cambio de riesgo alto, lo aprueba el usuario), es paso fijo del Manager. → VEGU
- **Estado:** Promovida a la guarda del tester (`.claude/agents/tester.md`, T-005 / MANT-001, PR #2, 2026-11-26)
- **Relacionada con:** `.claude/agents/tester.md`, reporte del tester lote 2

### L-013 — 2026-11-26 — En las maquetas no van números sueltos
- **Categoría:** Producto y estructura
- **Etapa:** Construcción
- **Qué pasó:** la maqueta de F-001 tenía `14px` escrito a mano en el campo, contra `--space-3` (12 px) de `design-system.md`; el coder tuvo que elegir entre los dos documentos.
- **Lección:** en las maquetas, toda medida va con su token o con un valor de la lista de medidas fijas aprobadas (D-014).
- **Por qué importa:** la maqueta y el sistema de diseño deben decir lo mismo; si no, el coder adivina.
- **Cómo aplicarla:** el designer lo revisa antes de entregar una maqueta.
- **Estado:** Promovida a D-039 (designer §2b, punto 5) — 2026-11-30
- **Relacionada con:** D-014, `_project/design/F-001/mockup.html`

### L-014 — 2026-11-26 — Leer la fila de un supuesto antes de citarlo
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** el Manager le dijo al usuario que A-001 era el tamaño de la letra; al leer `assumptions.md` vio que es el largo máximo (100 caracteres) y lo corrigió con el usuario.
- **Lección:** antes de pedir al usuario que valide un supuesto, leer su fila en `assumptions.md`.
- **Por qué importa:** pedir validar lo que no es hace perder la prueba y confunde al usuario.
- **Cómo aplicarla:** cada vez que un `A-XXX` aparezca en un mensaje al usuario. → VEGU
- **Estado:** Vigente
- **Relacionada con:** A-001

### L-015 — 2026-11-26 — El teclado del iPhone no es lo único que tapa la pantalla
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** F-001 §5.5 calculó que con el teclado abierto (≈ 340 px) y el campo en 2 líneas se veían las 4 fichas. En el iPhone real con Safari, la barra de la dirección y la barra "⌃ ⌄ Listo" se comieron el margen y la segunda fila quedó cortada.
- **Lección:** el espacio visible con el teclado abierto se calcula restando el teclado **y** las barras de Safari; el número final se confirma con una foto del iPhone real.
- **Por qué importa:** un cálculo optimista promete en el diseño algo que el niño no ve.
- **Cómo aplicarla:** el designer de VS-002 parte de la foto de evidencia del lote 3 y deja margen para las barras de Safari.
- **Estado:** Vigente
- **Relacionada con:** L-010, D-015, F-001 §5.5

### L-016 — 2026-11-26 — Reportes de la slice solo en su rama
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** el designer agregó una sección al reporte `designer.md` en `main` y otra en la rama; al traer `main` a la rama, git marcó un conflicto. Se resolvió a mano conservando las dos en orden. En el ajuste del teclado se lanzó al designer en la carpeta de la rama y no hubo conflicto.
- **Lección:** mientras la slice está abierta, sus reportes y documentos (`_project/slices/VS-XXX/**`, sus features) se editan solo en la carpeta de la rama; llegan a `main` con la fusión. Excepción: `tech-debt.md`, que solo se edita en `main`.
- **Por qué importa:** evita conflictos en archivos de solo agregar y que una sección quede en una sola rama.
- **Cómo aplicarla:** al lanzar al designer (u otro agente) sobre documentos de la slice en curso, usar `--cwd` en la carpeta de la slice. → VEGU
- **Estado:** Vigente
- **Relacionada con:** orchestrator-playbook §8

### L-017 — 2026-11-26 — Una sola lista para lo que solo el iPhone confirma
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** el designer dejó en lotes distintos cosas que solo el iPhone real puede mostrar (letra, foco, teclado). En el lote 3 el usuario respondió dos de ellas con una sola foto.
- **Lección:** al cerrar cada lote, el Manager junta en una lista corta lo que solo el dispositivo real confirma y se lo pide al usuario en una pasada, con qué escribir y qué mirar.
- **Por qué importa:** ningún pendiente de L-010 se pierde entre lotes y el usuario prueba una sola vez.
- **Cómo aplicarla:** en el mensaje de "ya puede probar la preview", incluir la lista y pedir una foto. → VEGU
- **Estado:** Vigente
- **Relacionada con:** L-010, propuesta del designer (trabajo C, lote 3)

### L-018 — 2026-11-26 — Caracteres especiales también en el código de la app
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** en el lote 4 la herramienta de escritura del coder convirtió el signo de tecla (`U+20E3`) en el carácter real dentro de una expresión regular de `src/inputFilter.ts`. El coder lo vio y lo dejó como `\u{20E3}`. Es el mismo fallo de L-009, ahora en código de la app.
- **Lección:** todo carácter invisible o combinable en el código (app o pruebas) se escribe con su código (`\u{...}`), y después de escribir se busca `\p{Mn}`, `\p{Me}` y `\p{Cf}` en los archivos tocados.
- **Por qué importa:** un invisible dentro de una regla de filtro no se ve al revisar; la regla haría otra cosa sin que nadie lo note.
- **Cómo aplicarla:** como el fallo se repitió, se propone atajarlo en el origen con una regla automática (lint o una prueba que busque esos caracteres en `src/` y `tests/`); queda como decisión pendiente del usuario.
- **Estado:** Promovida a D-040 (coder §2b, punto 9) — 2026-11-30
- **Relacionada con:** L-009, L-002, `src/inputFilter.ts`

### L-019 — 2026-11-26 — Leer la razón de cada rojo cuando la salida se corta
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** en el trabajo A del lote 4 el tester tenía 43 rojos y la salida completa de Playwright se cortaba en su terminal.
- **Lección:** repetir la corrida por grupos con `--grep` (sin `|`, que la guarda bloquea) para leer la razón de cada fallo.
- **Por qué importa:** un rojo solo vale si falla por la razón esperada; una razón que no se vio no se da por buena.
- **Cómo aplicarla:** el tester lo hace cuando la salida se corta; el Manager confirma el total con `--reporter=dot`. → VEGU
- **Estado:** Promovida a D-038 (tester §2b, punto 7) — 2026-11-30
- **Relacionada con:** PI-5, propuesta del tester (lote 4)

### L-020 — 2026-11-26 — Cómo probar un tope de alto en una captura
- **Categoría:** Producto y estructura
- **Etapa:** Construcción
- **Qué pasó:** en el lote 2 el designer no podía distinguir, con una sola captura, si el campo se había detenido en 5 líneas o todavía no llegaba a su tope. En el lote 4 la prueba midió el alto con 5 y con 8 líneas y comprobó que había texto escondido, y el hallazgo se cerró.
- **Lección:** una captura de un tope mide el alto en el límite, lo vuelve a medir pasado el límite y comprueba que hay contenido escondido.
- **Por qué importa:** una captura de un campo alto sola no prueba que se detuvo.
- **Cómo aplicarla:** el tester lo aplica en toda captura de un límite de tamaño. → VEGU
- **Estado:** Vigente
- **Relacionada con:** `tests/e2e/captures.spec.ts`, propuesta del designer (lote 4)

### L-021 — 2026-11-26 — Contra qué versión se corre el rojo de una prueba publicada
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** el plan pedía el rojo de P-10 contra la preview del lote 1, que no tiene campo. El tester avisó que la prueba fallaría por la pantalla y no por el conteo; se usó la del lote 2 (`bc098a3`) y TC-002 falló justo en `counts after "c"`.
- **Lección:** se elige la versión por lo que muestra (la pantalla completa sin el comportamiento), no por el número de lote.
- **Por qué importa:** un rojo que falla antes de llegar a lo que se quiere demostrar no prueba nada (PI-5).
- **Cómo aplicarla:** el planner lo escribe así en el plan; el Manager revisa la razón del rojo antes de aceptarlo. → VEGU
- **Estado:** Vigente
- **Relacionada con:** plan VS-001 §P-10, propuesta del tester (lote 5)

### L-022 — 2026-11-26 — Los minutos de GitHub Actions son de la cuenta
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** al empezar P-9 el usuario recordó que otro proyecto (BankApp) ya había usado 1.986 de los 2.000 minutos gratis de noviembre; la CI de CONTAPP no habría alcanzado. Se resolvió volviendo público el repositorio (D-016).
- **Lección:** antes de planear la CI se revisa el consumo de la cuenta (`gh api users/<usuario>/settings/billing/usage`) y la visibilidad del repositorio.
- **Por qué importa:** la CI es la red de seguridad de la fusión; si se queda sin minutos, bloquea la entrega.
- **Cómo aplicarla:** el planner lo incluye en el paso de CI de la walking skeleton. → VEGU
- **Estado:** Vigente
- **Relacionada con:** D-016, plan VS-001 §P-9

### L-023 — 2026-11-26 — Un pase libre en un filtro debe ser exacto
- **Categoría:** Enseñanza y conteo
- **Etapa:** Construcción
- **Qué pasó:** el filtro dejaba entrar completo todo carácter que tuviera algo de emoji (U+20E3); por ahí entraron "ç⃣" y "α⃣", y una "c" escrita se volvió "ç⃣" (BRK-C-1 a C-3, BRK-U-3).
- **Lección:** un pase libre se define por lo que el carácter es en total, no porque contenga una parte permitida.
- **Por qué importa:** lo que va pegado a la parte permitida (letras, marcas, invisibles) entra sin revisar y rompe C-011 y C-015.
- **Cómo aplicarla:** el planner escribe las reglas de pase completo con ejemplos de lo que NO debe pasar; el tester los prueba.
- **Estado:** Vigente
- **Relacionada con:** `src/inputFilter.ts`, plan §5.2, propuesta del breaker-code

### L-024 — 2026-11-26 — Bandera `i` en listas cerradas de letras
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** `SPANISH_LETTER` usaba las banderas `iu`; la "ſ" (U+017F) se pliega a "s" y entró (BRK-C-4, BRK-U-6).
- **Lección:** en una lista cerrada de letras se escriben mayúsculas y minúsculas una por una, sin `i`.
- **Por qué importa:** con `u`, `i` acepta letras de otros alfabetos que se pliegan a las de la lista.
- **Cómo aplicarla:** el coder no usa `i` en expresiones de letras permitidas; el reviewer lo revisa.
- **Estado:** Promovida a D-040 (coder §2b, punto 9) — 2026-11-30
- **Relacionada con:** C-011, propuesta del breaker-code

### L-025 — 2026-11-26 — Atacar "volver atrás" y deshacer/rehacer
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** las pruebas de escribir, pegar y recargar pasaban, pero volver atrás restauraba el texto con conteos en 0 (BRK-U-1) y rehacer tras un rechazo metía la "ç" y repetía el texto (BRK-U-2).
- **Lección:** en una pantalla que reescribe un campo, el architect incluye "volver atrás" y deshacer/rehacer en las reglas y el tester los prueba, comparando con un campo sin la app.
- **Por qué importa:** el navegador puede cambiar el campo sin pasar por el camino que se probó.
- **Cómo aplicarla:** agregarlo al catálogo `edge-cases` (uso de la app). → VEGU
- **Estado:** Vigente
- **Relacionada con:** D-017, CA-7, propuestas del breaker-user

### L-026 — 2026-11-26 — Dirección única de la preview de un commit
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** para el rojo de P-10 hacía falta la preview de un commit viejo; la API de despliegues de GitHub no la tiene (L-007).
- **Lección:** `vercel ls contapp -m githubCommitSha=<sha completo>` devuelve la dirección única de ese commit (abre sin iniciar sesión, D-013).
- **Por qué importa:** la dirección de la rama cambia con cada push; para comparar versiones se usa la única.
- **Cómo aplicarla:** el Manager la usa para rojos sobre versiones publicadas.
- **Estado:** Vigente
- **Relacionada con:** L-007, D-013, `evidence/published/p10-publicada.md`

### L-027 — 2026-11-26 — Ubicación siempre visible para el usuario
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** el usuario dijo que se pierde: muchas veces no sabe en qué vertical slice, lote o paso está, ni cuánto lleva y cuánto falta del proyecto.
- **Lección:** la ubicación no puede vivir solo en `progress.md` ni en la cabeza del Manager; hay que mostrarla siempre, en dos niveles: un mapa de 3 líneas al comienzo de cada mensaje con avance (proyecto · construcción/revisión · ahora → sigue) y una página de avance (`_project/status.html`, publicada como artifact) con el camino completo del proyecto: primero la **Fase 0 (entendimiento)**, que es donde arranca todo proyecto, y luego todas las slices, la slice en curso paso a paso y un glosario corto.
- **Por qué importa:** sin saber dónde está, el usuario no puede revisar ni decidir con criterio (rol de tutor de `AGENTS.md`).
- **Cómo aplicarla:** el Manager pone el mapa en cada mensaje con avance y actualiza y republica `status.html` en cada cierre de sesión. La página usa **solo los colores definidos para la app** en su sistema de diseño (claro y oscuro) y marca los estados con símbolos (✓ terminado · ▸ en curso · ○ pendiente), sin colores propios (decisión del usuario, 2026-11-26). Piloto en Contapp; se lleva a VEGU al cerrar VS-001 con la opinión del usuario como evidencia.
- **Estado:** Vigente
- **Relacionada con:** D-019, `AGENTS.md` §1 (perfil del usuario), `_project/status.html` → VEGU

### L-028 — 2026-11-26 — Zona de escritura antes del encargo
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** el mini-lote de herramientas quedó bloqueado porque `stryker.config.json` no estaba en la zona de escritura del coder; lo creó el Manager.
- **Lección:** antes de encargar un archivo nuevo, comprobar en la guarda del agente que puede escribirlo.
- **Por qué importa:** un encargo imposible gasta una vuelta completa del agente.
- **Cómo aplicarla:** el Manager revisa `guard-write-zone` al armar el paquete; si el archivo no entra, lo crea él o lo dice en el paquete.
- **Estado:** Vigente
- **Relacionada con:** D-020, playbook §1 → VEGU

### L-029 — 2026-11-26 — Carpeta de la raíz en .gitignore
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** el Manager pidió ignorar `reports/`; eso habría sacado de git todos los reportes de los agentes (`_project/slices/*/reports/`). El coder lo cambió a `/reports/`.
- **Lección:** una carpeta de la raíz se escribe con barra inicial.
- **Por qué importa:** sin ella, git ignora sin aviso cualquier carpeta con ese nombre.
- **Cómo aplicarla:** revisar cada línea nueva de `.gitignore` contra las carpetas del proyecto.
- **Estado:** Vigente
- **Relacionada con:** D-020

### L-030 — 2026-11-26 — Expresiones ancladas y caracteres Prepend
- **Categoría:** Enseñanza y conteo
- **Etapa:** Construcción
- **Qué pasó:** la mutación dejó vivos 6 mutantes que quitan el `^` de expresiones que juzgan un grafema; un grafema puede llevar piezas antes de la base (Prepend: `U+0600`, `U+0D4E`). El plan definía el Prepend delante de un emoji, pero no delante de una tecla de número.
- **Lección:** toda expresión anclada que juzga un grafema lleva una prueba con un Prepend delante, y toda forma de pase completo define qué pasa con un Prepend.
- **Por qué importa:** sin esa prueba, quitar el ancla pasa en verde y una letra ajena podría entrar (C-011).
- **Cómo aplicarla:** el planner incluye el Prepend en los ejemplos negativos (complemento de L-023); el tester lo prueba. Pendiente en DT-010 y DT-011.
- **Estado:** Vigente
- **Relacionada con:** L-023, DT-010, DT-011

### L-031 — 2026-11-26 — Reescribir un campo: deshacer y selección
- **Categoría:** Producto y estructura
- **Etapa:** Construcción
- **Qué pasó:** tras un rechazo, deshacer y rehacer metían la letra ajena y repetían texto (BRK-U-2); y `applyInput` no podía distinguir pegar "aç" sobre "as" de escribir "ç" sobre "s" porque no recibe la selección.
- **Lección:** si la app reescribe un campo, el plan decide qué pasa con deshacer/rehacer y con la selección antes de construir.
- **Por qué importa:** son comportamientos del navegador que la app rompe sin darse cuenta.
- **Cómo aplicarla:** el planner los pone en §5 de la interfaz; el tester comprueba que la firma de la función distingue los casos antes de fijar pruebas unitarias.
- **Estado:** Promovida a D-037 (planner §3b, punto 13) — 2026-11-30
- **Relacionada con:** L-025, DT-003, plan VS-001 §5.1–§5.2

### L-032 — 2026-11-26 — Dependencias: decisión y npm audit
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** las 4 herramientas de D-020 se instalaron antes de que D-020 estuviera en `decisions.md`, y los avisos de `npm audit` pasaron de 8 a 12 sin que nadie lo anotara en el lote.
- **Lección:** toda dependencia nueva se registra como decisión antes de instalarse, y se corre `npm audit` antes y después.
- **Por qué importa:** así se sabe qué avisos trae cada dependencia (DT-005).
- **Cómo aplicarla:** el Manager registra la decisión al aprobarla (no solo en el cierre) y corre `npm audit` en el lote; el coder no puede correrlo.
- **Estado:** Vigente
- **Relacionada con:** D-020, DT-005 → VEGU

### L-033 — 2026-11-26 — Mutante bloqueante: reproducir antes de abrir ronda
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** el reviewer marcó 2 mutantes "sería bloqueante"; el Manager recomendó una ronda 2 y luego, al ejecutar el filtro con esos casos, comprobó que la app ya se portaba bien: faltaba la prueba, no había defecto. Se registró DT-011 y no se abrió ronda.
- **Lección:** antes de recomendar una ronda por un mutante, ejecutar el comportamiento actual con el caso exacto.
- **Por qué importa:** una ronda en nivel Alto relanza reviewer y security; no se gasta sin defecto real.
- **Cómo aplicarla:** el Manager reproduce cada "sería bloqueante" y le dice al usuario si es defecto o prueba faltante, con su riesgo práctico.
- **Estado:** Promovida a D-041 (reviewer §5b, punto 10, y manual del Manager etapa 10) — 2026-11-30
- **Relacionada con:** DT-011 → VEGU

### L-034 — 2026-11-26 — Reproducciones en prosa
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** el reporte de BRK-U-2 decía que pasaba "al pegar façade y rehacer"; el tester lo corrió y sin deshacer antes no falla.
- **Lección:** toda variante que un breaker describe solo en prosa se corre antes de fijarla como prueba.
- **Por qué importa:** si no, queda un rojo supuesto.
- **Cómo aplicarla:** el tester corre cada variante y anota cuáles no reproducen.
- **Estado:** Promovida a D-038 (tester §2b, punto 11) y D-043 (breakers §3b, punto 5) — 2026-11-30
- **Relacionada con:** BRK-U-2, TC-044 → VEGU

### L-035 — 2026-11-26 — El rojo se comprueba en la aserción exacta
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** en MANT-001 el primer rojo de `guards.test.mjs` fallaba porque la función de la prueba leía las comillas corridas un lugar, no porque la guarda bloqueara `npm run check`. Con la guarda nueva siguió fallando y así se descubrió.
- **Lección:** el rojo se comprueba leyendo la aserción y el valor exactos que fallan; además, el rojo se vuelve a correr contra la versión vieja después de corregir la prueba, y se prueba quitar la pieza nueva para ver que la prueba lo nota.
- **Por qué importa:** un rojo por la razón equivocada hace pasar por buena una prueba que no prueba nada (PI-5).
- **Cómo aplicarla:** el Manager y el tester citan en el reporte la línea y el mensaje del rojo (p. ej. `npm run check -- -- -o … (0 !== 2)`).
- **Estado:** Promovida a D-038 (tester §2b, punto 7) y D-040 (coder §2b, punto 2) — 2026-11-30
- **Relacionada con:** MANT-001, commits 7ebfe6d y bf9b4b1 → VEGU

### L-036 — 2026-11-26 — Un comando permitido se permite exacto
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** al dar `npm run check` al tester se prohibió `--fix`; security encontró en dos rondas más opciones que escriben archivos o ejecutan código (`-o`, `-c`, `--prefix`, `--script-shell`, `--node-options`…) y que npm acepta abreviaturas (`--prefi`).
- **Lección:** al permitirle un comando nuevo a un agente se pregunta si alguna opción (de npm y de lo que npm llama, después de `--`) escribe, carga configuración o ejecuta código; si el agente no necesita variantes, se permite el texto exacto.
- **Por qué importa:** una lista de prohibidos siempre deja otra salida.
- **Cómo aplicarla:** marca de comando exacto en la guarda (DT-012) y revisar las opciones antes de proponer el cambio.
- **Estado:** Vigente
- **Relacionada con:** DT-012, MANT-001 → VEGU

### L-037 — 2026-11-26 — Las guardas son barandas, no una jaula
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** security mostró que el tester ya ejecuta código propio con vitest y playwright, así que puede rodear sus tres guardas si lo intenta a propósito.
- **Lección:** las guardas de Bash detienen errores, no a un agente que desobedece; donde un agente ejecuta código que escribe, se dice como riesgo aceptado en lugar de suponer que la guarda lo cubre.
- **Por qué importa:** evita confiar en una protección que no existe.
- **Cómo aplicarla:** registrar el riesgo (DT-014) y revisar en cada diff de `tests/` los imports de `node:fs` y `node:child_process`.
- **Estado:** Vigente
- **Relacionada con:** DT-014 → VEGU

### L-038 — 2026-11-26 — Probar la guarda real y lo que debe seguir pasando (acierto)
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** `guards.test.mjs` lee los argumentos reales de `tester.md` (`agentGuardArgs`) en vez de una copia, y comprueba que `npm run test:unit` y `npx playwright test … --project=iphone` siguen permitidos.
- **Lección:** la prueba de una guarda usa la definición real del agente y prueba tanto lo bloqueado como los comandos de trabajo del agente, sobre todo los que se parecen a lo prohibido (`--output=` frente a `-o`).
- **Por qué importa:** un cambio en el `.md` rompe la prueba; una guarda demasiado estricta no falla en la revisión sino a mitad de una slice.
- **Cómo aplicarla:** reusar `agentGuardArgs` para coder, reviewer y security; DT-018 agrega el comando de capturas.
- **Estado:** Vigente
- **Relacionada con:** MANT-001, DT-018 → VEGU

### L-039 — 2026-11-26 — ESLint 10 carga configuración por carpeta
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** security verificó en la documentación de ESLint 10 que la configuración se busca desde la carpeta de cada archivo: un `tests/eslint.config.js` se cargaría y ejecutaría con `eslint .`, también en la CI.
- **Lección:** la configuración de ESLint se fija con `-c eslint.config.js` en el script y se comprueba que no haya otra fuera de la raíz.
- **Por qué importa:** un agente con zona de escritura podría apagar el lint de esa zona sin que nadie lo note.
- **Cómo aplicarla:** DT-015.
- **Estado:** Vigente
- **Relacionada con:** DT-015 → VEGU

### L-040 — 2026-11-27 — Medir el teclado en la foto y calibrar con lo construido (acierto)
- **Categoría:** Producto y estructura
- **Etapa:** Construcción
- **Qué pasó:** el designer convirtió la foto del iPhone del lote 3 de VS-001 a píxeles de la página (591 px de foto ÷ 390 = 1,516) y comparó dónde termina hoy la 2.ª fila en la foto con su cuenta: así midió 427 px visibles y que SF Pro suma ≈ 10 px.
- **Lección:** el espacio con el teclado abierto se mide en una foto real convertida a píxeles de la página y se calibra contra algo ya construido, no solo se calcula.
- **Por qué importa:** en F-001 §5.5 el cálculo prometió que cabían las 4 fichas y en el iPhone no cabían (D-015).
- **Cómo aplicarla:** toda promesa de "cabe con el teclado" trae su medida desde una foto y su margen de calibración; refuerza L-015.
- **Estado:** Vigente
- **Relacionada con:** L-010, L-015, D-015, F-003 §5.2

### L-041 — 2026-11-27 — Orden de los `@media` en el CSS
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** al planear P-4 y P-5 de VS-002, el planner vio que `src/styles.css` tiene un `@media` de pantalla angosta antes del componente; una regla del componente dentro de ese `@media` pierde contra la regla base que va después, porque pesan igual.
- **Lección:** los ajustes de un componente para pantallas angostas van en un `@media` después del componente.
- **Por qué importa:** sin eso, un cambio de espacios taparía el ajuste de 320 px sin que nadie lo note salvo una prueba.
- **Cómo aplicarla:** el plan de VS-002 lo fija en P-4 ("Orden en el archivo"); el reviewer lo mira en cada diff de `styles.css`.
- **Estado:** Vigente
- **Relacionada con:** `_project/slices/VS-002/plan.md` P-4

### L-042 — 2026-11-27 — Contratos de prueba que no se rompen con cada cambio de pantalla
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** el architect encontró el mismo texto visible exacto de toda la pantalla copiado en 4 archivos de prueba; el planner tuvo que dar las propiedades calculadas del `::before` de la imagen porque el tester no tiene selector para encontrarlo.
- **Lección:** el texto esperado de toda la pantalla vive en una sola función compartida, y un pseudo-elemento que es contrato de prueba lleva en el plan sus propiedades exactas (tamaño, color, máscara).
- **Por qué importa:** cada cambio de texto obligaba a tocar muchos archivos; sin contrato, el tester tendría que leer el código.
- **Cómo aplicarla:** el planner lo pone en "Interfaces públicas"; el reviewer marca como duplicación un texto esperado copiado.
- **Estado:** Promovida a D-037 (planner §3b, punto 13) — 2026-11-30
- **Relacionada con:** DT-008, DT-017 → VEGU

### L-043 — 2026-11-27 — Verificar maquetas con WebKit (acierto)
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** el designer no pudo abrir sus maquetas y pidió confirmar que las imágenes (máscaras CSS con SVG) se veían y que nada se cortaba; el Manager las capturó con `npx playwright screenshot --browser webkit --full-page --viewport-size "1400,900" file:///…` y las revisó.
- **Lección:** las maquetas se verifican en WebKit, el motor de Safari, con la Playwright ya instalada; complementa L-004 (Edge) cuando la técnica depende del navegador.
- **Por qué importa:** una máscara CSS puede dibujarse distinto en Safari que en Edge.
- **Cómo aplicarla:** el Manager captura en WebKit toda maqueta con técnica dependiente del navegador antes de mostrarla al usuario.
- **Estado:** Vigente
- **Relacionada con:** L-004 → VEGU

### L-044 — 2026-11-27 — Pruebas de ancho que dependen de la letra
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** en el lote 2 de VS-002 las pruebas de "cabe a 320 px" exigían columnas de 138 ±1 px, medidas del diseño pensadas para SF Pro. En Windows pasaron (166/166) y en la CI (Linux, letra tipo DejaVu, más ancha) fallaron 9: "Consonantes" ensanchó su columna 4,8 px. El tester ya había anotado el riesgo, pero no se corrió en la CI antes de dar el rojo por bueno. Al corregir, fijar Arial con peso 800 hizo que Windows usara Arial Black: hubo que medir los números en 700 y que la guarda mida también un número.
- **Lección:** lo que exige el criterio ("nada se corta ni se sale") se prueba con la letra de la máquina; las medidas exactas del diseño, con una letra fijada por la prueba, en un peso que tengan todas las máquinas, y con una guarda que compruebe que esa letra se aplicó. Las pruebas de ancho se corren en la CI antes de aceptar su rojo o su verde.
- **Por qué importa:** la letra cambia de máquina en máquina (L-010); sin esto, la CI se pone en rojo por una letra que el usuario nunca verá, o una prueba relajada deja pasar un diseño roto.
- **Cómo aplicarla:** el tester lo aplica a toda medida que dependa del ancho del texto; el planner lo pide en "Interfaces públicas" cuando fija anchos del diseño.
- **Estado:** Promovida a D-038 (tester §2b, punto 10) — 2026-11-30
- **Relacionada con:** L-010, `_project/slices/VS-002/reports/tester.md` (Lote 2 — fallo de la CI y corrección), CI 46009483415 → VEGU

### L-045 — 2026-11-27 — El tester prueba sus pruebas (acierto)
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** en los lotes 1 a 3 de VS-002 el tester, sin leer `src/`, inyectó desde la prueba el CSS del plan (las pruebas pasaron) y luego lo dañó a propósito (dibujos cambiados entre grupos, texto en la imagen, sin el ajuste de 320 px, sin el tope nuevo): cada daño falló con su razón. Así encontró y corrigió errores propios antes del coder.
- **Lección:** una prueba en rojo se valida dos veces: con lo que pide el contrato inyectado y retirado (debe pasar) y con un daño a propósito (debe fallar por la razón correcta).
- **Por qué importa:** una prueba que se detiene en su primera aserción esconde errores en las siguientes; complementa L-035.
- **Cómo aplicarla:** el tester lo hace en todo trabajo A de pantalla y lo reporta en "Prueba de las pruebas"; retira todo lo temporal y lo comprueba con Grep.
- **Estado:** Promovida a D-038 (tester §2b, punto 9) — 2026-11-30
- **Relacionada con:** L-035 → VEGU

### L-046 — 2026-11-27 — La guarda de los agentes y la línea de atribución
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** el coder no pudo terminar sus commits con `Co-Authored-By: … <noreply@anthropic.com>`: la guarda de Bash bloquea `<`, `>` y saltos de línea. Sus commits de VS-002 (`d0de68b`, `58e824e`, `b2fd3e5`, `4de9b70`) quedaron sin esa línea.
- **Lección:** la atribución de commits y la guarda de los agentes chocan; hoy un agente no puede cumplir las dos.
- **Por qué importa:** es una regla de trabajo que el agente no puede cumplir sin rodear la guarda (L-037).
- **Cómo aplicarla:** mientras se resuelve en VEGU, los commits del coder van sin la línea y el Manager lo acepta; la solución (permitir `git commit -F <archivo>` o que el Manager haga esos commits) se decide en VEGU.
- **Estado:** Vigente
- **Relacionada con:** L-011, L-037 → VEGU

### L-047 — 2026-11-27 — Calcular "cabe" en el ancho más angosto de cada tramo
- **Categoría:** Producto y estructura
- **Etapa:** Construcción
- **Qué pasó:** el diseño de VS-002 calculó que todo cabe a 320 y a 390 px, pero el ajuste angosto aplica "menos de 360 px": a 360 px (imagen de 44 px) "100" con su imagen pide ≈ 143 px y la ficha deja ≈ 138. Lo vieron el tester y el designer en el lote 2; el usuario decidió anotarlo como borde que espera.
- **Lección:** al diseñar un ajuste por ancho, la cuenta de "cabe" se hace en el ancho más angosto de cada tramo (aquí 320 y 360), no solo en los anchos de referencia.
- **Por qué importa:** el borde de una regla de ancho es justo donde el diseño queda más apretado.
- **Cómo aplicarla:** el designer lo incluye en la sección de diseño de cada feature con ajustes por ancho; el tester prueba ese borde.
- **Estado:** Promovida a D-039 (designer §2b, punto 7) — 2026-11-30
- **Relacionada con:** L-041, `_project/slices/VS-002.md` §6 → VEGU

### L-048 — 2026-11-27 — La barra de Vercel en las previews guarda datos
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** al correr `published.spec.ts` (lote 4 de VS-002) contra la preview del lote 1, TC-055 falló en `stored in the page`: `sessionStorage` tenía `vc-dt-src`, `vc-mfe-session-cleared` y `__vtkb-hide-key`, claves de la barra de herramientas de Vercel, no de la app. El plan lo preveía como R-4, pero solo por las peticiones a `vercel.live`.
- **Lección:** la barra de Vercel de las previews ensucia tanto las peticiones como el almacenamiento del navegador; se apaga en las previews y la prueba de C-010 no se relaja.
- **Por qué importa:** sin esto, la prueba de "no se guarda nada" falla por algo que el usuario nunca verá en producción, o alguien la afloja y deja de proteger C-010.
- **Cómo aplicarla:** antes del verde publicado, comprobar que la barra está apagada (*Settings → Vercel Toolbar → Preview*); si TC-055 falla, leer primero qué claves o direcciones aparecen.
- **Estado:** Vigente
- **Relacionada con:** C-010, R-4 del plan de VS-002, L-006

### L-049 — 2026-11-27 — Un estilo calculado no prueba que se pinte
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** el tester de VS-002 (lote 4) simuló una cabecera `img-src 'self'`: todo el estilo calculado (`mask-image`, tamaño, color) pasó y la imagen tenía 0 píxeles pintados. Agregó a TC-050, 051 y 053 publicadas una lectura de píxeles.
- **Lección:** en la versión publicada, donde la plataforma pone sus cabeceras, se comprueba lo pintado (píxeles), no solo el estilo pedido.
- **Por qué importa:** una cabecera de seguridad o un SVG dañado dejan la ficha sin dibujo aunque el CSS esté bien.
- **Cómo aplicarla:** toda prueba publicada de una imagen o un dibujo lee sus píxeles (parte pintada y parte vacía).
- **Estado:** Vigente
- **Relacionada con:** L-021, TC-050 → VEGU

### L-050 — 2026-11-27 — El rojo publicado deja capturas viejas
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** el rojo de `published.spec.ts` contra la preview del lote 1 escribió `tc-001`, `tc-002` y `tc-024` en `evidence/published/` con la pantalla vieja. El Manager las borró antes de cualquier commit.
- **Lección:** de una prueba publicada solo se guardan las capturas de un verde completo.
- **Por qué importa:** una captura vieja en la evidencia muestra algo que no es lo aceptado.
- **Cómo aplicarla:** después del rojo, borrar la carpeta de capturas y guardar solo la salida en texto; hacer commit de la carpeta solo tras el verde.
- **Estado:** Promovida a D-038 (tester §3, paso 6, punto 4) — 2026-11-30
- **Relacionada con:** P-6 de VS-002 → VEGU

### L-051 — 2026-11-27 — Comprobaciones suaves de estilo que suman tiempo
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** en el trabajo A del lote 3 de VS-002, varias `expect.soft(...).toHaveCSS(...)` que fallaban esperaron cada una su tiempo y agotaron el de la prueba.
- **Lección:** para valores fijos de estilo, leerlos juntos (`getComputedStyle` en una sola evaluación) y compararlos una vez.
- **Por qué importa:** un rojo que se corta por tiempo no dice cuál medida falló.
- **Cómo aplicarla:** el tester lo usa en pruebas de medidas y colores con muchas propiedades.
- **Estado:** Vigente
- **Relacionada con:** L-035 → VEGU

### L-052 — 2026-11-27 — Llenar "2 líneas" sin depender de la letra
- **Categoría:** Producto y estructura
- **Etapa:** Construcción
- **Qué pasó:** TC-061 (lote 3 de VS-002) necesitaba el campo en 2 líneas; una frase fija ocupa 2 o 3 líneas según la letra de la máquina (L-010).
- **Lección:** para llenar N líneas, agregar palabras hasta que aparezca la línea N+1 y quitar la última.
- **Por qué importa:** la prueba mide lo que dice el criterio en cualquier máquina.
- **Cómo aplicarla:** el tester lo usa en toda prueba que dependa del número de líneas.
- **Estado:** Vigente
- **Relacionada con:** L-044, D-024 → VEGU

### L-053 — 2026-11-27 — La espera busca el prefijo del título
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** el Manager lanzó la espera del designer buscando `# Lote 3 — revision visual` (sin tilde); el designer escribió `revisión`. La espera no lo habría visto nunca; se relanzó buscando solo `# Lote 3`.
- **Lección:** la espera busca solo un prefijo corto y sin tildes (`# Lote N`) que no exista ya en el reporte.
- **Por qué importa:** una espera que no reconoce el reporte deja al usuario sin noticias hasta el tiempo límite.
- **Cómo aplicarla:** antes de lanzar la espera, `grep "^# "` del reporte para elegir un prefijo nuevo y corto.
- **Estado:** Vigente
- **Relacionada con:** playbook §3 → VEGU

### L-054 — 2026-11-27 — Apagar la barra de Vercel no cambia las previews ya publicadas
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** el usuario apagó la barra en *Settings → General → Vercel Toolbar → Pre-Production Deployments: Off*, pero la preview de `fd57232` siguió cargando `vercel.live/_next-live/feedback/feedback.js` y TC-055 falló (7/8). Con `vercel redeploy` la nueva preview no trajo el script y pasó 8/8. La opción estaba en *General*, no en un menú propio como se había anotado.
- **Lección:** el cambio de la barra solo aplica a lo que se publique después; la preview vieja se vuelve a publicar.
- **Por qué importa:** evita volver al tester por un fallo que es de la plataforma (R-4).
- **Cómo aplicarla:** `curl -s <preview> | grep -c feedback.js` antes de correr `test:published`; si da 1, `vercel redeploy <preview>`.
- **Estado:** Vigente
- **Relacionada con:** R-4 del plan VS-002, TC-055

### L-055 — 2026-11-27 — El CSS publicado no es el que se revisa
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** BRK-C-1: `src/styles.css` dice `@media (max-width: 359px)` y el CSS construido trae `@media (width<=359px)`, porque Vite 8 minifica con Lightning CSS para iOS 16.4. Un Safari anterior salta el bloque.
- **Lección:** lo que deba funcionar en un dispositivo concreto se comprueba en el CSS construido, y la versión mínima del navegador se decide por escrito, no la fija la herramienta en silencio.
- **Por qué importa:** una regla de diseño puede no llegar al celular sin que ninguna prueba en un navegador moderno lo note.
- **Cómo aplicarla:** al elegir el stack o en la walking skeleton, decidir la versión mínima del navegador (aquí D-026) y revisar `build.target`.
- **Estado:** Vigente
- **Relacionada con:** D-026, BRK-C-1 (`VS-002/reports/breaker-code.md`) → VEGU

### L-056 — 2026-11-27 — La lista manual del iPhone se escribe para no equivocarse
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** en P-7 el usuario tomó una foto en producción (sin imágenes) en vez de la preview, escribió un espacio en vez de "intro" en el caso c y no respondió el punto 1 la primera vez; hubo que pedir 3 tandas de fotos.
- **Lección:** cada punto de la lista manual lleva la dirección exacta, la tecla exacta y la respuesta esperada; el Manager revisa cada foto (dirección, texto, teclado) antes de darla por buena.
- **Por qué importa:** una foto en el lugar equivocado parece evidencia y no lo es.
- **Cómo aplicarla:** repetir la dirección en cada punto y pedir las respuestas en una tabla punto por punto.
- **Estado:** Vigente
- **Relacionada con:** `VS-002/evidence/iphone-manual.md` → VEGU

### L-057 — 2026-11-27 — Una deuda "junto con otra" se planea con la otra
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** DT-017 decía "se atiende junto con DT-008"; el plan de VS-002 atendió DT-008 en P-1 y DT-017 quedó sin dueño (reviewer, hallazgo 3).
- **Lección:** cuando el plan atiende una DT, busca en `tech-debt.md` las que dicen "junto con" ella y las lista o dice por qué las deja.
- **Por qué importa:** una deuda sin fecha no se atiende nunca.
- **Cómo aplicarla:** el planner hace `grep "DT-XXX" _project/tech-debt.md` por cada DT que atiende.
- **Estado:** Promovida a D-037 (planner §3b, punto 13) — 2026-11-30
- **Relacionada con:** DT-017, DT-020, `VS-002/reports/reviewer.md` → VEGU

### L-058 — 2026-11-27 — Exportar solo lo que otro archivo usa
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** el tester sacó ayudas a `tests/e2e/group-helpers.ts` y dejó `export` en `numberRow` y `Key` sin que otro archivo las use; el reviewer lo marcó Bloqueante y el usuario lo aceptó como deuda (DT-019) para no abrir la ronda 3.
- **Lección:** al crear un archivo de ayudas compartidas, exportar solo lo que se importa en otro archivo y correr `npx knip` antes del commit.
- **Por qué importa:** un `export` sin uso confunde al lector y deja a knip en rojo, así que deja de servir como alarma.
- **Cómo aplicarla:** proponer `npx knip` en el cierre del trabajo A del tester (guarda y checklist), en el mantenimiento que atienda DT-019.
- **Estado:** Vigente
- **Relacionada con:** DT-019, `VS-002/reports/reviewer.md` → VEGU

### L-059 — 2026-11-27 — Inventariar las imágenes antes de una CSP
- **Categoría:** Producto y estructura
- **Etapa:** Construcción
- **Qué pasó:** las 4 imágenes de VS-002 son `data:` usadas como máscara en el CSS; el security avisó que una CSP con solo `img-src 'self'` las borraría sin error visible.
- **Lección:** antes de escribir una CSP se listan todas las fuentes de imagen, incluidas las `data:` del CSS, y la prueba publicada que cuenta píxeles debe seguir en verde.
- **Por qué importa:** la app quedaría sin dibujos en producción sin que nadie lo note.
- **Cómo aplicarla:** al atender DT-004: `img-src 'self' data:` y `test:published` contra la preview.
- **Estado:** Vigente
- **Relacionada con:** DT-004, `VS-002/reports/security.md`

### L-060 — 2026-11-27 — El alto de un campo que crece también debe volver
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** el breaker-user comprobó que el alto del campo vuelve a 82 px al borrar, reemplazar, deshacer, recargar y volver atrás; es lo que movería las fichas sin cambiar ningún conteo. Resistió, pero ninguna prueba del tester lo pedía.
- **Lección:** en una pantalla que se ajusta al texto, probar que el alto vuelve al del campo vacío por cada camino que cambia el texto, no solo que crece.
- **Por qué importa:** un alto que no vuelve tapa los grupos con el teclado abierto.
- **Cómo aplicarla:** agregarlo como idea de ataque en `edge-cases` (uso de la app) y como caso en la slice "Ver bien en otros tamaños".
- **Estado:** Vigente
- **Relacionada con:** `VS-002/reports/breaker-user.md` → VEGU

### L-061 — 2026-11-29 — Los colores del sistema sobre el texto pintado
- **Categoría:** Producto y estructura
- **Etapa:** Construcción
- **Qué pasó:** al diseñar F-004, el designer vio que el cursor azul del iPhone, junto a una "l" o una "t" del azul de Consonantes, parecía otra letra; y que 1️⃣ se dibuja como emoji a color y no toma el morado. Nadie lo había listado.
- **Lección:** antes de pintar texto con colores con significado, inventariar lo que el sistema dibuja encima o en su lugar: cursor, resaltado de selección, agarraderas y caracteres que el sistema dibuja como emoji.
- **Por qué importa:** un color del sistema parecido a un color de grupo le dice al niño algo falso.
- **Cómo aplicarla:** punto del checklist visual del designer cuando una pantalla usa color como significado.
- **Estado:** Vigente
- **Relacionada con:** D-027, `VS-003/reports/designer.md`

### L-062 — 2026-11-29 — Ver el rojo de cada prueba cuando falta el módulo
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** en el lote 1 de VS-003 el archivo nuevo del tester importaba `src/coloredText`, que no existía: el rojo era un solo error de importación (0 pruebas) y `npm run check` cortaba antes del lint.
- **Lección:** cambiar por un momento los imports que faltan por constantes `undefined` con el mismo tipo deja correr cada prueba y el lint; después se restauran los imports.
- **Por qué importa:** PI-5 pide ver que cada prueba falla por la razón correcta, no que el archivo no carga.
- **Cómo aplicarla:** en el trabajo A del tester, cuando las pruebas apuntan a un módulo nuevo. Complementa L-035 y L-045.
- **Estado:** Promovida a D-038 (tester §2b, punto 7) — 2026-11-30
- **Relacionada con:** `VS-003/reports/tester.md` (lote 1) → VEGU

### L-063 — 2026-11-29 — Probar la alineación de una capa encima de un campo
- **Categoría:** Producto y estructura
- **Etapa:** Construcción
- **Qué pasó:** el planner eligió pintar las letras con una capa encima del `<textarea>`; el único riesgo nuevo es que la capa quede corrida respecto del texto real.
- **Lección:** la alineación se prueba comparando píxeles, y la tolerancia se calibra inyectando a propósito un corrimiento que debe hacer fallar la prueba.
- **Por qué importa:** una prueba de alineación que nunca falla no vigila nada (L-045).
- **Cómo aplicarla:** plan de VS-003, P-3; foto temprana en el iPhone al cerrar el lote 2.
- **Estado:** Vigente
- **Relacionada con:** D-028, L-045 → VEGU

### L-064 — 2026-11-29 — Un archivo, un agente a la vez; el pane se cierra con la etapa aprobada
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** las respuestas del usuario tocaban F-004 en secciones del designer (§5) y del architect (§2, §4, TC). El Manager los lanzó uno detrás del otro y no hubo choques (acierto). En cambio, cerró el pane del designer antes de la aprobación del diseño, cuando el playbook §3 pide cerrarlo solo con la etapa aceptada; no hizo falta volver a él.
- **Lección:** dos agentes que editan el mismo archivo nunca van en paralelo; y un pane se cierra solo cuando su etapa está aprobada.
- **Por qué importa:** en paralelo uno pisa lo del otro; un pane cerrado antes de tiempo obliga a relanzar al agente sin su contexto.
- **Cómo aplicarla:** antes de lanzar dos agentes, revisar qué archivos escribe cada uno; cerrar panes después de la aprobación del usuario.
- **Estado:** Vigente
- **Relacionada con:** playbook §2 y §3 → VEGU

### L-065 — 2026-11-30 — El kerning se pierde al partir un texto en letras
- **Categoría:** Producto y estructura
- **Etapa:** Construcción
- **Qué pasó:** en el lote 2 de VS-003, con la capa de referencia del tester, la frase de 50 a 320 px se desalineaba 4,8 % (límite 3 %); a 390 px solo 0,6 %. El campo aplica kerning al texto seguido y la capa, con una letra por `span`, no.
- **Lección:** dos capas de texto que deben coincidir llevan `font-kerning: none` en las dos; la diferencia solo aparece en algunas combinaciones de texto y ancho.
- **Por qué importa:** sin eso la capa se corre y los colores caen al lado de su letra en ciertos anchos.
- **Cómo aplicarla:** en cualquier capa que copie un texto, apagar el kerning en el selector compartido y medir con frases reales a 320 y 390 px.
- **Estado:** Vigente
- **Relacionada con:** D-029, L-063 → VEGU

### L-066 — 2026-11-30 — La implementación de referencia del tester encontró un hueco del plan
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** en el trabajo A del lote 2, el tester inyectó desde la prueba una capa hecha solo con el plan, comprobó que sus 52 E2E pasaban con ella y fallaban con la capa corrida 2 px, y la retiró. Así apareció que al plan le faltaba `font-kerning: none` (acierto).
- **Lección:** antes del coder, las E2E de pantalla se prueban contra una referencia inyectada y retirada: el rojo "no existe el elemento" no demuestra que la prueba se pueda cumplir ni que muerda.
- **Por qué importa:** un hueco del plan se descubre antes de construir, no en una ronda.
- **Cómo aplicarla:** mantenerlo en el trabajo A de cada lote con pantalla; amplía L-045.
- **Estado:** Promovida a D-038 (tester §2b, punto 9) — 2026-11-30
- **Relacionada con:** L-045, L-065 → VEGU

### L-067 — 2026-11-30 — Un servidor viejo en el puerto 4173 da rojos y verdes falsos
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** una corrida E2E del Manager pasó a segundo plano y dejó vivo `vite preview` en el puerto 4173. Con `reuseExistingServer`, el coder probó contra la compilación anterior y vio un rojo falso hasta compilar. El Manager detuvo el proceso (identificado por `netstat` y su hora de inicio).
- **Lección:** antes de una E2E o de capturas en local, el puerto 4173 debe estar libre o la app recién compilada; quien lanza una corrida en segundo plano revisa que no quede su servidor.
- **Por qué importa:** con un servidor viejo la prueba mira otra versión: puede dar un rojo falso o, peor, un verde falso.
- **Cómo aplicarla:** el Manager revisa `netstat -ano | grep :4173` antes de lanzar un agente que corre E2E; proponer un script de `package.json` que no reutilice el servidor (L-070).
- **Estado:** Vigente
- **Relacionada con:** L-070 → VEGU

### L-068 — 2026-11-30 — Tolerancias en píxeles calculadas, no copiadas de una máquina
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** en el lote 3, TC-084 exigía como máximo 10 px escondidos bajo el campo tras "intro". En Windows quedaban 9 px y en la CI (Linux) 11 px, de forma fija. El tester confirmó con un `<textarea>` sin el código de la app que es el navegador, y pasó a calcular el límite con los estilos del campo (8 + 3,6 + 1 = 12,6 px).
- **Lección:** una tolerancia en píxeles se calcula con los estilos que la prueba lee; si en local queda a 1 px del límite, fallará en otra máquina. Es la segunda vez del tipo de L-044.
- **Por qué importa:** un número tomado de una máquina vuelve la CI roja sin defecto y cuesta una vuelta al tester.
- **Cómo aplicarla:** por ser repetida, se propone atajarla en el origen: un punto del checklist del tester ("toda tolerancia en px sale de estilos medidos; anotar el margen que queda en local").
- **Estado:** Promovida a D-038 (tester §2b, punto 10) — 2026-11-30
- **Relacionada con:** L-044 → VEGU

### L-069 — 2026-11-30 — El cursor no sale en las capturas
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** el designer no pudo revisar el color del cursor en las 28 capturas del lote 2: Playwright lo oculta al tomarlas. Lo confirmó la foto del iPhone en modo oscuro.
- **Lección:** lo que el diseño fija del cursor se respalda con el estilo calculado (`caret-color`) y con una foto del dispositivo, no con capturas.
- **Por qué importa:** evita dar por revisado algo que la captura no muestra.
- **Cómo aplicarla:** en la lista de fotos del iPhone de cada slice que toque el cursor, incluir una con el cursor a la vista.
- **Estado:** Vigente
- **Relacionada con:** D-027 → VEGU

### L-070 — 2026-11-30 — Pasos que la guarda del agente no permite
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** el paquete pedía al tester y al coder compilar y revisar el puerto 4173, y al coder borrar `.last-run.json`; sus guardas no lo permiten. El tester lo avisó; el coder cambió de forma temporal `reuseExistingServer` en `playwright.config.ts` (archivo de riesgo Alto 7) y lo restauró.
- **Lección:** si un paso no cabe en la guarda del agente, el Manager lo hace antes de lanzarlo o se ajusta la guarda con el comando exacto; no se le pide al agente.
- **Por qué importa:** un agente que rodea su guarda toca archivos fuera de su zona sin que nadie lo revise.
- **Cómo aplicarla:** revisar el paquete contra la guarda del agente; propuesta: un script `test:e2e:fresh` sin reutilizar el servidor y `.last-run.json` en `.gitignore`. Complementa L-038.
- **Estado:** Vigente
- **Relacionada con:** L-038, L-067 → VEGU

### L-071 — 2026-11-30 — Un diseño no promete cuántas líneas ocupa un texto
- **Categoría:** Producto y estructura
- **Etapa:** Construcción
- **Qué pasó:** F-004 §5.7 dice que a 320 px el texto de 100 "pasa de 5 líneas"; con la letra de Windows cabe justo en 5, y parecía un error de la construcción sin serlo.
- **Lección:** si el resultado depende del ancho de la letra, el diseño dice "puede" y describe el comportamiento en los dos casos.
- **Por qué importa:** evita hallazgos falsos en la revisión visual.
- **Cómo aplicarla:** el designer revisa sus frases con cifras de líneas o anchos de texto; la de F-004 se ajusta con el visto bueno del usuario.
- **Estado:** Promovida a D-039 (designer §2b, punto 8) — 2026-11-30
- **Relacionada con:** L-010 → VEGU

### L-072 — 2026-11-30 — Una prueba de deshacer necesita un texto que cambie
- **Categoría:** Producto y estructura
- **Etapa:** Construcción
- **Qué pasó:** en el lote 3, con la capa sin repintar tras deshacer, las 8 pruebas copiadas de TC-044 seguían en verde: en ellas el deshacer no cambia el texto (DT-003). Solo las 2 que agregó el tester, en las que sí cambia, fallaron.
- **Lección:** toda prueba de deshacer o rehacer tiene al menos un caso en que el texto cambia, comprobado con una aserción.
- **Por qué importa:** con el deshacer congelado, "todo estado visto es válido" pasa sin probar nada.
- **Cómo aplicarla:** el tester lo revisa al copiar casos de deshacer de otra slice.
- **Estado:** Vigente
- **Relacionada con:** L-025, DT-003 → VEGU

### L-073 — 2026-11-30 — "Rompe un criterio escrito" no basta para corregir ahora
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** en la 9c de VS-003 el Manager recomendó "corregir ahora" para los 3 hallazgos porque cada uno rompía un criterio escrito. Dos (BRK-U-2, texto sin sentido; BRK-C-1, un instante al componer sobre una selección) tenían impacto y probabilidad bajos, y BRK-C-1 obligaba a cambiar una regla aprobada del plan. El usuario señaló que lo que proponen los agentes casi siempre se termina haciendo sin evaluar impacto ni urgencia.
- **Lección:** todo cambio propuesto se pesa con impacto, probabilidad, costo y urgencia antes de pedir la decisión; romper un criterio cuenta como impacto, no decide solo.
- **Por qué importa:** sin esa evaluación, cada ronda crece con correcciones que cuestan más de lo que valen.
- **Cómo aplicarla:** skill `change-triage` (D-030).
- **Estado:** Promovida a D-030
- **Relacionada con:** `VS-003/reports/clasificacion-9c.md` → VEGU

### L-074 — 2026-11-30 — Una capa partida en letras corta las líneas en otro sitio
- **Categoría:** Producto y estructura
- **Etapa:** Construcción
- **Qué pasó:** BRK-U-1: con `El teléfono de mamá es 300-555-1234.`, el `<textarea>` corta en `300-` / `555-1234.` y la capa (un `span` por carácter) corta antes de `300`. El cursor y la selección caen en otra letra. Ninguna frase de las pruebas ni de la lista del iPhone tenía un guion con números; las alturas coincidían en varios casos.
- **Lección:** dos capas que deben coincidir se comparan **línea por línea** (qué texto queda en cada una), con frases reales que traigan signos en el punto de corte y una cadena larga que corte con cualquier letra.
- **Por qué importa:** el kerning (L-065) no es lo único que cambia al partir un texto; los cortes de línea también.
- **Cómo aplicarla:** ayuda `readLines` del tester; el architect incluye en los TC de una capa casos de signos donde se parte la línea.
- **Estado:** Promovida a D-038 (tester §2b, punto 10) — 2026-11-30
- **Relacionada con:** L-063, L-065, BRK-U-1 → VEGU

### L-075 — 2026-11-30 — Un estado intermedio se prueba contra lo que se ve
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** TC-083 ("componer sobre una letra seleccionada") exigía las fichas de antes de componer (2/2) con solo `CV_V` pintado: daba por bueno el defecto BRK-C-1. El tester lo notó al escribir la ronda 1.
- **Lección:** una prueba de un estado de paso comprueba que el valor esperado cuadra con lo que se ve en ese momento, no solo que "no cambió".
- **Por qué importa:** una prueba así protege el defecto en vez de detectarlo.
- **Cómo aplicarla:** checklist del tester al escribir casos de composición o de espera.
- **Estado:** Vigente
- **Relacionada con:** TC-083, DT-021 → VEGU

### L-076 — 2026-11-30 — Rojos por tiempo agotado con 8 procesos en este equipo
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** en el lote 4, la E2E completa del tester con 8 procesos dio 19 rojos por tiempo agotado en archivos de lotes anteriores; con `--workers=1` esos archivos pasaron 136/136 y la CI del mismo commit dio 305/305.
- **Lección:** un rojo local por tiempo agotado en la corrida completa se confirma en la CI o con `--workers=1` antes de investigar o de proponer el debugger.
- **Por qué importa:** evita perseguir defectos que solo son carga del equipo.
- **Cómo aplicarla:** el Manager mira la CI del commit; si se repite en la CI, aplica `debugging-method`.
- **Estado:** Vigente
- **Relacionada con:** L-067

### L-077 — 2026-11-30 — Tope de tiempo para las sondas de los breakers
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** el breaker-user lanzó un barrido de 4 pruebas con 500 s cada una; ocupó cerca de media hora, agotó tiempos y lo descartó porque su comparación marcaba textos normales. Su reporte tardó casi una hora.
- **Lección:** el paquete del breaker fija un tope por sonda (≈ 5 min) y pide reducir el barrido antes de alargarlo.
- **Por qué importa:** el tiempo de la revisión de cierre se va en sondas que no terminan en hallazgo.
- **Cómo aplicarla:** agregarlo al paquete del breaker (manual del Manager §4) en la próxima revisión.
- **Estado:** Promovida a D-043 (breakers §3, tope por intento) — 2026-11-30
- **Relacionada con:** `VS-003/reports/breaker-user.md` → VEGU

### L-078 — 2026-11-30 — Una transición necesita su propia evidencia
- **Categoría:** Producto y estructura
- **Etapa:** Construcción
- **Qué pasó:** el estado 8 de F-004 pide que el cambio de modo sea "sin parpadeo"; las 8 capturas de antes y después cumplían todo, pero no podían mostrar el momento del cambio. Se agregó a la lista del iPhone (P-8, punto 7) y salió bien.
- **Lección:** cuando un estado del diseño describe una transición, el diseño dice qué la comprueba (estilo leído justo después del cambio, foto o video del dispositivo).
- **Por qué importa:** si no, queda sin evidencia algo que parece revisado.
- **Cómo aplicarla:** el designer lo anota en la tabla de estados al diseñar.
- **Estado:** Promovida a D-038 (tester §2b, punto 10) y D-039 (designer §2b, punto 9) — 2026-11-30
- **Relacionada con:** L-069, `VS-003/reports/designer.md` (lote 4) → VEGU

### L-079 — 2026-11-30 — Al dejar como deuda un defecto de corte de línea, se marca el grupo entero expuesto
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** Al pasar BRK-U-1 a deuda, el tester marcó `test.fixme` solo las 19 pruebas rojas en Windows; la CI en Linux, con otra letra, falló en 5 frases que en Windows eran "control verde" (CI 46482141092). Hubo que marcar el grupo completo (27) y correr la CI otra vez.
- **Lección:** Si el resultado de una prueba depende de dónde cae el corte de línea (la letra de la máquina), sus verdes no sirven como control de un defecto dejado como deuda: se marca todo el grupo expuesto.
- **Por qué importa:** Cada marca parcial cuesta una corrida de la CI y una vuelta al tester.
- **Cómo aplicarla:** Al pasar a deuda un defecto visual de cortes, el paquete del tester pide marcar el grupo entero; complementa L-044.
- **Estado:** Vigente
- **Relacionada con:** L-044, L-074, D-032 → VEGU

### L-080 — 2026-11-30 — Una prueba que fija un defecto vigente lo dice en su título
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** TC-083 "componer sobre una letra seleccionada" exige el comportamiento de BRK-C-1 (deuda DT-021); solo un comentario lo aclara y el título lo presenta como regla (reviewer VS-003, hallazgo 4).
- **Lección:** El título de una prueba que fija un defecto aceptado como deuda dice "comportamiento vigente, deuda DT-XXX".
- **Por qué importa:** Al pagar la deuda, su rojo puede leerse como una regresión y alguien "arreglar" el código hacia el defecto.
- **Cómo aplicarla:** El tester lo pone al escribir o ajustar la prueba; la fila de la DT nombra la prueba que cambia.
- **Estado:** Vigente
- **Relacionada con:** DT-021 → VEGU

### L-081 — 2026-11-30 — Un archivo nuevo con lógica de reglas: el plan decide si entra en la mutación
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** `src/coloredText.ts` (límites de `findPending` que deciden CA-33 y CA-23) quedó fuera de Stryker porque la configuración es una lista fija (D-020) y nadie lo decidió (reviewer VS-003).
- **Lección:** Cuando una slice agrega un archivo con lógica, el plan dice si entra en la mutación.
- **Por qué importa:** Un borde sin prueba en esa lógica pasa sin que nadie lo mida.
- **Cómo aplicarla:** El planner lo pregunta en §2 del plan; el cambio a `stryker.config.json` lo aprueba el usuario.
- **Estado:** Promovida a D-037 (planner §3b, punto 13) y D-041 (reviewer §5b, punto 4) — 2026-11-30
- **Relacionada con:** D-020, DT-024 → VEGU

### L-082 — 2026-11-30 — Una corrección de comportamiento del navegador empieza por un diagnóstico, con tope de tiempo
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** En la ronda 1 de VS-003, el coder probó cuatro valores de CSS durante ~25 min para BRK-U-1 sin hallar la causa; el usuario preguntó por la demora y decidió dejarlo como deuda. Los intentos no quedaron en su reporte (el Manager los leyó en su pane).
- **Lección:** Si la causa de un hallazgo depende de cómo el navegador hace algo (cortes de línea, composición), el paquete del coder pide primero el diagnóstico y la propuesta (`STATUS: BLOCKED` con causa, opciones y costo) antes de experimentar, y un tope de tiempo.
- **Por qué importa:** Sin eso se gasta tiempo y cuota del agente en ensayos, y el usuario decide sin la ficha completa (costo real).
- **Cómo aplicarla:** En el paquete del coder para hallazgos de breakers: "diagnóstico primero; máximo 20 min de ensayos; anota cada intento y su resultado en el reporte".
- **Estado:** Promovida a D-040 (coder §5) — 2026-11-30
- **Relacionada con:** D-030, D-032, `change-triage` → VEGU

### L-083 — 2026-11-30 — La espera del reporte busca un título ASCII exacto
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** En la definición de VS-004 el paquete del designer pidió el título "# Diseno de F-006" y la espera buscaba `^# Dise.o de F-006` con `grep -E`. El designer escribió "# Diseño de F-006": la "ñ" ocupa 2 bytes en UTF-8 y el `.` de grep en Git Bash cubre 1, así que la espera nunca vio el reporte terminado; el usuario tuvo que pedir "revisa". Con el architect el mismo patrón funcionó por suerte de no tener ñ.
- **Lección:** el título que busca la espera va en ASCII y se le exige literal al agente ("abre tu sección con el título exacto `# Lote-2 VS-004`"), y la espera usa `grep -F` con ese texto; si el título lleva tildes, se busca solo la parte ASCII inicial con `-F` (p. ej. `# Limpieza tras la aprobaci`).
- **Por qué importa:** la espera es lo que permite al Manager retomar solo; si falla en silencio, el usuario cree que el agente sigue trabajando.
- **Cómo aplicarla:** en cada paquete, título de sección sin tildes ni ñ y "cópialo tal cual"; en la espera, `grep -qF` con un prefijo ASCII.
- **Estado:** Vigente
- **Relacionada con:** `orchestrator-playbook` §3 paso 5 → VEGU

### L-084 — 2026-11-30 — Leer una lección no es aplicarla
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** al diseñar la autorrevisión de los 10 agentes se vio que ~24 lecciones vigentes (p. ej. L-035, L-045, L-062 del tester; L-031, L-042 del planner) se "leían" al iniciar, pero nada obligaba a aplicarlas: L-044 se repitió como L-068 y L-009 como L-018.
- **Lección:** una lección que importa se convierte en un punto de la lista de autorrevisión del agente que debe aplicarla, con la evidencia que lo demuestra, y alguien distinto (el Manager) verifica la tabla.
- **Por qué importa:** la lista no se puede saltar sin que se note; la lección suelta, sí.
- **Cómo aplicarla:** en la retrospectiva de agentes (manual §9.8), cada lección nueva que nombre a un agente se evalúa como punto de su lista; al promoverla sale del índice.
- **Estado:** Vigente
- **Relacionada con:** D-036 a D-045, regla "Una lección escrita no basta" de este archivo → VEGU

### L-085 — 2026-12-01 — Prueba en seco de una lista nueva antes de construir
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** el planner pasó su lista nueva (D-038) sobre el plan de VS-004 ya aprobado, sin cambiarlo: faltaba la referencia de estimación por lote y dos ayudas de prueba iban a copiarse otra vez (L-042). Al corregir, su segunda ronda encontró que las dos copias de `contrast` usaban cortes sRGB distintos. Además dijo qué puntos de su lista eran ambiguos o imposibles de verificar desde su zona.
- **Lección:** una lista de autorrevisión nueva se prueba primero en seco sobre algo ya aprobado; sale barato y prueba la lista y el entregable a la vez.
- **Por qué importa:** los tres huecos habrían llegado al tester y al coder, que no pueden preguntar al planner.
- **Cómo aplicarla:** al estrenar o cambiar la lista de un agente, una corrida en seco sin permiso de escritura sobre su último entregable; sus notas "Sobre la lista" van a la retrospectiva (§9.8).
- **Estado:** Vigente
- **Relacionada con:** D-038, D-045, D-046 → VEGU

### L-086 — 2026-12-01 — Implementación de referencia inyectada para pasos de comportamiento
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** en el trabajo A del lote 1 de VS-004, el tester inyectó en `openApp` un script temporal escrito desde el plan §5.2 (un `input` en fase de captura que borra ante una letra ajena). Con él vio en verde 139 de 139 pruebas, y con versiones dañadas comprobó que fallaban por su razón; encontró que el plan, leído al pie de la letra, haría avisar a ª y º, y que TC-095 detecta un historial sin invalidar.
- **Lección:** L-045 y L-066 (referencia inyectada) sirven también para comportamiento, no solo para estilos.
- **Por qué importa:** el tester no lee `src/`; sin la referencia, una prueba que nunca podría pasar se descubre recién con el coder.
- **Cómo aplicarla:** en pasos de lógica con E2E, el tester puede inyectar una referencia temporal desde el plan, retirarla y dejar en el reporte la tabla de corridas (referencia, dañada).
- **Estado:** Vigente
- **Relacionada con:** L-045, L-066, punto 9 del tester → VEGU

### L-087 — 2026-12-01 — Escapes `\uXXXX` que la herramienta de edición convierte
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** el tester escribió `\uXXXX` en un script temporal y la herramienta de edición lo guardó como el carácter real; la forma `\u{…}` se conservó.
- **Lección:** en pruebas y scripts, los caracteres especiales se escriben como `\u{…}`.
- **Por qué importa:** un carácter invisible real en el archivo no se ve en la revisión y cambia lo que la prueba mide (L-018).
- **Cómo aplicarla:** usar `\u{…}`; después de editar, buscar invisibles y combinables literales.
- **Estado:** Vigente
- **Relacionada con:** L-009, L-018, punto 4 del tester → VEGU

### L-088 — 2026-12-01 — La CI falla al instalar WebKit por la red de Ubuntu
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** la CI 46669634627 (VS-004 lote 1) falló en `npx playwright install --with-deps webkit`: `apt` no pudo bajar `fonts-ipafont-gothic` y `fonts-unifont` de security.ubuntu.com ("Could not wait for server fd - select (11: Resource temporarily unavailable)"). Las unitarias ya estaban en verde. Al repetir solo el trabajo fallido, todo salió en verde (369 E2E).
- **Lección:** un fallo de descarga de paquetes en la instalación es del entorno; se repite una vez antes de investigar.
- **Por qué importa:** evita tocar código o pruebas por un fallo que no es de ellos.
- **Cómo aplicarla:** leer `gh run view <id> --log-failed`; si es `apt`/red, `gh run rerun <id> --failed`. Si se repite, es candidato del catálogo de `debugging-method` y de cachear los navegadores en la CI.
- **Estado:** Vigente
- **Relacionada con:** L-076, `debugging-method`

### L-089 — 2026-12-01 — La dirección de la preview de la rama sale de `vercel inspect`
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** `gh` no devolvió despliegues; el estado de Vercel del commit traía solo el enlace al panel. `vercel inspect <ese enlace>` mostró en "Aliases" la dirección estable de la rama.
- **Lección:** la dirección estable sale de `vercel inspect` sobre el enlace del estado del commit (`gh api repos/<repo>/commits/<sha>/statuses`).
- **Por qué importa:** L-007 decía que había que pedírsela al usuario.
- **Cómo aplicarla:** al subir la rama, `vercel inspect` → "Aliases"; comprobar con `curl -sI` antes de dársela al usuario.
- **Estado:** Vigente
- **Relacionada con:** L-007, L-026

### L-090 — 2026-12-01 — "E2E completa en verde" al cierre del lote, no de cada paso
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** el coder de VS-004 lote 1 no pudo cumplir el "terminado cuando" de P-1 y P-2 (E2E completa en verde), porque el tester deja en rojo todo el lote en un solo commit; lo comprobó al cierre del lote.
- **Lección:** cuando las pruebas del lote llegan juntas, el criterio de cada paso es su rojo pasado a verde y el de la E2E completa es el del lote.
- **Por qué importa:** un criterio imposible de cumplir enseña a ignorar criterios.
- **Cómo aplicarla:** candidato a punto de la lista del planner (retrospectiva de VS-004, §9.8).
- **Estado:** Promovida a punto 13 de la autorrevisión del planner (D-048, 2026-12-02)
- **Relacionada con:** D-038, PI-4 → VEGU

### L-091 — 2026-12-01 — Un caso por verbo de una frase del contrato
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** en el trabajo A del lote 2 de VS-004, el plan §5.1 dice "escribir letras del español, borrar o deshacer no cambian ese tiempo". El tester tenía escribir y borrar; faltaba deshacer, y ningún `TC` lo pedía. Lo encontró el punto 11 de su autorrevisión (ronda 1, 1 ❌).
- **Lección:** cada verbo de una frase del contrato es una variante con su propia prueba.
- **Por qué importa:** la variante que falta es justo la que un código distinto (el atajo de deshacer) puede romper.
- **Cómo aplicarla:** al leer una regla con una lista ("X, Y o Z no cambian…"), contar los verbos y buscar una prueba por cada uno; candidato a precisar el punto 11 del tester en la retrospectiva de VS-004.
- **Estado:** Vigente
- **Relacionada con:** D-036, L-084 → VEGU

### L-092 — 2026-12-01 — Probar el borde exacto de un temporizador con el reloj de Playwright
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** el plan pedía medir el aviso a los 4,5 s y a los 5,5 s. El tester agregó 4999 y 5000 ms y comprobó con un daño que un aviso de 5400 ms pasaba la medida gruesa y caía en la fina.
- **Lección:** con `page.clock` pausado, el borde exacto (1 ms antes y en el límite) cuesta lo mismo que una medida gruesa y es la que protege "nunca más de N".
- **Por qué importa:** A-002 fija 5 s; una medida de ±0,5 s acepta 5,4 s.
- **Cómo aplicarla:** todo temporizador se prueba en `N − 1` y `N` ms además de la medida aproximada.
- **Estado:** Vigente
- **Relacionada con:** L-076, A-002

### L-093 — 2026-12-01 — "Sin temporizador pendiente" no se ve en pantalla: se cuenta
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** en el trabajo A del lote 3 de VS-004 (TC-094), el contrato pide que `pageshow` quite el aviso **y** cancele su temporizador. Un `pageshow` que solo vacía la región se ve igual en pantalla. El tester contó los `setTimeout` de 5000 ms y comprobó primero que su contador ve el que existe con el aviso a la vista; un daño ("`pageshow` no cancela el temporizador") cayó.
- **Lección:** lo que el contrato pide y no se ve en pantalla se mide con un contador, y el contador se prueba primero contra el caso donde sí hay algo que contar.
- **Por qué importa:** sin el contador, una implementación a medias pasa en verde.
- **Cómo aplicarla:** ante "no queda nada pendiente" (temporizadores, escuchas), contar antes (debe dar 1) y después (debe dar 0).
- **Estado:** Vigente
- **Relacionada con:** L-092, L-045

### L-094 — 2026-12-01 — Un control de "sigue igual N segundos después" necesita su propio daño
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** en el lote 3 de VS-004, los controles de recargar y volver atrás (TC-094) pasaban desde antes. La autorrevisión del tester (ronda 1, punto 9) vio que no tenían daño: no estaba demostrado que el reloj simulado siguiera funcionando después de recargar. Un daño que hace volver el aviso a los 3 s los hizo caer.
- **Lección:** una prueba de "no pasa nada en N segundos" que ya está en verde no prueba nada hasta que un daño que sí hace pasar algo la hace caer.
- **Por qué importa:** si el reloj dejó de avanzar, la prueba pasa siempre.
- **Cómo aplicarla:** toda prueba de ausencia en el tiempo lleva un daño que produce el evento dentro de esa ventana.
- **Estado:** Vigente
- **Relacionada con:** L-045, L-066, L-076

### L-095 — 2026-12-01 — Comparar por hash las capturas que no deben cambiar entre lotes
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** en la revisión visual del lote 2 de VS-004, el designer comparó a ojo solo una muestra de las capturas de VS-003 y pidió una comparación automática. El Manager comparó por `md5sum` las 56 imágenes de `lote-1/` y `lote-2/`: idénticas.
- **Lección:** con letra y máquina fijas, las capturas de estados que no deben cambiar salen idénticas byte por byte; un hash lo confirma en segundos y cubre lo que la muestra a ojo no cubre.
- **Por qué importa:** un cambio de CSS puede mover un estado que nadie miró.
- **Cómo aplicarla:** en la etapa 11, el Manager compara por hash las capturas que no tocan el lote y le pasa al designer solo las que cambiaron; candidato a paso del playbook → VEGU.
- **Estado:** Vigente
- **Relacionada con:** L-043, D-039

### L-096 — 2026-12-01 — Las listas de caracteres salen de la propiedad Unicode completa
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** el breaker-code de VS-004 encontró que `INVISIBLE` (`src/inputFilter.ts:12`, de VS-001) quita U+FE00–U+FE0F, pero no U+034F, U+180B–U+180D ni U+E0100–U+E01EF. Antes, una "a" con uno de esos se perdía en silencio; con VS-004 se borra todo con un aviso que no es cierto (BRK-C-1, DT-026).
- **Lección:** una lista escrita a mano se arma desde la propiedad Unicode (p. ej. `Default_Ignorable_Code_Point`), no desde los casos conocidos. Cuando un rechazo cambia de consecuencia, se revisan sus huecos viejos.
- **Por qué importa:** un hueco que no le hacía daño a nadie pasó a borrar todo el texto del niño.
- **Cómo aplicarla:** al pagar DT-026, revisar `INVISIBLE` contra la propiedad completa; el architect, al endurecer una consecuencia, pide revisar las listas de las que depende.
- **Estado:** Vigente
- **Relacionada con:** DT-026, BRK-C-1 (`VS-004/reports/breaker-code.md`), L-018

### L-097 — 2026-12-01 — Probar lo que se une a una letra sin ser un acento
- **Categoría:** Producto y estructura
- **Etapa:** Construcción
- **Qué pasó:** TC-085 y TC-089 probaron los invisibles y los emojis **sueltos** o junto a un emoji; el breaker-user los pegó **a una letra** (`a`+U+034F, `casa🏽`) y la app borró todo (BRK-U-1, BRK-U-2).
- **Lección:** cada regla que dice "en silencio" o "sin aviso" lleva un caso de esa pieza unida a algo que sí entra.
- **Por qué importa:** el segmentador une esas piezas a la letra y la regla las juzga como un solo carácter.
- **Cómo aplicarla:** propuesta R-1 de la retrospectiva de VS-004 (punto de la lista del architect).
- **Estado:** Vigente
- **Relacionada con:** DT-026, DT-027, `VS-004/reports/clasificacion-9c.md` → VEGU

### L-098 — 2026-12-01 — Al reescribir una prueba vieja, conservar su borde
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** TC-047 ("pegar sobre una selección algo que empieza igual") pasó a "borra todo" con la "ç", y ese resultado sale igual aunque `findNewStart` calcule mal: 3 mutantes que en VS-003 morían sobrevivieron (reviewer VS-004, H1, DT-028). El coder sí lo hizo bien en sus unitarias con "٣".
- **Lección:** si el resultado de una prueba vieja cambia a uno que no depende del cálculo, se agrega un caso con un rechazo que no cambió, para que el borde siga vigilado.
- **Por qué importa:** la prueba sigue verde con su nombre, pero ya no prueba lo que dice.
- **Cómo aplicarla:** propuesta R-2 de la retrospectiva (punto de la lista del tester); la mutación del reviewer lo confirma al cierre.
- **Estado:** Promovida a punto 6 de la autorrevisión del tester (D-048, 2026-12-02)
- **Relacionada con:** DT-028, `VS-004/reports/reviewer.md` → VEGU

### L-099 — 2026-12-01 — El trabajo B del tester se salta cuando no tiene tarea
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** al empezar la revisión de cierre de VS-004, el Manager iba a lanzar al tester (trabajo B), pero sus tareas (capturas, ronda, fallo de la CI) ya estaban hechas o no aplicaban; se pasó directo a los breakers y se le dijo al usuario.
- **Lección:** antes de lanzar un agente, revisar que tenga trabajo según su definición; lanzar uno sin tarea gasta una sesión fría.
- **Por qué importa:** ahorra una etapa sin quitar ninguna revisión.
- **Cómo aplicarla:** candidato a nota en la etapa 9 del playbook ("si las capturas fueron por lote y la CI está en verde, el trabajo B se salta").
- **Estado:** Vigente
- **Relacionada con:** manual §2 etapa 9 → VEGU

### L-100 — 2026-12-02 — Medir el espacio a los lados antes que abajo (acierto)
- **Categoría:** Producto y estructura
- **Etapa:** Diseño
- **Qué pasó:** en VS-005 el botón de 56 px no cabía bajo las fichas con el teclado abierto (≈ 25 px libres); el designer encontró dos lugares que cumplen D-021 mirando a lo ancho: la fila del título y el lado del campo.
- **Lección:** antes de declarar que un control nuevo no cabe, medir el espacio libre a los lados de lo que ya existe, no solo debajo.
- **Por qué importa:** evitó pedirle al usuario que eligiera entre D-021 y el botón.
- **Cómo aplicarla:** el designer lo considera al ubicar cualquier control nuevo en una pantalla con teclado.
- **Estado:** Vigente
- **Relacionada con:** D-050, D-021, `VS-005/reports/designer.md`

### L-101 — 2026-12-02 — Buscar también las pruebas que miden posiciones
- **Categoría:** Proceso y memoria
- **Etapa:** Planeación
- **Qué pasó:** `VS-005.md` §7 listó las pruebas que cuentan controles y el texto visible, pero no `didactic-screen.spec.ts:298-325` (TC-061, espacios de arriba abajo), que se rompe porque el título pasa a una fila de 56 px. El planner la encontró buscando `app-title` en `tests/`.
- **Lección:** al listar pruebas que cambian por un control nuevo, buscar también por el `data-testid` de cada elemento que cambia de lugar o de tamaño.
- **Por qué importa:** una prueba rota no listada aparece como rojo sin explicación en el lote del coder.
- **Cómo aplicarla:** candidato a ampliar el punto 12 del architect en la retrospectiva de VS-005, si se repite.
- **Estado:** Vigente
- **Relacionada con:** `VS-005/reports/planner.md`, L-090

### L-102 — 2026-12-02 — Ampliar un punto en vez de agregar uno (acierto)
- **Categoría:** Proceso y memoria
- **Etapa:** Cierre
- **Qué pasó:** los cambios R-1 a R-3 de la retrospectiva de VS-004 se metieron como una frase más en puntos existentes (architect 9, tester 6, planner 13), porque "los 16 puntos" y "los 15 puntos" se citan en el playbook y en los formatos de reporte.
- **Lección:** un cambio de retrospectiva entra ampliando el punto más cercano; una fila nueva solo si no encaja en ninguno, y entonces se actualizan todas las cuentas.
- **Por qué importa:** cambio quirúrgico (PI-3) sin dejar cuentas desactualizadas.
- **Cómo aplicarla:** en cada retrospectiva, antes de proponer una fila nueva, buscar `"N puntos"` en `.claude/`.
- **Estado:** Vigente
- **Relacionada con:** D-048, D-045 → VEGU

### L-103 — 2026-12-02 — El gris del toque del iPhone no se lee calculado
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** En VS-005 lote 1 el plan §5.1 pedía leer `-webkit-tap-highlight-color` como estilo calculado; en WebKit de Playwright queda vacío aunque esté puesto (lo comprobó el tester con su referencia).
- **Lección:** Lo que el diseño fija de esa propiedad se prueba buscando la regla en el CSS servido (`document.styleSheets` + `fetch`), aceptando las formas que deja el minificador, y se confirma en el iPhone.
- **Por qué importa:** Evita una prueba imposible en el contrato.
- **Cómo aplicarla:** El planner no lo pide como estilo calculado; la foto del iPhone (P-9) confirma que no sale el gris.
- **Estado:** Vigente
- **Relacionada con:** `VS-005/reports/tester.md` (lote 1, pregunta 1), L-049, L-069

### L-104 — 2026-12-02 — Reporter compacto cuando casi todo está en rojo (acierto)
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** En VS-005 lote 1 quedaron 273 de 454 E2E en rojo a propósito y la salida normal se truncaba; el tester escribió un reporter propio que cuenta, lista las verdes y agrupa la primera línea de cada razón.
- **Lección:** Con un rojo masivo, contar y agrupar con un reporter (`--reporter=<archivo>`) en vez de leer la salida a ojo.
- **Por qué importa:** Permite comprobar que todo el rojo es por la razón esperada.
- **Cómo aplicarla:** El tester lo usa y pide al Manager borrarlo antes del commit (no puede borrar archivos).
- **Estado:** Vigente
- **Relacionada con:** `VS-005/reports/tester.md` (lote 1) → VEGU

### L-105 — 2026-12-02 — La guarda bloquea `|` dentro de `--grep`
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** La guarda de Bash del tester rechaza `--grep "a|b"` porque ve el carácter `|`, aunque esté entre comillas.
- **Lección:** Con la guarda actual, correr un grupo por vez con `--grep` simple.
- **Por qué importa:** Ahorra intentos fallidos.
- **Cómo aplicarla:** Considerarlo en T-011 / VEGU al revisar las guardas.
- **Estado:** Vigente
- **Relacionada con:** `VS-005/reports/tester.md` (lote 1), L-046 → VEGU

### L-106 — 2026-12-02 — knip en la carpeta sin dependencias
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** Al verificar el lote 1, el Manager comparó `npx knip` entre la carpeta principal (sin `node_modules`) y el worktree: la principal dio 29 archivos sin uso y errores de carga, un resultado falso.
- **Lección:** Para saber si un aviso de knip es preexistente, se compara en el worktree contra `git grep <símbolo> main`, no corriendo knip en una carpeta sin dependencias.
- **Por qué importa:** Evita tomar avisos viejos por nuevos (o al revés).
- **Cómo aplicarla:** En la etapa 7a y al cerrar lotes.
- **Estado:** Vigente
- **Relacionada con:** `numberRow`, `Key` y `PaintClass`: preexistentes

### L-107 — 2026-12-02 — Correr el rojo antes de editar
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** En VS-005 lote 1 el coder editó antes de correr las pruebas en rojo y no pudo leer él mismo la aserción que falla (❌ en el punto 2 de su autorrevisión); se apoyó en el rojo que verificó el Manager en la etapa 7a.
- **Lección:** El coder corre primero el archivo de pruebas del lote y lee el rojo; recién después edita.
- **Por qué importa:** Sin eso el TDD visible depende de otro, y un rojo por otra razón pasaría desapercibido.
- **Cómo aplicarla:** Si se repite, candidato a la retrospectiva de VS-005 (punto 2 del coder).
- **Estado:** Vigente
- **Relacionada con:** `VS-005/reports/coder.md` (lote 1) → VEGU

### L-108 — 2026-12-03 — La prueba de hoy no debe contradecir el paso de mañana
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** en VS-005 lote 1 la prueba de "presionado" soltaba el dedo sobre `Borrar` y exigía "casa" intacta; soltar es un `click` y desde P-2 vacía el campo. El tester la reescribió en el trabajo A del lote 2 (comprueba el texto con el dedo encima) antes de que frenara al coder.
- **Lección:** una prueba escrita cuando un control "todavía no hace nada" no termina afirmando algo que el paso siguiente cambia.
- **Por qué importa:** si no, el coder del lote siguiente encuentra una prueba que no puede poner en verde sin tocarla.
- **Cómo aplicarla:** al escribirla, mirar qué hace ese control en los lotes siguientes del plan; el tester, en su punto 14 (prueba del coder).
- **Estado:** Vigente
- **Relacionada con:** `VS-005/reports/tester.md` (lote 2), commit `f59c989` → VEGU

### L-109 — 2026-12-03 — Referencias inyectadas con estado interno (acierto)
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** P-4 de VS-005 no lleva código; para probar que TC-109 muerde, el tester inyectó daños: mostrar el aviso metiendo una "ç" por el camino de la app (despachando `input`), reiniciar el temporizador envolviendo `setTimeout`, quitarlo y reescribirlo. Cada daño puso la prueba en rojo por su razón.
- **Lección:** cuando el daño debe tocar el estado interno de la app, la referencia pasa por los caminos de la app (eventos) o envuelve las funciones del navegador, sin leer el código.
- **Por qué importa:** un paso de control sin rojo propio solo prueba algo si se demuestra que sus pruebas fallan ante el error.
- **Cómo aplicarla:** en pasos "sin código", pedir al tester un daño por cada cosa que la prueba vigila.
- **Estado:** Vigente
- **Relacionada con:** L-045, L-086, L-094 → VEGU

### L-110 — 2026-12-03 — "Quedó vacío" también por dentro (acierto)
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** un daño que vaciaba la pantalla sin avisar a la app (el texto aceptado viejo seguía) pasaba TC-101; lo atrapó TC-104 borde: después de borrar, pegar "٣" (rechazo silencioso) hacía volver "casa".
- **Lección:** una prueba de "todo quedó vacío" necesita al menos un caso que dependa del estado interno, como un rechazo justo después.
- **Por qué importa:** lo que se ve puede estar vacío mientras la app recuerda el texto viejo y lo devuelve.
- **Cómo aplicarla:** en todo borrado o reinicio, agregar un paso posterior que use el estado guardado (rechazo, deshacer).
- **Estado:** Vigente
- **Relacionada con:** L-098, TC-104 → VEGU

### L-111 — 2026-12-03 — Esperas detenidas por poca memoria
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** con la E2E completa del coder corriendo, Claude Code detuvo la espera en segundo plano del Manager por poca memoria del equipo; el coder siguió y terminó bien. La espera se relanzó cuando el usuario pidió que se le avisara.
- **Lección:** la espera detenida no es un fallo del agente: se lee una vez su estado, se avisa al usuario y se relanza solo si él lo pide.
- **Por qué importa:** relanzar sin aviso suma carga a un equipo que ya está justo.
- **Cómo aplicarla:** durante la E2E completa, sugerir cerrar otras sesiones o programas pesados.
- **Estado:** Vigente
- **Relacionada con:** playbook §3 punto 5

### L-112 — 2026-12-03 — Un deshacer que ya pasó por una reescritura no tiene historial vivo
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** el plan de VS-005 esperaba TC-110 (b) en rojo (deshacer después de borrar con el aviso a la vista), pero pasaba sin la marca de P-6: el aviso ya había reescrito el campo y dejado el historial viejo. El tester la marcó como control con 3 daños.
- **Lección:** Al planear el rojo de un paso de historial, anotar en qué camino el historial del navegador sigue vivo (sin reescritura previa).
- **Por qué importa:** Un rojo imposible obliga al tester a preguntar y al Manager a decidir a mitad del lote.
- **Cómo aplicarla:** El planner, en cada "Rojo de verdad" de deshacer o rehacer, dice qué reescrituras pasaron antes.
- **Estado:** Vigente
- **Relacionada con:** L-072, TC-110, `VS-005/reports/tester.md` lote 3 → VEGU

### L-113 — 2026-12-03 — Una prueba de disposición no vigila cada regla CSS del contrato
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** en VS-005 P-7, la prueba "letra más ancha" pasaba con solo `flex-wrap`, sin `flex: none` ni `white-space: nowrap`; el tester agregó "estilos fijos", que lee los tres valores.
- **Lección:** Cuando el plan fija valores de estilo, cada uno necesita su lectura directa (`getComputedStyle`), además de la medida del resultado.
- **Por qué importa:** Con una sola palabra en el botón, quitar una regla no cambia ninguna medida y nadie lo nota.
- **Cómo aplicarla:** El tester revisa cada regla del contrato con su propio daño; si un daño no pone nada en rojo, falta una prueba.
- **Estado:** Vigente
- **Relacionada con:** TC-112, plan VS-005 §5.1 → VEGU

### L-114 — 2026-12-03 — Cambiar de referencia o de daño sin editar entre corridas
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** la guarda del tester no deja pasar variables de entorno; para elegir referencia o daño en cada corrida usó un `beforeEach` temporal con `addInitScript` que elige por `testInfo.timeout` (`--timeout=30001`, `30002`…), y al final quitó el bloque y buscó `TEMP`.
- **Lección:** Un valor de la línea de comandos que la prueba puede leer sirve de interruptor sin tocar archivos entre corridas.
- **Por qué importa:** Editar entre corridas deja restos y mezcla referencias.
- **Cómo aplicarla:** Documentarlo en la definición del tester como técnica permitida, con la búsqueda final de restos.
- **Estado:** Vigente
- **Relacionada con:** L-086 → VEGU

### L-115 — 2026-12-03 — En WebKit de Playwright, el toque con el dedo alcanza un poco más allá del botón
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** el breaker-user vio que `touchscreen.tap` 11–15 px al lado de `Borrar` lo activaba; con `mouse.click` en el mismo punto no. Lo atribuyó al ajuste de toques del navegador (S-1, descartada).
- **Lección:** Para probar "tocar al lado no hace nada" por coordenada exacta se usa `mouse.click`; el alcance del dedo se mide aparte y se confirma en el iPhone.
- **Por qué importa:** Evita reportar como defecto de la app lo que hace el navegador.
- **Cómo aplicarla:** En pruebas de zonas de toque, decir qué forma de toque se usa y por qué.
- **Estado:** Vigente
- **Relacionada con:** `VS-005/reports/breaker-user.md`, `clasificacion-9c.md` S-1 → VEGU

### L-116 — 2026-12-03 — Sin DOM en Vitest, `main.ts` igual se puede sondear con un DOM falso
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** la guarda del breaker-code solo deja correr `npx vitest run` (entorno `node`); escribió un DOM falso de ~100 líneas (`vi.stubGlobal` + `vi.resetModules` + `import` dinámico) y ejercitó la máquina de estado real del campo con 12 sondas.
- **Lección:** Un DOM falso mínimo prueba la lógica y el orden del estado de `main.ts`, no el comportamiento real de WebKit.
- **Por qué importa:** Sin esto, el breaker-code de una slice que solo toca `main.ts` no tiene cómo demostrar nada.
- **Cómo aplicarla:** Permitido como técnica del breaker-code; lo que depende del navegador sigue en E2E y en el iPhone.
- **Estado:** Vigente
- **Relacionada con:** `VS-005/reports/breaker-code.md` → VEGU

### L-117 — 2026-12-03 — Mantener el foco con `mousedown` + `preventDefault` también mantiene viva una composición
- **Categoría:** Producto y estructura
- **Etapa:** Construcción
- **Qué pasó:** el breaker-code señaló que el truco de P-3 de VS-005, que deja el teclado abierto, no obliga al navegador a terminar una letra a medio componer: si el teclado sigue componiendo, la letra podría volver después de `Borrar` (S-2, borde que espera).
- **Lección:** Cuando un plan usa esa técnica, anota qué pasa con una composición en curso y lo lleva a la lista del iPhone.
- **Por qué importa:** Así la pregunta se contesta en el dispositivo y no queda como sospecha al final.
- **Cómo aplicarla:** El planner lo agrega a los riesgos y a la lista manual cuando un botón conserva el foco del campo.
- **Estado:** Vigente
- **Relacionada con:** D-051, `VS-005.md` §6 → VEGU

### L-118 — 2026-12-03 — Antes de borrar una carpeta de trabajo, cerrar el pane que vive en ella
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** al cerrar los breakers de VS-005, `git worktree remove --force` falló con "Permission denied" porque el pane de Herdr seguía con su carpeta abierta; además, la carpeta principal no tiene `node_modules`, así que `test:published` contra producción se corrió desde la carpeta de la slice.
- **Lección:** Primero se cierra el pane, después se borra la carpeta; las pruebas publicadas se corren desde una carpeta con dependencias instaladas.
- **Por qué importa:** Un borrado a medias deja carpetas sueltas que `git worktree prune` ya no ve.
- **Cómo aplicarla:** Playbook §8: cerrar paneles antes de `git worktree remove`; correr `test:published` de producción antes de borrar la carpeta de la slice.
- **Estado:** Vigente
- **Relacionada con:** playbook §8 y §9 → VEGU

### L-119 — 2026-12-03 — Guardar la salida completa de una corrida que se verifica
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** al verificar los ataques del breaker-user, la 1.ª corrida dio 2 fallas y el filtro de la salida no dejó ver cuáles; las 104 corridas siguientes pasaron y quedaron como intermitente sin explicar.
- **Lección:** Una corrida de verificación se guarda entera en un archivo (o con `--reporter=line` sin filtrar las fallas) antes de resumirla.
- **Por qué importa:** Un fallo intermitente que no se puede nombrar no se puede investigar.
- **Cómo aplicarla:** Redirigir la salida a la carpeta temporal y filtrar después.
- **Estado:** Vigente
- **Relacionada con:** `VS-005/reports/clasificacion-9c.md`, `debugging-method` → VEGU

### L-120 — 2026-12-03 — Las pruebas de "nada guardado" chocan con una copia guardada de la app
- **Categoría:** Producto y estructura
- **Etapa:** Construcción
- **Qué pasó:** al definir VS-006, el architect encontró que `expectNothingStored` exige `caches: 0` en 17 llamadas de 6 archivos; la copia de la app para usar sin internet las pondría en rojo aunque C-010 (no guardar lo escrito) siga intacta.
- **Lección:** Antes de una slice que agrega algo que el navegador guarda, se buscan en las pruebas las ayudas que exigen "nada guardado" (`caches`, `localStorage`…) y se decide con el usuario qué pasan a exigir.
- **Por qué importa:** Una prueba que exige más que la regla frena la feature o se relaja sin control.
- **Cómo aplicarla:** El architect lo lista en "Pruebas existentes que cambian" y lo vuelve pregunta (como P-7 → D-055).
- **Estado:** Vigente
- **Relacionada con:** D-055, `VS-006.md` §7 → VEGU

### L-121 — 2026-12-03 — Pruebas sin conexión en WebKit: prueba de humo y servidor propio
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** al planear VS-006, el planner encontró que Playwright 1.64.1 documenta su soporte de service workers "solo en Chromium" y que `BrowserContext.route` no intercepta lo que pide el ayudante. El Manager corrió una prueba de humo en WebKit (Windows): con ayudante la recarga sin servidor abrió la copia; el control sin ayudante falló ("Server returned nothing").
- **Lección:** Antes de planear pruebas sin conexión en WebKit, una prueba de humo con su control; la red se corta con un servidor de prueba propio, no con `route` ni `setOffline`.
- **Por qué importa:** todas las E2E de F-009 dependen de que el motor ejecute el ayudante; sin el control, una copia de otra memoria del navegador parecería un éxito.
- **Cómo aplicarla:** plan §2.3 y §5.3 de VS-006; la comprobación en Linux (CI) va con la primera subida del lote 2.
- **Estado:** Vigente
- **Relacionada con:** `VS-006/plan.md` R-1, `VS-006/evidence/humo-service-worker.md` → VEGU

### L-122 — 2026-12-03 — Comprobación temprana en el dispositivo de lo no documentado (acierto)
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** la documentación vigente no dice si el iPhone pinta la zona de la hora con `theme-color` en modo app ni qué muestra mientras abre; el planner no lo adivinó: lo dejó para fotos y una grabación al cerrar el lote 1, antes del lote 2.
- **Lección:** Lo que solo el dispositivo confirma y de lo que depende el resto se comprueba al cerrar el primer lote, no al final de la slice.
- **Por qué importa:** si falla (título tapado, destello), se corrige antes de construir encima, sin rehacer lotes.
- **Cómo aplicarla:** plan §2.6 de VS-006 (10 min en el iPhone); riesgos R-2, R-3 y R-13.
- **Estado:** Vigente
- **Relacionada con:** L-017, `VS-006/plan.md` §2.6 → VEGU

### L-123 — 2026-12-03 — Prueba de humo sin `node_modules` en la carpeta principal
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** la prueba de humo del ayudante falló al importar Playwright: la carpeta principal no tiene `node_modules` (las dependencias se instalan en cada worktree). Se instaló `playwright-core@1.64.1` en el scratchpad y corrió con el WebKit ya descargado.
- **Lección:** Para una prueba suelta del Manager fuera de una slice, se instala la misma versión exacta de la herramienta en el scratchpad, nunca en el proyecto.
- **Por qué importa:** no toca `package.json` (riesgo Alto 6) y usa la misma versión que las pruebas.
- **Cómo aplicarla:** `npm i <herramienta>@<versión del lockfile>` en una carpeta del scratchpad.
- **Estado:** Vigente
- **Relacionada con:** L-106

### L-124 — 2026-12-04 — `context.request.get` no ve las rutas inyectadas
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** en el lote 1 de VS-006, el tester inyectó un manifiesto y un PNG de referencia con `route` para validar TC-115; la prueba los pide con `context.request.get`, que no pasa por `route`, y la referencia no se veía.
- **Lección:** Una referencia inyectada que la prueba pide también por `context.request` se envuelve aparte; el plan P-1 la describía solo con `page.route`.
- **Por qué importa:** sin eso, la "prueba de la prueba" (L-086) parece fallar por la prueba y no por la referencia.
- **Cómo aplicarla:** al planear una referencia inyectada, listar por qué vías pide la prueba cada archivo.
- **Estado:** Vigente
- **Relacionada con:** L-086, L-109, `VS-006/reports/tester.md` (Lote 1)

### L-125 — 2026-12-04 — Un contexto nuevo hereda `isMobile`
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** el primer PNG de referencia de 180 × 180 que pintó el tester en WebKit salió casi vacío: el contexto creado dentro de la prueba heredó `isMobile` del proyecto `iphone`.
- **Lección:** Para pintar una imagen de tamaño exacto en una página aparte, el contexto lleva `isMobile: false`.
- **Por qué importa:** con `isMobile` la ventana se escala y la imagen no mide lo que se pidió.
- **Cómo aplicarla:** `browser.newContext({ viewport, isMobile: false })` al generar o decodificar imágenes en pruebas.
- **Estado:** Vigente
- **Relacionada con:** L-049, `VS-006/reports/tester.md` (Lote 1)

### L-126 — 2026-12-04 — Puntos de muestra también en las curvas (acierto)
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** con los 5 puntos de muestra del plan para el ícono «a b 1», un dibujo de tres barras sueltas pasaba TC-115; el tester sumó 7 puntos en los círculos de la «a» y la «b», su interior y la rayita del «1», y el daño quedó atrapado.
- **Lección:** Al probar un dibujo por puntos de muestra, se eligen también en sus partes curvas y en los huecos, no solo en los trazos rectos.
- **Por qué importa:** los puntos solo en barras no distinguen el dibujo aprobado de uno parecido.
- **Cómo aplicarla:** el planner o el tester elige muestras por cada forma distinta del dibujo y las valida con un daño "parecido pero otro".
- **Estado:** Vigente
- **Relacionada con:** L-049, L-094 → VEGU

### L-127 — 2026-12-04 — Cambiar de daño con `--timeout` cuando el scratchpad está cerrado
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** la guarda del tester no le deja escribir en el scratchpad ni pasar variables de entorno; para elegir el daño de cada corrida sin editar el archivo (L-114), usó `--timeout=<número>` y lo leyó en la prueba con `testInfo.timeout`.
- **Lección:** `--timeout` sirve como selector de variante de una prueba temporal cuando no hay otra vía permitida.
- **Por qué importa:** evita editar entre corridas, que es donde se cuelan daños olvidados.
- **Cómo aplicarla:** solo en el bloque temporal de referencia o daños; se borra antes de entregar (el Manager busca `testInfo.timeout` en `tests/`).
- **Estado:** Vigente
- **Relacionada con:** L-114 → VEGU

### L-128 — 2026-12-04 — Corridas colgadas de un agente y tiempos medidos bajo carga
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** en el lote 1 de VS-006, una corrida E2E del coder quedó colgada más de 20 min (con su `vite preview` en el 4173) y el coder no pudo detenerla; con ella encima, TC-119 "atrás y adelante" tardó 28,5 s y falló 2 de 4 por tiempo. El Manager detuvo los procesos (`Get-CimInstance Win32_Process` filtrando `playwright|vite`) y la prueba sola tardó 1,9 s.
- **Lección:** Tras el reporte de cada agente que corre E2E, el Manager busca y detiene sus procesos colgados; un tiempo "cerca del límite" medido con otra corrida viva se vuelve a medir sola antes de tratarlo como prueba lenta.
- **Por qué importa:** una corrida colgada carga la máquina, ocupa el 4173 (L-067) y produce rojos por tiempo que no son de la app.
- **Cómo aplicarla:** al leer el reporte del coder o del tester, revisar procesos `node` de `playwright`/`vite` y su hora de inicio. Para VEGU: dar a los agentes un tope (`--global-timeout`) en sus corridas E2E.
- **Estado:** Vigente
- **Relacionada con:** L-067, L-076, L-111 → VEGU

### L-129 — 2026-12-04 — El paquete cita el plan, no lo resume
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** el paquete del tester del lote 1 de VS-006 decía que el control de P-6 (TC-119) "pasa en el rojo"; el plan P-3 dice que todas las TC-118 a TC-120 fallan en el rojo porque leen la `start_url`. El tester siguió el plan y lo preguntó.
- **Lección:** Lo que el paquete dice de un paso se copia o se cita del plan con su sección; el Manager no lo reescribe con otras palabras.
- **Por qué importa:** un paquete que contradice el plan obliga al agente a elegir y puede darle por buena una prueba que no muerde.
- **Cómo aplicarla:** en el paquete, "ver plan P-X" en vez de resumir qué pasa en el rojo.
- **Estado:** Vigente
- **Relacionada con:** `VS-006/reports/tester.md` (Lote 1) → VEGU

### L-130 — 2026-12-04 — `gh run watch` sale antes de tiempo
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** `gh run watch <id> --exit-status` salió con código 1 a los ~6 min, con el trabajo `checks` todavía corriendo; la CI terminó en verde después.
- **Lección:** La espera de la CI se hace con un sondeo de `gh run view <id> --json status,conclusion` cada 60 s hasta `completed`.
- **Por qué importa:** una salida temprana con código 1 parece un rojo de la CI.
- **Cómo aplicarla:** bucle de sondeo en segundo plano, máx. 40 min.
- **Estado:** Vigente
- **Relacionada con:** playbook §2 (cierre de un lote)

### L-131 — 2026-12-04 — Un texto corto puede estar ya en la app
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** el plan de VS-006 pedía que "sol" no apareciera en la copia guardada y que "sa" no apareciera en ninguna petición. La hoja de estilo construida contiene `solid` y toda petición lleva `Safari` en `User-Agent`: las dos pruebas serían rojas para siempre. El tester lo encontró en su trabajo A del lote 2.
- **Lección:** antes de exigir que un texto corto no aparezca, comprobar que la propia app (o el navegador) no lo contiene; si lo contiene, usar igualdad byte por byte o una lista cerrada de lo permitido, que es más estricta.
- **Por qué importa:** una prueba imposible se termina relajando o saltando.
- **Cómo aplicarla:** el planner y el tester buscan el texto en `dist/` y en las cabeceras antes de usarlo como "lo escrito".
- **Estado:** Vigente
- **Relacionada con:** D-059, `VS-006/reports/tester.md` (Lote 2) → VEGU

### L-132 — 2026-12-04 — Herramienta que el agente no puede correr
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** el plan de VS-006 (P-4, R-8) pedía consultar si `npx knip` marcaba `src/serviceWorker.ts`; la guarda del coder no le permite `knip` y lo dejó pendiente. Lo corrió el Manager (sin hallazgos nuevos).
- **Lección:** si el plan depende del resultado de una herramienta, nombra quién la corre según las guardas; si es el Manager, va en §2.3 del plan.
- **Por qué importa:** un "Terminado cuando" que el agente no puede comprobar queda sin verificar o lo rodea.
- **Cómo aplicarla:** el planner revisa la lista de comandos de la guarda de cada agente al escribir los criterios de cada paso; alternativa con ficha: permitir `npx knip` al coder.
- **Estado:** Vigente
- **Relacionada con:** L-070, `VS-006/reports/coder.md` (Lote 2) → VEGU

### L-133 — 2026-12-04 — El foco en las capturas va explícito
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** las capturas `f009-estado-1-*` debían verse "igual que F-008 estado 4" (campo sin foco), pero la preparación compartida `openWithoutInternet` enfocaba el campo y el estado 1 no hacía `blur()`. El designer vio un doble borde que no era de la app.
- **Lección:** una captura que copia otro estado deja el foco explícito, igual que en ese estado.
- **Por qué importa:** cada diferencia que no es de la app cuesta una investigación en la revisión visual.
- **Cómo aplicarla:** el tester, al reutilizar una preparación para capturas, termina cada `reach` con `focus()` o `blur()` según el estado del diseño.
- **Estado:** Vigente
- **Relacionada con:** D-059, `VS-006/reports/designer.md` (Revisión visual lote 2) → VEGU

### L-134 — 2026-12-04 — Un daño de prueba que no actúa
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** en el lote 3 de VS-006, el tester probó sus pruebas con una referencia temporal del ayudante. El daño "guarda la versión nueva sin haberla abierto" pasó en verde la primera vez: sin `clients.claim()`, el ayudante todavía no controlaba la página en su primera apertura y el daño no llegaba a actuar.
- **Lección:** un daño cuenta como detectado solo si se vio en rojo; si pasa en verde, primero se confirma que el daño de verdad actúa.
- **Por qué importa:** un daño mudo da una falsa confianza en la prueba de las pruebas.
- **Cómo aplicarla:** el tester, en su tabla de daños, anota el rojo observado de cada uno; un daño en verde se revisa (¿actúa?) antes de concluir que la prueba no lo atrapa.
- **Estado:** Vigente
- **Relacionada con:** L-094, `VS-006/reports/tester.md` (Lote 3, autorrevisión ronda 1) → VEGU

### L-135 — 2026-12-04 — Cota inferior en las pruebas de tiempo
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** TC-127 pide que la app abra en 3 s o menos con una red que no responde. El tester agregó que no abra antes de 2,4 s: sin esa cota, un ayudante que no espera nada a la red también pasaría. Su daño "espera 0" lo confirmó (118 ms, rojo solo por la cota inferior).
- **Lección:** una prueba de "en N s o menos" también comprueba la espera mínima que fija el plan.
- **Por qué importa:** la cota superior sola no distingue "espera lo debido" de "no espera".
- **Cómo aplicarla:** el architect y el tester, en todo caso con tiempo límite, escriben las dos cotas (mínima del plan y máxima del criterio).
- **Estado:** Vigente
- **Relacionada con:** TC-127, A-003, `VS-006/reports/tester.md` (Lote 3, pregunta 4) → VEGU

### L-136 — 2026-12-04 — El daño de una prueba de punta a punta sobre el ayudante se activa desde la primera carga: activado después de que el ayudante real se instaló, la prueba pasa en verde
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** En el lote 4 de VS-006, el primer arnés de daños del tester ("sin ayudante, sin espera") se activó después de que el ayudante real ya estaba instalado y la prueba quedó en verde; corregido, se vio el rojo. Es la **segunda vez** del mismo tipo (L-134, lote 3).
- **Lección:** El daño que simula "no hay ayudante" o "ayudante roto" está activo desde la primera petición de la prueba.
- **Por qué importa:** Un daño mudo hace creer que la prueba muerde cuando no.
- **Cómo aplicarla:** En la referencia del tester, servir el daño desde el arranque del servidor de prueba. **Repetición de L-134:** proponer en VEGU atajarlo en el origen (punto de la autorrevisión del tester: "cada daño de un ayudante, activo desde la primera carga").
- **Estado:** Vigente
- **Relacionada con:** L-134, `VS-006/reports/tester.md` (Lote 4, lecciones) → VEGU

### L-137 — 2026-12-04 — El paso que pide un rojo contra una versión publicada nombra quién lo corre según su guarda
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** P-9 de VS-006 pedía el rojo de `published.spec.ts` contra la preview del lote 1; la guarda del tester no deja anteponer `E2E_BASE_URL`, así que lo corrió el Manager (rojo 22/1, verde 23/23).
- **Lección:** El plan y el paquete dicen desde el inicio que el rojo y el verde publicados los corre el Manager, con el comando exacto.
- **Por qué importa:** Evita una ronda de autorrevisión con ❌ que no dependen del agente.
- **Cómo aplicarla:** El planner, en todo paso con `E2E_BASE_URL`, escribe "lo corre el Manager" y el comando.
- **Estado:** Vigente
- **Relacionada con:** `VS-006/reports/tester.md` (Lote 4) → VEGU

### L-138 — 2026-12-04 — Una copia guardada se ataca con aperturas que se cruzan y con un archivo que falla o tarda, no solo con toda la red cortada
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** Los breakers de VS-006 encontraron los 4 hallazgos (DT-029 a DT-031 y la red siempre lenta) con dos aperturas cruzadas, un intermediario que demora o falla un solo archivo y demoras distintas entre dos tareas; las pruebas de "toda la red cortada" del tester no los veían.
- **Lección:** Para todo almacenamiento con versiones: probar dos aperturas a la vez (con demoras distintas) y una red a medias (un archivo que falla o tarda).
- **Por qué importa:** Con demoras iguales o la red entera cortada, la misma reproducción pasa en verde.
- **Cómo aplicarla:** El architect lo pone en los bordes con su peor resultado; el tester y los breakers lo usan como ataque.
- **Estado:** Vigente
- **Relacionada con:** `VS-006/reports/breaker-user.md` y `breaker-code.md` (lecciones), `clasificacion-9c.md` → VEGU

### L-139 — 2026-12-04 — Un service worker se revisa sin navegador cargándolo en Vitest con `self`, `caches` y `fetch` falsos
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** El breaker-code de VS-006 cargó `src/serviceWorker.ts` real con `vi.stubGlobal` + `vi.resetModules` + `import`, y `Response` falsas con `type` y `url` (`Object.defineProperty`): reprodujo carreras y rutas raras en milisegundos.
- **Lección:** Para lógica del ayudante que la E2E no alcanza, una unitaria con el archivo real y el entorno falso.
- **Por qué importa:** Prueba caminos imposibles de forzar en WebKit, rápido y sin puerto.
- **Cómo aplicarla:** Es la vía para DT-032 (prueba de `isAppPage`).
- **Estado:** Vigente
- **Relacionada con:** `VS-006/reports/breaker-code.md`, `evidence/breaker-code/BRK-C.test.ts.txt` → VEGU

### L-140 — 2026-12-04 — Si un paso pide que la prueba publicada "haga lo mismo que" una local, el plan nombra el archivo de ayudas compartido
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** P-9 de VS-006 decía "como en `home-screen.spec.ts`"; un `.spec.ts` no puede importar otro y el tester copió ≈ 90 líneas (nota en DT-020).
- **Lección:** El plan nombra dónde viven las comprobaciones compartidas antes de pedir que se repitan.
- **Por qué importa:** Sin ese archivo solo se puede copiar, y la copia es deuda (DT-020 otra vez).
- **Cómo aplicarla:** El planner, en cada "como en X", nombra el archivo de ayudas.
- **Estado:** Vigente
- **Relacionada con:** `VS-006/reports/reviewer.md` (hallazgo 1), DT-020 → VEGU

### L-141 — 2026-12-04 — Una condición defensiva dejada a "revisión de código" se separa en lo alcanzable y lo que no: lo alcanzable lleva prueba en el mismo paso
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** `isAppPage` (VS-006, R-5 del plan) quedó sin prueba: su parte `!response.ok` sí se alcanza (sin copia, la red responde 500) y nada la vigila (DT-032).
- **Lección:** Al dejar una condición a revisión, decir qué parte es alcanzable y probarla.
- **Por qué importa:** Si no, borrarla por descuido no lo avisa nada.
- **Cómo aplicarla:** El planner y el coder, en cada condición defensiva.
- **Estado:** Vigente
- **Relacionada con:** `VS-006/reports/reviewer.md` (hallazgo 3), DT-032 → VEGU

### L-142 — 2026-12-04 — Ante un defecto ya aceptado como deuda, preguntar quién más puede provocarlo
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** El security de VS-006 vio que DT-031 no solo pasa por error: un tercero puede provocarlo con un enlace. Cambió el texto de la deuda, no su severidad.
- **Lección:** Revisar si un defecto funcional tiene una cara de seguridad (terceros, enlaces, wifi).
- **Por qué importa:** El riesgo real depende de quién lo dispara, no solo de cómo.
- **Cómo aplicarla:** El security, en cada hallazgo de los breakers ya decidido.
- **Estado:** Vigente
- **Relacionada con:** `VS-006/reports/security.md` (hallazgo 1), DT-031 → VEGU

### L-143 — 2026-12-04 — Una prueba manual de "versión nueva" necesita un cambio que se vea: republicar lo mismo no prueba nada
- **Categoría:** Proceso y memoria
- **Etapa:** Construcción
- **Qué pasó:** Para el punto 13 de P-10 el usuario preguntó por qué no republicar "Contapp". La copia se nombra por la página: igual nombre → no se guarda ni se borra nada, y en la foto no se distingue la vieja de la nueva. Se usó "Contapp 2" temporal (`84e363a` → revert `36e3890`), con la CI en rojo esperado por el título, y funcionó (acierto).
- **Lección:** La versión de prueba cambia algo visible y se deshace con un commit; la CI en rojo de ese commit se anuncia antes.
- **Por qué importa:** Una prueba que no puede fallar no comprueba nada.
- **Cómo aplicarla:** Avisar al usuario de la CI en rojo y aceptar el commit de la vuelta (mismo árbol).
- **Estado:** Vigente
- **Relacionada con:** P-10 punto 13, CA-75, `VS-006/evidence/iphone-manual.md` → VEGU

### L-144 — 2026-12-04 — La comprobación de producción con `test:published` se corre antes de borrar la carpeta de la slice
- **Categoría:** Herramienta
- **Etapa:** Construcción
- **Qué pasó:** Al cerrar VS-006, la carpeta principal no tenía `node_modules` y `npm run test:published` falló (`unknown command 'test'`); se corrió desde la carpeta de la slice (23/23) antes de borrarla.
- **Lección:** Primero `test:published` contra producción desde la carpeta de la slice; después se borra.
- **Por qué importa:** Evita instalar dependencias en `main` solo para una corrida.
- **Cómo aplicarla:** Orden en el cierre: fusionar → producción → `test:published` → limpieza.
- **Estado:** Vigente
- **Relacionada con:** `orchestrator-playbook` §8 → VEGU

### L-145 — 2026-12-04 — El informe de cierre se separa por audiencia y el tiempo se mide desde el primer día
- **Categoría:** Proceso y memoria
- **Etapa:** Operación
- **Qué pasó:** El primer informe final mezclaba el producto con el método y las horas; el usuario lo separó en dos (patrocinador y empresa). Las horas tuvieron que reconstruirse con los commits porque cada slice registró su duración distinto (horas de reloj en VS-001 y VS-002, días y sesiones en VS-003 a VS-006), y la Fase 0 quedó sin medida.
- **Lección:** Antes de escribir un informe, definir para quién es y qué no debe ver; y fijar la medida de tiempo desde la Fase 0, no reconstruirla al cierre.
- **Por qué importa:** Un patrocinador que no conoce el método se pierde en rondas y agentes; un tiempo reconstruido es solo un mínimo.
- **Cómo aplicarla:** Usar la regla de separación de la skill `project-close-report` §3. En VEGU, evaluar que las métricas de cada slice registren las horas con la misma regla de `hours.py` desde la primera slice, y que la Fase 0 deje commits durante su trabajo.
- **Estado:** Vigente
- **Relacionada con:** D-062, `.claude/skills/project-close-report/` → VEGU

### L-146 — 2026-12-04 — Edge sin ventana no simula el ancho de un iPhone
- **Categoría:** Herramienta
- **Etapa:** Operación
- **Qué pasó:** La captura del informe final con `msedge --headless --window-size=390,2600` salió con el contenido dibujado a ≈ 500 px y recortado por la derecha (dos fichas por fila y textos cortados), aunque la página se adapta a 390.
- **Lección:** Edge sin ventana tiene un ancho mínimo; no sirve para verificar el ancho de un teléfono.
- **Por qué importa:** Una captura recortada parece un defecto de la página que no existe, o esconde uno real.
- **Cómo aplicarla:** Para 390 px, `npx playwright screenshot --browser webkit --viewport-size=390,844` (L-043) o abrirla en el iPhone; Edge solo para escritorio.
- **Estado:** Vigente
- **Relacionada con:** L-004, L-043, skill `project-close-report` §5 paso 6 → VEGU

### L-147 — 2026-12-04 — Las cifras de un informe salen de un script repetible
- **Categoría:** Proceso y memoria
- **Etapa:** Operación
- **Qué pasó:** Al presentar la tabla de tiempos, el Manager dijo "8 días con trabajo" (eran 9) y "4 bloques" para VS-004 (eran 5), leyendo a mano la salida del cálculo; ambos se corrigieron al rehacer el cálculo con `hours.py`.
- **Lección:** Cada cifra de un informe se toma de la salida de un script, copiada, no recontada a ojo.
- **Por qué importa:** El informe es la evidencia de cierre ante el patrocinador y la empresa; una cifra mal copiada le quita confianza a todas.
- **Cómo aplicarla:** Correr `hours.py` y los comandos de la skill `project-close-report` §4 y pasar sus números tal cual; revisar las cifras contra su fuente antes de publicar (lista de terminado §7).
- **Estado:** Vigente
- **Relacionada con:** D-062, L-145 → VEGU
