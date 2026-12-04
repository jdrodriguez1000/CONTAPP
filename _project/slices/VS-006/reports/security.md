# Revisión de seguridad — VS-006 — ronda 1
**Fecha:** 2026-12-04 · **Rama revisada:** `feature/VS-006-instalar-sin-internet` (HEAD `bb23582`; último código o prueba `b7d79af`) vs. `main` · **Nivel:** Alto (1, 5, 7), aprobado por el usuario

## Resumen
Sin hallazgos que bloqueen: **0 Crítica, 0 Alta, 0 Media, 1 Baja (del cambio)**. El ayudante (`src/serviceWorker.ts`) solo contesta peticiones `GET` de la misma dirección, guarda solo archivos que la propia app nombra y nunca recibe lo escrito: lo escrito no sale del campo (no hay formulario, `fetch` con texto, `postMessage` ni almacenamiento), así que no puede terminar en la copia ni en la red (C-010, D-055). La única Baja es la **cara de seguridad de DT-031** (ya registrada): además de un error de uso, **un tercero** podría provocarla con un enlace; no es una DT nueva, se propone una nota. Detector de secretos limpio; `npm audit` igual que en VS-005 (13, todas de desarrollo; producción 0). Sin dependencias nuevas. No hay Crítica/Alta preexistente que llevar al usuario.

## Resultado de las herramientas
| Revisión | Comando | Resultado |
|---|---|---|
| Secretos en el historial | `gitleaks git --redact --no-banner` | 269 commits revisados: **sin fugas** (VS-005: 234 commits, sin fugas) |
| Secretos en la carpeta | `gitleaks dir --redact --no-banner .` | ~4,23 MB: **sin fugas** (incluye evidencia de los breakers y capturas) |
| Dependencias (todas) | `npm audit` | **13** (12 moderadas + 1 crítica): `cross-spawn` 7.0.6 → DT-025; `minimatch` (vía `eslint`, `typescript-eslint`, Stryker) → DT-001/DT-005; `qs` (vía `typed-rest-client`) → DT-005. **Comparación (L-032):** VS-005 = 13 → diferencia **0**. `package.json` y el lockfile no están en el diff: nada es del cambio |
| Dependencias (producción) | `npm audit --omit=dev` | **0 vulnerabilidades** (igual que VS-005) |
| Diff de configuración y cadena de entrega | `git diff main...HEAD --name-only -- package.json package-lock.json .github .claude vercel.json tsconfig.json playwright.config.ts vitest.config.ts` | Vacío. De la cadena, el diff solo trae `vite.config.ts` (nuevo), `stryker.config.json` (1 línea) y la herramienta de prueba `tests/e2e/app-server.ts` (revisados en la fila 7 y en la autorrevisión, punto 5) |
| Documentación (Context7) | `npx ctx7@latest docs /mdn/content …` (2 consultas) | (a) `Response.type`: `opaqueredirect` = redirección con `redirect: manual`, con `status` 0 (no `ok`); `basic` = misma dirección. (b) CSP: `worker-src` cae en `child-src` → `script-src` → `default-src`; `manifest-src` cae en `default-src` |

## Checklist OWASP
| # | Riesgo | Estado | Nota |
|---|---|---|---|
| 1 | Acceso a datos ajenos | No aplica | Premisa comprobada: sigue sin servidor, API ni sesión (C-010, D-011). El diff no agrega `api/` ni `vercel.json`. Los únicos `fetch` nuevos de `src/` son del ayudante y van a la **misma dirección** (`src/serviceWorker.ts:25` pide `/`, `:46` la navegación, `:60` archivos ya filtrados por origen en `:66`). Cada dirección (producción, cada preview) tiene su propio ayudante y su propia copia: un sitio ajeno no puede leer ni escribir la Cache Storage de Contapp |
| 2 | Inyección | OK | Sin base de datos. Búsqueda en `src/` de `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval(`, `new Function` → 0 usos (solo el comentario que lo prohíbe, `src/coloredText.ts:57`). `appFilesIn` (`src/offlineCopy.ts:9-12`) lee el HTML con una expresión regular sin riesgo de bloqueo (sin repeticiones anidadas) y solo acepta rutas que empiezan por **una** `/` (`\/[^/"]`): `//otro-sitio`, `https://…` y `data:` quedan fuera, así que la copia no puede pedir archivos a otra dirección |
| 3 | Secretos | OK | gitleaks limpio (historial y carpeta). Sin variables de entorno nuevas (plan §2.2); `E2E_BASE_URL` ya existía y no es secreta. El ayudante y el manifiesto no llevan claves |
| 4 | Dependencias vulnerables | OK | Sin dependencias nuevas (plan §2.2: "Ninguna"; se descartó `vite-plugin-pwa`). Los 13 avisos ya están en DT-001, DT-005 y DT-025; producción = 0 |
| 5 | Autenticación y sesiones | No aplica | Premisa comprobada: sin inicio de sesión (C-010). Búsqueda en `src/` de `cookie`, `localStorage`, `sessionStorage`, `indexedDB` → 0. El ayudante no maneja credenciales ni cabeceras |
| 6 | Entradas del usuario | OK + 1 Baja (hallazgo 1) | **Lo escrito:** leí `src/main.ts` completo e `index.html`: el campo no está en un `<form>` (no hay envío por la dirección), lo escrito no va a la URL (sin `history.pushState`/`location`), ni a la red, ni al ayudante (sin `postMessage`). `expectNothingStored` (plan §5.3) lo comprueba en las cachés con `typed`. **Lo que entra al ayudante** (la respuesta de la red al abrir): solo se guarda si es `ok`, `basic` y de la misma dirección (`src/serviceWorker.ts:37-40`); una redirección de navegación llega como `opaqueredirect` (no `ok`, MDN), y en HTTPS un portal de wifi no puede responder por la dirección: no se puede **colar contenido ajeno** en la copia (R-5, confirmado por el breaker-code). Lo que sí falta es mirar que la ruta sea `/` → hallazgo 1 (cara de seguridad de DT-031) |
| 7 | Configuración | OK (deuda conocida) | `vite.config.ts`: solo dos entradas y el nombre fijo `sw.js`; no activa mapas de código fuente (`build.sourcemap` no se toca) ni complementos. El ayudante se registra solo en lo construido (`src/main.ts:133-137`) con alcance `/` por estar en la raíz; el manifiesto fija `scope` y `start_url` en `/`. `stryker.config.json`: solo suma `src/offlineCopy.ts` a `mutate`. Encabezados de seguridad: siguen faltando → **DT-004** (no se repite; nota nueva para su CSP en "Deuda técnica propuesta"). Previews sin protección por decisión (D-013): la copia guarda solo archivos públicos de la app, así que no cambia esa decisión |
| 8 | Privacidad en logs | OK | Búsqueda de `console.` en `src/` → 0. El único mensaje nuevo es `the page answered ${status}` (`src/serviceWorker.ts:26`): un número, sin datos. La herramienta de prueba guarda las peticiones solo en memoria (`requests`) |
| 9 | Inyección de prompt | No aplica | Premisa comprobada: sin IA (C-009); los `fetch` nuevos solo van a la misma dirección (fila 1) |
| 10 | Datos de prueba | OK | Las pruebas nuevas usan palabras inventadas ("casa", frases de clase). `offline.spec.ts` usa un servidor propio que escucha solo en `localhost` (`tests/e2e/app-server.ts:167`) y no sale de `dist/` (`:77-78`). La prueba publicada (`published.spec.ts`) va contra la preview, que no tiene base de datos. Evidencia y capturas: solo esas palabras (gitleaks también las recorrió) |

## Hallazgos
| # | Severidad | Origen | Archivo:línea | Qué pasa (tipo de fallo) | Cómo podría aprovecharse | Cómo se corrige |
|---|---|---|---|---|---|---|
| 1 | Baja | Del cambio | `src/serviceWorker.ts:37-40` y `:48-50` | **Validación incompleta de lo que se guarda como la página:** el ayudante guarda como `/` cualquier navegación de la misma dirección que responda bien, sin mirar que la ruta sea `/` (ni que sea HTML). Es la **misma causa de DT-031**; lo nuevo es la cara de seguridad: no solo pasa por error, **un tercero puede provocarlo** | Alguien podría mandarle al adulto un enlace a un archivo de Contapp (p. ej. el manifiesto); si lo abre en Safari con internet, la copia de Safari queda dañada y, sin internet, en esa pestaña sale ese archivo en vez de la app. **No** se pueden ver ni cambiar datos ni meter contenido ajeno (solo archivos de la propia app), y la copia del ícono es otra (R-10) | El de DT-031: en `openApp`, guardar solo si la ruta pedida es `/` (y, si se quiere, si la respuesta es `text/html`). Se atiende con DT-031; no hace falta ronda |

**Severidad del hallazgo 1** (security-checklist §4): paso 1 no (no da acceso a datos ni secretos); paso 2 no (no hay nada que robar ni cambiar; el daño es solo que esa copia no abra sin internet, y se arregla sola con la siguiente apertura de `/` con internet); paso 3 no (no es un riesgo de seguridad real: necesita enlace + Safari + sin internet en esa misma pestaña, y la copia del ícono no se toca); **paso 4 → Baja**, igual que DT-031. Origen (§4, paso 6): `src/serviceWorker.ts` es nuevo en esta slice.

## Deuda técnica propuesta (Media / Baja)
- **Nota para DT-031** (no es una DT nueva) — agregar: "Cara de seguridad (security VS-006): un tercero puede provocarlo con un enlace a un archivo de la app abierto en Safari; solo afecta la copia de Safari, sin acceso a datos" — Baja — con DT-031.
- **Nota para DT-004** (no es una DT nueva) — al escribir la CSP de `vercel.json`: (a) el ayudante `/sw.js` y el manifiesto se rigen por `worker-src` y `manifest-src`, que caen en `default-src` (MDN, Context7 2026-12-04): con `default-src 'self'` quedan permitidos; si se usa un `script-src` sin `default-src`, el ayudante depende de él; (b) **verificar** en la documentación vigente si la cabecera que reciba `/sw.js` limita también sus propios `fetch` (`connect-src`): si la regla de `headers` se aplica a todas las rutas, `connect-src` debe permitir `'self'` o la copia deja de guardarse sin error visible (lo atraparía `waitForOfflineCopy` en la prueba publicada) — Media (la de DT-004) — con DT-004.

## Lecciones propuestas
- Al revisar un hallazgo funcional ya aceptado como deuda, preguntarse **quién más puede provocarlo** (un tercero con un enlace, una página de wifi): el mismo defecto puede tener una cara de seguridad que cambia el texto del DT aunque no su severidad — Seguridad.

## Autorrevisión
**Rondas:** 2 · **Ronda 1:** 2 ❌ → (a) punto 10: la fila 6 afirmaba que una redirección de navegación no es `ok` sin fuente; se agregó la consulta a MDN (Context7) a "Resultado de las herramientas"; (b) punto 5: `tests/e2e/app-server.ts` (herramienta de prueba que ejecuta la CI) no estaba revisado como cadena de entrega; se leyó `:60-129` y `:167` (solo `localhost`, no sale de `dist/`, `upstream` solo desde `E2E_BASE_URL`) · **Ronda 2:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | OWASP con "No aplica" comprobados | ✅ | Filas 1, 5 y 9: búsqueda de `fetch(` en `src/` (solo los 3 del ayudante, misma dirección), de `cookie`/`localStorage`/`sessionStorage`/`indexedDB` (0), y diff sin `api/` ni `vercel.json` |
| 2 | Secretos y auditoría con cifra comparada | ✅ | gitleaks historial (269 commits) y carpeta, enmascarado: sin fugas. `npm audit` 13 = 13 en VS-005; producción 0 = 0 |
| 3 | Dependencias nuevas en el plan y en decisiones | ✅ | Ninguna (plan §2.2; `package.json` y lockfile fuera del diff) |
| 4 | Todo el código que recibe lo escrito | ✅ | `src/main.ts` completo e `index.html` (sin `<form>`); búsqueda en `src/` de HTML sin escapar, red y almacenamiento. `inputFilter.ts`, `coloredText.ts`, `notice.ts` sin cambios en el diff (revisados en VS-005) |
| 5 | Cadena de entrega del diff | ✅ | `vite.config.ts` (sin complementos ni mapas de código), `stryker.config.json` (solo `mutate`), `tests/e2e/app-server.ts` (`localhost`, guarda de ruta `:77-78`). `.github/`, `.claude/`, `package.json`, `playwright.config.ts` fuera del diff |
| 6 | Hallazgos de rondas anteriores | ✅ | No aplica: ronda 1 |
| 7 | Cada hallazgo con archivo:línea y origen | ✅ | Hallazgo 1: `src/serviceWorker.ts:37-40` (`isAppPage`) y `:48-50` (guardar), archivo nuevo del diff |
| 8 | Severidad con su paso de §4 | ✅ | Hallazgo 1: pasos 1 a 3 no, paso 4 → Baja, con la razón escrita bajo la tabla |
| 9 | Crítica/Alta explotable y alcanzable | ✅ | Ninguna Crítica ni Alta |
| 10 | Comportamiento de herramientas verificado en Context7 | ✅ | `opaqueredirect`/`basic` y caídas de `worker-src`/`manifest-src`: `/mdn/content`, 2026-12-04. Lo de `connect-src` en el ayudante queda como **a verificar** (no se afirma) |
| 11 | Sin secretos ni ataques paso a paso | ✅ | Relectura: el hallazgo dice "un enlace a un archivo" sin receta; ninguna dirección ni valor secreto copiado |
| 12 | No repite un DT | ✅ | El hallazgo 1 cita DT-031 y propone solo una nota; DT-004, DT-001, DT-005 y DT-025 citados sin repetir. DT-029/DT-030 revisadas: no tienen cara de seguridad (son de disponibilidad de la copia, sin entrada de terceros) |
| 13 | Prueba del coder | ✅ | Sin Crítica ni Alta; el arreglo de la Baja está en una línea (ruta `/`) |
| 14 | Prueba del usuario | ✅ | "Cómo podría aprovecharse" en palabras de uso: un enlace, Safari, la copia no abre sin internet, sin datos expuestos |

STATUS: DONE
