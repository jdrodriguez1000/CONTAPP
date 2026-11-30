# Plan de VS-004
# Reporte del planner — VS-004
**Fecha:** 2026-11-30

## Resumen
Plan en `_project/slices/VS-004/plan.md`: los **9 pasos del esbozo aprobado**, sin agregar, partir ni juntar ninguno, en **3 lotes**:
- **Lote 1 (P-1 a P-3, Alto):** la regla de qué letra pide aviso, y el borrado al escribir, pegar y componer. Aún sin mensaje.
- **Lote 2 (P-4, P-5, Alto ante la duda):** el mensaje y sus 5 s.
- **Lote 3 (P-6 a P-9, Normal):** tamaño y lugar exactos, volver atrás, prueba publicada e iPhone.

Son ~85 líneas de app en total. Lo pesado son las ~20 pruebas viejas que cambian en el lote 1.

La técnica:
- la regla del aviso sale de **la misma** condición con que el filtro rechaza hoy una letra (`hasForeignLetter` en `src/inputFilter.ts`);
- el borrado vive en `applyInput` (`{ text: "", cursor: 0, notice: true }`);
- el aviso es una región `role="status"` que **siempre** existe vacía, sin `display: none`;
- el tiempo se prueba con el **reloj simulado** de Playwright, sin esperas reales.

## Librerías verificadas
| Librería | Versión | Fuente (ID de Context7) | Para qué |
|---|---|---|---|
| Playwright (ya instalada, no es dependencia nueva) | 1.64.1 | `/microsoft/playwright/v1.64.1` (`docs/src/clock.md`) | `page.clock.install` antes de `goto`, `pauseAt` y `runFor`: medir los 5 s del aviso sin esperar (L-076) |
| MDN (documentación, no es dependencia) | — | `/mdn/content` (guía *ARIA live regions*) | La región de anuncio va vacía en el HTML inicial. `role="status"` es amable (no interrumpe). El comportamiento varía entre lectores |

**Dependencias nuevas: ninguna.**

## Piezas del stack por decidir
- Ninguna.

## Lo que debe hacer el usuario
- **Antes de empezar:** aprobar el plan y responder las preguntas de abajo.
- **Al cerrar el lote 1:** 3 fotos en el iPhone (plan §2.5):
  - mantener la "c" y elegir "ç";
  - mantener la "e" y elegir "è";
  - pegar `façade` desde Notas.

  Todavía sin mensaje.
- **Al cerrar el lote 2:** 4 comprobaciones en el iPhone: el mensaje con el teclado abierto, los 5 s, seguir escribiendo y **VoiceOver** (¿repite el mensaje con una 2.ª "ç"?).
- **Lote 3, P-9:** la lista completa de TC-099 (8 puntos, claro y oscuro, con fotos).
- **Al final:** aceptar la preview y el mensaje de fusión.

## Preguntas para el usuario
Ninguna detiene el plan: si el usuario lo aprueba sin decir otra cosa, se aplica la recomendación.

1. **"a" + signo de tecla (U+20E3), un caso raro.**
   - Hoy no entra, en silencio, porque es una letra del español con una marca de más.
   - **Recomiendo que dé aviso**, igual que "ç" + tecla. Sigue la misma regla de C-011: "una letra del español con una marca ajena es de otro idioma". Además deja una sola regla, sin excepción.
   - *Contra:* nadie la nombró en F-006 §2.
   - La tabla de TC-085 (plan §5.2) lleva la recomendación.
2. **DT-011, deuda que dice "se atiende en VS-004".**
   - La parte (a), "casa" + U+0D4E + "a", **entra en P-1**. Ahora espera el aviso, por la regla de los casos raros que usted aprobó el 2026-11-30.
   - La parte (b) pide una **regla nueva**: qué pasa con un carácter invisible delante de una tecla de número (1️⃣). No es de este aviso.
   - **Recomiendo** dejar (b) abierta y moverla al próximo lote de mantenimiento (L-057).
3. **Cambio de modo claro/oscuro con el aviso a la vista** (borde de VS-004.md §6).
   - Es **barato**: una prueba de control en P-6, con el reloj pausado y 0 líneas de app, porque el aviso usa solo tokens.
   - **Recomiendo incluirlo.**
   - *Contra:* agrega una prueba que no estaba en los TC. Si prefiere no hacerlo, se queda como borde que espera.
   - **No** está en el plan todavía: lo agrego si usted dice que sí.
4. **Mutación (L-081).**
   - `hasForeignLetter` va en `src/inputFilter.ts`, que ya está en Stryker.
   - **Recomiendo no** agregar `src/notice.ts`: solo tiene el texto, el temporizador y dos cambios de pantalla, y se prueba con E2E (Stryker corre solo Vitest).
   - Va en el plan §2.4.

## Decisiones o lecciones propuestas
- **Decisión (al aprobar el plan):** "Plan de VS-004 aprobado (9 pasos, 3 lotes). La regla del aviso es `hasForeignLetter`, que reutiliza la condición del filtro. El borrado va en `applyInput` con `notice: true`. El aviso es una región `role="status"` siempre presente y vacía, que se muestra cambiando su nodo de texto sin pasar por vacío. El tiempo se prueba con `page.clock`. `src/notice.ts` queda fuera de la mutación."
  - *Por qué:* fija la técnica que siguen el coder y el tester.
- **Glosario (`project-context` §2):** "Aviso (para el niño)" → `notice` (ya lo propuso el architect) y "Letra de otro idioma" → `foreignLetter` (`hasForeignLetter`).
  - *Por qué:* el código y las pruebas ya usan `foreign` (`foreign-letters.spec.ts`, `FOREIGN_DIGIT`). Mejor fijarlo que inventar otro nombre.
- **Hallazgo para el Manager (no es lección todavía):** `screen.spec.ts:76-78` (TC-001) y `typing.spec.ts:202-206` (TC-027) copian la comprobación "sin regiones de anuncio" que ya existe en `expectNoNotice`. El architect no las listó, porque buscó por nombre de la ayuda y no por el selector.
  - El plan las pasa a la función compartida (L-042).
  - Si se repite en otra slice, conviene una lección: "al cambiar una ayuda compartida, buscar también su **selector** copiado, no solo su nombre".
- **Posible lección → VEGU, si el reloj simulado da buen resultado en el lote 2:** "Un comportamiento con tiempo (un aviso que se va solo) se prueba con el reloj simulado de Playwright (`page.clock`), nunca con esperas reales. Con el reloj pausado tampoco corre `requestAnimationFrame`."

STATUS: DONE

# Respuestas del usuario
**Fecha:** 2026-11-30. El usuario aprobó el plan con las 4 recomendaciones y **sí** incluye la prueba del cambio de modo con el aviso a la vista (pregunta 3).

| Pregunta | Respuesta | Queda en el plan |
|---|---|---|
| 1 — "a" + signo de tecla | Recomendación: aviso | §5.2, tabla de TC-085: `a\u{20E3}` → `true`, como regla (una letra del español con una marca ajena es de otro idioma, C-011), sin la nota de "pregunta" |
| 2 — DT-011 | Recomendación: (a) entra, (b) no | P-1: atiende la parte (a). La (b) (invisible delante de una tecla de número) no entra y pasa al próximo lote de mantenimiento (L-057). El Manager actualiza la fila en `tech-debt.md` |
| 3 — Cambio de modo con el aviso a la vista | **Sí** | P-6: prueba de **control** con el reloj pausado y 0 líneas de app (detalle abajo) |
| 4 — Mutación | Recomendación: `src/notice.ts` fuera | §2.4 dice "Aprobado por el usuario el 2026-11-30" |

## Cambios hechos en `_project/slices/VS-004/plan.md`
- **§1, tabla de lotes (lote 3):** dice que el mensaje cambia de colores si el celular pasa a oscuro.
- **§2.4:** `src/notice.ts` fuera de la mutación, aprobado.
- **P-1:** DT-011 (a) entra y (b) queda fuera, con la regla y la fecha.
- **P-6:**
  - "Casos" y "Qué es" incluyen el borde de `VS-004.md` §6, que entra en esta slice.
  - Prueba nueva:
    - abrir en claro con el reloj pausado;
    - `casa` + "ç";
    - pasar a oscuro y volver a claro **sin recargar** y **sin** adelantar el reloj. El aviso sigue a la vista, con su texto, y sus colores pasan a los de §5.1. Campo, selección, conteos, capa y la caja del aviso quedan iguales, y la página es la misma (`markDocument` / `expectSameDocument`);
    - al final, `runFor(5000)` → el aviso se fue.
  - No se usa `changeMode` tal cual, porque termina con `expectNoNotice`; el tester reutiliza sus piezas sin copiar código (L-042).
  - Es control: el tester demuestra que muerde con un borde de color fijo inyectado (L-045).
- **§4, lote 3:** el trabajo A del tester suma esa prueba.
- **§6, trazabilidad:** fila nueva para el cambio de modo, en P-6.
- **Bordes que esperan:** el plan no tenía una lista propia de bordes, así que no hubo nada que quitar ahí. La lista está en `VS-004.md` §6, que no es mi zona: ese borde **sale** de la tabla (o se marca "entra en P-6") en `VS-004.md`, y lo ajusta el Manager o el architect.
- **No se tocó** la línea `**Aprobación del plan:**`.

STATUS: DONE
