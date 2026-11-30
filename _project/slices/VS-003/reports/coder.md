# Lote 1 — VS-003
**Fecha:** 2026-11-29 · **Rama:** feature/VS-003-letras-en-su-grupo (sin push)

## Pasos construidos
| Paso | Commits (test → feat → refactor) | Casos de prueba cubiertos | Razón del rojo |
|---|---|---|---|
| P-1 | Sin commit del coder. Las pruebas y la carpeta de evidencia vienen en `a979a04` (tester) | DT-010 (4 pruebas) | No hay rojo posible: el comportamiento ya existía (plan, P-1) |
| P-2 | `0a23e2d` `test(P-2): el grupo y el color de cada caracter (rojo con esqueletos)` → `76d018d` `feat(P-2): classifyCharacters, el conteo sale de esa lista, isEmoji y paintPieces` → sin refactor (nada que limpiar) | TC-065 a TC-071 (parte unitaria) | Tester: `tests/unit/colored-text.test.ts` no cargaba (`Cannot find module '../../src/coloredText'`). Mías (`src/coloredText.test.ts`), con esqueletos: 12 de 12 en rojo. En 8 la aserción recibe `[]`; las 4 de `isEmoji` fallan con `not implemented` |

- Las 2 pruebas de `isEmoji` que esperan `false` fallaron en el rojo solo por el esqueleto. Con un esqueleto que devolviera `false` habrían pasado, así que valen como protección contra regresiones y no como rojo propio.
- En el commit del rojo, `npm run check` marcaba 3 avisos de lint (parámetros sin usar en los esqueletos). En el commit verde quedó limpio.

### P-1, lo que corresponde sin código de app
- (a) Unitarias: el tester anotó 207 → 211. Corrí `npm run test:unit` antes de tocar nada: 211 en verde, más el archivo nuevo del tester, que fallaba al importar.
- (b) El tester no podía leer el código. Yo sí leí `src/counting.ts:8-9`, y **por lectura, sin correr mutación**, sus 3 primeras hipótesis cuadran:
  - sin el `^` de `DIGIT`, `"\u{0600}1"` contaría como número;
  - sin el `^` de `ONLY_WHITE_SPACE`, `"\u{0600} "` se tomaría como espacio;
  - sin su `$`, `" \u{0301}"` se tomaría como espacio.
- (c) `npx stryker run`: **sin verificar**. Le toca al Manager. Las líneas 8 y 9 no cambiaron.
- (d) `npm run check` en verde, con `published.spec.ts` incluido.

## Explicación para el usuario
### P-1 — Pruebas de 4 bordes del conteo
El tester agregó 4 pruebas a casos raros del conteo, como un salto de línea entre dos palabras. La app no cambió. Sirven de red de seguridad justo antes de reorganizar la regla en el paso 2.

### P-2 — El grupo de cada carácter
Ahora la app puede recorrer el texto carácter por carácter y decir de cada uno si es vocal, consonante, número u otro; a los espacios no les da grupo (`classifyCharacters`, en `src/counting.ts`). El conteo de las fichas ya no tiene su propio recorrido: suma esa misma lista. Así hay una sola regla, y el color y el número no pueden contradecirse. El archivo nuevo `src/coloredText.ts` traduce cada grupo a un color (`paintPieces`). Los emojis suman en Otros, pero quedan marcados aparte para conservar sus colores (`isEmoji`). En pantalla todavía no cambia nada.

## Estado de las pruebas
- Cierre del lote: revisión estática **ok** (`npm run check`) · unitarias **416/416** (`npm run test:unit`) · E2E completa **180/180** (`npm run test:e2e`).
- No hay integración (la app no tiene servidor ni base de datos). No hay archivo de capturas en este lote.

| Unitarias | Cantidad |
|---|---|
| Antes del lote (según el tester) | 207 |
| Al empezar el coder (con DT-010) | 211 en verde, y 1 archivo que fallaba al importar |
| Del tester en `colored-text.test.ts` | 193, todas en verde (incluye las 40 de control de TC-066) |
| Mías en `src/coloredText.test.ts` | 12 |
| Al cerrar | 416 (211 + 193 + 12) |

- Las pruebas anteriores no se modificaron.
- `git diff -- src/counting.ts`: sin cambios en `VOWELS`, `CONSONANTS`, `DIGIT`, `ONLY_WHITE_SPACE` ni `classify`.
- Busqué `\p{Mn}`, `\p{Me}` y `\p{Cf}` en `src/`: ningún carácter de ese tipo escrito directamente (L-018).
- **Sin verificar:** la CI (no hice push) y Stryker.

## Líneas de `src/` (sin pruebas)
| Archivo | Agregadas | Quitadas |
|---|---|---|
| `src/coloredText.ts` (nuevo) | 31 | 0 |
| `src/counting.ts` | 15 | 4 |
| **Total** | **46** | **4** |

Está dentro del límite de ~200 (el plan estimaba ~55). `src/coloredText.test.ts` suma 49 líneas de pruebas.

## Variables de entorno nuevas
- Ninguna. Tampoco hay dependencias nuevas.

## Desviaciones del plan
- Ninguna.
- Aclaración: `paintPieces` todavía no recibe `pending`, y `TextRange`, `findPending` y `showColoredText` no existen aún. P-4 permite agregar `pending` allí, `findPending` es de P-4 y `showColoredText` de P-3. En este lote ninguna prueba los pide.
- Mis 2 commits van **sin la línea `Co-Authored-By`**: la regla de commit de una línea y la guarda, que bloquea `<` y `>` (L-046), no la permiten. No intenté rodearla.
- Este reporte queda **sin commit**.

## Fallo sin explicar
Ninguno.

## Lecciones propuestas
- Ninguna.

STATUS: DONE

# Lote 2 — VS-003
**Fecha:** 2026-11-30 · **Rama:** feature/VS-003-letras-en-su-grupo (sin push)

## Pasos construidos
| Paso | Commits (test → feat → refactor) | Casos de prueba cubiertos | Razón del rojo |
|---|---|---|---|
| P-3 | `54ed373` `test(acceptance)` (tester) → `de855b0` `feat(P-3): capa de colores` → sin refactor (nada que limpiar) | TC-074, TC-079, TC-080, la parte E2E de TC-065, TC-067, TC-068, TC-069 y TC-071, y TC-081 (regresión) | Antes de escribir código corrí `colored-text.spec.ts`: 49 en rojo y 3 controles en verde, como dijo el tester. Los mensajes que leí fallan porque no existe la capa (`(no colored-text layer)`, 0 elementos `colored-text`). La terminal recorta la salida: no leí los 49 uno por uno |

- No escribí E2E ni unitarias propias. `showColoredText` necesita una página, y las unitarias del proyecto corren sin ella (agregar una sería una dependencia nueva). La cubren las E2E del tester, incluida la de `<b>a</b> &`.
- TC-070 E2E no es de este lote.
- No modifiqué ninguna prueba.

## Explicación para el usuario
### P-3 — Las letras con su color en el campo
El campo donde usted escribe es el mismo de antes, pero ahora sus letras son transparentes. Justo encima hay una "capa de colores" que repite el texto con cada letra pintada (`index.html`). Los toques atraviesan la capa y llegan al campo, así que el teclado, el cursor, pegar y seleccionar siguen siendo los del celular. El lector de pantalla ignora la capa y lee el texto una sola vez. Cada vez que cambia el texto, la app lo vuelve a pintar con la misma lista de grupos que usa para contar (`showColoredText` en `src/coloredText.ts` y una línea en `src/main.ts`). Para que cada color caiga sobre su letra, el campo y la capa comparten en un solo lugar la letra, el relleno y la forma de partir líneas (`src/styles.css`). Ahí mismo se apaga en las dos el *kerning*, el ajuste de espacio entre ciertas parejas de letras. La capa escribe cada carácter como texto, nunca como código de la página, así que algo como `<b>` se ve tal cual.

**Lo que todavía no hace (lotes siguientes):** la capa no se desplaza con el campo cuando el texto pasa de 5 líneas (P-5), y una letra a medio componer todavía se pinta como las demás (P-4).

## Estado de las pruebas
- Revisión estática: **ok** (`npm run check`).
- Unitarias: **416/416** (`npm run test:unit`). No hay integración.
- E2E completa: **232/232** (`npm run test:e2e -- --reporter=dot`, después de `npm run build`). Incluye las 52 de `colored-text.spec.ts` y las E2E anteriores.
- Capturas: **28/28** (`npx playwright test --project=captures --output=_project/slices/VS-003/evidence/capturas/lote-2`, después de `npm run build` sobre `de855b0`). Las imágenes están en esa carpeta. Miré 3 de las 28: estado 3 a 390 en claro, frase de 50 a 320 en oscuro y estado 6 a 320 en claro. En esas 3 los colores se ven en su letra y no noté letras dobles. La revisión visual completa es del designer.
- `git diff` de `src/main.ts`: solo el import, el elemento de la capa y la llamada en `refreshScreen`. **Ninguna** asignación nueva a `textField.value` ni a `setSelectionRange` (DT-003).
- En el CSS compilado (`dist/`) siguen `-webkit-text-size-adjust`, `-webkit-text-fill-color`, `caret-color` y `font-kerning`. Esto no reemplaza la comprobación publicada de P-7 (L-055).

### Sin verificar
- **CI:** no hice push. `expectColorsAligned` no se ha corrido en Linux (L-044).
- **iPhone:** faltan las 3 fotos de la comprobación temprana (plan §2.5). No agregué el ajuste solo para el iPhone, porque depende de lo que muestren. P-3 no está "terminado" según el plan hasta tenerlas.
- **R-3:** no comprobé si WebKit dibuja el emoji del campo aunque su relleno sea transparente (TC-080 (d) no lleva emoji).

## Aviso para el Manager: servidor viejo en el puerto 4173
- En mi primera corrida completa después del código, las pruebas de `colored-text.spec.ts` seguían sin encontrar la capa. Al correr ese archivo solo, igual.
- **Causa:** ya había un servidor en `localhost:4173` que yo no dejé abierto a propósito. Con `reuseExistingServer`, Playwright lo reutiliza **sin compilar**, así que servía la compilación anterior.
- **Comprobado:** tras `npm run build`, sin cambiar código, `colored-text.spec.ts` pasó 52/52 y la suite completa 232/232. Por eso sirve el `dist/` de este worktree.
- No sé quién abrió ese servidor. No lo detuve (no me corresponde). Mientras siga abierto, hay que correr `npm run build` antes de cualquier E2E o captura local. La CI no reutiliza servidor.

## Líneas de `src/` (sin pruebas)
| Archivo | Agregadas | Quitadas |
|---|---|---|
| `src/styles.css` | 52 | 7 |
| `src/coloredText.ts` | 14 | 0 |
| `src/main.ts` | 4 | 0 |
| **Total `src/`** | **70** | **7** |

Aparte, `index.html`: +4 / −1. El plan estimaba ~60 (el diff cuenta también las líneas de CSS que se movieron). Está dentro del límite de ~200.

## Variables de entorno nuevas
- Ninguna. Tampoco hay dependencias nuevas.

## Desviaciones del plan
- Ninguna.
- `font-kerning: none` va en el selector compartido, como aprobó el usuario el 2026-11-30.
- `showColoredText` todavía no agrega el `<br>` final: el plan lo pone en P-5.
- El commit va sin la línea `Co-Authored-By`, igual que en el lote 1: la regla de una línea y la guarda que bloquea `<` y `>` (L-046) no la permiten.
- Este reporte y las capturas quedan **sin commit** (incluido `evidence/capturas/lote-2/.last-run.json`, que genera Playwright).

## Fallo sin explicar
Ninguno. El del servidor viejo quedó explicado arriba.

## Lecciones propuestas
- Antes de una E2E o de capturas en local, compilar (`npm run build`) o confirmar que el puerto 4173 está libre. Con un servidor ya abierto, Playwright prueba la compilación anterior: puede dar un rojo falso, como aquí, o un verde falso sobre código que ya cambió.

STATUS: DONE

# Lote 3 — VS-003
**Fecha:** 2026-11-30 · **Rama:** feature/VS-003-letras-en-su-grupo (sin push)

## Pasos construidos
| Paso | Commits (test → feat → refactor) | Casos de prueba cubiertos | Razón del rojo |
|---|---|---|---|
| P-4 | `aea7a7d` `test(acceptance)` (tester) → `4313f67` `test(P-4)` → `3705401` `feat(P-4)` → sin refactor | TC-083 (rojo); TC-072, TC-075 y TC-076 (controles) | E2E: las 12 de TC-083 fallaban; en las que leí, la letra en composición se pintaba y se contaba (`CVCCV` y `2/3/0/0` en vez de `CVCC_` y `1/3/0/0`). Unitarias mías: 7 en rojo. Primero fallaron por `findPending is not a function`, que no vale como rojo. Con un esqueleto neutro fallaron por la aserción; la salida mostraba esa razón en los grupos que revisé (`{0,0}` en vez de lo esperado, y la parte pendiente partida y pintada) |
| P-5 | `aea7a7d` `test(acceptance)` (tester) → `57bb923` `feat(P-5)` → sin refactor | TC-084 (rojo); TC-070, TC-073 y TC-077 (controles) | 12 de TC-084 en rojo y 5 controles en verde, como dijo el tester. En los mensajes que leí, la capa no seguía el desplazamiento (p. ej. −47, −94 y −116 px) y faltaba el `<br>` final. La terminal recorta la salida: no leí las 12 una por una |

- **P-5 no tiene commit `test(P-5)`:** solo cambia pantalla (desplazamiento y `<br>`), que necesita una página. Su rojo es el `test(acceptance)` del tester; una E2E mía lo repetiría.
- `findPending` con solo borrado (`("casa", "cas")` → `undefined`, aprobado el 2026-11-30): la unitaria del tester no lo exige. Lo fijan 3 casos míos en `src/coloredText.test.ts` (final, en medio y una tilde suelta borrada).
- No modifiqué ninguna prueba de `tests/` (`git diff aea7a7d -- tests` no muestra nada).

## Explicación para el usuario
### P-4 — Los colores siguen al editar
Borrar, pegar en medio y deshacer ya funcionaban, porque la app repinta la capa con cada cambio. Lo nuevo es la letra "a medio armar", como la "u" mientras elige la "ü". La función `findPending` compara el texto ya aceptado con lo que hay en el campo y encuentra la parte nueva, sin partir nunca una letra ni un emoji. Esa parte se ve en el color normal del texto, y las fichas siguen contando el texto de antes. Cuando la letra entra, se pinta y su ficha sube al mismo tiempo. Si mientras el teclado compone solo se borran letras, no hay nada que esperar y se pinta y cuenta lo que quedó (`src/coloredText.ts` y `refreshScreen` en `src/main.ts`).

### P-5 — Texto largo, desplazamiento, vacío y volver atrás
Cuando el texto pasa de 5 líneas, el campo se mueve por dentro. Ahora la capa de colores copia esa posición cada vez que el campo se desplaza y después de cada repintado (`followScroll` en `src/main.ts`). Además, si el texto termina con "intro", el campo muestra una línea vacía al final. La capa necesita un salto extra (`<br>`) para tener esa misma línea; sin él quedaría más corta y los colores se correrían al llegar abajo (`showColoredText` en `src/coloredText.ts`). Vaciar, recargar y volver atrás ya dejaban todo limpio; las pruebas ahora lo vigilan.

## Estado de las pruebas
Cierre del lote con el código de `57bb923`:
- Revisión estática: **ok** (`npm run check`).
- Unitarias: **461/461** (`npm run test:unit`), en 7 archivos. No hay integración.
- E2E completa: **295/295** (`npm run test:e2e -- --reporter=dot`). Incluye las 24 que estaban en rojo.
- Capturas: **56/56** (`npx playwright test --project=captures --output=_project/slices/VS-003/evidence/capturas/lote-3 --reporter=dot`).
- Antes del commit de P-4: `colored-text.spec.ts` sin TC-084, junto con `round1.spec.ts`, **141/141**.
- `git diff` de `src/main.ts`: **ninguna** asignación nueva a `textField.value` ni a `setSelectionRange` (DT-003). La única asignación nueva es `coloredText.scrollTop`, sobre la capa.

### Compilación y puerto 4173
- Corrí `npm run build` aparte antes del cierre E2E y antes de las capturas. En el rojo de P-5 no lo corrí aparte; esa corrida compiló sola, como se explica abajo.
- Mi guarda no permite `netstat` ni `curl`. Para comprobar el puerto, puse **temporalmente** `reuseExistingServer: false` en `playwright.config.ts` durante todas mis corridas E2E y de capturas. Así Playwright compila y levanta su propio servidor, y se detiene con error si el puerto está ocupado. Ninguna corrida dio ese error.
- Restauré la línea. El cambio no está en ningún commit y `playwright.config.ts` quedó igual que antes (no aparece en `git status`).
- Antes intenté una configuración temporal en el scratchpad; la guarda de escritura la bloqueó y no se creó.

## Capturas (56)
- Carpeta: `_project/slices/VS-003/evidence/capturas/lote-3/` (estados 1 a 7, con 4a, 4b, 4c, 5 arriba, medio y abajo, y 7b).
- Miré 3 de las 56: estado 5 abajo a 320 en oscuro, estado 5 en medio a 390 en claro y estado 4b a 390 en claro. En las dos del estado 5 los colores se ven en su letra, también en las líneas cortadas, y no noté letras dobles. En 4b la "¨" sale sin color de grupo y Vocales sigue en 1. La revisión visual completa es del designer.
- **Pendiente para el Manager:** no pude borrar `evidence/capturas/lote-3/.last-run.json`, porque mi guarda no permite borrar archivos. Está sin seguimiento: hay que borrarlo antes de cualquier `git add`.
- Las capturas y este reporte quedan **sin commit**.

## Líneas de `src/` (sin pruebas)
`git diff --numstat aea7a7d -- src index.html`
| Archivo | Agregadas | Quitadas |
|---|---|---|
| `src/coloredText.ts` | 46 | 3 |
| `src/main.ts` | 15 | 5 |
| **Total `src/`** | **61** | **8** |

El plan estimaba ~35; la diferencia incluye comentarios, las dos funciones auxiliares de `findPending` (el lint limita la complejidad a 10) y mover `acceptedText` más arriba. Está dentro del límite de ~200. `index.html` y `src/styles.css` no cambian. Pruebas mías: `src/coloredText.test.ts`, +25 / −1.

## Sin verificar
- **CI:** no hice push. Las medidas con el campo desplazado no se han corrido en Linux (L-044).
- **iPhone:** la composición de las pruebas es simulada. El teclado real, el desplazamiento con el dedo y el caso de solo borrar mientras se compone se confirman en P-8. Las 4 fotos del lote 2 salieron bien, según el Manager (no las abrí), así que no agregué el ajuste solo para el iPhone.
- **Letras iguales seguidas:** si se compone una letra pegada a otra igual (p. ej. otra "l" en "llama"), comparando textos no se sabe cuál es la nueva. Puede quedar sin color la vecina igual; los conteos no cambian. La prueba del tester lo admite.

## Variables de entorno nuevas
- Ninguna. Tampoco hay dependencias nuevas.

## Desviaciones del plan
- Ninguna en el producto. La regla de solo borrado ya está en el plan §5.2.
- El cambio temporal de `playwright.config.ts` fue solo para comprobar el puerto (ver arriba).
- Los commits van sin la línea `Co-Authored-By`: la guarda bloquea `<`, `>` y saltos de línea (L-046).

## Fallo sin explicar
Ninguno.

## Lecciones propuestas
- Para comprobar el puerto sin `netstat`, `playwright.config.ts` podría permitir apagar la reutilización del servidor con una variable que quepa en un comando permitido por la guarda (p. ej. un script de `package.json`). Hoy el coder tiene que editar la configuración y restaurarla.
- Si el paquete pide borrar un archivo (como `.last-run.json`), el Manager lo hace o se ignora ese archivo en `.gitignore`: la guarda del coder no permite borrar. Complementa L-038.

STATUS: DONE
