# Breaker-user — Ronda 1 — VS-003
**Fecha:** 2026-11-30 · **Commit:** d66ac2e · **Entorno:** local, WebKit de Playwright en Windows, `devices["iPhone 13"]` (390 de ancho). Caja negra: no leí `src/`. Sin commits.

## Resumen
2 hallazgos. El más grave es **BRK-U-1 (Alta)**: con frases normales que traen **un guion seguido de un número** (teléfonos, restas, cuentas), el campo real y la capa de colores **parten la línea en sitios distintos**. El cursor y la selección quedan lejos de las letras que se ven. **BRK-U-2 (Baja)**: con signos y emojis mezclados, la capa tiene una línea más que el campo.
No encontré fallos en el conteo, en la coherencia entre colores y fichas, ni al editar. **No está comprobado en el iPhone ni en la CI (Linux).**

## Hallazgos
| ID | Qué se rompe | Cómo reproducirlo | Esperado vs. obtenido | Gravedad propuesta | Restricción o criterio afectado | Evidencia |
|---|---|---|---|---|---|---|
| BRK-U-1 | Las letras que se ven no están donde están en el campo real | A 390 px, escribir letra por letra `El teléfono de mamá es 300-555-1234.` | **Esperado:** las mismas líneas en las dos capas y el cursor después del punto. **Obtenido:** el campo real muestra `… es 300-` / `555-1234.`; en pantalla se ve `… es` / `300-555-1234.`. Con el cursor al final, **la rayita aparece en la mitad de `1234`**. Al seleccionar `300`, **el resaltado cae sobre un espacio en blanco** de la línea 1 y el `300` que se ve está en la línea 2 | **Alta** | **Rompe** la condición de F-004 §5.6 ("idéntico, letra por letra y línea por línea"), **CA-25** (el cursor como en F-001: la posición interna es correcta, pero se ve en otra letra) y **CA-22** (en el propio campo, cada carácter con su color: el color queda en un sitio donde el campo no tiene ese carácter). Con más de 5 líneas toca **CA-34** ("ningún color corrido"). **Ninguna restricción dura C-XXX**: cada carácter conserva el grupo correcto y las fichas suman bien (9/9/10/3) | `evidence/breaker-user/BRK-U-1-pantalla.png`, `-cursor-al-final.png`, `-seleccion-del-300.png`, `-solo-campo-real.png` |
| BRK-U-2 | La capa parte el texto en más líneas que el campo | Pegar el texto de la reproducción (signos, emojis y letras mezclados, sin sentido) | **Esperado:** el mismo alto de texto. **Obtenido:** `Expected: 141, Received: 172` (la capa tiene una línea más) | **Baja** (un texto así es poco probable en clase) | F-004 §5.6 y CA-22. Ninguna C-XXX | `evidence/breaker-user/BRK-U-2-lo-que-se-ve.png` |

### Detalle de BRK-U-1
Mensajes exactos de la medida de alineación del tester (`expectColorsAligned`; límite: 1 px y 3 %):

| Texto (escrito letra por letra) | Resultado |
|---|---|
| `El teléfono de mamá es 300-555-1234.` | `the colors are off their letters; right of the ink: field 322, layer 267` |
| `Llama a mi papá al 311-222-3344` | `right of the ink: field 314, layer 215` |
| `El celular de mi abuela es 310-456-7890` | `right of the ink: field 338, layer 286` |
| `La resta: 100-25-30=45 y 9-3=6` | `right of the ink: field 309, layer 281` |
| `Vamos a restar: 10-2=8 y 15-5=10` | `right of the ink: field 320, layer 282` |
| `Cuenta hacia atrás: 5-4-3-2-1-0` | `right of the ink: field 335, layer 217` |
| `mi numero 1-2-3-4-5-6-7-8-9-1-2-3-4-5-6-7-8-9` | `share of ink pixels that differ`: **0,49** (límite 0,03) |

- **Disparador:** probé 28 parejas de signos pegados entre dos tramos de letras, moviendo el punto de corte (15 largos). Solo falló **`-5`** (guion y dígito). No fallaron `-m`, `-$`, `-(`, `-¿`, `/5`, `$5`, `+5`, `=5`, `?m`, `)m`, `…m`, `—m`, entre otras. Que no fallaran en ese barrido no prueba que no existan otras combinaciones (ver BRK-U-2).
- **En lo probado, falla cuando el corte de línea cae cerca del guion.** `300-555-1234` y `Mi número es 300-555-1234` se ven bien a 390 px.
- **Causa probable (inferencia, sin leer el código):** el campo permite cortar entre el guion y el número porque tiene el texto seguido; la capa, con cada carácter en su propio `span`, no corta ahí. `font-kerning: none` no cubre esto.
- **Consecuencias que deduzco, sin probarlas con el dedo:** como los toques van al campo real, tocar una letra que se ve pondría el cursor en otra posición, y borrar quitaría un carácter distinto del que está junto a la rayita.
- **Con más líneas:** con dos líneas iguales del teléfono y 3 más, el descuadre se mantiene. Los altos y el desplazamiento coinciden (234/234, 62/62), así que comparar solo alturas **no** lo detecta.
- **Por qué no salió antes:** ninguna frase de TC-074, TC-084, las capturas ni la lista del iPhone (P-8) trae un guion con números.
- **Para confirmarlo en el iPhone (pendiente, manual):** escribir `mi numero 1-2-3-4-5-6-7-8-9-1-2-3-4-5-6-7-8-9` y mirar si el cursor queda justo después del último 9. Luego seleccionar manteniendo el dedo y ver si el resaltado cae sobre las letras. Elegí una cadena larga porque debe cambiar de línea con cualquier letra, pero con SF Pro **no está comprobada**. Las frases de teléfono pueden partirse en otro punto en el iPhone y verse bien.

## Reproducciones
Archivo `tests/e2e/BRK-U-vs003.spec.ts`. Comando:
`npx playwright test tests/e2e/BRK-U-vs003.spec.ts --project=iphone --reporter=list --workers=1 --output=_project/slices/VS-003/evidence/breaker-user/test-results`

Resultado: la corrida con las 6 primeras frases dio **7 en rojo** (6 de BRK-U-1 y BRK-U-2) y 1 en verde (la que solo toma capturas). La 7.ª frase la agregué después y la corrí sola con `--grep "mi numero"`: **en rojo**. No repetí el archivo completo después de agregarla. Usa ayudas del tester sin modificarlas. La medida es válida: en mis sondas, la mayoría de los textos pasan con ella.

### BRK-U-1 y BRK-U-2
```ts
import { expect, test } from "@playwright/test";
import { expectColorsAligned } from "./color-helpers";
import { openApp, paste, type App } from "./field-helpers";

// Breaker-user, VS-003, round 1. These tests FAIL while the problem is there.
const SHOTS = "_project/slices/VS-003/evidence/breaker-user";

const lineHeights = (app: App) =>
  app.page.evaluate(() => ({
    field: document.querySelector('[data-testid="text-field"]')!.scrollHeight,
    layer: document.querySelector('[data-testid="colored-text"]')!.scrollHeight,
  }));

// 390 x 844 (devices["iPhone 13"]), typed one key at a time.
const phrases = [
  "El teléfono de mamá es 300-555-1234.",
  "Llama a mi papá al 311-222-3344",
  "El celular de mi abuela es 310-456-7890",
  "La resta: 100-25-30=45 y 9-3=6",
  "Vamos a restar: 10-2=8 y 15-5=10",
  "Cuenta hacia atrás: 5-4-3-2-1-0",
  // Long enough to wrap with any font (for the CI and for the iPhone).
  "mi numero 1-2-3-4-5-6-7-8-9-1-2-3-4-5-6-7-8-9",
];

for (const phrase of phrases) {
  test(`BRK-U-1 — un guion seguido de número descuadra la capa: "${phrase}"`, async ({ page }) => {
    const app = await openApp(page);
    await app.field.pressSequentially(phrase);
    await expectColorsAligned(app, phrase);
  });
}

// The same field, light mode: what the user sees, what the field really holds, and a
// selection of "300".
test("BRK-U-1 — capturas: cursor y selección caen lejos de las letras que se ven", async ({
  page,
}) => {
  const app = await openApp(page);
  const phrase = phrases[0];
  await app.field.pressSequentially(phrase);
  const box = page.locator(".field-box");
  await page.screenshot({ path: `${SHOTS}/BRK-U-1-pantalla.png`, caret: "initial" });
  await box.screenshot({ path: `${SHOTS}/BRK-U-1-cursor-al-final.png`, caret: "initial" });
  const start = phrase.indexOf("300");
  await app.field.evaluate(
    (el, from) => (el as HTMLTextAreaElement).setSelectionRange(from, from + 3),
    start,
  );
  await box.screenshot({ path: `${SHOTS}/BRK-U-1-seleccion-del-300.png` });
  await app.field.evaluate((el) => (el as HTMLElement).blur());
  await page.evaluate(() => {
    document.querySelector<HTMLElement>('[data-testid="colored-text"]')!.style.visibility =
      "hidden";
    document
      .querySelector<HTMLElement>('[data-testid="text-field"]')!
      .style.setProperty("-webkit-text-fill-color", "black");
  });
  await box.screenshot({ path: `${SHOTS}/BRK-U-1-solo-campo-real.png` });
});

test("BRK-U-2 — con signos y emojis mezclados, la capa tiene una línea más que el campo", async ({
  page,
}) => {
  const app = await openApp(page);
  await paste(
    app,
    "%\t(\"!ñ%a©m)© )ñ(\u{1F600}l  W-T%ñ l\u{1F600} …/…$\"\u{1F600}s©—/lTm$m%l T?\u{1F600}   $ñWÁ$ / m\n W ",
  );
  await page.locator(".field-box").screenshot({ path: `${SHOTS}/BRK-U-2-lo-que-se-ve.png` });
  const heights = await lineHeights(app);
  expect(heights.layer, "height of the text: layer vs field, in px").toBe(heights.field);
});
```
- **BRK-U-2:** un reductor automático llegó a `"\t!ñ%a©m)©ñ(😀l  W-T%ñ😀…/…$\"😀s©—/Tm$/W"` (usa como falla cualquier diferencia de alto o de píxeles, no solo la línea de más). La reproducción usa el texto completo, que es el verificado con la línea de más. No determiné qué signo la causa ni si es la misma causa de BRK-U-1. Otro texto al azar (reducido a `"Á+😀 1️⃣  1️⃣-%)e$7-1️⃣n-©)e"`) también se descuadró; trae `7-1`.

## Sospechas sin confirmar
- **Letra en composición que solo acorta el texto:** con `casa`, seleccionar `sa` y componer `a` (queda `caa`): durante la composición la letra se pinta y se cuenta (2/1/0/0). Coincide con la regla de `findPending` del plan §5.2 (D-029), pero roza CA-33. Solo composición simulada; no sé si el teclado del iPhone llega a ese caso.
- **Composición que pierde el foco sin `compositionend`:** la letra queda sin color y las fichas atrasadas (`pingu`, `CVCC_`, 1/3/0/0). Al seguir escribiendo se arregla. Es simulado; no sé si Safari puede quitar el foco sin avisar el fin.
- **Cambio de ancho con texto ya escrito:** al pasar a 320 px, el campo conserva el alto de antes (110 px con 141 de texto) y al volver a 390 se ve bien. La capa mide y se desplaza igual que el campo. Es de otros tamaños (fuera de alcance, D-025).
- **BRK-U-1 en SF Pro (iPhone) y en la letra de la CI:** sin comprobar (ver pasos manuales).

## Lo que intenté y resistió
La alineación por píxeles la medí solo en modo claro.
- **Textos raros pegados, a 390 y 320** (alineados, texto de la capa igual al del campo y colores que suman lo mismo que las fichas): muchos espacios seguidos y al final, tabulaciones, espacio duro, U+2028, U+2029, U+0085, tabulación vertical y salto de página, espacios anchos, CR y CRLF, guiones entre letras, direcciones web, tiras de signos, 45 emojis, familias, banderas (también impares), tonos de piel, teclas (1️⃣ #️⃣ *️⃣), bandera de etiquetas, selector de texto, selector sobre letras, invisibles (U+200B, U+00AD, U+FEFF, U+2060, U+202E, U+200E), Prepend, espacio con tilde, letras en dos piezas y marcado `<img onerror>` (sin diálogos). En los casos de solo saltos de línea o selectores sueltos no había letras visibles, así que la medida de píxeles no aplica.
- **60 textos al azar a 390:** en los 60, los colores sumaron lo mismo que las fichas; 58 pasaron la alineación y 2 no (de ahí salieron los hallazgos).
- **Frases comunes a 390:** fechas `30/11/2026`, correos, direcciones, `$1.500.000`, puntos suspensivos, rayas, sílabas `pa-pe-pi`, `m-a-r-i-p-o-s-a` y emojis seguidos — alineadas. Las 18 frases de la primera tanda a 320 tampoco dieron fallos (la tanda no traía todas las frases de BRK-U-1).
- **Edición:** cortar y pegar con el teclado, 6 deshacer y 6 rehacer, seleccionar todo, borrar y deshacer por orden de edición, suprimir hacia adelante y borrar por palabra — resistió.
- **Composición simulada:** pegar o borrar durante la composición, vaciarla, recargar a la mitad, cambiar de modo a la mitad, letra extranjera (`ça` → `a`), emoji con tono de piel y bandera armados por partes, y componer en medio con 100 caracteres (la letra 101 no entra) — resistió.
- **Soltar texto** (evento simulado, no cambió el campo), **doble toque** (selecciona la palabra) y toque sobre la capa (llega al campo) — resistió.
- **8 líneas:** girar a 844 × 390 y volver, subir con el cursor, 6 "intro" arriba, escribir al final y reemplazar todo — el desplazamiento de la capa fue igual al del campo.
- **Volver atrás, adelante y atrás, y recargar** — campo vacío, 0/0/0/0.
- **No probado:** teclado real, lupa, agarraderas, inercia del desplazamiento y dictado.

## Lecciones propuestas
- Una capa que copia un campo se prueba con **textos generados al azar y con frases reales variadas**, no solo con una lista fija: las frases aprobadas y la lista del iPhone pasaban todas. → VEGU
- La prueba de alineación necesita una frase con **guion y número en el punto de corte**; mejor una cadena larga que cambie de línea con cualquier letra (complementa L-044).
- Comparar solo el alto del texto no detecta líneas cortadas en otro punto: hay que comparar posiciones o píxeles.

## Notas para el Manager
- **Archivos para limpiar (no incluir en un commit):** `tests/e2e/BRK-U-probe.spec.ts` y `BRK-U-probe2` a `probe6.spec.ts` fueron sondas. Las dejé vacías (`export {}`) porque no puedo borrar archivos. También `evidence/breaker-user/test-results/` (trazas de la última corrida).
- `BRK-U-vs003.spec.ts` entra en el proyecto `iphone`: mientras siga en la carpeta, `npm run test:e2e` saldrá en rojo.
- **Puerto 4173:** no dejé ningún servidor lanzado a mano; solo corrí `npx playwright test`, que cierra el servidor que inicia. Todas las corridas terminaron, incluida la que pasó a segundo plano (falló porque las 2 pruebas de pares agotaron su tiempo; ese barrido lo descarté porque su comparación marcaba hasta textos normales). **No pude comprobar el puerto** con otro comando.

STATUS: DONE
