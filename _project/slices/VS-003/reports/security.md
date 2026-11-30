# Revisión de cierre, ronda 1 — VS-003
**Fecha:** 2026-11-30 · **Rama revisada:** `feature/VS-003-letras-en-su-grupo` (HEAD `ce12bd3`) vs. `main` (`736a61f`)

## Resumen
Sin hallazgos de seguridad **del cambio**: 0 Crítica, 0 Alta, 0 Media, 0 Baja. La capa de colores arma el texto con `createTextNode` / `textContent` y clases de una lista fija; lo escrito nunca se lee como HTML. La slice no agregó dependencias y no hay secretos en el historial ni en los archivos. Lo único que aparece es **preexistente** y ya está registrado (DT-001, DT-004, DT-005); **no hay ninguna Crítica/Alta preexistente**. No bloquea el DoD.

## Resultado de las herramientas
| Revisión | Comando | Resultado |
|---|---|---|
| Secretos en el historial | `gitleaks git --redact --no-banner` | 162 commits revisados — **sin fugas** |
| Secretos en los archivos | `gitleaks dir --redact --no-banner .` | ~2,77 MB revisados — **sin fugas** |
| Dependencias (todas) | `npm audit` | 12 moderadas, todas de herramientas de desarrollo: `minimatch` (vía `eslint`, `typescript-eslint`, `@stryker-mutator/*`) y `qs` (vía `typed-rest-client`, que trae Stryker). Ya registradas en **DT-001** y **DT-005**; el conteo sube de 8 a 12 porque DT-001 se escribió antes de Stryker (DT-005 suma los 4 de `qs`). Ninguna llega con esta slice |
| Dependencias (producción) | `npm audit --omit=dev` | **0 vulnerabilidades** |
| Dependencias de la slice | `git diff --name-only main...HEAD -- package.json package-lock.json …` | `package.json` y `package-lock.json` **sin cambios**: se cumple el plan §2 ("Ninguna" dependencia; se descartó `highlight-within-textarea` por traer jQuery) |
| Origen de una dependencia | `npm explain typed-rest-client` | **No permitido** por la guarda de este agente. No hace falta: DT-005 ya documenta que llega por Stryker. Sin impacto en la revisión |

## Checklist OWASP
| # | Riesgo | Estado | Nota |
|---|---|---|---|
| 1 | Acceso a datos ajenos | No aplica | Sin servidor, API ni sesión (C-010). La slice no agrega `api/`, funciones de Vercel ni `fetch` en `src/` (búsqueda en `src/`: ninguno) |
| 2 | Inyección (HTML/XSS) | OK | `src/coloredText.ts:58-64` (`toNode`): cada pieza se crea con `document.createTextNode(text)` o con un `<span>` cuyo contenido va por `span.textContent`; `showColoredText` usa `replaceChildren` con esos nodos y, como mucho, un `<br>` creado por el código. `className` sale de `paintFor`, que solo devuelve `char--vowel/consonant/digit/other/emoji` (tipo `PaintClass`, valores fijos): el texto del usuario nunca llega a un atributo ni a una clase. En `src/` no hay `innerHTML`, `outerHTML`, `insertAdjacentHTML`, `document.write`, `eval` ni `new Function`. Respaldo con pruebas: TC-066 (unitaria, `tests/unit/colored-text.test.ts:352`) y TC-080 (E2E, `tests/e2e/colored-text.spec.ts:502`) pegan texto con aspecto de etiqueta y comprueban que se muestra como texto sin crear elementos |
| 3 | Secretos | OK | gitleaks limpio (historial y archivos). La foto del iPhone `evidence/fotos-iphone-lote-2/1-hola-2026-emoji.jpeg` muestra la dirección pública de la preview de Vercel: es pública por decisión (D-013), no es un secreto |
| 4 | Dependencias vulnerables | OK (del cambio) | Ninguna dependencia agregada ni actualizada. Las 12 moderadas son preexistentes, solo de desarrollo y registradas (DT-001, DT-005) |
| 5 | Autenticación y sesiones | No aplica | No hay inicio de sesión (C-010) |
| 6 | Entradas del usuario | OK | Lo escrito o pegado solo se muestra como texto (fila 2) y sigue pasando por `applyInput` sin cambios en el filtro. Lo nuevo que recorre el texto es lineal y acotado al máximo de 100 caracteres: `commonStart`/`commonEnd` de `findPending` (bucles simples) y la expresión `EMOJI` (`src/coloredText.ts:4`), que es una alternancia sin repeticiones anidadas, sin riesgo de bloqueo por expresiones costosas. Sin bandera `g`, así que `EMOJI.test` no guarda estado entre llamadas |
| 7 | Configuración | Preexistente (DT-004) | Sigue sin existir `vercel.json` ni encabezados de seguridad. La slice no lo empeora: no carga recursos externos ni agrega estilos o scripts en línea nuevos (la capa usa clases del CSS propio). Cuando se haga DT-004, una CSP con `style-src 'self'` sigue siendo compatible con esta slice: las alturas se ponen con `element.style.height` desde JS (`src/main.ts:12-14`, preexistente), que la CSP no bloquea |
| 8 | Privacidad en logs | OK | Ningún `console.*` en `src/`. La capa lleva `aria-hidden="true"` (`index.html:14`): el lector de pantalla lee el texto una sola vez, desde el campo |
| 9 | Inyección de prompt | No aplica | Sin IA (C-009) |
| 10 | Datos de prueba | OK | Las pruebas usan textos inventados ("casa", "pingüino", `300-555-1234`, frases de clase). La evidencia son capturas de la app con textos de prueba; ninguna muestra datos de personas. Las 4 fotos del iPhone son capturas de pantalla de la app (vista la 1); la búsqueda de marcas de metadatos (`Exif`, `GPS`, `Apple`) en esas 4 no encontró nada, pero esa búsqueda no es concluyente en archivos binarios: **no verificado** con una herramienta de metadatos (no está en la guarda) |

## Hallazgos
| # | Severidad | Origen (Del cambio / Preexistente) | Archivo:línea | Qué pasa (tipo de fallo) | Cómo podría aprovecharse | Cómo se corrige |
|---|---|---|---|---|---|---|
| — | — | — | — | Sin hallazgos nuevos. Preexistentes ya registrados y sin cambio de severidad: DT-001 (Media), DT-004 (Media), DT-005 (Baja) | — | — |

En palabras sencillas: la capa de colores es la parte que más riesgo podía traer, porque copia lo que la persona escribe dentro de la página. Si se copiara "como HTML", alguien podría pegar un texto que la página entendiera como una orden (por ejemplo, cargar algo de afuera). Aquí se copia "como texto": la página lo dibuja letra por letra y nunca lo interpreta. Por eso no hay hallazgo.

Los defectos BRK-U-1, BRK-U-2 y BRK-C-1 (deuda técnica decidida por el usuario) son visuales y de conteo: que la capa no coincida con el campo no deja ver ni cambiar nada que no esté ya en la pantalla del mismo celular. No son de seguridad.

## Deuda técnica propuesta (Media / Baja)
- Ninguna nueva.
- Nota para el registro de DT-001: el conteo actual de `npm audit` es de 12 avisos moderados (8 de `minimatch` por `eslint`/`typescript-eslint`/Stryker y 4 de `qs` por Stryker, que es DT-005); el texto de DT-001 dice 8. Se puede actualizar al tocarla.

## Lecciones propuestas
- Escribir la regla "lo que se escribe va con `textContent`, nunca con `innerHTML`" como comentario junto al código **y** con una prueba de rechazo (TC-066 unitaria + TC-080 E2E) funcionó bien: la revisión de seguridad se verifica en minutos y una regresión futura la atrapa la CI, no una revisión. — Conviene repetirlo en cualquier slice que vuelva a armar la página a partir de lo que se escribe.

STATUS: DONE
