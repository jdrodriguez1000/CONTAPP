# Ronda 1 — security — VS-005
**Fecha:** 2026-12-03 · **Rama revisada:** `feature/VS-005-borrar-todo` (commit `f2e25cc`) vs. `main` · **Nivel:** Alto (2), aprobado por el usuario

## Resumen
Sin hallazgos de seguridad en el cambio: **0 Crítica, 0 Alta, 0 Media, 0 Baja** (ni del cambio ni preexistentes nuevas). El código de la app que cambió (`index.html`, `src/main.ts` +17 líneas, `src/styles.css`) solo agrega un botón con un dibujo escrito en la página y la función `clearAll`, que vacía el campo con `value = ""`: no muestra texto como HTML, no llama a internet, no guarda nada y no toca configuración, dependencias ni la cadena de entrega. Detector de secretos limpio; `npm audit` igual que en VS-004 (13 avisos de herramientas de desarrollo, ya registrados; producción 0). No hay Crítica/Alta preexistente que llevar al usuario.

## Resultado de las herramientas
| Revisión | Comando | Resultado |
|---|---|---|
| Secretos en el historial | `gitleaks git --redact --no-banner` | 234 commits revisados: **sin fugas** (VS-004: 206 commits, sin fugas) |
| Secretos en la carpeta | `gitleaks dir --redact --no-banner .` | ~3,56 MB: **sin fugas** (incluye evidencia y reportes) |
| Dependencias (todas) | `npm audit` | **13** (12 moderadas + 1 crítica): `minimatch` (vía `eslint`, `typescript-eslint`, Stryker) → DT-001/DT-005; `qs` (vía `typed-rest-client`) → DT-005; `cross-spawn` 7.0.6 → DT-025. **Comparación (L-032):** VS-004 = 13 → diferencia **0**. La slice no cambió `package.json` ni el lockfile, así que nada es del cambio |
| Dependencias (producción) | `npm audit --omit=dev` | **0 vulnerabilidades** (igual que VS-004) |
| Diff de configuración y cadena de entrega | `git diff main...HEAD -- src index.html package.json package-lock.json vercel.json .github .claude` | Solo `index.html`, `src/main.ts`, `src/styles.css`. Sin cambios en `package*.json`, `vercel.json` (no existe), `.github/`, `.claude/` |

## Checklist OWASP
| # | Riesgo | Estado | Nota |
|---|---|---|---|
| 1 | Acceso a datos ajenos | No aplica | Premisa comprobada: no hay servidor, API ni sesión (C-010, D-011). El diff no agrega carpeta `api/`, ni `vercel.json`, ni llamadas de red: búsqueda de `fetch(`, `XMLHttpRequest`, `sendBeacon`, `WebSocket` en `src/` → 0 resultados |
| 2 | Inyección | OK | Sin base de datos. Búsqueda de `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval(`, `new Function` en `src/` → 0 usos (solo un comentario que lo prohíbe, `src/coloredText.ts:57`). `clearAll` (`src/main.ts:109-118`) escribe `""` con `value`; lo escrito se muestra con `textContent`/`createTextNode` (`src/coloredText.ts:58-63`) y el aviso con texto fijo (`src/notice.ts:12`) |
| 3 | Secretos | OK | gitleaks (historial y carpeta) sin fugas. El diff no agrega variables de entorno (plan §2.2). La dirección de la preview que aparece en `evidence/iphone-*.md` no es un secreto: la preview es pública por decisión (D-013) y no tiene datos |
| 4 | Dependencias vulnerables | OK | Sin dependencias nuevas (plan §2.2: "Ninguna"; `package.json` y lockfile sin cambios). Los 13 avisos ya están en DT-001, DT-005 y DT-025; producción = 0 |
| 5 | Autenticación y sesiones | No aplica | Premisa comprobada: no hay inicio de sesión (C-010); el diff no agrega cuentas, cookies ni almacenamiento (búsqueda de `cookie`, `localStorage`, `sessionStorage`, `indexedDB` en `src/` → 0). La prueba publicada sigue comprobando que no hay campo `password` (`tests/e2e/published.spec.ts:144`) |
| 6 | Entradas del usuario | OK | Leí todo el código que recibe lo escrito o pegado: `src/main.ts` (completo), `src/inputFilter.ts`, `src/coloredText.ts`, `src/notice.ts`. `clearAll` no agrega una entrada nueva: el botón no recibe texto; deja `acceptedText = ""`, `selected = {0,0}` y marca el historial como viejo (`isHistoryStale = true`), con lo que deshacer no puede devolver texto sin pasar por el filtro (`src/main.ts:99`). El límite de 100 (A-001) y el filtro siguen aplicándose a lo que llega después (TC-104/TC-105 del tester; 0 hallazgos de los breakers). No hay redirecciones |
| 7 | Configuración | OK (deuda conocida) | El diff no toca configuración de publicación. Los encabezados de seguridad siguen faltando: ya es **DT-004** (no se repite). Nota para DT-004: esta slice no agrega scripts en línea, atributos `style`, recursos externos ni imágenes `data:` nuevas (el ícono es un `<svg>` escrito en `index.html`), así que no cambia lo que la futura CSP debe permitir. Previews sin protección por decisión (D-013), sin datos |
| 8 | Privacidad en logs | OK | Búsqueda de `console.` en `src/` → 0 usos. Nada de lo escrito se registra |
| 9 | Inyección de prompt | No aplica | Premisa comprobada: sin IA (C-009); el diff no agrega llamadas a ningún servicio (ver fila 1) |
| 10 | Datos de prueba | OK | Las pruebas nuevas (`tests/e2e/clear-button.spec.ts`, `captures.spec.ts`, `published.spec.ts`) usan palabras inventadas ("casa", "sol", "mariposa"…). La prueba publicada va contra la preview (`E2E_BASE_URL`), que no tiene base de datos; además comprueba que solo se piden archivos de la app y que nada se guarda (`expectOnlyTheApp`, `published.spec.ts:356, 483, 583`). Las capturas muestran solo esas palabras |

## Hallazgos
Ninguno.

| # | Severidad | Origen | Archivo:línea | Qué pasa (tipo de fallo) | Cómo podría aprovecharse | Cómo se corrige |
|---|---|---|---|---|---|---|
| — | — | — | — | — | — | — |

## Deuda técnica propuesta (Media / Baja)
- Ninguna nueva. Siguen abiertas y vigentes: DT-004 (encabezados de seguridad), DT-001/DT-005/DT-025 (avisos de herramientas de desarrollo), DT-006/DT-007 (permisos y fijación de acciones de la CI, que esta slice no tocó).

## Lecciones propuestas
- Ninguna.

## Autorrevisión
**Rondas:** 2 · **Ronda 1:** 1 ❌ → la fila 7 de OWASP no decía si el ícono nuevo cambia lo que la futura CSP de DT-004 debe permitir; se agregó la nota (SVG en el HTML, sin `style`, scripts ni recursos externos) · **Ronda 2:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | OWASP con "No aplica" comprobados | ✅ | Filas 1, 5 y 9 citan la búsqueda que sostiene la premisa (red, almacenamiento, cookies: 0 en `src/`) y el diff de configuración vacío |
| 2 | Secretos y auditoría con cifra comparada | ✅ | gitleaks historial (234 commits) y carpeta, enmascarado: sin fugas. `npm audit` 13 = 13 en VS-004; producción 0 = 0 |
| 3 | Dependencias nuevas en el plan y en decisiones | ✅ | Ninguna nueva (plan §2.2; `package.json` y lockfile fuera del diff) |
| 4 | Todo el código que recibe lo escrito | ✅ | Leídos completos `src/main.ts`, `src/inputFilter.ts`, `src/coloredText.ts`, `src/notice.ts` e `index.html` |
| 5 | Cadena de entrega del diff | ✅ | El diff no toca `.github/`, `.claude/` (guardas, agentes), `package.json` ni `vercel.json`: no hay archivo de la cadena que revisar |
| 6 | Hallazgos de rondas anteriores | ✅ | No aplica: ronda 1 |
| 7 | Cada hallazgo con archivo:línea y origen | ✅ | Sin hallazgos; las líneas citadas en la tabla OWASP existen (`main.ts:99, 109-118`, `coloredText.ts:57-63`, `notice.ts:12`, `published.spec.ts:144, 356, 483, 583`) |
| 8 | Severidad con su paso de §4 | ✅ | Sin hallazgos que clasificar |
| 9 | Crítica/Alta explotable y alcanzable | ✅ | Ninguna |
| 10 | Comportamiento de herramientas verificado en Context7 | ✅ | Ningún hallazgo depende de cómo se comporta una librería |
| 11 | Sin secretos ni ataques paso a paso | ✅ | Relectura: solo una dirección de preview pública citada como no secreta, sin copiarla |
| 12 | No repite un DT | ✅ | Se citan DT-001, DT-004, DT-005, DT-006, DT-007, DT-025 sin repetirlos |
| 13 | Prueba del coder | ✅ | Sin Crítica ni Alta |
| 14 | Prueba del usuario | ✅ | Sin "Cómo podría aprovecharse" que explicar; el resumen está en lenguaje sencillo |

STATUS: DONE
