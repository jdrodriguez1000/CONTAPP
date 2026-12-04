# Reporte del breaker-code — VS-006
**Fecha:** 2026-12-04 · **Commit revisado:** `b7d79af` (feature/VS-006-instalar-sin-internet) · **Base:** `main` · **Revisión de cierre, ronda 1 (nivel Alto)**

## Resumen
**4 hallazgos, todos con reproducción que falla 3 de 3 y gravedad propuesta Baja.** El más importante para el uso en clase es **BRK-C-3**: ya hay una copia guardada, la página de una versión nueva llega por internet y la conexión se cae justo después. En ese caso esa apertura queda sin estilos ni código: no se ven las 4 imágenes y no cuenta. Eso choca con lo que sí entra en la slice (P-8: "con la copia guardada, sin conexión, las 4 imágenes siempre se ven"). Además confirmé las pistas 2, 4a y 4b del coder (BRK-C-1, BRK-C-2 y BRK-C-4). La pista 3 (`isAppPage`) y el borde R-5 resistieron en lo publicado (HTTPS); el detalle está en "Lo que revisé y resistió".

## Hallazgos
| ID | Qué se rompe | Causa (archivo:línea) | Esperado vs. obtenido | Gravedad propuesta (Alta/Media/Baja) | Restricción o criterio afectado |
|---|---|---|---|---|---|
| BRK-C-1 | Alguien abre con internet otra dirección de la app (por ejemplo `/manifest.webmanifest`). El ayudante guarda ese archivo como si fuera la página y borra la copia buena. Después, sin internet, la app no aparece: se ve una línea de texto `{"name":"Contapp",…}` | `src/serviceWorker.ts:37-40` (`isAppPage` mira `ok`, `basic` y el origen, pero no que la ruta sea `/`) y `:48-50` (guarda cualquier navegación de la red) | Esperado: sin internet abre la app (el HTML de la v1). Obtenido: `"{"name":"Contapp","start_url":"/","display":"standalone"}"` | **Baja.** *Impacto:* alto (sin internet la app no abre hasta la siguiente apertura de `/` con internet). *Probabilidad:* casi nula desde el ícono, porque solo abre `start_url` `/` y no tiene barra de dirección. Solo pasa si alguien escribe esa dirección en Safari, y la copia de una pestaña de Safari puede ser distinta de la del ícono (riesgo R-10; Safari sin el ícono es un borde que espera) | CA-70 |
| BRK-C-2 | Con un wifi que responde bien pero siempre tarda más de 2,5 s, la versión nueva **nunca** llega al celular: cada apertura muestra la copia vieja y la respuesta de la red, que llega después, se descarta | `src/offlineCopy.ts:39-42` (pasado `waitMs`, la respuesta tardía de la red se pierde) y `src/serviceWorker.ts:48` (solo guarda si `fromNetwork`) | Esperado: después de 3 aperturas con la v2 publicada y una red que responde a los 3 s, la copia es la v2. Obtenido: la copia sigue siendo la v1 | **Baja** (**Media** si el colegio tiene siempre un wifi lento). *Impacto:* el adulto se queda con la versión vieja sin ningún aviso, también al aceptar slices futuras (riesgo de `VS-006.md` §5). *Probabilidad:* baja. Hace falta un primer byte de más de 2,5 s **en todas** las aperturas; con una sola apertura rápida se arregla solo. **Lo que hace el código cumple la regla 2 de §5.2:** el hueco está en el contrato y lo decide el Manager o el usuario | CA-75 ("con internet… ve la versión nueva"), riesgo "Versión nueva que no llega" |
| BRK-C-3 | Con una copia guardada, la página de una versión nueva llega por internet y la conexión se cae justo después. Esa apertura queda sin estilos ni código: no se ven las 4 imágenes, no cuenta, y el ayudante no recurre a la copia completa que sí tiene | `src/serviceWorker.ts:45-55` (con la red elige la página nueva aunque sus archivos no estén guardados) y `:59-61` (`appFile`: si el archivo no está en la copia, va a la red y no tiene otra salida) | Esperado: la hoja de estilo de la página abierta llega (`Response`). Obtenido: `TypeError: Load failed` | **Baja.** *Impacto:* alto en esa apertura (pantalla sin imágenes ni conteo); al volver a abrir sin internet sale la copia vieja entera, porque la v2 no se guardó. *Probabilidad:* baja. Hace falta una versión nueva que el celular todavía no tenga y que la conexión se caiga en la fracción de segundo entre la página y sus archivos. Pasa una vez por publicación y por celular, justo en un salón con wifi inestable. **Es más grave de lo que supone §6:** el borde "La conexión se corta a mitad de la primera carga" dice "con la copia guardada solo puede pasar en la primera apertura", pero también pasa en cada primera apertura de una versión nueva, y rompe lo que P-8 sí metió en la slice | P-8 (`VS-006.md` §4: "con la copia guardada, sin conexión, las 4 imágenes siempre se ven", TC-122), CA-70 |
| BRK-C-4 | Si se guardan al mismo tiempo las copias de dos versiones distintas, cada una borra a la otra y el celular se queda **sin ninguna copia**. Sin internet, la app no abre | `src/offlineCopy.ts:60-63` (al terminar borra **toda** otra `contapp-…`, también la que se está guardando en ese momento) | Esperado: queda 1 copia completa. Obtenido: 0 copias (`expected [] to have a length of 1`) | **Baja.** *Impacto:* alto (sin internet no abre hasta la siguiente apertura con internet). *Probabilidad:* casi nula desde el ícono (una sola ventana). Hacen falta dos aperturas que se cruzan, de versiones distintas (dos pestañas justo al publicar), y que la segunda termine después de que la primera ya borró. Sin las demoras distintas, la prueba pasa. **Es más grave de lo que supone §6** ("se publica una versión nueva justo mientras abre": "podría abrir la vieja o la nueva"): aquí no queda ninguna | CA-70, CA-75 |

## Reproducciones
Las cuatro están en un solo archivo, `tests/unit/BRK-C.test.ts`, y se corren con `npx vitest run tests/unit/BRK-C.test.ts`. Cargan el ayudante real (`src/serviceWorker.ts`) con `self`, `caches` y `fetch` falsos. El almacén falso imita el real en dos cosas: `addAll` guarda todo o nada, y una caché borrada se puede seguir escribiendo pero ya nadie la encuentra (*supuesto sobre WebKit, ver Sospechas*). Se corrió **3 veces: 4 en rojo las 3 veces**.

### Código completo (`tests/unit/BRK-C.test.ts`)
```ts
// Reproductions of the breaker-code, VS-006 closing review, round 1. Each test FAILS on purpose:
// it states what should happen and shows what the code does. They load the real helper
// (src/serviceWorker.ts) with a fake `self`, `caches` and `fetch`.
import { afterEach, describe, expect, test, vi } from "vitest";
import { saveCopy } from "../../src/offlineCopy";

const ORIGIN = "https://contapp.example";

const pathOf = (request: unknown): string => {
  if (typeof request === "string") return new URL(request, ORIGIN).pathname;
  if (request instanceof URL) return request.pathname;
  return new URL((request as { url: string }).url).pathname;
};

// A network answer as the browser gives it: type "basic" and the address it came from.
function served(path: string, body: string, status = 200): Response {
  const response = new Response(body, { status });
  Object.defineProperty(response, "type", { value: "basic" });
  Object.defineProperty(response, "url", { value: ORIGIN + path });
  return response;
}

type Route = { body: string; delayMs?: number; down?: boolean };

class FakeNetwork {
  routes = new Map<string, Route>();
  down = false;

  publish(files: Record<string, string>) {
    for (const [path, body] of Object.entries(files)) this.routes.set(path, { body });
  }

  fetch = (request: unknown): Promise<Response> => {
    const path = pathOf(request);
    const route = this.routes.get(path);
    if (this.down || route?.down) return Promise.reject(new TypeError("Load failed"));
    if (!route) return Promise.resolve(served(path, "not found", 404));
    const answer = () => served(path, route.body);
    if (!route.delayMs) return Promise.resolve(answer());
    return new Promise((resolve) => setTimeout(() => resolve(answer()), route.delayMs));
  };
}

// A cache as the real one: addAll is all or nothing; a Cache object whose name was deleted
// keeps working, but nobody can reach it again (it is not in the storage any more).
class FakeCache {
  entries = new Map<string, string>();
  constructor(private network: FakeNetwork) {}

  async match(request: unknown) {
    const body = this.entries.get(pathOf(request));
    return body === undefined ? undefined : new Response(body);
  }

  async addAll(requests: unknown[]) {
    const got: Array<[string, string]> = [];
    for (const request of requests) {
      const response = await this.network.fetch(request);
      if (!response.ok) throw new TypeError("a file did not answer ok");
      got.push([pathOf(request), await response.text()]);
    }
    for (const [path, body] of got) this.entries.set(path, body);
  }

  async put(request: unknown, response: Response) {
    this.entries.set(pathOf(request), await response.text());
  }
}

class FakeStorage {
  caches = new Map<string, FakeCache>();
  constructor(private network: FakeNetwork) {}

  async open(name: string) {
    const cache = this.caches.get(name) ?? new FakeCache(this.network);
    this.caches.set(name, cache);
    return cache;
  }

  async delete(name: string) {
    return this.caches.delete(name);
  }

  async keys() {
    return [...this.caches.keys()];
  }

  async match(request: unknown) {
    for (const cache of this.caches.values()) {
      const found = await cache.match(request);
      if (found) return found;
    }
    return undefined;
  }
}

type Listener = (event: Record<string, unknown>) => void;

async function startWorker(network: FakeNetwork, storage: FakeStorage) {
  const listeners: Record<string, Listener> = {};
  vi.stubGlobal("self", {
    location: new URL(`${ORIGIN}/sw.js`),
    skipWaiting: async () => undefined,
    addEventListener: (type: string, listener: Listener) => {
      listeners[type] = listener;
    },
  });
  vi.stubGlobal("caches", storage);
  vi.stubGlobal("fetch", network.fetch);
  vi.resetModules();
  await import("../../src/serviceWorker");

  const waits: Promise<unknown>[] = [];
  const install = async () => {
    listeners.install({ waitUntil: (p: Promise<unknown>) => waits.push(p) });
    await Promise.all(waits.splice(0));
  };
  // Asks for a path as the phone does: "navigate" is opening the app, the rest are its files.
  const ask = async (path: string, mode = "navigate") => {
    let answer: Promise<Response> | undefined;
    listeners.fetch({
      request: { method: "GET", url: ORIGIN + path, mode },
      respondWith: (p: Promise<Response>) => (answer = p),
      waitUntil: (p: Promise<unknown>) => waits.push(p),
    });
    if (!answer) throw new Error(`the helper did not answer ${path}`);
    return answer;
  };
  const settle = () => Promise.allSettled(waits.splice(0));
  return { install, ask, settle };
}

const pageNaming = (...files: string[]) =>
  `<!doctype html><html><head><title>Contapp</title>${files
    .map((file) => (file.endsWith(".css") ? `<link rel="stylesheet" href="${file}">` : `<script type="module" src="${file}"></script>`))
    .join("")}<link rel="manifest" href="/manifest.webmanifest"></head><body></body></html>`;

const V1 = pageNaming("/assets/index-v1.js", "/assets/index-v1.css");
const V2 = pageNaming("/assets/v2-index-v2.js", "/assets/v2-index-v2.css");
const MANIFEST = '{"name":"Contapp","start_url":"/","display":"standalone"}';

function versionOne(network: FakeNetwork) {
  network.publish({
    "/": V1,
    "/assets/index-v1.js": "// js v1",
    "/assets/index-v1.css": ":root{--v:1}",
    "/manifest.webmanifest": MANIFEST,
  });
}

function versionTwo(network: FakeNetwork) {
  network.routes.clear();
  network.publish({
    "/": V2,
    "/assets/v2-index-v2.js": "// js v2",
    "/assets/v2-index-v2.css": ":root{--v:2}",
    "/manifest.webmanifest": MANIFEST,
  });
}

afterEach(() => {
  vi.useRealTimers();
  vi.unstubAllGlobals();
});

describe("breaker-code VS-006", () => {
  test("BRK-C-1 — opening another path of the app (the manifest) with internet replaces the good copy, and without internet the app opens as JSON text", async () => {
    const network = new FakeNetwork();
    const storage = new FakeStorage(network);
    versionOne(network);
    const worker = await startWorker(network, storage);
    await worker.install();

    await worker.ask("/manifest.webmanifest"); // opened in the browser, with internet
    await worker.settle();

    network.down = true; // airplane mode
    const opened = await worker.ask("/");

    expect(await opened.text()).toBe(V1);
  });

  test("BRK-C-2 — with a network that always answers after 2.5 s, the new version never reaches the copy", async () => {
    vi.useFakeTimers({ toFake: ["setTimeout"] });
    const network = new FakeNetwork();
    const storage = new FakeStorage(network);
    versionOne(network);
    const worker = await startWorker(network, storage);
    await worker.install();

    versionTwo(network);
    network.routes.set("/", { body: V2, delayMs: 3000 }); // slow wifi: answers well, at 3 s

    for (let opening = 1; opening <= 3; opening += 1) {
      const answer = worker.ask("/");
      await vi.advanceTimersByTimeAsync(4000); // the network answered too, at 3000 ms
      await answer;
      await worker.settle();
    }

    const copy = await storage.match("/");
    expect(await copy?.text()).toBe(V2);
  });

  test("BRK-C-3 — with a copy saved, if the page of a new version arrives and then the connection drops, its style (the 4 images) does not load", async () => {
    const network = new FakeNetwork();
    const storage = new FakeStorage(network);
    versionOne(network);
    const worker = await startWorker(network, storage);
    await worker.install();

    versionTwo(network);
    const opened = await worker.ask("/"); // the page of version 2 came from the network
    expect(await opened.text()).toBe(V2);
    network.down = true; // the connection drops right after the page

    const style = await worker.ask("/assets/v2-index-v2.css", "no-cors").catch((error: Error) => error);
    await worker.settle();

    expect(style).toBeInstanceOf(Response);
  });

  test("BRK-C-4 — two copies of two versions saved at the same time leave the phone with no copy at all", async () => {
    const network = new FakeNetwork();
    const storage = new FakeStorage(network);
    vi.stubGlobal("fetch", network.fetch);
    // Both versions are being saved at once: version 1's files take 10 ms, version 2's 30 ms.
    network.routes.set("/assets/index-v1.js", { body: "// js v1", delayMs: 10 });
    network.routes.set("/assets/index-v1.css", { body: ":root{--v:1}", delayMs: 10 });
    network.routes.set("/manifest.webmanifest", { body: MANIFEST });
    network.routes.set("/assets/v2-index-v2.js", { body: "// js v2", delayMs: 30 });
    network.routes.set("/assets/v2-index-v2.css", { body: ":root{--v:2}", delayMs: 30 });

    await Promise.allSettled([saveCopy(V1, storage as unknown as CacheStorage), saveCopy(V2, storage as unknown as CacheStorage)]);

    expect(await storage.keys()).toHaveLength(1);
    expect(await storage.match("/")).toBeDefined();
  });
});
```

### BRK-C-1 — salida
```
FAIL  BRK-C-1 — opening another path of the app (the manifest) with internet replaces the good copy, and without internet the app opens as JSON text
AssertionError: expected '{"name":"Contapp","start_url":"/","di…' to be '<!doctype html><html><head><title>Con…'
Expected: "<!doctype html>…<script type="module" src="/assets/index-v1.js"></script>…"
Received: "{"name":"Contapp","start_url":"/","display":"standalone"}"
 ❯ tests/unit/BRK-C.test.ts:180:33
```
Por qué: la navegación a `/manifest.webmanifest` es `ok`, `basic` y del mismo origen, así que `saveCopy(texto del manifiesto)` crea `contapp-<huella del JSON>`. El JSON no nombra archivos, por eso `addAll([])` no falla. Después pone el JSON en `/` y borra la copia buena.

### BRK-C-2 — salida
```
FAIL  BRK-C-2 — with a network that always answers after 2.5 s, the new version never reaches the copy
AssertionError: expected '<!doctype html>…index-v1.js…' to be '<!doctype html>…v2-index-v2.js…'
 ❯ tests/unit/BRK-C.test.ts:202:32
```
Por qué: en las 3 aperturas `pickOpening` elige la copia a los 2500 ms (`fromNetwork: false`). La red responde `ok` a los 3000 ms y nadie usa esa respuesta.

### BRK-C-3 — salida
```
FAIL  BRK-C-3 — with a copy saved, if the page of a new version arrives and then the connection drops, its style (the 4 images) does not load
AssertionError: expected TypeError: Load failed to be an instance of Response
 ❯ tests/unit/BRK-C.test.ts:220:19
```
Por qué: la página que se abre es la v2 (la aserción intermedia `opened.text() === V2` pasa). Su CSS no está en la copia (la copia es la v1), así que `appFile` va a la red y la red ya no está. Las imágenes de los grupos son `url("data:…")` dentro de esa hoja (`src/styles.css:270-282`): sin la hoja no hay imágenes. Con el JS pasa lo mismo, y sin él no hay conteo.

### BRK-C-4 — salida
```
FAIL  BRK-C-4 — two copies of two versions saved at the same time leave the phone with no copy at all
AssertionError: expected [] to have a length of 1 but got +0
 ❯ tests/unit/BRK-C.test.ts:236:34
```
Por qué: la v1 termina primero (10 ms) y borra `contapp-<v2>`, que sigue bajando archivos. La v2 termina (30 ms), escribe su `/` en una caché que ya no está en el almacén y borra `contapp-<v1>`, la única que quedaba. **Sin demoras distintas la prueba pasa** (primera corrida): solo se rompe si la segunda copia termina después de que la primera borró.

## Sospechas sin confirmar
- **BRK-C-3 con una red que se queda callada** (en vez de caerse) justo después de la página: `appFile` (`src/serviceWorker.ts:59-61`) no tiene tiempo límite. Lo esperable es una pantalla en blanco o sin estilo **sin límite de tiempo**, no solo una falla. No lo corrí.
- **Dos aperturas de la misma versión a la vez, y una falla al bajar archivos:** las dos comparten el nombre de la copia. Si una termina y borra la vieja, y después a la otra le falla `addAll`, su `catch` (`src/offlineCopy.ts:56-58`) borra la copia completa que hizo la primera: quedarían 0 copias. No lo corrí.
- **BRK-C-4 en WebKit real:** el almacén falso supone que un `Cache` cuyo nombre se borró se puede seguir escribiendo pero nadie lo encuentra (así lo describe la especificación de Cache Storage). No lo comprobé en el navegador.
- **HTML que cambia en cada petición** (por ejemplo, algo que inyecte la publicación en la preview): cada apertura crearía una copia nueva y bajaría todos los archivos otra vez. No vi que pase (TC-122 publicada pasa) y no lo probé.

## Lo que revisé y resistió
- **Pista 3 (`isAppPage`, `src/serviceWorker.ts:37-40`):** en la app solo importa la parte `ok`. Sirve cuando el ayudante está activo, no hay copia y la red responde 500: así no guarda la página de error. Las partes `basic` y "mismo origen" no se pueden alcanzar en HTTPS, porque una redirección de navegación llega como `opaqueredirect` (`ok` = false) y el `fetch` es del mismo origen. Que ninguna prueba muerda esa condición es tema del reviewer (calidad de pruebas), no un fallo de la app.
- **Borde R-5 (primera copia, `src/serviceWorker.ts:23-28`, solo `ok`):** en la dirección publicada (HTTPS), un portal de wifi no puede responder por el origen (TLS), y una redirección a otro sitio hace fallar el `fetch("/")`, que va en modo `cors`. El ayudante no se instala y lo intenta en la siguiente apertura. Solo se rompería sobre HTTP (el servidor de pruebas local). Resiste en lo publicado; sigue como borde que espera. No escribí reproducción porque un fake no puede representar TLS.
- **`pickOpening` (`src/offlineCopy.ts:25-44`):** no deja rechazos sueltos (`network.catch` antes de la carrera). Sin copia y con la red caída rechaza, y `openApp` lo convierte en `Response.error()` (`:54`). Un 500 rápido con copia abre la copia. El borde de 2499/2500 ms ya lo prueba el tester (TC-127).
- **`saveCopy` en un solo flujo:** si `addAll` falla, solo borra la copia nueva, que todavía no tenía `/`. La vieja queda (`:52-59`). Las cachés que no empiezan por `contapp-` no se tocan (`:61`).
- **`appFilesIn`:** Vite publica con comillas dobles y rutas absolutas. Las imágenes de los grupos son `data:` dentro del CSS (`src/styles.css:270-282`), así que la hoja basta y no hay archivos fuera de la lista.
- **Filtro del `fetch` (`:64-67`):** lo que no es `GET` y las peticiones a otros orígenes pasan sin tocarse. El texto escrito nunca llega al ayudante (no hay `postMessage` ni lectura de la página).
- **`src/main.ts:132-137`:** el ayudante se registra solo en la construcción y tras `load`, el error se calla y no importa `offlineCopy.ts`. Lo que ya existía (`pageshow`, D-017) no cambió.
- **`vite.config.ts`, `public/manifest.webmanifest` e `index.html`:** `sw.js` lleva un nombre fijo en la raíz. `start_url` y `scope` `/` hacen que desde el ícono solo se navegue a `/`, y por eso BRK-C-1 no se alcanza desde el ícono. El `<head>` solo declara cosas.
- **Lo que ya existía y llama o es llamado:** el ayudante sirve `/` y los archivos de la app a todas las pantallas anteriores. No cambia ninguna regla de conteo (`counting.ts` e `inputFilter.ts` no están en el diff).

## Lecciones propuestas
- Para revisar un *service worker* sin navegador, conviene cargar el archivo real en Vitest con `self`, `caches` y `fetch` falsos (`vi.stubGlobal` + `vi.resetModules` + `import`) y darle a cada `Response` falsa `type` y `url` con `Object.defineProperty`. Así se prueban caminos que la E2E no alcanza, como las carreras y las rutas raras, en milisegundos — Herramienta.
- Una carrera entre dos tareas asíncronas solo se ve si se les dan **demoras distintas**; con demoras iguales, la misma reproducción pasa — Herramienta.

## Autorrevisión
**Rondas:** 2 · **Ronda 1** (reporte releído desde el disco y reproducciones corridas otra vez: 4 en rojo): 2 ❌ en el punto 12/9 (criterio afectado) → (a) BRK-C-1 citaba C-017 (mezcla de versiones), que no aplica: quitado; (b) la cita de P-8 en BRK-C-3 no era textual: corregida con `VS-006.md` §4 · **Ronda 2:** 0 ❌

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | Cada categoría revisada | ✅ | Matriz abajo |
| 2 | Lo que llama al código nuevo | ✅ | `main.ts` (registro y `pageshow`), `index.html` (head), las pantallas anteriores a través de `appFile` y `openApp`; `counting.ts` e `inputFilter.ts` sin cambios en el diff |
| 3 | No repetí al tester | ✅ | Su reporte cubre `appFilesIn`, `saveCopy` en un flujo, los bordes de tiempo de `pickOpening`, TC-122 a TC-128. Ninguna de las mías repite esos casos: ruta no `/`, red tardía, archivos de la nueva versión sin red, dos guardados a la vez |
| 4 | Cada reproducción falla por su razón | ✅ | C-1: `/` = JSON del manifiesto · C-2: copia = v1 tras 3 aperturas · C-3: `TypeError: Load failed` en el CSS de la v2, con la aserción intermedia `V2` en verde · C-4: `keys()` = `[]` |
| 5 | Variantes en prosa corridas | ✅ | Corridas: manifiesto (C-1), 3 aperturas lentas (C-2), red caída tras la página (C-3), demoras 10/30 ms y sin demoras (C-4, pasa: dicho). Sin correr y en Sospechas: red callada, misma versión con fallo, WebKit real, HTML variable. El ícono o `/sw.js` en C-1 no se nombran como probados |
| 6 | 3 corridas | ✅ | `npx vitest run tests/unit/BRK-C.test.ts --reporter=dot` ×3: `Tests 4 failed (4)` las 3 veces |
| 7 | Código completo y que corre solo | ✅ | Archivo entero copiado arriba; solo importa `vitest` y `src/offlineCopy` (y carga `src/serviceWorker`) |
| 8 | Nada de Fuera de alcance, Bordes que esperan ni deuda | ✅ | `tech-debt.md`: 0 resultados para VS-006, ayudante o copia. C-3 y C-4 tocan bordes de §6 y digo por qué son **más graves**. C-1 y C-2 no están en §6. R-5 y las preguntas 1 a 3 del tester no se reportan |
| 9 | Gravedad razonada | ✅ | Impacto y probabilidad en cada fila |
| 10 | Prueba del coder | ✅ | C-1, C-3 y C-4: sí, tal cual. C-2: sí, **si** el Manager decide cambiar la regla 2 de §5.2 (hoy el código cumple el contrato). C-3: la aserción solo pide "llega una respuesta"; qué servir exactamente lo decide el Manager |
| 11 | Prueba del usuario | ✅ | Columna "Qué se rompe" en términos de lo que se ve: texto JSON en vez de la app, versión vieja para siempre, pantalla sin imágenes ni conteo, no abre sin internet |
| 12 | Causas existen y están en el diff | ✅ | `src/serviceWorker.ts:37-40, 45-55, 59-61` y `src/offlineCopy.ts:39-42, 60-63`: archivos nuevos del diff (`git diff main...HEAD --stat`). Ninguna es de estilo ni de seguridad |

**Matriz categoría × archivo** (H = hallazgo, R = resistió, NA = no aplica, con razón):

| Categoría | `serviceWorker.ts` | `offlineCopy.ts` | `main.ts` | `vite.config.ts` | `manifest` / `index.html` |
|---|---|---|---|---|---|
| Validación de entradas | H (C-1: ruta de navegación no validada) · R (R-5, `isAppPage`) | R (`appFilesIn` con HTML de Vite) | R (registro sin entradas) | NA (configuración de build) | NA (declarativo) |
| Límites | R (filtro GET y origen) | H (C-2: después del límite la respuesta se pierde) · R (2499/2500 ms ya probados) | NA | NA | NA |
| Valores exactos | NA (no hay números del dominio) | R (nombre de 16 cifras hex, del tester) | NA | NA | R (`start_url` y `scope` `/`) |
| Fechas | NA (la app no usa fechas, AGENTS.md) | NA | NA | NA | NA |
| Almacén (Cache Storage, en lugar de base de datos) | H (C-3) | H (C-4: dos escrituras casi al tiempo) · R (un flujo con fallo) | NA | R (`sw.js` sin `import`, prueba del tester) | NA |
| Errores (qué ve el usuario) | H (C-3: pantalla sin estilo) · R (`Response.error()` sin copia) | R (sin rechazos sueltos) | R (`.catch` silencioso, P-4) | NA | NA |
| Bordes §7 de `edge-cases` (sin conexión, dos a la vez, estados) | H (C-1, C-3) | H (C-4) | R (`pageshow` intacto) | NA | R (abre vacía, TC-119 del tester) |

STATUS: DONE
