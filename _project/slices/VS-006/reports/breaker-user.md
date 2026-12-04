# Reporte del breaker-user — VS-006
**Fecha:** 2026-12-04 · **Ronda de cierre:** 1 · **Commit atacado:** `b7d79af` · **Entorno:** WebKit de Playwright (medida iPhone 13) en Windows, construcción local. Nada se probó en el iPhone real ni contra Vercel.

## Resumen
4 hallazgos. El más grave (**BRK-U-1**): si se publica una versión nueva y la app se abre **dos veces seguidas** mientras la copia todavía baja, y la segunda descarga falla, el celular queda **sin ninguna copia**: sin internet la app ya no abre. **BRK-U-2:** en la primera apertura después de publicar, con una red floja, la app queda inservible aunque tiene la copia anterior completa. Los otros dos son de gravedad baja.

## Hallazgos
| ID | Qué se rompe | Cómo reproducirlo | Esperado vs. obtenido | Gravedad propuesta | Restricción o criterio afectado | Evidencia |
|---|---|---|---|---|---|---|
| BRK-U-1 | **El celular pierde la app guardada.** Después, sin internet, tocar el ícono ya no abre Contapp: sale el error del navegador. No hay ningún aviso: el adulto lo descubre en el salón sin wifi | Con la app ya guardada, se publica una versión nueva. Abrir; mientras la copia aún baja (red lenta), volver a abrir (recargar · otra pestaña · cerrar y abrir). La primera descarga termina bien y a la segunda le falla un archivo (error del servidor o conexión cortada). Cortar internet y abrir | Esperado: queda al menos una copia completa y abre sin internet. Obtenido: **0 copias**; `Response served by service worker is an error`. Las 4 variantes, 3 de 3 | **Alta.** Impacto alto: se pierde justo lo que promete la slice, en silencio, hasta la siguiente apertura con internet que salga bien. Probabilidad **baja**: pide versión nueva, dos aperturas que se crucen y que falle solo la segunda; en un wifi de colegio lento e inestable es verosímil (volver a abrir porque "no cargó") | CA-70, CA-75; plan §5.2 `saveCopy` ("las otras copias quedan como estaban") | `evidence/breaker-user/results.txt`; `runs/BRK-U-repro-BRK-U-1-…` |
| BRK-U-2 | **En la primera apertura después de publicar, con red floja, la app no sirve**, aunque el celular tiene la versión anterior completa. Según qué archivo se corte: (a) el código: la pantalla **se ve normal**, pero lo que se escribe **no se ve** y las fichas siguen en 0; (b) todos: página sin estilo, "casa" visible y 0/0/0/0; (c) el estilo: cuenta, pero sin colores ni dibujos y con todo desacomodado | App guardada → publicar versión nueva → abrir con una red donde llega la página pero sus archivos se cortan, no responden o tardan 10 s → a los 3,5 s escribir "casa" | Esperado: a los 3,5 s (A-003 + margen) una app completa (vieja o nueva) con 2/2/0/0 y sus dibujos. Obtenido: 6 variantes en rojo, 3 de 3 (0/0/0/0 y/o sin dibujos). Control: sin red después, la versión vieja abre entera | **Media.** Impacto alto en esa apertura (la clase no arranca); hay salida (abrir sin internet muestra la versión vieja entera, control probado), pero el adulto no tiene cómo saberlo. Probabilidad **baja**: solo en la apertura que trae versión nueva y con la red fallando entre la página y sus archivos | CA-74, CA-75. **Más grave que lo que supone `VS-006.md` §6** (fila "conexión cortada a mitad de la primera carga": dice que con la copia guardada "solo puede pasar en la primera apertura"; pasa también en cada versión nueva) | `shots/new-version-js-cut.png`, `shots/weak-cut.png`, `shots/new-version-css-cut.png`; `results.txt` |
| BRK-U-3 | Con internet, **abrir la dirección de un archivo de la app** (p. ej. `…/manifest.webmanifest`) hace que después, sin internet, la app muestre **texto de código o símbolos raros** en lugar de Contapp | App guardada → con internet ir a `/manifest.webmanifest`, `/apple-touch-icon.png`, `/sw.js` o el archivo de código de `/assets/` → cortar internet → abrir la dirección de la app | Esperado: abre Contapp. Obtenido: se muestra el contenido de ese archivo (la copia buena se reemplazó). 4 variantes, 3 de 3. Control: una apertura normal con internet la repara (probado después del manifiesto) | **Baja.** Impacto alto mientras dura, pero probabilidad **muy baja**: desde el ícono no hay barra de direcciones; habría que escribir la dirección del archivo en Safari, y usar sin internet desde Safari está fuera de alcance. Se reporta porque la copia guardada deja de ser la app | CA-70, CA-75, C-017 | `results.txt` |
| BRK-U-4 | Con **internet lento pero que funciona** (la página tarda 3 s), la app abrió la versión vieja en **las 3 aperturas seguidas** que probé: la nueva no llegó, sin ningún aviso | App guardada → publicar versión nueva → cada respuesta (o solo la página) tarda 3 s → abrir 3 veces | Esperado: la nueva en esa apertura (CA-75) o, al menos, en una siguiente. Obtenido: `1, 1, 1`. 2 variantes, 3 de 3. Control: con 1,5 s la nueva sale a la primera | **Baja; necesita decisión del usuario.** CA-74 (3 s) y CA-75 ("con internet, en esa misma apertura") chocan en una red lenta; el plan §2.4 guarda la copia solo si la red gana. Impacto: se da la clase con la versión vieja (afecta aceptar slices futuras, `VS-006.md` §5). Probabilidad: baja a media, según la señal | CA-75 frente a CA-74 / A-003 | `results.txt` |

## Reproducciones
Un solo archivo, `tests/e2e/BRK-U-repro.spec.ts`. Copiado a `tests/e2e/` de la rama corre tal cual: solo usa ayudas ya versionadas (`app-server.ts`, `field-helpers.ts`). Delante del servidor del tester pone un intermediario que demora, corta, calla o falla archivos sueltos.

Comando: `npx playwright test tests/e2e/BRK-U-repro.spec.ts --project=iphone --workers=1 --timeout=60000 --global-timeout=600000` (25 pruebas: 16 en rojo, 9 controles en verde; con `--grep=BRK-U-1`, etc., una por hallazgo).

En BRK-U-1 el archivo que falla es `/apple-touch-icon.png`, elegido porque solo lo pide la copia (la pantalla abierta no se daña). En la variante "cortada", WebKit vuelve a pedir el archivo hasta 4 veces: la segunda descarga tarda ≈ 15 s en rendirse y ahí borra la copia que la primera ya había completado.

### BRK-U-1, BRK-U-2, BRK-U-3 y BRK-U-4
```ts
import { createServer } from "node:http";
import type { AddressInfo, Socket } from "node:net";
import { test, expect, type Page, type TestInfo } from "@playwright/test";
import { startAppServer, type AppServer } from "./app-server";
import { readCopies, readCounts, waitForOfflineCopy } from "./field-helpers";

// Reproductions of the breaker-user, VS-006. In front of the server of the tester there is a
// small proxy that can slow down, cut, silence or fail single files.

type Action = { delay?: number; end?: "silent" | "cut" | 500 };

async function startProxy(base: AppServer) {
  let rule: (path: string) => Action = () => ({});
  let down = false;
  const sockets = new Set<Socket>();
  const server = createServer(async (req, res) => {
    if (down) return void req.socket.destroy();
    const path = req.url ?? "/";
    const { delay = 0, end } = rule(path);
    if (end === "silent") return;
    if (delay) await new Promise((done) => setTimeout(done, delay));
    if (end === "cut") return void req.socket.destroy();
    if (end === 500) {
      res.writeHead(500);
      return void res.end("error");
    }
    const answer = await fetch(new URL(path, base.url)).catch(() => null);
    if (!answer) return void res.destroy();
    const body = Buffer.from(await answer.arrayBuffer());
    res.writeHead(answer.status, {
      "Content-Type": answer.headers.get("content-type") ?? "",
      "Cache-Control": "no-cache",
    });
    res.end(body);
  });
  server.on("connection", (socket) => {
    sockets.add(socket);
    socket.on("close", () => sockets.delete(socket));
  });
  await new Promise<void>((listening) => server.listen(0, "localhost", listening));
  return {
    url: `http://localhost:${(server.address() as AddressInfo).port}/`,
    set(next: (path: string) => Action) {
      rule = next;
    },
    network(up: boolean) {
      down = !up;
      if (down) sockets.forEach((socket) => socket.destroy());
    },
    async close() {
      const closed = new Promise<void>((done) => server.close(() => done()));
      sockets.forEach((socket) => socket.destroy());
      await closed;
    },
  };
}

let base: AppServer;
let proxy: Awaited<ReturnType<typeof startProxy>>;

test.beforeEach(async () => {
  base = await startAppServer();
  proxy = await startProxy(base);
});
test.afterEach(async () => {
  await proxy.close();
  await base.close();
});

async function openWithCopy(page: Page) {
  await page.goto(proxy.url);
  await expect(page.getByTestId("text-field")).toBeVisible();
  await waitForOfflineCopy(page);
  await page.waitForLoadState("networkidle");
}

const versionOf = (page: Page) =>
  page.evaluate(() => document.querySelector('meta[name="test-version"]')?.getAttribute("content"));

// What a teacher gets from the screen that is open: does "casa" count, and are the images there?
async function useIt(page: Page, testInfo: TestInfo) {
  if ((await page.getByTestId("count-vowel").count()) === 0) {
    await page.screenshot({ path: testInfo.outputPath("screen.png"), timeout: 2000 }).catch(() => undefined);
    const text = await page.evaluate(() => document.body?.innerText.slice(0, 60) ?? "");
    return { counts: `no app on screen, it shows: ${JSON.stringify(text)}`, images: false };
  }
  const field = page.getByTestId("text-field");
  await field.pressSequentially("casa", { timeout: 2000 }).catch(() => undefined);
  await page.screenshot({ path: testInfo.outputPath("screen.png"), timeout: 2000 }).catch(() => undefined);
  const counts = await readCounts(page);
  const images = await page.evaluate(() => {
    const number = document.querySelector('[data-testid="count-vowel"]');
    return !!number && getComputedStyle(number, "::before").content !== "none";
  });
  return { counts, images };
}

// With no network at all: opens the address in a new page and uses it.
async function useWithoutInternet(page: Page, testInfo: TestInfo) {
  proxy.network(false);
  const other = await page.context().newPage();
  const opened = await other.goto(proxy.url, { timeout: 8000 }).then(
    () => "opened",
    (error: Error) => `did not open: ${error.message.split("\n")[0]}`,
  );
  if (opened !== "opened") return { opened, counts: "", images: false };
  return { opened, ...(await useIt(other, testInfo)) };
}

const WORKS = { counts: "2/2/0/0", images: true };

// BRK-U-1: a second opening while the new version is still being copied, and it fails.
for (const [second, failure] of [
  ["reload", 500],
  ["new page", 500],
  ["reload", "cut"],
  ["close and open again", 500],
] as const) {
  test(`BRK-U-1 — two openings of a new version overlap and the second download fails (${second}, ${failure}): the phone is left with no copy`, async ({
    page,
  }, testInfo) => {
    const target = await twoOpenings(page, second, failure);
    expect.soft((await readCopies(target)).names.length, "copies of the app left").toBeGreaterThan(0);
    expect(await useWithoutInternet(target, testInfo), "opening without internet").toEqual({
      opened: "opened",
      ...WORKS,
    });
  });
}

// Two openings of a new version that overlap; the second download of one file fails.
async function twoOpenings(page: Page, second: "reload" | "new page" | "close and open again", failure: 500 | "cut") {
  await openWithCopy(page);
  base.publishVersion(2);
  // First opening: a file that only the copy asks for takes 2 s.
  proxy.set((path) => (path === "/apple-touch-icon.png" ? { delay: 2000 } : {}));
  await page.reload();
  await page.waitForTimeout(500);
  // Second opening: its request of that file fails, after the first one has finished.
  proxy.set((path) => (path === "/apple-touch-icon.png" ? { delay: 3500, end: failure } : {}));
  const target = second === "reload" ? page : await page.context().newPage();
  if (second === "close and open again") await page.close();
  if (second === "reload") await target.reload();
  else await target.goto(proxy.url);
  // A cut request is asked again by the browser, up to 4 times of 3.5 s each.
  await target.waitForTimeout(failure === "cut" ? 18_000 : 7000);
  return target;
}

// Control of BRK-U-1: one opening with internet brings the copy back.
test("BRK-U-1 control — after losing the copy, one opening with internet brings it back", async ({
  page,
}, testInfo) => {
  const target = await twoOpenings(page, "reload", 500);
  expect((await readCopies(target)).names).toEqual([]);
  proxy.set(() => ({}));
  await openWithCopy(target);
  expect(await useWithoutInternet(target, testInfo)).toEqual({ opened: "opened", ...WORKS });
});

// Control of BRK-U-1: the same two openings with no failure keep a copy.
test("BRK-U-1 control — two overlapping openings with no failure: a copy is left and opens without internet", async ({
  page,
}, testInfo) => {
  await openWithCopy(page);
  base.publishVersion(2);
  proxy.set((path) => (path === "/apple-touch-icon.png" ? { delay: 2000 } : {}));
  await page.reload();
  await page.waitForTimeout(500);
  await page.reload();
  await page.waitForTimeout(7000);
  expect(await useWithoutInternet(page, testInfo)).toEqual({ opened: "opened", ...WORKS });
});

// BRK-U-2: the new page arrives but its files do not, with a whole old copy on the phone.
const ASSETS = (path: string) => path.startsWith("/assets/");
const NOT_THE_PAGE = (path: string) => path !== "/" && path !== "/sw.js";
for (const [name, which, action] of [
  ["all files silent", NOT_THE_PAGE, { end: "silent" }],
  ["all files cut", NOT_THE_PAGE, { end: "cut" }],
  ["only the code cut", (p: string) => ASSETS(p) && p.endsWith(".js"), { end: "cut" }],
  ["only the code silent", (p: string) => ASSETS(p) && p.endsWith(".js"), { end: "silent" }],
  ["only the style cut", (p: string) => ASSETS(p) && p.endsWith(".css"), { end: "cut" }],
  ["files take 10 s", ASSETS, { delay: 10_000 }],
] as Array<[string, (p: string) => boolean, Action]>) {
  test(`BRK-U-2 — new version, the page arrives and its files do not (${name}): 3.5 s after opening the app is not usable`, async ({
    page,
  }, testInfo) => {
    await openWithCopy(page);
    base.publishVersion(2);
    proxy.set((path) => (which(path) ? action : {}));
    await page.reload({ waitUntil: "commit" });
    await page.waitForTimeout(3500);
    expect(await useIt(page, testInfo), "3.5 s after asking to open").toEqual(WORKS);
  });
}

// Control of BRK-U-2: the old copy stays whole, and without internet it opens.
for (const end of ["silent", "cut"] as const) {
  test(`BRK-U-2 control — after that opening (files ${end}), without internet the old version opens whole`, async ({
    page,
  }, testInfo) => {
    await openWithCopy(page);
    base.publishVersion(2);
    proxy.set((path) => (NOT_THE_PAGE(path) ? { end } : {}));
    await page.reload({ waitUntil: "commit" });
    await page.waitForTimeout(3500);
    proxy.network(false);
    const other = await page.context().newPage();
    await other.goto(proxy.url);
    expect(await versionOf(other)).toBe("1");
    expect(await useIt(other, testInfo)).toEqual(WORKS);
  });
}

// Control of BRK-U-2: same version, only the page answers: the copy gives the files.
test("BRK-U-2 control — same version, only the page answers: the app works", async ({ page }, testInfo) => {
  await openWithCopy(page);
  proxy.set((path) => (NOT_THE_PAGE(path) ? { end: "silent" } : {}));
  await page.reload({ waitUntil: "commit" });
  await page.waitForTimeout(3500);
  expect(await useIt(page, testInfo)).toEqual(WORKS);
});

// BRK-U-3: opening the address of a file of the app replaces the copy with that file.
for (const file of ["manifest.webmanifest", "apple-touch-icon.png", "sw.js", "the code in /assets/"]) {
  test(`BRK-U-3 — with internet, opening ${file} and then the app without internet: it no longer opens as the app`, async ({
    page,
  }, testInfo) => {
    await openWithCopy(page);
    const path = file.startsWith("the code")
      ? await page.locator('script[type="module"]').getAttribute("src")
      : `/${file}`;
    await page.goto(new URL(path!, proxy.url).href).catch(() => undefined);
    await page.waitForTimeout(1500);
    expect(await useWithoutInternet(page, testInfo), "opening without internet").toEqual({
      opened: "opened",
      ...WORKS,
    });
  });
}

// Control of BRK-U-3: one more opening of the app with internet repairs the copy.
test("BRK-U-3 control — after that, one opening of the app with internet repairs it", async ({ page }, testInfo) => {
  await openWithCopy(page);
  await page.goto(new URL("/manifest.webmanifest", proxy.url).href);
  await page.waitForTimeout(1500);
  await openWithCopy(page);
  expect(await useWithoutInternet(page, testInfo)).toEqual({ opened: "opened", ...WORKS });
});

// BRK-U-4: internet that works but takes more than 2.5 s never brings the new version.
for (const [name, slow] of [
  ["every answer", () => true],
  ["only the page", (path: string) => path === "/"],
] as Array<[string, (p: string) => boolean]>) {
  test(`BRK-U-4 — slow internet (${name} takes 3 s): after three openings the new version has not arrived`, async ({
    page,
  }) => {
    test.setTimeout(60_000);
    await openWithCopy(page);
    base.publishVersion(2);
    proxy.set((path) => (slow(path) ? { delay: 3000 } : {}));
    const seen: Array<string | null | undefined> = [];
    for (let opening = 0; opening < 3; opening++) {
      await page.reload();
      seen.push(await versionOf(page));
      await page.waitForTimeout(5000);
    }
    expect(seen[2], `version on each of the three openings: ${seen.join(", ")}`).toBe("2");
  });
}

// Control of BRK-U-4: with answers of 1.5 s the first opening already shows the new version.
test("BRK-U-4 control — answers of 1.5 s: the first opening shows the new version", async ({ page }) => {
  await openWithCopy(page);
  base.publishVersion(2);
  proxy.set(() => ({ delay: 1500 }));
  await page.reload();
  expect(await versionOf(page)).toBe("2");
});

// What resisted: errors of the server with a copy on the phone.
for (const path of ["/", "everything"]) {
  test(`resisted — the server answers 500 to ${path}: the copy opens and works`, async ({ page }, testInfo) => {
    await openWithCopy(page);
    proxy.set((asked) => (path === "everything" || asked === path ? { end: 500 } : {}));
    await page.reload();
    expect(await useIt(page, testInfo)).toEqual(WORKS);
  });
}
```

## Sospechas sin confirmar
- **Cómo se ve BRK-U-2 cuando los archivos no responden** (no se cortan): la captura de WebKit se agotó; probablemente la pantalla queda en blanco, pero no lo vi. Lo comprobado es que a los 3,5 s no cuenta.
- **En el iPhone real**: si cerrar desde el selector de apps deja viva la primera descarga (condición de BRK-U-1), cuántas veces reintenta Safari una petición cortada, y si lo guardado desde Safari (BRK-U-3) toca la copia del ícono.
- **BRK-U-1 con otro archivo** distinto del ícono, y la variante "otra pestaña con conexión cortada": no las corrí.
- Contra Vercel (HTTP/2, sus cabeceras) y en WebKit de Linux no se corrió nada.

## Lo que intenté y resistió
Sondas de 1 corrida, salvo las dos marcadas.
- Otras direcciones (`?utm=1`, `#abc`, `/index.html`, `/algo`, `/algo/mas/hondo/`, emoji y `<script>` en la dirección), con internet, sin internet y con red que no responde (≈ 2,65 s): abre y cuenta; la copia no cambia.
- El servidor responde 404, 503 o 302 a otro sitio: abre la copia, que queda igual. 500 a la página o a todo: abre y cuenta (prueba `resisted`, 3 de 3).
- Atrás y adelante, y 8 recargas seguidas, sin internet (≈ 0,1 s) y con red que no responde (≈ 2,65 s): siempre abre vacía y cuenta.
- 15 rondas de recargas apuradas con la red cortándose y la versión alternando entre 1 y 2 (sin fallar archivos sueltos): siempre una sola copia, entera, de una sola versión.
- Dos pestañas: la vieja con "casa" no cambia cuando la otra trae la versión nueva; cambia a oscuro con sus dibujos; sin internet recarga en la nueva.
- Primera apertura en la que falla un archivo (500 al ícono): no queda copia a medias; la siguiente con internet la guarda y abre sin internet.
- 320 × 548 sin internet, claro y oscuro: dibujos, 120 familias de emoji (0/0/0/100), `<script>` + salto + "ÁRBOL 12" (6/17/2/9), `Borrar` 5 veces y sin desplazamiento lateral: idéntico a con internet.
- La misma versión con solo la página respondiendo: la copia pone los archivos (control, 3 de 3).

## Lecciones propuestas
- Probar la copia guardada con **dos aperturas que se cruzan** y una que falla: probar cada apertura sola no muestra que una borre lo que la otra completó.
- Para redes a medias, un intermediario delante de `app-server.ts` que demore o falle **un archivo** cada vez; "toda la red cortada" no encuentra estos fallos.
- WebKit reintenta una petición cortada en una conexión reutilizada (vi 4 intentos): la prueba espera a que se rinda antes de afirmar qué quedó guardado.

## Notas para el Manager
- Archivos míos en `tests/e2e/`: `BRK-U-repro.spec.ts` (las reproducciones), `BRK-U-reporter.ts` y `BRK-U-probes*.spec.ts` (sondas, dejadas vacías porque mi guarda no borra). Ninguno va a la rama tal cual sin decidirlo.
- Todas las corridas fueron en primer plano con `--global-timeout` y terminaron solas; mi guarda no deja listar procesos, así que no verifiqué el puerto 4173.
- `evidence/breaker-user/runs/` guarda solo la última corrida (con trazas `.zip`, que pesan): decidir si entra al repositorio.

## Autorrevisión
**Rondas:** 2 · **Ronda 1:** 3 ❌ → (punto 5) dos frases iban más allá de lo corrido: "se arregla con buena red" en BRK-U-2 (se quitó) y "no llega nunca" en BRK-U-4 (quedó en las 3 aperturas probadas); las tres formas de BRK-U-2 se vieron solo con el archivo cortado y ahora se dice así; (punto 1) faltaba la matriz y la sonda de 320 px se había caído por una aserción mía (pedía imágenes de 44 px; a 320 miden 32): se repitió comparando con y sin internet; (evidencia) faltaba `results.txt` · **Ronda 2:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Cada categoría probada | ✅ | Matriz de abajo |
| 2 | Lo que ya existía | ✅ | Sin internet frente a con internet a 320, claro y oscuro: conteos, tope de 100 (emojis), dibujos, `Borrar`, sin desplazamiento: idénticos. Atrás y adelante y recargas: abre vacía. Cambio de modo con la app abierta |
| 3 | No repetí al tester | ✅ | El tester corta toda la red o la calla, publica con todos los archivos bien y abre una vez. Lo mío: aperturas que se cruzan, un archivo que falla o tarda, red de 3 s, direcciones de archivos, errores del servidor |
| 4 | Cada reproducción falla por lo que dice | ✅ | BRK-U-1: `copies of the app left: 0` y `Response served by service worker is an error`. BRK-U-2: `counts 0/0/0/0` y/o `images false` a los 3,5 s. BRK-U-3: en pantalla está el contenido del archivo. BRK-U-4: `1, 1, 1` |
| 5 | Cada variante mencionada se corrió | ✅ | BRK-U-1: recargar/500, otra pestaña/500, recargar/cortada, cerrar y abrir/500. BRK-U-2: 6. BRK-U-3: 4 (reparación: solo tras el manifiesto). BRK-U-4: 2. Lo no corrido está en "Sospechas" |
| 6 | 3 corridas por reproducción | ✅ | 16 de 16 fallaron 3 de 3 con su código final, y una 4.ª vez en la corrida completa; ningún intermitente (`results.txt`) |
| 7 | Código completo y corre solo | ✅ | El bloque es el archivo entero; solo importa `app-server.ts` y `field-helpers.ts`, ya versionados |
| 8 | Nada ya conocido | ✅ | Leídos `VS-006.md` §4 y §6 y `tech-debt.md` (nada sobre uso sin internet). BRK-U-1 no es la fila 66 (corte entre guardar y borrar, que deja **dos** copias; aquí quedan **cero**) ni la 55 (publicar justo mientras abre; aquí ya estaba publicada). BRK-U-2 se reporta como más grave que la fila 53. BRK-U-3 no es la 64 ni la 65 |
| 9 | Gravedad con impacto y probabilidad | ✅ | Las dos en cada fila |
| 10 | Sirve como rojo del coder | ✅ | BRK-U-1: sí (depende de demoras fijas; la variante cortada tarda ≈ 18 s). BRK-U-2: sí, acepta la versión vieja o la nueva. BRK-U-3: sí. BRK-U-4: sí **solo si** el usuario decide que la versión nueva debe llegar con red lenta |
| 11 | Dicho como lo ve el usuario | ✅ | Columna "Qué se rompe" |
| 12 | Solo el contrato | ✅ | `text-field`, `count-vowel`, `/sw.js`, `/manifest.webmanifest`, `/apple-touch-icon.png`, `/assets/`, marcas de §5.3, copias `contapp-`. No leí `src/` ni `dist/`. Aviso: al mostrar el fallo de BRK-U-3, la salida de las pruebas imprimió los primeros caracteres de `sw.js` y del archivo de código publicados; no los usé para armar ataques |

**Matriz de cobertura** (categoría → resultado)
| Categoría | Resultado |
|---|---|
| Abrir sin internet, cortar, volver la red | Resistió; tras fallos, una apertura con internet repara (controles de BRK-U-1 y U-3) |
| Red que no responde | Resistió con la misma versión; con versión nueva → BRK-U-2 |
| Red lenta o a medias | BRK-U-2, BRK-U-4 |
| Errores del servidor (404, 500, 503, 302) | Resistió |
| Versión nueva | BRK-U-1, BRK-U-2, BRK-U-4; alternar versiones con la red intermitente resistió |
| Toques apurados: doble apertura, recargas, `Borrar` repetido | BRK-U-1; lo demás resistió |
| Atrás y adelante | Resistió |
| Otras direcciones de la app | Páginas inventadas y parámetros: resistió; archivos: BRK-U-3 |
| Dos pestañas | Resistió sin fallos de archivos; con un fallo → BRK-U-1 |
| Primera apertura con un archivo que falla | Resistió |
| Entradas (emojis, tope 100, `<script>`, tildes, salto de línea) sin internet | Resistió |
| Pantalla 320 px y modo oscuro sin internet | Resistió |
| Teclado que tapa | No repetido: TC-117 del tester y fotos del iPhone (TC-121) |
| Nada guardado ni enviado (C-010) | No repetido: TC-125 y TC-126 del tester |
| Fechas y hora; sesión y otro usuario; catálogo | No aplica: la app no usa fechas, cuentas ni datos |

STATUS: DONE
