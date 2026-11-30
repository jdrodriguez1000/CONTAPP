# Definicion de VS-004
# Reporte del architect — VS-004
**Fecha:** 2026-11-30

## Resumen
Definí VS-004 "Aviso amable" con una sola feature, F-006. Cuando el niño escribe, pega o termina de componer una letra o un acento de otro idioma, aparece un mensaje amable, se borra todo el texto y los 4 conteos quedan en 0 (D-006). El mensaje se va solo a los A-002 segundos, sin botón. Lo demás que hoy se rechaza (٣, invisibles, tildes sueltas, carácter 101) sigue en silencio. El esbozo tiene 9 pasos, con 14 criterios (CA-35 a CA-48) y 15 casos (TC-085 a TC-099). Quedan 6 preguntas para el usuario: 4 de alcance o diseño, y 2 de confirmación de una regla que propongo.

## Archivos creados o modificados
- `_project/slices/VS-004.md` — objetivo, feature, dependencias, fuera de alcance, riesgos, bordes que esperan, pruebas existentes que cambian (salen de un Grep en `tests/`), esbozo de 9 pasos y nivel de riesgo.
- `_project/features/F-006.md` — historia, alcance (qué dispara el aviso y qué no), reglas, necesidades de diseño (la sección 5 queda `Pendiente — designer`), CA-35 a CA-48 y TC-085 a TC-099.
- `_project/slices/VS-004/reports/architect.md` — este reporte.

## Esbozo de pasos (resumen)
- **9 pasos:**
  1. regla de qué letra pide aviso;
  2. escribir una letra ajena borra todo;
  3. pegar o componer una letra ajena borra todo;
  4. aparece el mensaje;
  5. el mensaje se va solo y se puede seguir escribiendo;
  6. el aviso con el teclado abierto y a 320 px;
  7. volver atrás, recargar y deshacer con el aviso;
  8. prueba en la versión publicada;
  9. comprobación en el iPhone.
- **Primer paso con valor funcional:** el 2. El mensaje llega en el 4; mientras tanto la preview borra sin explicar, pero solo en la rama.
- **Recortado para caber en 10:** nada de la fila del roadmap.
- **Puede esperar:** el cambio de modo con el aviso a la vista, el celular girado, el dictado por voz y VoiceOver completo (`VS-004.md` §6).

## Trazabilidad de restricciones duras
| Restricción | Feature | Casos de prueba |
|---|---|---|
| C-011 Solo letras del español | F-006 | TC-085, TC-086, TC-087, TC-088, TC-090, TC-092, TC-095, TC-096, TC-097, TC-099 |
| C-012 Vacío: 4 en 0 | F-006 | TC-086, TC-087, TC-094 |
| C-014 Letras en dos piezas | F-006 | TC-085, TC-090, TC-096 |
| C-015 Caracteres raros (siguen en silencio) | F-006 | TC-085, TC-089 |
| C-016 Pegar texto mezclado (se reemplaza) | F-006 | TC-088 (con la regla nueva) |
| C-017 Color = reglas del conteo | F-006 | TC-086, TC-088, TC-092, TC-095 |
| C-009 Sin IA | F-006 | TC-098 |
| C-010 Sin base de datos | F-006 | TC-094, TC-098 |
| C-013 Pantalla en español | F-006 | TC-086 (el código en inglés lo revisa el reviewer) |
| A-001 / D-007 (carácter 101 en silencio) | F-006 | TC-089, TC-097 |
| D-017 Volver atrás vacía | F-006 | TC-094 |
| D-018 Tilde sobre algo que no es letra | F-006 | TC-085, TC-089 |

## Preguntas para el usuario
- **P1 — Una letra de otro idioma justo en el carácter 101.** Si el campo ya tiene 100 caracteres y el niño escribe "ç", ¿qué pasa?
  - **Opción A:** aviso y se borra todo, porque la letra es de otro idioma.
  - **Opción B:** silencio, porque D-007 dice que el 101 nunca avisa.

  Lo mismo al pegar un texto largo con una "ç" en un lugar que de todas formas no habría cabido.
  **Recomiendo A:** lo que el niño debe aprender es que la letra no es del español, sin importar el largo. Además, una sola regla ("si hay una letra de otro idioma, hay aviso") es más fácil de explicar que dos.
  *Contra:* aclara D-007 en un caso que hoy no menciona.
- **P2 — Letra de otro idioma armada en dos piezas** (una "e" seguida de una tilde grave aparte, que el celular junta y muestra como "è"). Hoy no entra nada (C-014).
  **Recomiendo que sí dispare el aviso**, igual que la "è" normal: C-014 ya dice que una letra en dos piezas se trata igual que la normal.
  En cambio, propongo que **sigan en silencio**:
  - una tilde combinable pegada sola, aunque quede detrás de una "e" ya escrita, porque C-015 dice que nunca cambia una letra ya escrita y no hay letra nueva;
  - una tilde sobre un espacio o un número (D-018).

  Las tildes de teclado ´ ¨ ` ^ siguen entrando como **otros**, sin aviso (C-015). ¿Lo confirmas?
- **P3 — El niño sigue escribiendo con el aviso a la vista.**
  - **Opción A:** la letra del español entra y se cuenta como siempre, y el aviso se queda hasta cumplir su tiempo.
  - **Opción B:** el aviso se va en cuanto entra la primera letra.

  En las dos, otra letra de otro idioma vuelve a borrar todo y el tiempo del aviso empieza de nuevo, con un solo aviso en pantalla.
  **Recomiendo A:** una sola regla para que se vaya (el tiempo), y el niño puede volver a escribir sin esperar.
  *Contra:* durante unos segundos se ven a la vez el aviso y la palabra nueva. El designer debe cuidar que el aviso no tape lo que escribe.
- **P4 — Duración del aviso (supuesto A-002).** Propongo **5 segundos**, el máximo que diste.
  Un adulto lee la frase de ≈ 12 palabras en unos 3 segundos, y con un niño de menos de 8 años normalmente la lee en voz alta y se la explica; 5 segundos da ese margen sin que estorbe mucho.
  Es un dato del dominio: lo dejo propuesto y sigo. Puedes cambiarlo a 3 o 4 si en el iPhone se siente largo (se ve en TC-099).
- **P5 — El teclado al aparecer el aviso.** **Recomiendo que el teclado siga abierto y el cursor quede en el campo vacío**, para que el niño escriba de nuevo de inmediato, sin tocar nada.
  *Contra:* el aviso tiene que caber junto al teclado (≈ 395 px visibles). Si no cabe, el designer propondrá otra cosa.
  ¿Lo confirmas?
- **P6 — Casos raros que caen en la regla.** Por la regla "si trae una letra de otro idioma, hay aviso", estos casos, que hoy entran en parte o no entran en silencio, pasarían a aviso:
  - una "ç" o una "α" con el signo de tecla (U+20E3);
  - una letra de otro alfabeto pegada delante de un emoji (U+0D4E), que hoy deja entrar solo el emoji;
  - las letras turcas "İ" e "ı" y la "s larga" (ſ);
  - una "á" con una segunda tilde.

  En cambio, "٣" con el signo de tecla y el signo árabe U+0600 delante de un emoji siguen en silencio, porque no son letras.
  **Recomiendo aceptarlo así:** son casos que un niño casi nunca produce, y la regla queda simple y sin excepciones. ¿Lo confirmas?

## Supuestos, decisiones o lecciones propuestas
- **Supuesto A-002 (propuesto):** "Tiempo que el aviso para el niño se ve en pantalla" · 5 · segundos · Propuesta del architect dentro del máximo del usuario (≤ 5 s, 2026-11-30) · Estado `Propuesto` · Confianza Media · Revisar el: al hacer TC-099 en el iPhone · Dónde se usa: F-006, CA-39, TC-091. *Por qué:* lo pidió el paquete, y es un dato del dominio.
- **Restricción nueva que reemplaza a C-016** (propuesta, Dura, origen D-006): "Al escribir o pegar un texto con al menos una letra o acento de otro idioma no entra nada: aparece el aviso, se borra todo el texto y los 4 grupos quedan en 0. Los rechazos que no son letras de otro idioma (٣, invisibles, tildes sueltas, carácter 101) siguen en silencio." *Cómo se aplica:* pegar "façade" → campo vacío, 0/0/0/0 y aviso. C-016 sale (su `Revisar el` es "Al construir VS-004"). *Por qué:* C-016 dice exactamente lo contrario desde esta slice.
- **Ajuste de C-011, columna "Cómo se aplica":** "Intentar escribir 'ç' muestra el aviso y borra todo (desde VS-004, D-006); antes no cambiaba el texto ni el conteo (D-005)". *Por qué:* hoy dice "no cambia el texto", que deja de ser cierto.
- **Decisión que recoja P1 a P3, P5 y P6** cuando el usuario responda. Por ejemplo: "D-0XX — Qué dispara el aviso y cómo convive con el 101, la composición, seguir escribiendo y el teclado". *Por qué:* aclara D-006 y D-007 en casos que hoy no dicen.
- **Glosario (`project-context` §2):** término nuevo "Aviso (para el niño)" → `notice` en el código. *Por qué:* las ayudas de prueba ya usan `NOTICES` y `expectNoNotice`, así que el nombre ya existe de hecho; mejor fijarlo que inventar otro.
- **Skill `edge-cases`:**
  - §3 y §5, fila C-011: quitar el "VS-001 a VS-003" y dejar la regla de VS-004;
  - fila C-016: reemplazarla por la restricción nueva;
  - agregar a §5: "Lo que sigue en silencio: ٣, invisibles, tilde suelta, carácter 101 que no es de otro idioma".

  *Por qué:* hoy el catálogo dice que "façade" → "faade". Lo actualiza el Manager; yo no puedo escribir ahí.
- **Nota para el planner (no es una decisión):** la ayuda `expectNoNotice` (`tests/e2e/field-helpers.ts:8-9`, `:137-143`) busca cualquier región de anuncio en la página. Si el aviso vive siempre en la página, aunque esté escondido, falla en casi todas las E2E. Conviene decidirlo en el plan (L-042: un texto esperado de toda la pantalla vive en una sola función compartida).
- **Nota para el planner:** medir los 5 segundos sin esperas reales frágiles (L-076: con 8 procesos, las E2E locales ya agotan tiempos).

## Sugerencias fuera de alcance
- **Mostrar en el aviso cuál letra fue** (p. ej. "La ç es de otro idioma"): puede ayudar a enseñar. Si el designer la propone y el usuario la quiere, entraría en esta misma slice sin pasos nuevos; si no, queda para después.
- **Dictado por voz:** probar en el iPhone que una palabra dictada con letra de otro idioma también avisa → la slice que elija el usuario.
- **Revisar DT-003** (deshacer congelado) junto con el botón de borrar todo → VS-005, como ya propone `tech-debt.md`.

STATUS: BLOCKED — respuestas del usuario a P1, P2, P3, P5 y P6 (decisiones de alcance y diseño, con mi recomendación en cada una). P4 (A-002 = 5 s) queda como supuesto propuesto; el Manager lo registra si el usuario no lo objeta

# Respuestas del usuario
**Fecha:** 2026-11-30 — el usuario aceptó todas las recomendaciones.

| Pregunta | Respuesta | Regla que queda |
|---|---|---|
| P1 | A | Una letra de otro idioma en el carácter 101, o en la parte de un pegado que no habría cabido, muestra el aviso y borra todo. El 101 que no es de otro idioma sigue en silencio (D-007) |
| P2 | Confirmada | "è", "ç" o "ê" en dos piezas muestran el aviso (C-014). Siguen en silencio: la tilde combinable pegada sola (también detrás de una "e" ya escrita) y la tilde sobre un espacio o un número (C-015, D-018). Las tildes de teclado ´ ¨ ` ^ entran como otros |
| P3 | A | Con el aviso a la vista, las letras del español entran y se cuentan, y el aviso se queda hasta cumplir su tiempo. Otra letra ajena borra de nuevo y reinicia el tiempo, con un solo aviso |
| P4 | Sin objeción | A-002 = 5 segundos |
| P5 | Confirmada | Al aparecer el aviso, el teclado sigue abierto y el cursor queda en el campo vacío |
| P6 | Confirmada | Dan aviso: "ç" o "α" con el signo de tecla (U+20E3), una letra de otro alfabeto delante de un emoji (U+0D4E), İ, ı, ſ y una "á" con una segunda tilde. Siguen en silencio: "٣" con el signo de tecla y U+0600 delante de un emoji |

## Cambios hechos
- **`_project/features/F-006.md`:**
  - §2 agrega:
    - los casos raros de P6;
    - la regla única "letra de otro idioma → aviso, sin importar el largo" (P1);
    - la tilde suelta detrás de una "e" en silencio (P2);
    - teclado abierto y cursor en el campo vacío (P5);
    - seguir escribiendo con el aviso a la vista (P3);
    - A-002 = 5 s.
  - §3 y §4: se reemplazaron los "ver P1/P2" por la regla. En la tabla de reglas, A-002 deja de decir "propuesto", y D-007 y A-001 dicen qué pasa con el 101.
  - §6: CA-40, CA-41 y CA-46 quedan sin preguntas pendientes.
  - §7: TC-092, TC-093 y TC-097 ya no dependen de respuestas; se quitó la nota que lo decía.
  - §8: la casilla de preguntas respondidas queda marcada.
- **`_project/slices/VS-004.md`:**
  - §3: se indica que el usuario ya respondió. El Manager registra A-002 = 5 s y la decisión con estas respuestas.
  - §4: el carácter 101 queda en silencio salvo una letra de otro idioma.
  - §7: los "según P1/P2/P6" se cambian por la regla con su fecha.
  - El estado de aprobación del esbozo (§8) **no se tocó**.

## Para el Manager
- Registrar **A-002 = 5 s**.
- Registrar la **decisión** que recoge P1, P2, P3, P5 y P6. Aclara D-006 y D-007: una letra de otro idioma en el 101 sí avisa.
- Reemplazar **C-016**, ajustar **C-011**, agregar el término **`notice`** al glosario y actualizar las filas de la skill `edge-cases`, como dice la sección "Supuestos, decisiones o lecciones propuestas".

STATUS: DONE
