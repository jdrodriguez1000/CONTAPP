# Ronda 1 — breaker-user — VS-004
**Fecha:** 2026-12-01 · **Base probada:** `9f563fa` · **Nivel de la entrega:** Alto · iPhone 13 simulado (WebKit de Windows)

## Resumen
Encontré **2 hallazgos, ambos de gravedad Baja**. Tienen el mismo patrón: al pegar una letra del español con algo pegado que **no es un acento** (un tono de piel suelto o ciertos caracteres invisibles), la app borra todo y dice que es una letra de otro idioma. Los dos exigen pegar textos muy raros.
Lo central de la slice **resistió** mis ataques: composición, autocorrector y soltar texto (simulados), tildes aparte sobre una selección, tiempo del aviso, toques, textos gigantes y 320 px.

## Hallazgos
| ID | Qué se rompe | Cómo reproducirlo | Esperado vs. obtenido | Gravedad propuesta | Restricción o criterio afectado | Evidencia |
|---|---|---|---|---|---|---|
| BRK-U-1 | Se pega un texto en español que trae el **cuadrito de color de piel** (🏽, 🏿) justo detrás de una letra: se borra todo y sale "Esa letra es de otro idioma", aunque no hay ninguna | Pegar `casa🏽` (U+1F3FD) en el campo vacío; `casa🏿` o `ñ🏽` detrás de "sol " | **Esperado:** sin aviso y sin borrar todo (F-006 §2: los emojis no disparan el aviso). No afirmo qué debe quedar en el campo: no está definido. **Obtenido:** campo vacío y aviso. El **mismo** cuadrito, solo detrás de "casa" o junto a "1", entra sin aviso | **Baja.** **Impacto:** el niño o el maestro pierde todo lo escrito (hasta 100 caracteres) y lee un mensaje que no es cierto. **Probabilidad:** muy baja. Requiere el tono **suelto** junto a una letra; un emoji normal con tono (👍🏽) no falla. Creo que el teclado del iPhone no ofrece el cuadrito solo (**no verificado en el iPhone**) | CA-37 y F-006 §2 ("solo las letras y los acentos de otros idiomas"; "emojis… sin aviso") | Reproducción, 3 casos × 3 corridas: 9 fallos de 9. `evidence/breaker-user/BRK-U-1-tono-de-piel.png` |
| BRK-U-2 | Se pega una palabra en español que trae **un carácter invisible** (U+034F, U+180B o U+E0100): se borra todo y sale el aviso. En pantalla la persona no ve nada raro en lo que pegó | Con "casa " escrita, pegar `so` + U+034F + `l` (igual con U+180B y U+E0100) | **Esperado:** los invisibles siguen en silencio, sin aviso, y "casa " no se borra. **Obtenido:** campo vacío y aviso. Con U+200D y U+FE01 en el mismo sitio no hay aviso; U+034F solo, detrás de "casa", tampoco | **Baja.** **Impacto:** el mismo de BRK-U-1, y además no se puede entender la causa. **Probabilidad:** casi nula. Son caracteres que casi no aparecen en textos en español. Los invisibles comunes (U+200B, U+200C, U+200D, U+00AD, U+2060, U+FEFF, U+200E, U+FE0F, U+FE0E) **resistieron** | CA-37, C-015, F-006 §2 ("caracteres invisibles sueltos… en silencio"). **Matiz:** F-006 dice "sueltos" y las filas de TC-085 no nombran estos tres; aquí van pegados a una letra | Reproducción, 3 casos × 3 corridas: 9 fallos de 9 |

**Para quien decide:** la causa común es una **deducción de caja negra** (no leí el código): parece que cualquier "letra + algo que se le une" que no sea exactamente una letra del español se trata como ajena. No sé qué hacía la app antes de VS-004 con estas entradas en pantalla (no corrí `main`). VS-004 agrega el borrado total y el mensaje. Dejarlos como deuda me parece razonable.

## Reproducciones
Archivo `tests/e2e/BRK-U-vs004.spec.ts`. Corre solo: no importa ayudas del repositorio. La carpeta de la captura se puede cambiar o quitar.

```bash
npx playwright test tests/e2e/BRK-U-vs004.spec.ts --project=iphone --output=_project/slices/VS-004/evidence/breaker-user/results --trace=off --repeat-each=3
```

### BRK-U-1, BRK-U-2 y control
```ts
import { expect, test, type Page } from "@playwright/test";

// VS-004, breaker-user. Only public contract: test ids of the plan §5.1.

async function pasteAfter(page: Page, before: string, pasted: string) {
  await page.goto("/");
  const field = page.getByTestId("text-field");
  await field.focus();
  await page.keyboard.insertText(before);
  await page.keyboard.insertText(pasted);
  return {
    value: await field.inputValue(),
    notice: await page.getByTestId("notice").textContent(),
  };
}

// BRK-U-1: a skin tone square (an emoji) right after a Spanish letter.
const SKIN_TONE = [
  { name: '"casa" + U+1F3FD en el campo vacio', before: "", pasted: "casa\u{1F3FD}" },
  { name: '"casa" + U+1F3FF detras de "sol "', before: "sol ", pasted: "casa\u{1F3FF}" },
  { name: "enie + U+1F3FD detras de \"sol \"", before: "sol ", pasted: "\u{00F1}\u{1F3FD}" },
];

for (const { name, before, pasted } of SKIN_TONE) {
  test(`BRK-U-1 — un emoji de tono de piel pegado detras de una letra borra todo: ${name}`, async ({
    page,
  }) => {
    const seen = await pasteAfter(page, before, pasted);
    await page.screenshot({
      path: "_project/slices/VS-004/evidence/breaker-user/BRK-U-1-tono-de-piel.png",
    });
    expect({ notice: seen.notice, erased: seen.value === "" }).toEqual({
      notice: "",
      erased: false,
    });
  });
}

// BRK-U-2: an invisible character, not an accent, stuck to a Spanish letter.
const INVISIBLE = [
  { code: "U+034F", mark: "\u{034F}" },
  { code: "U+180B", mark: "\u{180B}" },
  { code: "U+E0100", mark: "\u{E0100}" },
];

for (const { code, mark } of INVISIBLE) {
  test(`BRK-U-2 — un caracter invisible (${code}) dentro de lo pegado borra todo`, async ({
    page,
  }) => {
    const seen = await pasteAfter(page, "casa ", `so${mark}l`);
    expect({ notice: seen.notice, kept: seen.value.startsWith("casa ") }).toEqual({
      notice: "",
      kept: true,
    });
  });
}

// Controls (they pass): the same pieces do not raise the notice in other places.
test("control BRK-U — el mismo tono de piel o invisible, solo o junto a un numero, no avisa", async ({
  page,
}) => {
  for (const [before, pasted] of [
    ["casa", "\u{1F3FD}"],
    ["", "1\u{1F3FD}"],
    ["casa", "\u{034F}"],
    ["casa ", "so\u{200D}l"],
    ["casa ", "so\u{FE01}l"],
  ]) {
    const seen = await pasteAfter(page, before, pasted);
    expect(seen.notice, JSON.stringify([before, pasted])).toBe("");
    expect(seen.value.startsWith(before), JSON.stringify([before, pasted])).toBe(true);
  }
});
```

## Sospechas sin confirmar
No son hallazgos: el resultado esperado no está definido, o no lo pude comprobar. Cada variante se corrió **1 vez** en las sondas (`evidence/breaker-user/sondas.txt`).
- **"Letras" para el sistema que una persona vería como signos** muestran aviso y borran todo: `µ` (U+00B5), `ⁿ` (U+207F), `ℓ` (U+2113), `ʼ` (apóstrofo U+02BC), `ˆ` (U+02C6, parecido al `^` que sí entra) y `々` (U+3005). La regla "letra que el español no tiene" las puede cubrir. Si el usuario quiere que alguna entre como "otro", es una regla del dominio.
- **Texto en español copiado de un PDF** con la unión `ﬁ` (U+FB01, `ﬁesta`): avisa y borra. Para quien lee dice "fiesta". No sé qué tan seguido pasa al pegar en el iPhone.
- **Otras uniones sin acento** detrás de una "a" pegada (`⃣` U+20E3, `⃝` U+20DD, U+FF9E): también avisan. F-006 §2 solo define el signo de tecla con ç, α (aviso) y ٣ (silencio), no con una letra del español. Escrito **solo** detrás de "casa", U+20E3 queda en silencio.
- **Conteo, fuera del aviso:** si el cuadrito 🏽 entra solo detrás de "casa", los conteos pasan a `1/2/0/1`: la última "a" deja de contar como vocal. No comprobé si ya pasaba antes de VS-004.
- **iPhone real:** la composición, el autocorrector (`insertReplacementText`), soltar texto (`insertFromDrop`) y `pageshow` a mitad de composición se probaron con **eventos simulados**. No prueban el orden real de Safari. En el dispositivo real solo está lo que el usuario revisó en P-9, que no verifiqué.
- **Bordes que esperan (§6):** no los toqué.

## Lo que intenté y resistió
- **Emojis que podrían tomarse por letras:** ℹ️ (el sistema lo clasifica como letra), Ⓜ️, 🅰️, ™️, además de Ⅻ, ⓐ, º, ª, ℃, 👍🏽, banderas (🇨🇴 y 🏳️‍🌈) y `<script>` — entran sin aviso.
- **Invisibles comunes dentro de una palabra pegada** (U+200B, U+200C, U+200D, U+00AD, U+2060, U+FEFF, U+200E, U+FE0F, U+FE0E) y U+E0062, U+FE01 detrás de "a" — en silencio, sin borrar.
- **Tildes aparte pegadas sobre una selección o junto a una letra**, para que parecieran una "tilde suelta" (8 variantes en dos piezas, p. ej. "facade" todo seleccionado + `façade`, y 1 de control en una pieza) — las 9 avisan y borran. `U+0300`+"x" sigue en silencio, como dice la regla.
- **Composición (simulada):** letras latinas que terminan en 你, cancelar una ç, componer sobre todo seleccionado, en el carácter 101, `input` sin `compositionend` y `pageshow` a la mitad — sin letra ajena colgada ni aviso resucitado; después "sol" entra bien.
- **Autocorrector y soltar texto (simulados)** con letra ajena — avisan y borran.
- **Tiempo:** 8 letras ajenas cada segundo (se va 5 s después de la última), rechazos silenciosos con el aviso a la vista (no lo reinician), salto del reloj de 1 hora y 40 letras ajenas seguidas — correcto.
- **Toques:** tocar el aviso no cambia nada, el campo conserva el foco y se puede seguir escribiendo (en WebKit simulado; no dice nada del teclado del iPhone).
- **Textos gigantes:** 1 000, 10 000 y 40 000 caracteres, con y sin letra ajena — responde en menos de 100 ms y respeta el tope de 100.
- **Campo largo:** 14 líneas → aviso → escribir 8 líneas: la capa y el campo tienen el mismo desplazamiento (0 en las 3 lecturas) y el aviso baja con el campo. A 320 × 568 con 100 caracteres no hay desplazamiento de la página (`probe-320-full-field.png`); el aviso tapa Vocales y Consonantes, como dice el diseño.
- **Lo que ya existía:** portapapeles real (cortar, pegar 2 veces, Enter, borrar) con conteos correctos; llenar a 100 después de un borrado; pegar HTML y emojis compuestos.

## Lecciones propuestas
- Cuando una regla dice "solo las letras y acentos ajenos", la tabla de casos debe incluir **lo que se une a una letra sin ser un acento** (tono de piel, invisibles que se pegan a la letra), no solo esos caracteres sueltos — TC-085 los prueba solos o junto a un emoji, y el fallo aparece al pegarlos a una letra.

## Autorrevisión
**Rondas:** 2 · **Ronda 1:** 2 ❌ (punto 5: "familia" estaba en la prosa y no se corrió, la quité; "9 tildes en dos piezas" eran 8 y 1 de una pieza, la corregí aquí y en `sondas.txt`. Punto 1: faltaba la matriz, la agregué. Además corregí una frase que atribuía al tester pruebas en el dispositivo y precisé la del campo largo) · **Ronda 2:** 0 ❌

### Matriz de cobertura
| Categoría | Resultado |
|---|---|
| Entradas: campo vacío, espacio junto a texto, saltos de línea, HTML con comillas, emojis | Resistió. "Solo espacios" no lo corrí: la slice no cambia esa regla (C-012) |
| Entradas: letra con un signo unido que no es acento | **BRK-U-1, BRK-U-2** y sospechas |
| Entradas: símbolos que el sistema clasifica como letra | ℹ️ resistió; `µ ⁿ ℓ ʼ ˆ 々 ﬁ`: sospechas |
| Largo: 100, 101 y gigantes | Resistió |
| Tildes en dos piezas sobre una selección (C-014) | Resistió |
| Composición, autocorrector y soltar (simulados) | Resistió |
| Toques: tocar el aviso, ráfaga de letras | Resistió. Doble toque en Guardar: no aplica, no hay botones |
| Recargar y volver atrás | `pageshow` a mitad de composición resistió. Recargar y volver atrás reales: no los repetí (TC-094) |
| Deshacer y rehacer | No lo repetí (TC-095). DT-003 está fuera de alcance |
| Tiempo del aviso | Resistió |
| Fechas y zona horaria | No aplica: la app no usa fechas |
| Pantalla de 320 px y campo largo | Resistió. Teclado real: no se puede simular (P-9) |
| Modo oscuro | No lo repetí (TC-086, TC-098 y capturas del tester) |
| Sin conexión, sesión, otro usuario, dos dispositivos, datos guardados | No aplica: sin datos ni sesión (C-010). La red ya está en TC-098 |
| Catálogo de datos | No aplica: la slice no lo toca |
| Lo que ya existía | Portapapeles, tope de 100, silencios, emojis y desplazamiento de la capa: resistió. El conteo de 🏽 suelto está en sospechas |
| Bordes que esperan y fuera de alcance | No los toqué; DT-023 tampoco |

### Los 12 puntos
| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Cada categoría probada | ✅ | Matriz de arriba |
| 2 | Lo que ya existía | ✅ | Fila "Lo que ya existía". No corrí la suite completa: es de la CI y del Manager |
| 3 | Sin repetir al tester | ✅ | Busqué en `tests/`, sin contar los `BRK-*`, los puntos de código de BRK-U-1 y BRK-U-2: el tono de piel solo aparece pegado al pulgar 👍; U+034F, U+180B y U+E0100 no aparecen. Lo que repite TC-095, TC-094 y modo oscuro no lo corrí |
| 4 | Falla por la razón dicha | ✅ | BRK-U-1: la aserción recibe `erased: true` y el texto del aviso; esperaba `false` y `""`. BRK-U-2: recibe `kept: false` y el aviso; esperaba `true` y `""` |
| 5 | Cada variante en prosa corrida | ✅ | Las de hallazgos y control, en la reproducción. Sospechas y "resistió", 1 vez en las sondas (`sondas.txt`). La salida de las sondas la transcribí a mano; su código no se conserva, porque el archivo quedó solo con las reproducciones |
| 6 | 3 corridas | ✅ | `--repeat-each=3`, ejecutado dos veces (antes del reporte y en la ronda 1): cada vez 18 fallos de 18 y control 3 de 3 en verde |
| 7 | Código completo y autónomo | ✅ | Es el archivo entero; solo importa `@playwright/test`. La captura se guarda en una ruta relativa que Playwright crea |
| 8 | Nada fuera de alcance ni ya anotado | ✅ | Revisé §4 y §6 de `VS-004.md` y `tech-debt.md`: DT-011 (b) trata otro caso (un signo **antes** de una tecla) y ninguna fila cubre estos dos |
| 9 | Gravedad razonada | ✅ | Impacto y probabilidad en cada fila. La probabilidad es una estimación, sin comprobar en el iPhone |
| 10 | Prueba del coder | ✅ | **BRK-U-1: sí. BRK-U-2: sí.** Solo exigen que no haya aviso y que no se borre; no fijan qué queda de lo pegado. Si se usan como prueba definitiva, se puede quitar la línea de la captura |
| 11 | Prueba del usuario | ✅ | "Qué se rompe" dice lo que se pega y lo que se ve. Los códigos U+ solo identifican caracteres que no se ven o no se pueden teclear |
| 12 | Solo contrato público | ✅ | Ruta `/`, `text-field` y `notice` (plan §5.1). No leí `src/` ni `index.html`. La causa común está marcada como deducción |

**Para el Manager:** mis archivos son `tests/e2e/BRK-U-vs004.spec.ts`, este reporte y `evidence/breaker-user/`. La subcarpeta `results/` la genera Playwright (contextos de error) y se puede borrar. No dejé servidores propios abiertos: usé solo el que Playwright abre y cierra en cada corrida (no pude revisar el puerto 4173 con mi guarda).

STATUS: DONE
