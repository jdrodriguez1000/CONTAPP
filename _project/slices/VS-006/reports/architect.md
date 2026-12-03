# Definición

# Reporte del architect — VS-006
**Fecha:** 2026-12-03

## Resumen
Definí VS-006 "Instalar en el celular y usar sin internet" con sus dos features del roadmap: **F-008** (el ícono de la pantalla de inicio abre Contapp a pantalla completa, sin la barra de Safari, con su nombre y su dibujo) y **F-009** (después de abrirla una vez con internet, la app abre y funciona igual sin conexión; lo escrito nunca se guarda ni se envía). El esbozo tiene **10 pasos**, con 14 criterios (CA-63 a CA-76) y 15 casos (TC-115 a TC-129). Como el alcance no está decidido, quedan **9 preguntas** (P-1 a P-9) y un supuesto propuesto (A-003). Seis criterios llevan la marca "Pendiente P-X" hasta que respondas.

## Archivos creados o modificados
- `_project/slices/VS-006.md` — objetivo, features, dependencias, fuera de alcance, riesgos, bordes que esperan, pruebas existentes que cambian (salen de búsquedas en `tests/` y `src/`), esbozo de 10 pasos y nivel de riesgo.
- `_project/features/F-008.md` — historia, alcance, reglas, necesidades de diseño (sección 5 `Pendiente — designer`), CA-63 a CA-69 y TC-115 a TC-121.
- `_project/features/F-009.md` — historia, alcance, reglas, necesidades de diseño (sección 5 `Pendiente — designer`), CA-70 a CA-76 y TC-122 a TC-129.
- `_project/slices/VS-006/reports/architect.md` — este reporte.

## Esbozo de pasos (resumen)
- **10 pasos:**
  1. nombre e ícono para la pantalla de inicio;
  2. abrir a pantalla completa (sin la barra de Safari, la parte de arriba);
  3. todo igual desde el ícono;
  4. la copia de la app en el celular, sin lo escrito;
  5. abrir sin internet;
  6. usar todo sin internet;
  7. wifi sin internet (red que no responde);
  8. versión nueva (según P-3);
  9. prueba en la versión publicada;
  10. comprobación en el iPhone.
- **Primer paso con valor funcional:** el 1 (en la preview ya se puede agregar Contapp a inicio con su nombre y su dibujo). En F-009, el 5; el 4 deja la copia que necesita el 5, justo antes, y se comprueba solo (TC-125).
- **Recortado para caber en 10:** nada de la fila del roadmap. Fuera: Android (P-5), usar sin internet desde una pestaña de Safari y los bordes de `VS-006.md` §6. Si P-3 = (b), el paso 7 se vuelve una comprobación dentro del 5 y quedan 9 pasos.
- **¿Qué de esto puede esperar a la siguiente slice?** Los bordes de §6, Android y Safari sin el ícono. El paso 7 **podría** esperar, pero recomiendo dejarlo: un salón con wifi sin salida a internet es justo el uso que promete la slice. Los pasos 4 y 8 no pueden esperar: son C-010 (nada de lo escrito se guarda) y C-017 (nunca una mezcla de versiones que descuadre conteos y colores).

## Trazabilidad de restricciones duras
| Restricción | Feature | Casos de prueba |
|---|---|---|
| C-001 Vocales | F-008, F-009 | TC-118, TC-124 |
| C-006 Dígitos | F-009 | TC-124 |
| C-002 a C-005, C-007, C-008, C-014 | F-008, F-009 | No cambian (las reglas son las mismas con el ícono y sin conexión): regresión completa de F-001 a F-007 + caminos de TC-118, TC-124 y TC-126 |
| C-009 Sin IA | F-008, F-009 | TC-120, TC-125 |
| C-010 Sin base de datos (y la copia guardada sin lo escrito) | F-008, F-009 | TC-115, TC-119, TC-120, TC-121, TC-122, TC-125, TC-126, TC-128, TC-129 |
| C-011 Solo letras del español | F-008, F-009 | TC-118, TC-124 |
| C-012 Vacío: 4 en 0 | F-008, F-009 | TC-116, TC-118, TC-119, TC-121, TC-122, TC-123, TC-124, TC-127, TC-129 |
| C-013 Pantalla en español | F-008 | TC-115 (el código en inglés lo revisa el reviewer) |
| C-015 Lo que no es letra, en silencio | F-008, F-009 | TC-118 ("a" + invisible), TC-124 ("a1" + "٣", "a" + invisible) |
| C-017 Color = reglas del conteo (y sin mezcla de versiones) | F-008, F-009 | TC-118, TC-124, TC-126, TC-128 |
| C-018 Letra ajena: aviso y se borra todo | F-008, F-009 | TC-118, TC-124 |
| A-001 / D-007 (100 y el 101 en silencio) | F-008, F-009 | TC-118, TC-124 |
| A-002 (5 s del aviso) | F-009 | TC-124 |
| A-003 (propuesto, red que no responde) | F-009 | TC-127 |
| D-017 Volver o reabrir deja la app vacía | F-008, F-009 | TC-119, TC-122 |
| D-021 Con el teclado abierto se ven los 4 grupos | F-008 | TC-117, TC-121 |
| D-031 El ícono abre sin la barra de Safari | F-008 | TC-116, TC-121 |

## Preguntas para el usuario
Todas son de alcance: no las decido yo. Cada una trae mi recomendación, su contra principal y las alternativas.

- **P-1 — ¿Qué nombre se ve debajo del ícono?**
  - **(a) `Contapp`** — el mismo nombre de la pantalla y de la pestaña (D-010); cabe sin cortarse. **Mi recomendación.** Contra: un niño que todavía no lee no lo reconoce por el nombre (lo reconoce por el dibujo, P-2).
  - (b) Otro nombre más descriptivo (p. ej. "Contar letras"). Contra: dos nombres para la misma app; el iPhone puede cortarlo si es largo.
  - En los dos casos, el título de la pestaña sigue siendo `Contapp` (las pruebas de hoy lo comprueban).
- **P-2 — ¿Cómo es el dibujo del ícono?**
  - **(a) El designer trae 2 o 3 opciones** con el estilo C2 "Pizarra con fichas" (por ejemplo, la pizarra verde con "Aa 1" o las cuatro imágenes de los grupos en miniatura) y tú eliges. **Mi recomendación.** Contra: una ronda más de diseño antes del planner.
  - (b) Tú ya tienes una idea concreta: el designer la dibuja y la ajusta para que se vea en la pantalla de inicio.
  - (c) Un ícono simple con la letra "C" en el color de la app. Contra: se parece al ícono que el iPhone pone por su cuenta.
- **P-3 — Cuando se publica una versión nueva, ¿cuándo la ve el celular?**
  - **(a) Con internet, al abrir se ve siempre la última versión publicada; sin internet, la última que se abrió con internet. Mientras la app está abierta, nunca cambia.** **Mi recomendación**: es lo que el usuario espera ("abro y está lo nuevo") y sirve para aceptar cada slice futura en el iPhone. Contra: con internet lento, abrir puede tardar hasta A-003 s (supuesto propuesto abajo).
  - (b) Siempre abre al instante con la copia guardada, y la versión nueva se ve **la vez siguiente**. Contra: después de publicar, la primera apertura muestra la versión vieja; en la aceptación de una slice puede confundir ("no veo el cambio").
  - (c) Como (b), pero con un aviso "Hay una versión nueva, toca para verla". Contra: un texto y un control nuevos en la pantalla del niño (diseño, pruebas y riesgo); va contra el "poco texto" de la app.
  - En todos los casos: nunca una mezcla de piezas de dos versiones (CA-75).
- **P-4 — ¿Se muestra algún aviso de "sin conexión"?**
  - **(a) No: sin internet la app se ve y funciona igual.** **Mi recomendación**: no hay nada que el niño o el adulto deban hacer distinto, y la app no envía nada (C-010). Contra: el adulto no sabe si está viendo la última versión.
  - (b) Una marca pequeña (p. ej. un ícono de nube tachada) sin texto. Contra: un elemento nuevo que el niño puede confundir con un grupo.
  - (c) Un mensaje con texto. Contra: más texto en la pantalla del niño.
- **P-5 — ¿Entra algún paso de Android?**
  - **(a) No: la slice es para el iPhone con Safari (D-009).** Android queda como borde que espera. **Mi recomendación**: regla 6 del roadmap (un solo dispositivo) y el usuario usa iPhone. Contra: si alguien abre Contapp en Android, el ícono y el uso sin conexión **probablemente** funcionen, pero nadie lo comprueba.
  - (b) Un paso de comprobación manual en un Android prestado. Contra: un paso más (quedarían 11; habría que sacar otro) y un segundo dispositivo de pruebas.
- **P-6 — Si la app está abierta con texto, el usuario va a otra app y vuelve **sin cerrarla**, ¿qué pasa con el texto?** (D-017 solo habla de volver atrás y de restaurar la página.)
  - **(a) Queda como estaba** (texto, colores y conteos), igual que hoy en Safari al cambiar de app. **Mi recomendación**: el adulto puede contestar un mensaje y seguir con el niño. Si el iPhone cerró la app por su cuenta, abre vacía (D-017). Contra: no siempre se puede saber si el iPhone la cerró o no.
  - (b) Siempre vacía al volver. Contra: se pierde lo escrito por mirar la hora o un mensaje; cambia lo que hoy pasa en Safari.
- **P-7 — Aclaración de C-010: ¿el celular puede guardar una copia de la app (sus archivos) para abrirla sin internet?**
  - **(a) Sí: se guarda una copia de la app, nunca de lo escrito.** **Mi recomendación**: sin una copia en el celular es imposible abrir sin internet, y C-010 trata de no guardar **lo escrito** ni tener cuentas. Propongo registrarlo como decisión que aclara C-010 (no la cambia). Contra: las pruebas de "no se guardó nada" de 6 archivos (17 llamadas a una ayuda) pasan de "cero copias" a "solo copias de la app, sin lo escrito" (`VS-006.md` §7).
  - (b) No: entonces F-009 no se puede construir y sale del roadmap.
- **P-8 — El borde que espera desde VS-002 "imagen que no llega a cargar" quedó asignado a VS-006. ¿Qué entra?**
  - **(a) Entra solo "con la copia guardada, sin conexión, las 4 imágenes siempre se ven"** (TC-122). El corte de la conexión **a mitad de la primera carga** pasa a "Bordes que esperan", porque no está definido qué se espera del resto de la app a medio cargar. **Mi recomendación.** Contra: ese caso raro sigue sin probarse.
  - (b) Entra completo: tendrías que decir qué se espera si solo llegó parte de la app (¿la pantalla sin dibujos, sin colores, sin conteos?). Contra: un caso de primera apertura con mala conexión, poco probable, y uno o dos casos de prueba más.
- **P-9 — DT-004 (encabezados de seguridad de la publicación) ¿entra en esta slice?**
  - **(a) No, sigue como deuda.** Si el planner necesita tocar la configuración de la publicación para la copia guardada o el ícono, el Manager trae la ficha D-030 de DT-004 en ese momento. **Mi recomendación**: mantiene la slice pequeña. Contra: si el planner sí toca ese archivo, puede ser más barato pagarla en el mismo cambio.
  - (b) Sí, junto con la copia guardada. Contra: más riesgo Alto (5) en la misma entrega y una regla más que probar (la de las imágenes de los grupos, nota de DT-004).

## Supuestos, decisiones o lecciones propuestas
- **Supuesto nuevo A-003 (categoría "Presentación en pantalla" o una nueva "Uso sin conexión"):** "Tiempo máximo que la app espera a una red que no responde (wifi conectado sin salida a internet) antes de abrir con la copia guardada" = **3 segundos**. Fuente: propuesta del architect (un adulto con un niño delante espera unos 3 s antes de pensar que algo falló). Confianza: Media. Revisar el: al probarlo en el iPhone (TC-129). Dónde se usa: F-009 (CA-74, TC-127). Si eliges P-3 (b), casi no interviene.
- **Decisión a registrar cuando respondas P-7:** "C-010 permite que el celular guarde una copia de la app (sus archivos) para usarla sin internet; nunca lo escrito". Aclara C-010; no la cambia.
- **Decisión a registrar cuando respondas P-1 a P-9:** "Alcance de VS-006".
- **Glosario (`project-context`):** sumar
  - "Ícono de la app" (el de la pantalla de inicio) → `appIcon` (código) · `AppIcon` (diseño);
  - "Copia guardada de la app" (para usar sin internet) → `offlineCopy`;
  - "Sin conexión" → `offline`.
- **Dato a verificar por el planner con documentación vigente:** que la imagen del ícono que usa la pantalla de inicio del iPhone es de 180 × 180 px y que el iPhone rellena las partes transparentes (CA-63, TC-115); que en el iPhone la app del ícono y la de Safari pueden guardar copias separadas (riesgo de `VS-006.md` §5); y el comportamiento del interruptor "Abrir como app web" de iOS 26 (D-031). Si alguno no es así, se ajustan CA-63 o CA-70 antes del plan.
- **Lección propuesta (para el Manager):** "Antes de una slice que agrega algo que el navegador guarda, buscar en las pruebas las ayudas que exigen 'nada guardado' (`caches`, `localStorage`…): pueden chocar con la nueva feature aunque la regla (C-010) siga intacta". Salió de la búsqueda de `expectNothingStored`.

## Sugerencias fuera de alcance
- Android (ícono y sin conexión) — slice propia si algún día se usa en Android (P-5).
- Usar sin internet desde una pestaña de Safari — la elige el usuario (`VS-006.md` §6).
- Ícono para el modo oscuro o tintado del iPhone — la elige el usuario.
- Pagar DT-004 — próximo lote de mantenimiento (P-9).

## Autorrevisión
**Rondas:** 2 · **Ronda 1:** 4 ❌ → (1) TC-118 y TC-124 decían cubrir C-001 a C-008 y no los recorren todos: la columna y la nota ahora dicen exactamente cuáles cubren y que C-002 a C-005, C-007, C-008 y C-014 los cubre la regresión; (2) TC-117 pedía "el alto que deja el teclado sin las barras" sin número: ahora 532 px desde arriba (844 − 302, F-007 §5.2, con 10 px de reserva) y la zona de la hora 47 px; (3) TC-118, CA-66 y CA-71 pegaban "a" + invisible detrás de 100 "a" (no cabía): ahora con `Borrar` antes; (4) CA-70 sin sujeto en "escribió" · **Ronda 2:** 1 ❌, por decisión del usuario (punto 16 → P-1, P-2, P-3, P-4, P-6, P-7 y A-003; el punto 10 queda ✅ porque esos bordes están como preguntas)

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | CA en Dado/Cuando/Entonces | ✅ | CA-63 a CA-69 (F-008 §6) y CA-70 a CA-76 (F-009 §6) releídos desde el disco: los 14 llevan **Dado**, **cuando** y **entonces** |
| 2 | Sin palabras vagas | ✅ | Grep de `rápid\|fácil\|adecuad\|correct\|\bbien\b\|intuitiv\|etc\.\|nítid` en F-008 y F-009: 0 resultados. En VS-006: 2, ambos "Ver bien en otros tamaños" (§6), que es el **nombre** de una slice propuesta (D-025), no un criterio |
| 3 | Cada restricción dura tiene TC | ✅ | Tabla de trazabilidad: C-001, C-006, C-009 a C-013, C-015, C-017, C-018 con al menos un TC; C-002 a C-005, C-007, C-008 y C-014 no cambian (regresión + caminos de TC-118, TC-124, TC-126), igual que en VS-005 |
| 4 | Cada TC apunta a un CA que existe | ✅ | TC-115→CA-63 · 116→64 · 117→65 · 118→66 · 119→67 · 120→68 · 121→63, 64, 65, 67, 69 · 122→70 · 123→70 · 124→71 · 125→72 · 126→73 · 127→74 · 128→75 · 129→70, 71, 74, 75, 76. Todos entre CA-63 y CA-76; cada CA tiene al menos un TC |
| 5 | IDs nuevos sin repetir | ✅ | Últimos usados: VS-005, F-007 (F-008 y F-009 reservados en el roadmap, D-002), CA-62, TC-114 (Grep de `TC-1[1-9][0-9]\|CA-6[3-9]\|CA-[7-9][0-9]`: el mayor era TC-114 y ningún CA ≥ 63). Nuevos: VS-006, F-008, F-009, CA-63 a CA-76, TC-115 a TC-129; A-003 propuesto (último A-002) |
| 6 | Sin tecnología | ✅ | Grep (sin mayúsculas) de `TypeScript\|Vite\|Vitest\|Playwright\|WebKit\|Vercel\|GitHub\|ESLint\|textarea\|src/\|CSS\|HTML\|localStorage\|Stryker\|manifest\|service ?worker\|cach\|PWA\|JSON` en F-008 y F-009: 0. En VS-006 solo en §7 ("Pruebas existentes que cambian": rutas, líneas y la ayuda `caches` encontradas con Grep, que la regla exige listar, igual que VS-005 §7) |
| 7 | Nombres del glosario | ✅ | Se usan `Borrar`, aviso para el niño, grupos, conteos y fichas como en F-007. "Ícono de la app", "copia guardada" y "sin conexión" no están: van como propuesta en este reporte |
| 8 | Valores del dominio = supuesto vigente | ✅ | 100 → A-001; 5 s → A-002; 3 s → A-003 **propuesto** (pendiente de tu aprobación). 47 px, 302 px y 844 px salen de F-007 §5.2 (medidas del iPhone de referencia, no supuestos); 180 × 180 px es un dato del iPhone que el planner verifica |
| 9 | Valores límite y reglas silenciosas | ✅ | F-008: primera vez/con ícono viejo/interruptor encendido y apagado/cerrar y reabrir/volver sin cerrar (P-6)/390 y 320 px/teclado abierto/101/invisible → TC-115 a TC-121 o §6. F-009: nunca abierta (TC-123), una apertura (TC-122), conexión que se va y vuelve (TC-126), red que no responde (TC-127), versión nueva antes, durante y después (TC-128, §6), copia borrada (§6), corte a mitad de carga (P-8). **Reglas silenciosas pegadas:** "a" + U+200B (TC-118, TC-124), "a1" + "٣" (TC-124), 100 "a" + "b" (TC-118, TC-124), "sin aviso de conexión" mientras se escribe "ca" + "sa" (TC-126) |
| 10 | Ningún borde sin resultado decidido por mí | ✅ (con preguntas) | Volver sin cerrar → P-6; versión nueva → P-3; aviso de conexión → P-4; corte a mitad de carga → P-8; copia guardada y C-010 → P-7. CA-67, CA-72, CA-73 y CA-75 llevan "Pendiente" |
| 11 | Esbozo 8–10, una naturaleza, verificable, infraestructura justo a tiempo | ✅ | `VS-006.md` §8: 10 pasos, cada uno con una naturaleza (instalación, pantalla, prueba de comportamiento, datos, comportamiento sin conexión ×3, comportamiento de versión, punta a punta, manual) y algo que se ve o se comprueba; la copia guardada (paso 4) llega justo antes del paso 5 que la usa |
| 12 | Pruebas afectadas por búsqueda | ✅ | Grep de `caches`, `expectNothingStored(`, `serviceWorker`, `manifest`, `offline`, `setOffline`, `watchRequests`, `expectOnlyTheApp`, `requests`, `pageshow`, `toHaveTitle`, `EVIDENCE`, `apple-`, `theme-color`, `document.head` en `tests/` y `src/` (2026-12-03): `field-helpers.ts:63-80` (`caches: 0`, 17 llamadas en 6 archivos), `published.spec.ts:76`, `typing.spec.ts:150-184` y las que deben seguir en verde, en `VS-006.md` §7 |
| 13 | Sección 5 = `Pendiente — designer` | ✅ | F-008 §5 y F-009 §5 dicen `Pendiente — designer`, con las necesidades de pantalla |
| 14 | Nivel de riesgo con tipo | ✅ | `VS-006.md` §9: "Alto: (1) datos persistentes — la copia guardada, y (5) despliegue — lo que la app publica para instalarse y cómo llega una versión nueva" |
| 15 | Alcance = fila del roadmap | ✅ | Solo F-008 y F-009 de la fila de VS-006. Respondí "¿qué puede esperar?" en `VS-006.md` §8 y arriba: bordes de §6, Android, Safari sin el ícono; el paso 7 podría esperar pero recomiendo dejarlo |
| 16 | Prueba del tester | ❌ (decisión del usuario) | Sí: CA-64, CA-65, CA-66, CA-68, CA-69, CA-70, CA-71, CA-76. **No** hasta que respondas: CA-63 (nombre y dibujo, P-1 y P-2), CA-67 (segunda parte, P-6), CA-72 (P-7), CA-73 (P-4), CA-74 (valor de A-003), CA-75 (P-3; TC-128 escrito con la recomendación) |

STATUS: DONE

# Respuestas aplicadas
**Fecha:** 2026-12-03

## Respuestas del usuario
Todas según la recomendación: P-1 (a) `Contapp` · P-2 (a) el designer trae 2 o 3 opciones y el usuario elige · P-3 (a) con internet, al abrir siempre la última versión; sin internet, la última abierta con internet; nunca cambia mientras está abierta · P-4 (a) sin aviso de conexión · P-5 (a) sin Android · P-6 (a) al volver desde otra app sin cerrarla, todo queda como estaba · P-7 (a) copia de la app, nunca lo escrito · P-8 (a) · P-9 (a) DT-004 fuera. A-003 = 3 s. Esbozo de 10 pasos aprobado; el paso 7 se queda.

## Qué cambió
- **`_project/slices/VS-006.md`**
  - Cabecera: "Alcance aprobado por el usuario: Aprobado 2026-12-03 (P-1 a P-9 según la recomendación)".
  - §2 (F-009), §3 (designer, usuario, Manager), §5 (versión nueva, wifi sin internet, pruebas viejas): el resultado decidido en vez de "según P-X".
  - §4 Fuera de alcance: Android (borde que espera), sin avisos de conexión ni de versión, P-3 (b) y (c) descartadas, DT-004 fuera (con la nota de la ficha D-030 si el planner toca la publicación), corte a mitad de la primera carga.
  - §6 Bordes que esperan: fila nueva **Android**; la fila del corte a mitad de la primera carga registra P-8. La nota "Entran en esta slice" suma "volver desde otra app sin cerrarla" (P-6).
  - §7: la ayuda `expectNothingStored` pasa a la regla aprobada en P-7; el título y `expectScreenNotice` siguen en verde (P-1, P-3, P-4); corregido "paso 8" → "paso 9" para la carpeta de evidencia publicada.
  - §8: la tabla dice A-003 = 3 s y "regla aprobada en P-3 a"; "Recortado" y "¿Qué puede esperar?" dicen que el paso 7 se queda. **La línea "Aprobación del esbozo" no se tocó.**
- **`_project/features/F-008.md`**
  - §2: nombre `Contapp`; regla nueva "volver desde otra app sin cerrarla"; bloque "Decidido por el usuario" en lugar de "Pendiente del usuario".
  - §3: Android fuera (borde que espera); P-1 (b) y P-2 (c) descartadas. §4 (D-010) y §5 (necesidades del designer: 2 o 3 opciones del ícono) con lo decidido.
  - **CA-63:** nombre exactamente `Contapp` y el ícono aprobado en el diseño (la opción que elija el usuario). **CA-67:** segunda parte en Dado/Cuando/Entonces: al volver desde otra app sin cerrarla, "casa" sigue pintada con 2/2/0/0 y sin aviso.
  - **TC-115:** nombre `Contapp`. **TC-119:** control nuevo de P-6 (la página se oculta y vuelve a verse sin recargar → "casa" sigue). **TC-121:** "→ 'casa' sigue (P-6)".
  - DoR: P-1, P-2 y P-6 marcadas como respondidas.
- **`_project/features/F-009.md`**
  - §2: reglas de versión nueva y "sin avisos" escritas como decididas; bloque "Decidido por el usuario" (P-3, P-4, P-7, P-8, A-003 = 3 s).
  - §3: Android, P-3 (b)/(c) descartadas y DT-004 fuera. §4: A-003 = 3 s aprobado; C-010 con la aclaración aprobada. §5: sin texto ni control nuevo que diseñar.
  - **CA-72** (P-7 aprobada), **CA-73** (sin mensaje en ningún momento, P-4), **CA-74** (A-003 = 3 s; qué aparece: campo vacío y 4 fichas en 0), **CA-75** (P-3 a), **CA-76** (ve la versión nueva en la primera apertura después de publicarla).
  - **TC-127** (3 s + 0,5 s de margen), **TC-128** (regla P-3 a, sin la marca), **TC-129** (comprueba la versión nueva en esa primera apertura).
  - DoR: preguntas y A-003 marcadas como respondidas; el diseño de F-009 queda sin pantalla nueva.
- No cambió ningún ID: siguen CA-63 a CA-76 y TC-115 a TC-129.

## Para el Manager (registro en la memoria)
- **Decisión:** alcance de VS-006 (P-1 a P-9 según la recomendación; el paso 7 se queda).
- **Decisión que aclara C-010** (P-7): el celular puede guardar una copia de la app (sus archivos) para usarla sin internet; nunca lo escrito.
- **Supuesto A-003** = 3 s, Validado por el usuario (2026-12-03), Dónde se usa: F-009 (CA-74, TC-127).
- **Glosario:** `appIcon` / `AppIcon`, `offlineCopy`, `offline` (propuesta de la sección "Definición").
- El estado de la slice en `VS-006.md` (cabecera "Por definir") y en el roadmap lo actualiza el Manager al aprobar el esbozo.

## Autorrevisión (puntos afectados)
**Rondas:** 1 (solo los puntos que tocan las respuestas) · **Ronda 1:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | CA en Dado/Cuando/Entonces | ✅ | CA-63, CA-67 (la segunda parte ahora tiene su propio **dado / cuando / entonces**), CA-72 a CA-76 releídos tras editarlos |
| 2 | Sin palabras vagas | ✅ | Grep de `rápid\|fácil\|adecuad\|correct\|intuitiv\|etc\.` en VS-006: 0 resultados. Las palabras nuevas de F-008 y F-009 son valores exactos (`Contapp`, 3 s, 2/2/0/0) |
| 4 | Cada TC apunta a un CA que existe | ✅ | Sin cambios de criterio: TC-119 → CA-67 (ahora cubre también P-6), TC-128 → CA-75, TC-127 → CA-74 |
| 8 | Valores del dominio = supuesto vigente | ✅ | A-003 = 3 s aprobado por el usuario (pendiente de registrar por el Manager); A-001 y A-002 sin cambios |
| 9 | Valores límite y reglas silenciosas | ✅ | El borde nuevo de P-6 (volver sin cerrar) quedó como TC (TC-119 y TC-121); Android y el corte a mitad de la primera carga, en "Bordes que esperan"; "sin aviso de conexión" sigue con su caso pegado (TC-126) |
| 10 | Ningún borde sin resultado decidido por mí | ✅ | Grep de `Pendiente\|pendiente\|recomendaci\|según P-\|si P-\|elija el usuario`: en F-008 y F-009 solo quedan `Pendiente — designer` (§5, del designer) y las casillas del DoR ya marcadas; en VS-006 solo "según la recomendación" (respuesta del usuario) y la línea "Aprobación del esbozo", que escribe el Manager. Cada resultado viene de una respuesta del usuario |
| 11 | Esbozo | ✅ | Siguen 10 pasos sin cambios de naturaleza; solo cambió el texto de los pasos 4, 7 y 8 (regla decidida) |
| 12 | Pruebas afectadas por búsqueda | ✅ | §7 ajustada a las respuestas, sin búsquedas nuevas: P-1, P-3 y P-4 no agregan texto ni controles, así que el título y `expectScreenNotice` siguen en verde; `expectNothingStored` pasa a la regla P-7 |
| 15 | Alcance = fila del roadmap | ✅ | Solo F-008 y F-009; lo que salió (Android, corte a mitad de carga, DT-004, avisos) está en §4 o §6 |
| 16 | Prueba del tester | ✅ | Sí para los 14: CA-63 (`Contapp` y el ícono que elija el usuario en el diseño, que ve el tester antes de escribir), CA-67 (página oculta y visible: sigue "casa", 2/2/0/0), CA-72 (copias solo de la dirección de la app, sin el texto), CA-73 (texto visible exacto sin mensajes), CA-74 (3 s + 0,5 s), CA-75 (versión 1 / versión 2 con marca, con y sin conexión) |

STATUS: DONE

# Ajuste tras el diseño — VS-006
**Fecha:** 2026-12-03

## Resumen
Apliqué las decisiones del usuario sobre el diseño aprobado (commit 6f506d1): el ícono es la **opción C «a b 1» de colores**; a 320 px con el teclado abierto basta con ver `Borrar` y la línea donde se escribe (**P-D2 a**); TC-117 lleva las medidas del designer (55 px a 390, 28 px a 320) y el límite del teclado a 390 pasa de 532 a **486 px**. Las 4 fichas a 320 con el teclado pasan a "Bordes que esperan". No toqué la sección 5, el alcance ni el esbozo.

## Archivos creados o modificados
- `_project/features/F-008.md`
  - **CA-63:** "la opción que el usuario elija" → "la opción C «a b 1» de colores (F-008 §5.1; elegida por el usuario el 2026-12-03, P-2)".
  - **CA-65:** escribe las medidas (390: zona de 47 y fila del título y `Borrar` a 55 px; 320 × 568: zona de 20 y a 28 px; 8 px debajo de la zona). Con el teclado abierto: a 390, `Borrar`, la línea y los 4 grupos (D-021); a 320, solo `Borrar` y la línea (P-D2 a), con el enlace al borde que espera.
  - **TC-115:** "el aprobado en el diseño" → "la opción C «a b 1» de colores, F-008 §5.1".
  - **TC-117:**
    - Arriba: 55 px a 390 (zona simulada de 47) y 28 px a 320 (zona de 20), y nada del título ni de `Borrar` dentro de la zona.
    - Teclado a 390: el límite pasa de 532 a **486 px** (844 − 302 − 46 de la barra del teclado = 496, − 10 de reserva).
    - Teclado a 320: `Borrar` y el campo a **298 px o menos**, y no se mide dónde terminan las fichas.
    - Safari con la barra: sigue en ≤ 417, sin cambios.
  - **§3 Fuera de alcance:** una línea nueva, "las 4 fichas a 320 con el teclado abierto: borde que espera" (`VS-006.md` §6).
  - **DoR:** marcadas "Secciones 1 a 7 completas", "Diseño aprobado por el usuario el 2026-12-03" y "Dependencias terminadas" (VS-001 a VS-005, en producción v0.008.000). Sigue abierta "Feature aprobada por el usuario".
- `_project/features/F-009.md` — **DoR:** marcadas "Secciones 1 a 7 completas" y "Diseño aprobado por el usuario el 2026-12-03 (sin pantalla nueva)". Siguen abiertas "Feature aprobada" y "Dependencias" (F-008 aún no está construida).
- `_project/slices/VS-006.md`
  - **§6:** fila nueva "Las 4 fichas a la vista a 320 px con el teclado abierto" → slice "Ver bien en otros tamaños".
  - **Nota "Entran en esta slice":** dice qué se exige a 320 con el teclado (P-D2 a).
  - Sin cambios en el alcance (§1 a §4), el esbozo (§8) ni el nivel de riesgo (§9).

## Esbozo de pasos (resumen)
Sin cambios: siguen los 10 pasos aprobados.

## Trazabilidad de restricciones duras
Sin cambios respecto de la "Definición". D-021 sigue cubierta por TC-117 (a 390, ahora con el límite de 486) y TC-121.

## Preguntas para el usuario
- Ninguna. Una nota para el Manager:
  - El límite de **298 px a 320 con el teclado** de TC-117 lo saqué de las cifras **aproximadas** del designer en F-008 §5.4 (teclado ≈ 216 + barra ≈ 44).
  - No es un valor nuevo del dominio. Hace falta para que el tester pueda probar la parte de CA-65 a 320.
  - El campo termina en ≈ 197 px, así que hay margen de sobra.
  - Si el usuario prefiere que a 320 solo se compruebe con la foto, se quita esa frase.

## Supuestos, decisiones o lecciones propuestas
- **Decisión a registrar (Manager), coincide con lo que propone el designer:**
  - El ícono de Contapp es la opción C «a b 1» de colores (F-008 §5.1).
  - A 320 px con el teclado abierto se exigen `Borrar` y la línea donde se escribe; las 4 fichas se exigen a 390 (P-D2 a).
  - El límite del teclado a pantalla completa en TC-117 es 486 px.

## Sugerencias fuera de alcance
- Ninguna nueva.

## Autorrevisión
**Rondas:** 1 (solo los puntos que tocan el ajuste) · **Ronda 1:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | CA en Dado/Cuando/Entonces | ✅ | Releí CA-63 y CA-65 desde el disco (F-008 líneas 204 y 206). Los dos tienen **Dado**, **cuando** y **entonces**; CA-65 suma un "**Y**" para el teclado, dentro del mismo **entonces** |
| 2 | Sin palabras vagas | ✅ | Grep de `rápid\|fácil\|adecuad\|correct\|\bbien\b\|intuitiv\|etc\.`. En F-008, F-009 y VS-006 solo sale "Ver bien en otros tamaños", que es el **nombre** de una slice (D-025), no un criterio |
| 3 | Restricciones duras con TC | ✅ | Ninguna cambia. D-021 → TC-117 (390) y TC-121 |
| 4 | Cada TC apunta a un CA que existe | ✅ | TC-115 → CA-63 y TC-117 → CA-65, sin cambios |
| 5 | IDs sin repetir | ✅ | No hay IDs nuevos |
| 6 | Sin tecnología | ✅ | Los textos nuevos solo nombran el ícono, medidas en px, el teclado, la zona de la hora y las secciones de F-008 |
| 8 | Valores del dominio = supuesto vigente | ✅ | Las medidas 47, 20, 55, 28, 302, 46, 216 y 44 salen de F-007 §5.2 y F-008 §5.3 y §5.4. Son medidas del diseño, no supuestos. 486 lo aprobó el usuario. 298 se deriva de §5.4 (nota arriba) |
| 9 | Valores límite | ✅ | 320 con el teclado: lo que se exige quedó como TC-117 y lo que no, como borde que espera (`VS-006.md` §6). Sin reglas silenciosas nuevas |
| 10 | Ningún borde decidido por mí | ✅ | Lo de 320 con el teclado lo decidió el usuario (P-D2 a). El límite de 486 también lo aprobó el usuario |
| 11 | Esbozo | ✅ | `VS-006.md` §8 sin tocar |
| 13 | Sección 5 | ✅ | No toqué la §5 de F-008 ni la de F-009 |
| 15 | Alcance = fila del roadmap | ✅ | No cambió el alcance. Solo se sumó la fila del borde que espera, por decisión del usuario |
| 16 | Prueba del tester | ✅ | CA-63: el dibujo exacto está en F-008 §5.1, punto 6, y TC-115 mide 180 × 180 sin transparencias. CA-65: 55 / 28 px, 486 px a 390, 298 px a 320 y qué no se mide a 320. Ya no queda "lo fija el designer" (Grep: 0) |

STATUS: DONE
