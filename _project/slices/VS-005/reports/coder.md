# Lote 1 — VS-005
**Fecha:** 2026-12-02 · **Rama:** feature/VS-005-borrar-todo

## Pasos construidos
| Paso | Commits (test → feat → refactor) | Casos de prueba cubiertos | Razón del rojo |
|---|---|---|---|
| P-1 | `4ebfc3e` test(acceptance) del tester → `63c9128` feat(P-1) → sin refactor (nada que limpiar) | TC-100 (12 pruebas de `clear-button.spec.ts`), TC-001, TC-060, TC-061 (espacios), estados 1, 2, 3, 4, 5, 7 y 8 de F-007 | Tomado del reporte del tester y de la verificación del Manager (273 en rojo / 154 / 27 saltadas): `toHaveCount(1)` de `getByRole("button", { name: "Borrar", exact: true })` = 0; foco tras Tab en `text-field` y no en `clear-button`; texto visible sin `Borrar`. **No** repetí el rojo yo: edité antes de correrlo; lo declaro como no verificado por mí |

## Explicación para el usuario
### P-1 — El botón en la pantalla
Ahora hay un botón verde con la palabra `Borrar` y un borrador dibujado, a la derecha de "Contapp", en la misma fila. Mide al menos 56 píxeles de alto, así que un dedo (o el de un niño) lo toca fácil. Mientras el dedo está encima se oscurece, y con el teclado de un computador se ve un aro alrededor. Todavía no borra nada: eso llega en el lote 2. Archivos: `index.html` (la fila y el botón), `src/styles.css` (colores y medidas, todos con nombres del sistema de diseño, nunca valores sueltos). `src/main.ts` no se tocó.

## Estado de las pruebas
- Cierre del lote: revisión estática ok (`npm run check`) · unitarias 628/628 (`npm run test:unit`) · E2E completa `npm run test:e2e` 427 en verde, 27 saltadas (las mismas del rojo), 0 fallas · capturas `npx playwright test --project=captures --output=_project/slices/VS-005/evidence/capturas/lote-1`: 100/100 (26 f007 y las viejas) · `clear-button.spec.ts` 12/12.
- La carpeta `evidence/capturas/lote-1/` quedó sin agregar a git (no se pidió commitearla).

## Variables de entorno nuevas
- Ninguna.

## Desviaciones del plan
- Ninguna de comportamiento. Nota de proceso: el guarda de comandos bloquea `<` y `>`, así que el commit `63c9128` va **sin** la línea `Co-Authored-By` de la atribución.

## Fallo sin explicar
Ninguno.

## Lecciones propuestas
- El guarda de Bash del coder no deja escribir la línea `Co-Authored-By: … <correo>` en un commit (lleva `<` y `>`): el Manager decide si se ajusta el guarda o se omite la línea.
- Escribir el código antes de correr el rojo me impidió leer yo mismo la aserción que falla; correr primero el archivo de pruebas, y recién después editar.

## Autorrevisión
**Rondas:** 1 · **Ronda 1:** 1 ❌ (punto 2, que no corrige un refactor: es un hecho pasado) · **Ronda 2:** no hizo falta · **Líneas en src/ + index.html:** 59 agregadas / 4 quitadas (estimación del plan: ~60)

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | TDD visible | ✅ | `git log --oneline main..HEAD`: `4ebfc3e` test(acceptance) → `63c9128` feat(P-1); el paso es de pantalla y usa el rojo del tester |
| 2 | Rojo leído | ❌ | No lo corrí yo antes de construir; uso las aserciones del reporte del tester y la verificación del Manager (tabla de arriba). Queda a decisión del Manager |
| 3 | Verde fresco | ✅ | Todas las corridas fueron después de la edición, con `playwright` levantando el servidor de Vite del proyecto; `check`, `test:unit`, `test:e2e` y capturas corridos tras el commit |
| 4 | Ninguna prueba ablandada | ✅ | `git diff 4ebfc3e..HEAD --stat -- tests` vacío: el feat no tocó pruebas |
| 5 | Sin `.only`/`.skip` nuevos | ✅ | Búsqueda en `index.html`: 0; el feat solo tocó `index.html` y `src/styles.css`. Las 27 saltadas ya estaban en el rojo (mismo número) |
| 6 | Alcance | ✅ | `git diff main...HEAD --stat -- src index.html`: solo `index.html` y `src/styles.css`, ambos en el mapa de P-1 |
| 7 | Sin configuración tocada | ✅ | `git diff 4ebfc3e..HEAD --stat -- playwright.config.ts package.json` vacío |
| 8 | Interfaces exactas | ✅ | `data-testid` `title-row` y `clear-button`, texto `Borrar`, SVG y tres `path` copiados del plan §2.3; 12/12 de TC-100 lo confirman |
| 9 | Escapes y banderas | ✅ | No hay caracteres especiales ni expresiones regulares nuevas |
| 10 | Pantalla (design-system §9, filas 1 a 7) | ✅ | 1 estructura: título → botón; 2 texto `Borrar` exacto; 3 estados: reposo, presionado, foco (los de este lote); 4 no aplica; 5 solo `var(--…)`, ningún color ni tamaño a mano; 6 56 px, nombre accesible por el texto, ícono `aria-hidden`; 7 320, 359, 360 y 390 px en TC-100 y capturas |
| 11 | Refactor acotado | ✅ | No hubo commit de refactor |
| 12 | Sin `console.log`/TODO/código comentado | ✅ | Búsqueda en `index.html`: 0; el diff de CSS solo agrega comentarios de sección (`/* TitleRow */`, `/* ClearButton */`) |
| 13 | Tamaño | ✅ | `git diff --shortstat 4ebfc3e..HEAD -- src index.html`: +59/−4; estimación ~60 |
| 14 | Prueba del saboteador | ✅ | Quitar `background: var(--color-primary)` → falla TC-100 "con casa" (estilo del botón); quitar `.clear-button:active` → falla TC-100 presionado; quitar `.clear-button:focus-visible` → falla TC-100 con foco. Por razonamiento a partir de las aserciones del tester: **no las ejecuté** |
| 15 | Prueba del usuario | ✅ | Ver "Explicación para el usuario" |

STATUS: DONE

# Lote 2 — VS-005
**Fecha:** 2026-12-03 · **Rama:** feature/VS-005-borrar-todo (sin subir)

## Pasos construidos
| Paso | Commits (test → feat → refactor) | Casos de prueba cubiertos | Razón del rojo (leída por mí antes de editar) |
|---|---|---|---|
| P-2 | `f59c989` test(acceptance) → `b05fff4` feat(P-2) → sin refactor | TC-101, TC-102, TC-103, TC-106, TC-107 (nada más cambia y su control), TC-113 | `expectEmptied`: se esperaba `""`, `""`, `""`, `0/0/0/0` y seguían `"casa"`, `"casa"`, `CVCV`, `2/2/0/0` (TC-106, TC-107, estado 6). TC-113: "no word is proposed after touching Borrar": esperado `""`, recibido `"casa"` |
| P-3 | `f59c989` → `6bf625b` feat(P-3) → sin refactor | TC-104 (4 pruebas), TC-105 (a) y (b), TC-107 foco, estado 6 | Con P-2 ya puesto: `{focused: true}` esperado, `focused: false` (TC-105 a y b, TC-107 foco, TC-104 borde); TC-104 escribir: "field text" esperado `"sol"`, recibido `""` |
| P-4 | sin código (paso de control) | TC-109 y su control | No tiene rojo propio: en verde desde P-2 porque `clearAll` no toca el aviso |

Estado intermedio tras P-2 (`clear-button.spec.ts`): 27 en verde y 7 en rojo (TC-104 ×4, TC-105 (a) y (b), TC-107 foco). TC-101, TC-102, TC-103, TC-106, TC-107, TC-113, TC-109, su control y el estado 6 ya en verde, como pide el plan.

## Explicación para el usuario
### P-2 — Tocar el botón borra todo
Al tocar `Borrar` la app vacía el campo y también olvida "el último texto que había aceptado", que es con lo que compara lo que se escribe después. También sube el desplazamiento del campo y olvida lo que estaba seleccionado. Luego vuelve a pintar la pantalla: campo de 2 líneas, sin letras de colores y los 4 grupos en 0. Todo está en una función nueva, `clearAll`, en `src/main.ts`.

### P-3 — Listo para la siguiente palabra
Cuando el dedo baja sobre el botón, la app le dice al navegador que no le quite el cursor al campo, para que el teclado no se cierre. Al terminar de borrar, además pone el cursor en el campo, por si no estaba ahí. Así se escribe la palabra siguiente sin tocar nada más. Que el teclado del iPhone de verdad quede abierto solo lo confirma su celular (comprobación temprana del lote 2).

### P-4 — Con el aviso a la vista
No hubo que escribir nada: el borrado no toca el aviso, así que este cumple sus 5 segundos y se va solo.

## Estado de las pruebas
- Cierre del lote: revisión estática ok (`npm run check`) · unitarias 628/628 (`npm run test:unit`) · E2E completa `npm run test:e2e -- --reporter=dot` **449 en verde, 27 saltadas, 0 fallas** (476, 8 workers, 4,1 min; no hubo que repetir BRK-U-1 ni TC-087).
- `clear-button.spec.ts`: 34/34. Prueba de presionado después de P-3 (`--grep "presionado"`): 4/4 en verde (presionado en claro y oscuro, más las 2 del estado 6, que también coinciden con el filtro). El `preventDefault` no la afectó.
- Capturas `npx playwright test --project=captures --output=_project/slices/VS-005/evidence/capturas/lote-2`: 108/108, con 34 imágenes f007. Miré 2: estado 6 (390 × 844, claro) y 4b (320 × 568, oscuro); las demás no las revisé a ojo.
- `evidence/capturas/lote-2/` y este reporte quedan sin commit.

## Variables de entorno nuevas
- Ninguna.

## Desviaciones del plan
- Ninguna. Los commits van sin la línea `Co-Authored-By` (L-046).

## Fallo sin explicar
Ninguno.

## Lecciones propuestas
- La guarda de Bash del coder bloquea `|` también dentro de comillas, así que `--grep "A|B"` no pasa; se usa una clase (`TC-10[45]`) o corridas aparte.

## Autorrevisión
**Rondas:** 1 · **Ronda 1:** 0 ❌ (sin commits de refactor; la suite de cierre corrió después de la lista) · **Ronda 2:** no hizo falta · **Líneas en src/:** 16 agregadas / 0 quitadas (estimación del plan: ~20)

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | TDD visible | ✅ | `git log --oneline main..HEAD`: `f59c989` test(acceptance) → `b05fff4` feat(P-2) → `6bf625b` feat(P-3) |
| 2 | Rojo leído | ✅ | Corrí `clear-button.spec.ts` antes de editar y otra vez entre P-2 y P-3; aserciones en la tabla de pasos |
| 3 | Verde fresco | ✅ | `webServer` compila antes de servir (`npm run build && npm run preview`) y los resultados cambiaron tras cada edición (7 rojos → 34 verdes); el cierre corrió sobre `6bf625b` |
| 4 | Ninguna prueba ablandada | ✅ | `git diff f59c989..HEAD --stat`: solo `src/main.ts` |
| 5 | Sin `.only`/`.skip`/`.fixme` nuevos | ✅ | Búsqueda en `clear-button.spec.ts` y `src/`: 0; las 27 saltadas son las mismas del lote 1 |
| 6 | Alcance | ✅ | Solo `src/main.ts`, el mapa de P-2 y P-3; P-4 sin código. Sin `isHistoryStale` (es de P-6) |
| 7 | Sin configuración tocada | ✅ | El mismo `--stat`: ningún archivo de configuración |
| 8 | Interfaces exactas | ✅ | `clearButton`, `clearAll`, `click` y `mousedown` como en plan §5.2; orden dentro de `clearAll`: valor, scroll, `acceptedText`, `selected`, `refreshScreen`, `focus` |
| 9 | Escapes y banderas | ✅ | No hay caracteres especiales ni expresiones regulares nuevas |
| 10 | Pantalla (design-system §9, filas 1 a 7) | ✅ | 1 a 2: sin cambios de estructura ni textos; 3: estados 6 y 4b en las capturas miradas, presionado en verde; 4: `0/0/0/0` (`expectEmptied`); 5: sin CSS nuevo; 6: cursor en el campo, sin región de anuncio nueva (`expectNoNotice`); 7: 4b a 320 sin desborde |
| 11 | Refactor acotado | ✅ | No hubo commit de refactor |
| 12 | Sin `console.log`/TODO/código comentado | ✅ | Búsqueda en `src/`: 0 resultados |
| 13 | Tamaño | ✅ | `git diff --shortstat f59c989..HEAD -- src/`: +16; estimación ~20 |
| 14 | Prueba del saboteador | ✅ | P-2: sin el `click` falla TC-101 (visto en el rojo). P-3: sin `focus()` y `mousedown` fallan TC-104, TC-105 y TC-107 foco (visto tras P-2); por separado, sin `focus()` fallaría TC-105 (b) y sin `mousedown` TC-105 (a) por el conteo de pérdidas de foco (por razonamiento, no ejecutado). P-4: añadir `hideNotice` en `clearAll` haría fallar TC-109 (por razonamiento) |
| 15 | Prueba del usuario | ✅ | Ver "Explicación para el usuario" |

STATUS: DONE

# Lote 3 — VS-005
**Fecha:** 2026-12-03 · **Rama:** feature/VS-005-borrar-todo (sin subir)

## Pasos construidos
| Paso | Commits (test → feat → refactor) | Casos de prueba cubiertos | Razón del rojo (leída por mí antes de editar) |
|---|---|---|---|
| P-5 | sin código (paso de control) | TC-108 (3 pruebas: terminar con "ç" y con "ü", y cancelar) | No tiene rojo propio: 3/3 en verde sobre `9dec9bf`, antes de editar |
| P-6 | `9dec9bf` test(acceptance) → `bd28354` feat(P-6) → sin refactor | TC-110 (a) y (b), TC-111 | TC-110 (a), con el teclado y con la orden de edición: "everything emptied after redo (step 2)", se esperaba `""`, `""`, `""`, `0/0/0/0` y llegó `casacasa`, `casacasa`, `CVCVCVCV`, `4/4/0/0`. TC-110 (b) y TC-111 son controles: en verde antes y después |
| P-7 | `9dec9bf` test(acceptance) → `d9a1f93` feat(P-7) → sin refactor | TC-112 (clear-button.spec.ts y `TC-061 / TC-112 (aproximación)` de didactic-screen.spec.ts) | "letra más ancha": "the button goes below the title", esperado `>= 52.796875`, recibido `8`; borde derecho del botón `340.27` contra `304` de la fila. "estilos fijos": esperado `wrap` / `nowrap` / `0`, recibido `nowrap` / `normal` / `1`. Las demás de TC-112 son controles |

Primera corrida de `clear-button.spec.ts` antes de editar: **4 en rojo (las de arriba) y 50 en verde**, como decía el paquete.

## Explicación para el usuario
### P-5 — Borrar mientras se arma una letra
No hubo que escribir nada. Como borrar vacía el campo y también el último texto aceptado, la letra que el teclado estaba armando no vuelve cuando termina o cancela, y no sale el aviso. Las pruebas lo confirman con un teclado simulado.

### P-6 — Deshacer no trae nada de vuelta
El navegador guarda una lista propia de cambios para "deshacer" y "rehacer", y al rehacer después de borrar escribía "casacasa". Ahora `clearAll` (en `src/main.ts`) marca esa lista como vieja con una línea, `isHistoryStale = true;`. Es la marca que la app ya usaba cuando reescribe el campo: con ella, deshacer y rehacer solo vuelven a poner el texto aceptado, que está vacío. La consecuencia, que usted ya aceptó al aprobar el plan, es que deshacer queda apagado hasta recargar.

### P-7 — El botón nunca se corta
Tres reglas en `src/styles.css`: la fila del título puede pasar a dos líneas, el botón no se encoge y su palabra no se parte. Si algún día "Contapp" y el botón no caben lado a lado (celular angosto con una letra ancha), el botón baja a la línea siguiente, a la derecha y completo. En las capturas de hoy no cambia nada porque sí caben.

## Estado de las pruebas
- Cierre del lote (sobre `d9a1f93`): revisión estática ok (`npm run check`) · unitarias 628/628 (`npm run test:unit`) · E2E completa `npm run test:e2e -- --reporter=dot` **469 en verde, 27 saltadas, 0 fallas** (496 pruebas, 8 workers, 3,7 min).
- `npx playwright test tests/e2e/clear-button.spec.ts tests/e2e/didactic-screen.spec.ts --project=iphone`: 97/97.
- Capturas `npx playwright test --project=captures --output=_project/slices/VS-005/evidence/capturas/lote-3`: 108/108. `git diff --no-index --stat` entre `lote-2/` y `lote-3/` no muestra ninguna diferencia. No las revisé a ojo.
- **No verificado por mí:** `published.spec.ts` (lo corre el Manager contra la preview), la CI en Linux (el margen del teclado depende de la letra, L-044) y el iPhone real (P-9).
- `evidence/capturas/lote-3/` y este reporte quedan sin commit.

## Variables de entorno nuevas
- Ninguna.

## Desviaciones del plan
- Ninguna. Los commits van sin la línea `Co-Authored-By` (L-046).

## Fallo sin explicar
Ninguno.

## Lecciones propuestas
- Ninguna nueva.

## Autorrevisión
**Rondas:** 1 · **Ronda 1:** 0 ❌ (sin commits de refactor; la suite de cierre corrió después de la lista) · **Ronda 2:** no hizo falta · **Líneas en src/:** 4 agregadas / 0 quitadas (estimación del plan: ~5)

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | TDD visible | ✅ | `git log --oneline main..HEAD`: `9dec9bf` test(acceptance) → `bd28354` feat(P-6) → `d9a1f93` feat(P-7); P-5 sin código |
| 2 | Rojo leído | ✅ | Corrí `clear-button.spec.ts` antes de editar y aparte TC-110 (a); aserciones en la tabla de pasos |
| 3 | Verde fresco | ✅ | Los resultados cambiaron tras cada edición (4 rojos → verdes); check, unitarias, E2E completa y capturas corrieron sobre `d9a1f93` |
| 4 | Ninguna prueba ablandada | ✅ | `git diff 9dec9bf..HEAD --stat`: solo `src/main.ts` y `src/styles.css` |
| 5 | Sin `.only`/`.skip`/`.fixme` nuevos | ✅ | Búsqueda en `clear-button.spec.ts` y `src/`: 0; las 27 saltadas son las mismas de los lotes 1 y 2 en número |
| 6 | Alcance | ✅ | `src/main.ts` es el mapa de P-6 y `src/styles.css` el de P-7 |
| 7 | Sin configuración tocada | ✅ | El mismo `--stat`: ningún archivo de configuración |
| 8 | Interfaces exactas | ✅ | `isHistoryStale = true` antes de `refreshScreen()` (plan §5.2); `.title-row { flex-wrap: wrap }` y `.clear-button { flex: none; white-space: nowrap }` (§2.3, punto 2) |
| 9 | Escapes y banderas | ✅ | El diff no tiene caracteres especiales ni expresiones regulares |
| 10 | Pantalla (design-system §9, filas 1 a 7) | ✅ | 1 y 2: sin cambios de estructura ni textos; 3: capturas iguales a las del lote 2, aviso a la vista en TC-112; 4: `0/0/0/0` en TC-110; 5: ningún color, tamaño ni espacio nuevo; 6: botón de 56 px o más (TC-112); 7: 320, 360 y 390 px sin desplazamiento horizontal (TC-112) |
| 11 | Refactor acotado | ✅ | No hubo commit de refactor |
| 12 | Sin `console.log`/TODO/código comentado | ✅ | Búsqueda en `src/`: 0 resultados |
| 13 | Tamaño | ✅ | `git diff --shortstat 9dec9bf..HEAD -- src/`: +4; estimación ~5 |
| 14 | Prueba del saboteador | ✅ | P-5 (sin línea propia): sin `acceptedText = ""` fallaría TC-108 (por razonamiento). P-6: sin la marca falla TC-110 (a) ×2 (visto en el rojo). P-7: sin `flex-wrap`, `flex: none` y `nowrap` fallan "letra más ancha" y "estilos fijos" (visto en el rojo); quitando una sola, "estilos fijos" (por razonamiento) |
| 15 | Prueba del usuario | ✅ | Ver "Explicación para el usuario" |

STATUS: DONE
