# Ronda 1 — security — VS-004
**Fecha:** 2026-12-01 · **Rama revisada:** `feature/VS-004-aviso-amable` (HEAD `426ee6b`; último commit con código `9479b05`) vs. `main` · **Nivel de riesgo:** Alto (aprobado por el usuario)

## Resumen
**0 hallazgos nuevos** (0 Crítica, 0 Alta, 0 Media, 0 Baja), ni del cambio ni preexistentes. **No hay Crítica/Alta preexistente que llevar al usuario.** El aviso nuevo es un texto fijo escrito con `createTextNode` (nunca como HTML), el filtro sigue sin enviar nada fuera del celular y sin guardar nada, y la slice no toca dependencias, configuración de publicación ni la cadena de entrega. gitleaks: sin fugas. `npm audit`: 13 avisos, los mismos ya registrados (DT-001, DT-005, DT-025), todos de herramientas de desarrollo; producción = 0.

**En palabras sencillas:** esta slice no abre ninguna puerta nueva. Lo que el niño escribe se sigue mostrando como letras, nunca como "instrucciones" para el navegador, y el mensaje nuevo es siempre el mismo texto escrito por nosotros.

## Resultado de las herramientas
| Revisión | Comando | Resultado |
|---|---|---|
| Contexto | `git log --oneline main..HEAD` · `git diff main...HEAD --stat` | 24 commits; código de la app: `src/inputFilter.ts`, `src/notice.ts` (nuevo), `src/main.ts`, `src/styles.css`, `index.html`. Ningún cambio en `package.json`, `package-lock.json`, `.github/`, `.claude/`, `vercel.json` ni `api/` |
| Secretos en el historial | `gitleaks git --redact --no-banner` | 206 commits revisados — **sin fugas** (VS-003: 162 commits, sin fugas) |
| Secretos en los archivos | `gitleaks dir --redact --no-banner .` | ~5,50 MB revisados — **sin fugas** (VS-003: ~2,77 MB; la diferencia son capturas PNG de esta slice) |
| Dependencias (todas) | `npm audit` | **13** (12 moderadas + 1 crítica): `minimatch` (vía `eslint`, `typescript-eslint`, Stryker) → DT-001/DT-005; `qs` (vía `typed-rest-client`, Stryker) → DT-005; `cross-spawn` 7.0.6 crítica → DT-025. **Comparación (L-032):** VS-003 = 12; la diferencia (+1) es `cross-spawn`, ya registrada en DT-025 al instalar esta carpeta. La slice no cambió dependencias, así que nada de esto es "del cambio" |
| Dependencias (producción) | `npm audit --omit=dev` | **0 vulnerabilidades** (igual que VS-003) |
| Documentación | `npx ctx7@latest docs /mdn/content "Document.createTextNode … replaceChildren …"` | MDN: `createTextNode` crea un nodo de texto; `replaceChildren` reemplaza los hijos por nodos o textos; `textContent` "no interpreta HTML", a diferencia de `innerHTML`, que "invoca el analizador de HTML" y es susceptible a XSS |

## Checklist OWASP
| # | Riesgo | Estado | Nota |
|---|---|---|---|
| 1 | Acceso a datos ajenos | No aplica | Premisa comprobada: no hay servidor, API ni sesión (C-010, D-011). El diff no agrega `api/`, `vercel.json` ni ningún `fetch`/`XMLHttpRequest` en `src/` (búsqueda en `src/`: 0 resultados) |
| 2 | Inyección | OK | Sin base de datos. Búsqueda en `src/` de `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval(`, `new Function`: solo aparece un **comentario** en `src/coloredText.ts:57` que dice "never innerHTML". El aviso (`src/notice.ts:12`) usa `replaceChildren(document.createTextNode(NOTICE_TEXT))` y `NOTICE_TEXT` es una constante (no lleva nada del usuario). La capa de colores (`src/coloredText.ts:58-63`) sigue con `createTextNode`/`textContent`. Sonda del breaker-user: pegar `<script>alert("x")</script>` entra como texto y se cuenta, sin ejecutarse (`evidence/breaker-user/sondas.txt:5`) |
| 3 | Secretos | OK | gitleaks limpio en historial y archivos. La dirección de la preview que aparece en `evidence/iphone-manual.md:5` es pública por decisión (D-013), no es secreto. No se leyó ningún `.env*` |
| 4 | Dependencias vulnerables | OK | Sin dependencias nuevas (plan §2.2: "Ninguna"; `package.json` y lockfile sin cambios en el diff). Los 13 avisos ya están en DT-001, DT-005 y DT-025; producción = 0 |
| 5 | Autenticación y sesiones | No aplica | Premisa comprobada: no hay inicio de sesión (C-010); el diff no agrega cookies, formularios de acceso ni sesión |
| 6 | Entradas del usuario | OK | Todo el código que recibe lo escrito o pegado fue leído completo: `src/main.ts` (eventos `beforeinput`, `input`, `compositionend`, `pageshow`), `src/inputFilter.ts` (`applyInput`, `hasForeignLetter`), `src/coloredText.ts` (pintado). La validación vive en el navegador porque **no hay servidor** que reciba datos (C-010): no es hallazgo. Límite de 100 caracteres intacto (`takeWhileItFits`). `hasForeignLetter` recorre la parte nueva una vez, igual que el filtro que ya existía: pegados de 40 000 caracteres tardan 43-63 ms (`sondas.txt:20`), sin riesgo de bloqueo. Los dos casos raros del aviso (invisibles y tono de piel suelto) ya son DT-026 y DT-027: son de comportamiento, no de seguridad |
| 7 | Configuración | OK (deuda conocida) | El diff no toca configuración de publicación. Los encabezados de seguridad siguen faltando: ya es **DT-004** (no se repite). Nota para DT-004: esta slice no agrega estilos en línea ni recursos externos, así que no cambia lo que la futura CSP debe permitir. Previews sin protección por decisión (D-013), sin datos |
| 8 | Privacidad en logs | OK | Búsqueda de `console.` en `src/`: 0 resultados. Nada se registra |
| 9 | Inyección de prompt | No aplica | Premisa comprobada: no hay IA (C-009); el diff no agrega llamadas de red ni librerías |
| 10 | Datos de prueba | OK | Las pruebas usan palabras inventadas ("casa", "sol", "façade"). La evidencia del iPhone es **sin fotos** y solo trae las respuestas del usuario sobre la app, sin datos de niños. Las pruebas E2E siguen comprobando que nada sale del celular (`expectOnlyTheApp` en `tests/e2e/published.spec.ts:352,479,579`, ahora también con "ç") |

## Hallazgos
| # | Severidad | Origen (Del cambio / Preexistente) | Archivo:línea | Qué pasa (tipo de fallo) | Cómo podría aprovecharse | Cómo se corrige |
|---|---|---|---|---|---|---|
| — | — | — | — | Sin hallazgos | — | — |

## Deuda técnica propuesta (Media / Baja)
- Ninguna nueva. Siguen abiertas y vigentes: DT-004 (encabezados), DT-001/DT-005/DT-025 (avisos de herramientas de desarrollo).

## Lecciones propuestas
- Ninguna.

## Autorrevisión
**Rondas:** 2 · **Ronda 1:** 1 ❌ (punto 5: faltaba dejar escrito que el diff no toca archivos de la cadena de entrega) → agregado en "Resultado de las herramientas" (fila Contexto) y en el punto 5 · **Ronda 2:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | OWASP con "No aplica" comprobados | ✅ | Filas 1, 5 y 9 dicen la premisa y cómo se comprobó (búsqueda de `fetch`/`XMLHttpRequest` en `src/`, `--stat` sin `api/`, `vercel.json` ni librerías nuevas) |
| 2 | Detector de secretos y auditoría, con cifra comparada | ✅ | gitleaks historial (206 commits) y carpeta, enmascarado: sin fugas. `npm audit` 13 vs. 12 en VS-003; la diferencia es `cross-spawn` (DT-025). Producción 0 = 0 |
| 3 | Dependencias nuevas en el plan y con decisión | ✅ | No hay: plan §2.2 "Ninguna" y `package.json`/lockfile fuera del `--stat` |
| 4 | Todo el código que recibe lo escrito, no solo lo nuevo | ✅ | Leídos completos `src/main.ts`, `src/inputFilter.ts`, `src/coloredText.ts`, `src/notice.ts`; búsqueda en todo `src/` |
| 5 | Cadena de entrega del diff revisada | ✅ | El `--stat` no incluye `.github/`, `.claude/`, `package.json`, `vercel.json` ni scripts: no hay cadena de entrega que revisar en esta slice |
| 6 | Hallazgos de rondas anteriores | ✅ | No aplica: es la ronda 1 |
| 7 | Cada hallazgo con `archivo:línea` y origen | ✅ | Sin hallazgos; las líneas citadas en el checklist (`notice.ts:12`, `coloredText.ts:57-63`, `published.spec.ts:352,479,579`, `sondas.txt:5,20`, `iphone-manual.md:5`) existen |
| 8 | Severidad con el paso de §4 | ✅ | Sin hallazgos que clasificar |
| 9 | Crítica/Alta explotable y alcanzable | ✅ | No hay Crítica/Alta |
| 10 | Comportamiento de herramienta con Context7 | ✅ | La conclusión de la fila 2 (texto sin interpretar como HTML) se apoya en MDN vía Context7 (`/mdn/content`) |
| 11 | Ningún secreto ni ataque paso a paso | ✅ | Relectura: solo se cita la dirección pública de la preview (D-013) y la sonda `<script>` ya escrita por el breaker, sin pasos |
| 12 | Ningún hallazgo repite un DT | ✅ | Se citan DT-001, DT-004, DT-005, DT-025, DT-026, DT-027 sin repetirlos |
| 13 | Prueba del coder | ✅ | No hay Crítica/Alta que corregir |
| 14 | Prueba del usuario | ✅ | El Resumen trae un párrafo en palabras sencillas |

STATUS: DONE
