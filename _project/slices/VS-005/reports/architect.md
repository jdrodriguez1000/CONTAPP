# Reporte del architect — VS-005
**Fecha:** 2026-12-02

## Resumen
Definí VS-005 "Borrar y empezar de nuevo" con una sola feature, F-007: un botón grande con ícono y texto que, al tocarlo, deja el campo vacío, 0/0/0/0 y ninguna letra pintada, **sin** mostrar el aviso para el niño. Después la app se comporta como recién abierta. El esbozo tiene 9 pasos, con 14 criterios (CA-49 a CA-62) y 15 casos (TC-100 a TC-114). DT-003 queda fuera, como aprobó el usuario. Quedan 5 preguntas para el usuario (P-1 a P-5), entre ellas la de recuperar lo borrado; 4 criterios llevan la marca "Pendiente" hasta que respondas.

## Archivos creados o modificados
- `_project/slices/VS-005.md` — objetivo, feature, dependencias, fuera de alcance, riesgos, bordes que esperan, pruebas existentes que cambian (salen de búsquedas en `tests/`), esbozo de 9 pasos y nivel de riesgo.
- `_project/features/F-007.md` — historia, alcance, reglas, necesidades de diseño (la sección 5 queda `Pendiente — designer`), CA-49 a CA-62 y TC-100 a TC-114.
- `_project/slices/VS-005/reports/architect.md` — este reporte.

## Esbozo de pasos (resumen)
- **9 pasos:**
  1. el botón en la pantalla, todavía sin acción;
  2. tocar el botón borra todo;
  3. listo para la siguiente palabra (cursor y escribir de nuevo);
  4. borrar con el aviso a la vista;
  5. borrar mientras se compone una letra;
  6. deshacer, recargar y volver atrás después de borrar;
  7. el botón con el teclado abierto y a 320 px;
  8. prueba en la versión publicada;
  9. comprobación en el iPhone.
- **Primer paso con valor funcional:** el 2.
- **Recortado para caber en 10:** nada de la fila del roadmap. El lector de pantalla quedó dentro del paso 1, porque es el mismo trabajo de pantalla (nombre y papel del botón), y así no hace falta un paso aparte.
- **Puede esperar:** los bordes de `VS-005.md` §6 (zoom por doble toque, toque largo, dos dedos, teclado físico, celular girado, dictado, VoiceOver completo).

## Trazabilidad de restricciones duras
| Restricción | Feature | Casos de prueba |
|---|---|---|
| C-012 Vacío: 4 en 0 | F-007 | TC-101 a TC-108, TC-111, TC-114 |
| C-008 Espacios no se cuentan | F-007 | TC-102 |
| C-017 Color = reglas del conteo | F-007 | TC-101, TC-102, TC-104, TC-108, TC-110 |
| C-018 Letra ajena: aviso y se borra todo (y el botón no da aviso) | F-007 | TC-101, TC-103, TC-104, TC-108, TC-109 |
| C-011 Solo letras del español | F-007 | TC-104, TC-110 |
| C-015 Lo que no es letra, en silencio | F-007 | TC-103 |
| C-009 Sin IA | F-007 | TC-113 |
| C-010 Sin base de datos | F-007 | TC-111, TC-113 |
| C-013 Pantalla en español | F-007 | TC-100 (el código en inglés lo revisa el reviewer) |
| A-001 / D-007 (100 y el 101 en silencio) | F-007 | TC-102, TC-104 |
| A-002 (5 s del aviso) | F-007 | TC-109 |
| D-017 Volver atrás deja la app vacía | F-007 | TC-111 |
| D-021 Con el teclado abierto se ven los 4 grupos | F-007 | TC-112, TC-114 |

C-001 a C-007 y C-014 no cambian: los cubre la regresión completa y TC-104 ("sol" → 1/2/0/0 después de borrar).

## Preguntas para el usuario
- **P-1 — ¿Lo borrado con el botón se puede recuperar (deshacer el borrado)?** (pregunta abierta del Manager; no la decido yo)
  - **(a) No se recupera:** después de borrar, deshacer y rehacer no cambian nada y el campo sigue vacío. Es lo más simple, encaja con que DT-003 quede fuera y con C-010. La frase más larga posible es de 100 caracteres, que se vuelve a escribir en poco tiempo. **Mi recomendación.**
  - **(b) Deshacer del iPhone (sacudir el celular o el atajo) trae de vuelta lo borrado:** el niño puede arrepentirse. Contra: toca de lleno el problema de DT-003, que quedó fuera de la slice, y abre casos nuevos (deshacer tras el aviso, tras una letra a medio componer). Sube el costo y el riesgo.
  - **(c) Algo nuevo para recuperar** (p. ej. un botón "recuperar" que se ve unos segundos después de borrar): es otra feature, con su diseño y sus pruebas. Si la quieres, propongo dejarla para una slice posterior.
  - Con cualquier opción se cumple lo mismo: la letra de otro idioma nunca vuelve y conteos y colores siempre cuadran con el campo (CA-58, C-017).
- **P-2 — ¿Se pide confirmación antes de borrar ("¿Seguro?")?** Recomiendo **no**: la gracia del botón es que va de una palabra a otra de un toque, y un niño pequeño no lee bien una pregunta de confirmación. Contra: un toque sin querer borra la frase (se mitiga con P-1 si eliges b o c).
- **P-3 — Con el campo vacío, ¿qué pasa con el botón?** (a) se ve igual y tocarlo no cambia nada; (b) se ve apagado; (c) se esconde. Recomiendo **(a)**: la pantalla no cambia de forma y el niño siempre lo encuentra en el mismo sitio. Contra: un botón que "no hace nada" con el campo vacío. El designer puede proponer cómo se ve.
- **P-4 — Si el aviso para el niño está a la vista y se toca el botón, ¿el aviso se queda hasta cumplir sus 5 s o se va?** Recomiendo que **se quede** hasta su tiempo, contado desde que apareció: es la misma regla de D-033 ("el aviso se queda sus 5 s aunque el niño escriba") y su texto ("Escribe tu palabra otra vez") sigue siendo cierto. Contra: el adulto ya "empezó de nuevo" y el mensaje sigue ahí unos segundos. En los dos casos el botón nunca hace aparecer el aviso ni vuelve a empezar su tiempo.
- **P-5 — Después de borrar, ¿el cursor queda en el campo y el teclado abierto?** Recomiendo **sí, siempre**: el cursor en el campo vacío y el teclado abierto, también si el campo no estaba activo al tocar el botón. Así se pasa a la palabra siguiente sin tocar nada más, que es el valor de la slice. Contra: en el iPhone, tocar un botón suele cerrar el teclado; mantenerlo abierto lo resuelve el planner con documentación vigente y se confirma con la foto de TC-114.
- **Borde de VS-005 §6, "zoom por doble toque":** ¿lo atendemos en esta slice si la foto del iPhone lo muestra, o va a "Ver bien en otros tamaños"? Recomiendo esperar a la foto.

## Supuestos, decisiones o lecciones propuestas
- **Glosario (`project-context`):** sumar
  - "Botón borrar todo" → `clearButton` (código) · `ClearButton` (diseño); la acción, `clearAll`;
  - "Aviso para el niño" → `notice` (código) · `Notice` (diseño). Se usa desde VS-004 y no está en el glosario.
- **Decisión a registrar cuando respondas** P-1 a P-5: "Alcance de VS-005: recuperar lo borrado, confirmación, botón con el campo vacío, aviso a la vista, cursor y teclado".
- **Supuestos nuevos:** ninguno. El tamaño del botón ya es una regla de `design-system.md` §5 (≥ 56 × 56 px) y los únicos valores del dominio que se usan son A-001 (100) y A-002 (5 s).
- **Nota para el designer (riesgo 1 de `VS-005.md` §5):** con el teclado abierto quedan ≈ 25 px libres bajo las fichas; un botón de 56 px no cabe debajo. Si no encuentra lugar sin romper D-021, conviene que traiga la elección al usuario antes del planner.

## Sugerencias fuera de alcance
- Botón "recuperar" lo borrado durante unos segundos — slice posterior, solo si eliges P-1 (c).
- Arreglar DT-003 (deshacer congelado) — sigue como deuda, con su disparador.

## Autorrevisión
**Rondas:** 2 · **Ronda 1:** 3 ❌ → quité "fácil de encontrar" y "sin esfuerzo" de F-007 (§2 y CA-62) y "rápidos" de VS-005 §6; quité "Playwright WebKit" de la nota final de F-007 §7 · **Ronda 2:** 4 ❌, todos por decisión del usuario (puntos 10 y 16 → P-1, P-3, P-4, P-5)

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | CA en Dado/Cuando/Entonces | ✅ | CA-49 a CA-62 revisados uno por uno en F-007 §6: los 14 llevan **Dado**, **cuando** y **entonces** |
| 2 | Sin palabras vagas | ✅ | Grep de `rápid\|fácil\|adecuad\|correct\|\bbien\b\|intuitiv\|etc\.\|esfuerzo` en F-007: 0 resultados. En VS-005: 1, "Ver bien en otros tamaños" (§6), que es el **nombre** de una slice propuesta (D-025), no un criterio |
| 3 | Cada restricción dura tiene TC | ✅ | Tabla de trazabilidad: C-008, C-009, C-010, C-011, C-012, C-013, C-015, C-017 y C-018 con al menos un TC; C-001 a C-007 y C-014 no cambian (regresión + TC-104) |
| 4 | Cada TC apunta a un CA que existe | ✅ | TC-100→CA-49, CA-61 · 101→50 · 102→51 · 103→50, 51 · 104→52 · 105→53 · 106→54 · 107→55 · 108→56 · 109→57 · 110→58 · 111→59 · 112→60 · 113→50 · 114→53, 60, 61, 62. Todos entre CA-49 y CA-62. Cada CA tiene al menos un TC |
| 5 | IDs nuevos sin repetir | ✅ | Últimos usados: VS-004, F-006 (F-007 reservado en el roadmap, D-002), CA-48, TC-099 (F-006; Grep de `TC-1\d\d\|CA-49\|CA-5\d`: 0 resultados antes de crear). Nuevos: VS-005, F-007, CA-49 a CA-62, TC-100 a TC-114 |
| 6 | Sin tecnología | ✅ | Grep de `TypeScript\|Vite\|Vitest\|Playwright\|WebKit\|Vercel\|GitHub\|ESLint\|textarea\|src/\|CSS\|HTML\|localStorage\|Stryker` en F-007: 0. En VS-005 solo aparecen en §7 ("Pruebas existentes que cambian") y en la línea de infraestructura: son las rutas y líneas de las pruebas encontradas con Grep, que la regla exige listar (igual que VS-004 §7) |
| 7 | Nombres del glosario | ✅ | Se usan `text`, `count`, grupos, imagen y color del glosario. "Botón borrar todo" y "aviso para el niño" no están: van como propuesta (sección anterior) |
| 8 | Valores con supuesto vigente | ✅ | 100 caracteres = A-001; 5 s del aviso = A-002. 56 × 56 px y 12 px = regla de botones de `design-system.md` §5; ≈ 427 / 417 px = F-003 §5.2 y la aproximación de VS-002 (no son valores del dominio) |
| 9 | Valores límite y reglas silenciosas pegadas | ✅ | Bordes de F-007: vacío (TC-107), 1 carácter, solo espacios, 100, 8 líneas desplazado, emojis de varias partes (TC-102), 101 después de borrar (TC-104), dos toques (TC-106), composición (TC-108), aviso a la vista (TC-109), deshacer (TC-110), recargar y volver (TC-111), teclado abierto y 320 px (TC-112); el resto en VS-005 §6. Reglas silenciosas: "el botón no da aviso" → TC-103 ("٣" que no entra pegado a "a1👍🏽", que sí entró, luego borrar) y TC-108 ("ç" a medio componer pegada a "casa", luego borrar); "el 101 no entra, sin aviso" → TC-104 (101 "b" pegados: entran 100) |
| 10 | Bordes sin resultado definido → preguntas | ❌ (usuario) | No decidí: recuperar lo borrado (P-1), campo vacío (P-3), aviso a la vista (P-4), teclado y cursor (P-5), zoom por doble toque (pregunta final). CA-53, CA-55, CA-57 y CA-58 llevan la marca "Pendiente" con la recomendación, sin fijarla |
| 11 | Esbozo 8–10 pasos, una naturaleza, verificable, infra justo a tiempo | ✅ | 9 pasos en VS-005 §8, cada uno con una naturaleza y algo que se ve en la preview o en el iPhone; sin infraestructura nueva (la carpeta de evidencia cambia en el paso 8, cuando la usa) |
| 12 | Pruebas afectadas por búsqueda | ✅ | Grep en `tests/` de `button`, `toHaveCount(1)`, `Contapp Escribe una palabra o frase`, `Vocales # Consonantes`, `KEYBOARD_LIMIT`, `expectNoNotice\|expectState\|expectRejected\|expectCleared\|expectNoticeShown` (263 usos en 12 archivos), `toHaveScreenshot` (0), `VS-00\d` en `published.spec.ts`: lista en VS-005 §7 |
| 13 | Sección 5 = `Pendiente — designer` | ✅ | F-007 §5 dice **Pendiente — designer**, con las necesidades de pantalla |
| 14 | Nivel de riesgo con su tipo | ✅ | VS-005 §9: "Alto: (2) reglas críticas del negocio — conteo y validación de entradas", con los pasos 1 y 7 como posible Normal |
| 15 | Alcance = fila del roadmap; ¿qué puede esperar? | ✅ | Solo F-007 (alcance del usuario del 2026-12-02), DT-003 fuera. Respuesta en VS-005 §8: pueden esperar los bordes de §6; los pasos 4 a 7 no, por C-018, C-017, D-017 y D-021 |
| 16 | Prueba del tester por CA | ❌ (usuario) | Sí: CA-49 (con el texto del diseño, como en VS-004), CA-50, CA-51, CA-52, CA-54, CA-56, CA-59, CA-60, CA-61, CA-62 (manual). **No, hasta que respondas:** CA-53 (P-5), CA-55 (P-3), CA-57 (P-4), CA-58 (P-1) |

Los ❌ que quedan dependen solo de tus respuestas a P-1, P-3, P-4 y P-5 (preguntas para el usuario), así que la slice queda lista para tu revisión.

STATUS: DONE

# Ronda 2 — respuestas del usuario
**Fecha:** 2026-12-02

## Respuestas (todas según la recomendación del architect)
- **P-1 (a):** lo borrado no se recupera; después de borrar, deshacer y rehacer no cambian nada y el campo sigue vacío.
- **P-2:** sin confirmación.
- **P-3 (a):** con el campo vacío el botón se ve igual y tocarlo no cambia nada.
- **P-4:** el aviso se queda hasta cumplir sus A-002 s contados desde que apareció; el botón nunca lo reinicia ni lo dispara.
- **P-5:** siempre cursor en el campo vacío y teclado abierto, también si el campo no estaba activo al tocar el botón.
- **P-6 (zoom por doble toque):** se espera a la foto de TC-114; si aparece, se atiende en VS-005; si no, va a "Ver bien en otros tamaños".
- El usuario aprobó el esbozo de 9 pasos. La línea de aprobación de `VS-005.md` §8 la escribe el Manager: no la toqué.

## Archivos modificados
- `_project/features/F-007.md`:
  - §2: "Queda por decidir" pasa a "Decidido por el usuario (2026-12-02)", con P-1 a P-5;
  - §3: se suman "recuperar lo borrado: no" y "confirmación: no";
  - §4: fila D-006/D-033/D-034, con lo que pasa con el aviso a la vista;
  - §5: necesidad del designer con el campo vacío (sin estado "apagado");
  - §6: CA-53, CA-55, CA-57 y CA-58 sin la marca "Pendiente", con el resultado decidido;
  - §7: TC-105 (variante (b) con el campo sin foco), TC-107 (el botón igual con el campo vacío y con texto; también enlaza CA-53), TC-109 (el aviso se va a A-002 desde que apareció; control sin aviso) y TC-110 (todo sigue vacío; con el reloj simulado, el aviso de la "ç" se va a su tiempo);
  - §8: casilla de las preguntas marcada.
- `_project/slices/VS-005.md`:
  - §3: el usuario ya respondió;
  - §4: recuperar lo borrado y confirmación, fuera (P-1, P-2);
  - §5: riesgos de deshacer, teclado y toque accidental, con lo decidido (el toque accidental queda como riesgo aceptado);
  - §6: el borde del zoom, con la decisión P-6;
  - §8: los pasos 4 y 6 y la línea "Recortado", con el resultado decidido.
- Sin IDs nuevos: siguen CA-49 a CA-62 y TC-100 a TC-114.

## Propuesta de decisión para el Manager
- "Alcance de VS-005 (2026-12-02): lo borrado no se recupera (deshacer y rehacer no cambian nada); sin confirmación; el botón se ve igual con el campo vacío; con el aviso a la vista, el aviso se queda hasta cumplir A-002 desde que apareció y el botón nunca lo dispara ni lo reinicia; después de borrar, siempre cursor en el campo vacío y teclado abierto; el zoom por doble toque espera a la foto de TC-114."

## Autorrevisión (puntos 10 y 16, repetidos sobre los archivos releídos desde el disco)
**Rondas:** 1 · **Ronda 1:** 1 ❌ → TC-110 decía que el aviso "puede seguir a la vista", y eso no deja escribir la prueba sin preguntar. Lo cambié por una comprobación con el reloj simulado (como máximo el aviso de la "ç", que ya no está a A-002 + 0,5 s). Después: 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 10 | Bordes sin resultado definido → preguntas | ✅ | Grep de `Pendiente\|según la respuesta\|recomendad\|recomendación` en F-007: solo queda "Pendiente — designer" (§5, como corresponde). P-1 a P-5 están escritas como "Decidido por el usuario" (§2) y P-6 en `VS-005.md` §6. No queda ningún borde con resultado sin definir. No decidí nada por mi cuenta: cada resultado cita "usuario 2026-12-02" |
| 16 | Prueba del tester por CA | ✅ | **CA-53:** sí. Foco y cursor en 0 con el campo antes activo y sin foco (TC-105 (a) y (b), TC-107); el teclado abierto es manual (TC-114). **CA-55:** sí. Se mide el botón vacío contra el botón con "casa"; tocarlo deja 0/0/0/0, sin aviso y las mismas posiciones (TC-107). **CA-57:** sí. Reloj simulado: un aviso, visible a A-002 − 0,5 s y ausente a A-002 + 0,5 s desde que apareció; control sin aviso (TC-109). **CA-58:** sí. Después de cada deshacer y rehacer: vacío, nada pintado, 0/0/0/0, sin "ç", sin aviso nuevo; el aviso viejo se va a su tiempo (TC-110). Los demás CA no cambiaron y siguen en ✅ (ronda 2 anterior) |

Comprobación extra de los otros puntos que tocan estos cambios:
- **Punto 2:** Grep de palabras vagas y nombres del stack en F-007: 0 resultados.
- **Punto 4:** TC-107 ahora apunta a CA-55 y CA-53, que existen.

STATUS: DONE
