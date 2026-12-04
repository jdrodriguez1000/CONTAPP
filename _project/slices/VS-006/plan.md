# Plan de trabajo — VS-006 "Instalar en el celular y usar sin internet"
**Aprobación del plan:** Aprobado — usuario, 2026-12-03 (Q-1: WebKit corre el ayudante en Windows, prueba de humo del Manager; Linux se comprueba con la primera subida del lote 2 y si falla se decide antes de seguir · Q-2: sí, `src/offlineCopy.ts` a la mutación · Q-3: sí, versión de prueba `Contapp 2` temporal en la preview · Q-4: sí, `NETWORK_WAIT_MS` = 2500)

**Fecha:** 2026-12-03 · **Autor:** planner · **Features:** F-008 y F-009 (aprobadas, alcance + diseño, 2026-12-03) · **Esbozo:** `_project/slices/VS-006.md` §8 (aprobado por el usuario, 2026-12-03, 10 pasos) · **Diseño:** F-008 §5 (`_project/design/F-008/mockup-icono-c.html` y `mockup.html`), F-009 §5 (sin pantalla nueva), `_project/design-system.md` §5, §7, §9 · **Stack:** D-011, sin dependencias nuevas · **Navegador mínimo:** iOS / Safari 16.4 (D-026) · **Decisiones que se respetan:** D-008, D-011, D-026, D-031, D-054, D-055, A-003 = 3 s

---

## 1. Resumen
Dos cosas nuevas, ninguna visible dentro de la pantalla de la app:
- **F-008:** la app le dice al iPhone su **nombre** (`Contapp`), su **dibujo** («a b 1» de colores) y que se abre **como app** (sin la barra de Safari). La hora y la batería quedan en una franja del color de la pantalla y la página empieza debajo.
- **F-009:** al abrirla con internet, la app deja en el celular una **copia de sí misma** (sus archivos, nunca lo escrito, D-055). Al abrir: si internet responde en menos de 2,5 s, se ve la versión publicada; si no, la copia. La copia se cambia **entera** por la de la versión nueva, nunca a pedazos.

- **10 pasos** (P-1 a P-10): los del esbozo aprobado, con el mismo número, nombre y naturaleza. No se agregó, partió ni juntó ninguno.
- **4 lotes.** Cada uno cabe en una sesión y termina en verde.

| Lote | Pasos | Qué ve el usuario al terminar | Líneas de app (estimado) | Nivel de riesgo esperado (archivos que lo deciden) |
|---|---|---|---|---|
| 1 | P-1, P-2, P-3 | En la preview: "Agregar a inicio" propone `Contapp` con el dibujo «a b 1»; el ícono abre la app sin la barra de Safari, con la hora en una franja del color de la pantalla. Todo funciona igual. **Todavía no abre sin internet** | ~25 (`src/` ~9) | **Normal**: `index.html`, `public/manifest.webmanifest`, `public/apple-touch-icon.png` (lo que la app declara; sin datos, sin configuración de la publicación) |
| 2 | P-4, P-5, P-6 | Abrir la app una vez con internet, poner modo avión y volver a abrirla: abre igual y funciona igual | ~95 (`src/` ~80) | **Alto (1) y (7)**: `src/serviceWorker.ts` y `src/offlineCopy.ts` (la app escribe por primera vez en el celular: su copia) y `vite.config.ts` (cómo se construye la app) |
| 3 | P-7, P-8 | Con un wifi que no responde, abre en 3 s o menos; al publicar una versión nueva, se ve en la primera apertura con internet, completa | ~25 (`src/` ~25) | **Alto (1) y (5)**: `src/offlineCopy.ts` y `src/serviceWorker.ts` (cuándo se cambia la copia; cómo llega una versión nueva) |
| 4 | P-9, P-10 | La prueba en la versión publicada y su lista en el iPhone, con fotos | 0 | **Alto** por la regla 1 de `risk-levels.md` (solo pruebas y evidencia, que no encajan en ninguna fila; bajar a Normal lo aprueba el usuario) |

Total de la slice: ~145 líneas de app (~115 en `src/`). Ningún lote pasa de ~200. Lo pesado, otra vez, son las **pruebas** del lote 2: un servidor de prueba que corta la red a voluntad (§5.3) y la regla nueva de "nada guardado" (D-055).

**Revisión de cierre (etapas 9b y 10):** **Alta** (datos persistentes, construcción y entrega de versiones). No hay dependencias nuevas (no hay tipo 6). No se toca la configuración de Vercel ni la CI (DT-004 queda fuera, P-9 del architect).

**Para explicárselo al usuario:**
- **Lote 1:** se agregan a la app tres "tarjetas de presentación" para el iPhone: su nombre, su dibujo (una imagen de 180 × 180) y "ábreme como app". Nada cambia dentro de la pantalla.
- **Lote 2:** se agrega un **ayudante** que vive en el celular (en la jerga, *service worker*): la primera vez que la app abre con internet, guarda una copia de sus propios archivos; cuando no hay internet, abre esa copia. Lo que el niño escribe nunca pasa por él ni se guarda.
- **Lote 3:** el ayudante espera a internet como máximo 2,5 s (así la app aparece en 3 s o menos con un wifi que no responde) y, cuando hay versión nueva, cambia la copia vieja por la nueva entera.
- **Lote 4:** la prueba sobre la versión publicada y su lista en el iPhone.

---

## 2. Preparación

### 2.1 Rama y carpeta
- Rama `feature/VS-006-instalar-sin-internet`, creada desde `main` al aprobarse este plan, en la carpeta `../CONTAPP-VS-006` (playbook §8).
- Preparar con `npm ci` y `npx playwright install webkit`.

### 2.2 Dependencias nuevas
**Ninguna.** El ayudante (service worker), el manifiesto y el ícono son archivos propios.
- **Alternativa descartada:** `vite-plugin-pwa` (con Workbox). Contra: trae una dependencia grande (riesgo Alto 6, más avisos de `npm audit`, DT-001/DT-025) y su forma de abrir por defecto es "siempre la copia, la versión nueva la vez siguiente", que es P-3 (b), descartada; habría que configurarlo para hacer lo mismo que hacen ~70 líneas propias. No se verificó su versión porque no se propone.

**Variables de entorno:** ninguna nueva. `E2E_BASE_URL` (ya existe) para P-9.

### 2.3 Lo que hace el Manager antes de cada lote (L-028, L-070)
| Cuándo | Qué | Por qué |
|---|---|---|
| Antes de aprobar el plan (o antes del lote 2) | **Prueba de humo del ayudante en WebKit de Playwright** (pregunta Q-1 del reporte): en esta máquina (Windows) y en la CI (Linux), una página mínima registra un service worker y, con el servidor apagado, recargar la sirve desde la copia | Playwright 1.64.1 dice: "Service workers are only supported on Chromium-based browsers" (sus herramientas de inspección). No dice si WebKit los **ejecuta**. Todas las E2E de F-009 dependen de eso (R-1) |
| Antes del lote 1 | Agregar `"public"` a la zona de escritura del coder (`.claude/agents/coder.md:16`, `guard-write-zone.mjs`) | El manifiesto y el ícono van en `public/` (Vite la copia tal cual a la raíz de lo publicado) |
| Antes del lote 1 (P-1) | Generar `public/apple-touch-icon.png` desde `src/appIcon.svg` (que escribe el coder) con el comando de §2.4, si la guarda del coder no lo permite | L-070: un paso que la guarda del agente no permite lo hace el Manager |
| Antes del lote 2 | Agregar `"vite.config.ts"` a la zona de escritura del coder; y, si el usuario aprueba Q-2, `src/offlineCopy.ts` a `mutate` de `stryker.config.json` (cambia D-020) | `vite.config.ts` no existe hoy y no está en la zona del coder |

### 2.4 Técnica (lo central de esta slice)

**1) Nombre, ícono y "ábreme como app" (P-1, P-2).** En el `<head>` de `index.html`, después de `<title>`:
```html
<meta name="color-scheme" content="light dark" />
<meta name="theme-color" content="#ffffff" media="(prefers-color-scheme: light)" />
<meta name="theme-color" content="#142017" media="(prefers-color-scheme: dark)" />
<link rel="manifest" href="/manifest.webmanifest" />
<link rel="apple-touch-icon" href="/apple-touch-icon.png" />
```
(P-1 pone las dos `<link>`; P-2 pone las tres `<meta>`.) Y `public/manifest.webmanifest`, completo al terminar P-2:
```json
{
  "name": "Contapp",
  "short_name": "Contapp",
  "lang": "es-CO",
  "start_url": "/",
  "scope": "/",
  "display": "standalone"
}
```
- **El ícono es solo `apple-touch-icon`, de 180 × 180** (un archivo). WebKit: "Defining icons by using `apple-touch-icon` takes precedence over manifest-declared icons" (Safari 15.4) y, si no hay ninguno, iOS 16.4 pone "a monogram icon using the first letter of the site's name" (la letra sobre fondo que CA-63 no quiere). MDN da 180 × 180 para "3x resolution iPhone"; los iPhone de 2x lo reducen. **No hace falta otro tamaño ni un ícono distinto para Safari y para la app instalada**: es el mismo archivo. El manifiesto **no** lleva `icons` (iOS usa el `apple-touch-icon`; Android está fuera, P-5).
- **El nombre** sale igual de cualquier fuente que use el iPhone: `<title>`, `name` y `short_name` dicen `Contapp`. No se agrega `apple-mobile-web-app-title` (las tres fuentes ya coinciden).
- **`display: "standalone"`** abre sin la barra de Safari en iOS 16.4 a 18. **iOS 26** (WebKit, "Safari 26.0"): "By default, every website added to the Home Screen opens as a web app. If the user prefers to add a bookmark… they can disable 'Open as Web App'… even if the site is configured to be a web app". O sea: en iOS 26 el interruptor manda (D-031) y el manifiesto sigue sirviendo para iOS anteriores y para todo lo demás ("If you include a Web Application Manifest… the benefits it provides will be part of the user's experience").
- **La zona de la hora (F-008 §5.3):** `theme-color` por modo (WebKit, Safari 15: "changes the status bar and overscroll area colors"; MDN: el atributo `media` con `prefers-color-scheme`). **No** se usa `apple-mobile-web-app-status-bar-style` (`black-translucent` pone la hora siempre blanca y la página debajo de ella: "no aceptable" en F-008 §5.3) ni `viewport-fit=cover`: así la página empieza **debajo** de la zona de la hora y no hace falta CSS nuevo. **No verificado en la documentación:** que en modo app (no en Safari) el iPhone pinte la zona con `theme-color`; si no, la pinta negra en oscuro, que F-008 §5.3 acepta. Lo confirma la foto del lote 1 (§2.6).
- **`<meta name="color-scheme" content="light dark">`** (MDN) declara desde el HTML, antes del CSS, que la página tiene modo oscuro: el fondo por defecto del navegador ya es oscuro en oscuro.
- **Mientras abre (F-008 §5.5):** el manifiesto **no** lleva `background_color` ni `theme_color`: son un solo color para los dos modos y uno blanco sería el destello en oscuro que el diseño prohíbe (MDN: "Browsers may override the `background_color`… to support any `prefers-color-scheme`", es decir, ni siquiera es seguro). **No se encontró documentación vigente** de qué muestra el iPhone antes de que la página dibuje, ni de `apple-touch-startup-image` (Context7: sin resultados en `/websites/webkit`; MDN no la documenta). Por eso **no** se construyen imágenes de arranque en este plan: lo decide la grabación del lote 1 (§2.6, R-3).
- **Colores del `theme-color`:** son `--color-bg` de cada modo (`#ffffff` y `#142017`), escritos también en el HTML porque el `<meta>` no lee variables CSS. TC-117 comprueba que coinciden con el `--color-bg` calculado (R-12).

**2) El dibujo del ícono (P-1).** `src/appIcon.svg` es la fuente (no se importa en ningún lado; queda para poder regenerar el PNG), **exactamente** la opción C de `mockup-icono-c.html:170-176`, con los colores escritos (son los tokens del modo oscuro, F-008 §5.1):
```xml
<svg xmlns="http://www.w3.org/2000/svg" width="180" height="180" viewBox="0 0 180 180">
  <rect width="180" height="180" fill="#142017"/>
  <g fill="none" stroke-width="15" stroke-linecap="round" stroke-linejoin="round" transform="translate(4 -2)">
    <g stroke="#ff7b72"><circle cx="40" cy="112" r="20"/><path d="M60 92v40"/></g>
    <g stroke="#82b1ff"><path d="M82 52v80"/><circle cx="102" cy="112" r="20"/></g>
    <g stroke="#ffb74d"><path d="M138 66 152 52v80"/></g>
  </g>
</svg>
```
`public/apple-touch-icon.png` se genera con WebKit (L-043) a 180 × 180, sin ventana:
`npx playwright screenshot --browser webkit --viewport-size="180,180" file:///<ruta absoluta>/src/appIcon.svg public/apple-touch-icon.png`
(Opción `--viewport-size="ancho,alto"` verificada en `/microsoft/playwright/v1.64.1`.) La captura no tiene partes transparentes porque el `rect` cubre todo. Esquinas cuadradas: el iPhone las redondea (F-008 §5.1, regla 2).

**3) La copia para abrir sin internet (P-4 a P-8).** Tres archivos:

- **`src/offlineCopy.ts`** — la lógica, en funciones que se prueban sin navegador (§5.2): qué archivos nombra una página (`appFilesIn`), guardar la copia de una versión entera o nada (`saveCopy`) y con qué abrir (`pickOpening`).
- **`src/serviceWorker.ts`** — el ayudante. Se construye como `/sw.js` (en la raíz, para que cuide toda la app). Solo importa `src/offlineCopy.ts`.
  - **Al instalarse** (la primera apertura con internet): si no hay copia, pide `/` a la dirección y guarda la copia de esa versión (`saveCopy`). Si falla, no se instala; lo intenta en la siguiente apertura. Llama `skipWaiting()`.
  - **Al abrir la app** (petición de navegación): `pickOpening(fetch(petición), () => caches.match("/"), NETWORK_WAIT_MS)`. Si ganó la red con una respuesta `ok`, de tipo `basic` y de la misma dirección, guarda en segundo plano la copia de **esa** versión (`event.waitUntil`, P-8). Si no hay copia ni red, responde `Response.error()` (el iPhone muestra su propio mensaje, TC-123).
  - **Los demás archivos de la app** (peticiones `GET` de la misma dirección): primero la copia (`caches.match`), si no está, la red. Como los nombres de los archivos de Vite llevan un código de su contenido (`/assets/index-<código>.js`), una versión nueva **siempre** pide archivos con otro nombre: no puede tomar un archivo viejo con otro contenido. Eso, más guardar cada versión entera o nada, es lo que impide la mezcla (C-017, CA-75).
  - **Nunca:** pedir a otra dirección, recibir ni leer el texto del campo, `clients.claim()`, mensajes a la página, recargar la página. Con la app abierta nada cambia (CA-75): todo lo de la página ya se cargó al abrir.
  - Verificado en `/mdn/content` (2026-12-03): `respondWith` se llama sin esperar y "`waitUntil()` on the promise, to make sure the service worker doesn't terminate before the cache is populated"; `Response.error()` "will cause the `fetch()` call to reject"; `Cache.add()` lanza error si la respuesta no es `ok`.
- **`src/main.ts`** — al final, registrar el ayudante solo en lo publicado (no en `npm run dev`) y después de cargar la página:
  ```ts
  // A copy of the app's own files (never what is written, D-055), to open without internet (F-009).
  if (import.meta.env.PROD && "serviceWorker" in navigator) {
    window.addEventListener("load", () => {
      navigator.serviceWorker.register("/sw.js").catch(() => undefined);
    });
  }
  ```
  Si falla, la app sigue igual y sin avisos (P-4 del architect). `main.ts` **no** importa `offlineCopy.ts` (regla de §3, P-4).
- **`vite.config.ts`** (nuevo, el primero del proyecto) — dos entradas en la construcción, el ayudante con nombre fijo:
  ```ts
  import { defineConfig } from "vite";

  // Two entries: the page and the service worker. The worker must be /sw.js, at the root and
  // without a content code in its name, so it looks after the whole app (F-009).
  export default defineConfig({
    build: {
      rolldownOptions: {
        input: { index: "index.html", sw: "src/serviceWorker.ts" },
        output: {
          entryFileNames: (chunk) => (chunk.name === "sw" ? "sw.js" : "assets/[name]-[hash].js"),
        },
      },
    },
  });
  ```
  - Verificado (2026-12-03): `build.rolldownOptions` en `/vitejs/vite/v8.3.5` ("If `build.rolldownOptions.input` is set, it overrides the top-level `input` option for build only"); `entryFileNames` acepta un patrón o una función por fragmento y, con `input` como objeto, "the `[name]` portion of the file name will be the name of the object property" (`/rolldown/rolldown`). La clave `index` conserva el nombre de hoy (`assets/index-<código>.js`).
  - **No** se fija `build.target` ni `cssTarget`: sigue D-026.
  - Rolldown: "If a module is referenced from multiple entries, Rolldown will share the code" → si `main.ts` y `serviceWorker.ts` compartieran un módulo, `sw.js` tendría un `import` y no correría como ayudante clásico. Por eso la regla de P-4.
- **Sin `vercel.json`:** Vercel envía por defecto `cache-control: public, max-age=0, must-revalidate`, "which instructs both the CDN and the browser not to cache" (`/websites/vercel`, 2026-12-03). Al abrir con internet, la página siempre se revalida: llega la versión publicada (P-3 a). DT-004 no se toca.

**4) Cuánto espera a internet (P-7).** `NETWORK_WAIT_MS = 2500`: A-003 (3 s, contados desde que se pide abrir) menos 0,5 s para leer la copia y dibujar la pantalla. Se propone como decisión técnica en el reporte. Una red que no responde espera 2,5 s; sin conexión (modo avión) la red falla al instante y abre la copia enseguida.

### 2.5 Mutación (L-081)
- **`src/offlineCopy.ts` tiene reglas que deciden C-010 y C-017** (qué archivos entran en la copia, cuándo se cambia, qué se abre). **Propuesta: sumarlo a `mutate`** en `stryker.config.json` (cambia D-020; Q-2 del reporte). Si el usuario dice que no, queda como deuda con disparador "la próxima slice que toque la copia".
- **`src/serviceWorker.ts` no entra:** solo conecta eventos del navegador con `offlineCopy.ts`; se prueba con E2E (como `src/main.ts`).
- `src/counting.ts` e `src/inputFilter.ts` no cambian: la mutación del cierre debe dar lo mismo que VS-005 (counting 97,06 %, inputFilter 93,55 %).

### 2.6 Lo que debe hacer el usuario a mano
| Cuándo | Qué | Tiempo aprox. |
|---|---|---|
| Antes de empezar | Aprobar el plan y responder Q-1 a Q-4 del reporte del planner | 5 min |
| **Al cerrar el lote 1** (comprobación temprana, L-017) | Con la preview del lote 1, en su iPhone: (1) borrar el ícono de Contapp que tiene hoy (D-031); (2) en Safari, Compartir → Agregar a inicio: ¿propone `Contapp` y el dibujo «a b 1» de colores? (foto); (3) abrir desde el ícono: ¿sin barra de Safari?, en claro ¿hora **negra** sobre blanco?, en oscuro ¿hora **blanca** sobre pizarra o negro?, ¿se ve completo el título y `Borrar`? (foto en cada modo); (4) en oscuro, cerrar la app desde el selector y **grabar la pantalla** mientras la abre desde el ícono: ¿hay un destello blanco? (5) con el teclado abierto y `el sol sale y la luna se va a dormir en su camita.`: ¿se ven `Borrar`, la línea y las 4 fichas?, ¿aparece la barra ⌃ ⌄ Listo? (foto) | 10 min |
| Lote 4, P-10 | La lista completa (§3, P-10), con fotos y grabaciones | 30 min |
| Al final | Aceptar la preview (commit exacto) y el mensaje de fusión (playbook §5). Después de la fusión, si quiere usar la de producción, borrar el ícono de la preview y agregar el de `contapp-tawny.vercel.app` (son dos direcciones distintas, dos copias distintas) | 5 min |

La comprobación temprana no detiene el lote 2, salvo el punto 3 si la página queda **debajo** de la hora (título tapado): eso es bloqueante y se consulta (R-2). El punto 4 con destello se consulta (R-3).

---

## 3. Pasos

### Convenciones para todos los pasos
- **Iguales a las de VS-005** (plan VS-005 §3): "escribir" = `pressSequentially`; "pegar" = `page.keyboard.insertText`; caracteres especiales con su código `\u{…}` (L-009, L-018, L-087); las pruebas de **control** (pasan en el rojo a propósito) se marcan así en el reporte del tester, y el tester demuestra que muerden con un daño (L-045, L-094), con una implementación de referencia inyectada cuando haga falta (L-086).
- **Archivos nuevos del tester:** `tests/e2e/home-screen.spec.ts` (E2E de F-008), `tests/e2e/offline.spec.ts` (E2E de F-009), `tests/e2e/app-server.ts` (el servidor de prueba, §5.3) y `tests/unit/offline-copy.test.ts` (las funciones de §5.2). Los `.spec.ts` corren en el proyecto `iphone` sin cambiar `playwright.config.ts` (no coinciden con `published` ni con `captures`); `app-server.ts` no es un archivo de pruebas (no termina en `.spec.ts`). `offline-copy.test.ts` lo toma Vitest (`vitest.config.ts:7`, `tests/unit/**/*.test.ts`).
- **Archivos nuevos del coder:** `public/manifest.webmanifest`, `src/appIcon.svg`, `public/apple-touch-icon.png` (P-1), `vite.config.ts`, `src/offlineCopy.ts`, `src/serviceWorker.ts` (P-4). Puede sumar pruebas unitarias propias en `src/offlineCopy.test.ts` para lo que no está en §5.2, sin repetir las del tester.
- **"Sin conexión" y "red que no responde" en las pruebas** se hacen con el servidor de prueba (§5.3), **no** con `context.setOffline` ni `page.route`: Playwright 1.64.1 dice que `BrowserContext.route` "will not intercept requests intercepted by Service Worker" y que su soporte de service workers es solo de Chromium. El servidor ve todo lo que llega a la red, también lo que pide el ayudante.
- **"Pantalla completa (simulada)":** la página empieza debajo de la zona de la hora (§2.4, punto 1), así que se simula con una ventana del alto de la pantalla **menos** la zona; lo que en la pantalla está a `y`, en la página está a `y − zona` (§5.1, tabla de medidas).
- **Capturas por lote:** el tester agrega a `tests/e2e/captures.spec.ts` los estados de F-008 §5.6 y F-009 §5.1 vigentes en el lote (§4), con nombres `f008-estado-<n>-<slug>-<ancho>x<alto>-<modo>.png` y `f009-estado-<n>-…`. Las de "sin conexión" usan el servidor de prueba. El coder las corre en su cierre con `npx playwright test --project=captures --output=_project/slices/VS-006/evidence/capturas/lote-N`.
- **Lotes en rojo de una vez (L-090):** el tester deja en rojo todo el lote en su trabajo A. En cada paso, **"Terminado cuando"** pide que pasen a verde **las pruebas de ese paso**; la E2E completa en verde va **solo** en el cierre del lote (§4).
- **L-031 (reescribir un campo):** no aplica; ningún paso toca el campo, el filtro ni el deshacer.
- **L-042 (un texto compartido en una sola función):** el único texto nuevo es el nombre `Contapp`. El tester lo pone en `export const APP_NAME = "Contapp"` en `field-helpers.ts`, `screenText` lo usa, y las pruebas nuevas lo importan; ningún archivo nuevo lo copia.
- **L-076:** un rojo local por tiempo agotado en la corrida completa se confirma con `--workers=1` o en la CI antes de investigar; vale doble para TC-127, que mide tiempo real.
- **El coder no escribe E2E** que repitan las del tester.

---

### P-1 — Nombre e ícono para la pantalla de inicio (esbozo 1)
- **Feature:** F-008 · **Casos:** TC-115. Estados 1 y 2 de F-008 §5.6 (en el iPhone).
- **Capa:** instalación (lo que la app le dice al iPhone; datos estáticos).
- **Qué es, en sencillo:** la app publica una "tarjeta" con su nombre y una imagen cuadrada con el dibujo «a b 1». Cuando usted elige "Agregar a inicio", el iPhone las lee.
- **Archivos:**
  - `index.html`: las dos `<link>` de §2.4, punto 1 (`manifest` y `apple-touch-icon`).
  - `public/manifest.webmanifest` (nuevo): `name`, `short_name` y `lang` (los otros tres campos llegan en P-2).
  - `src/appIcon.svg` (nuevo): el dibujo de §2.4, punto 2, letra por letra.
  - `public/apple-touch-icon.png` (nuevo): generado de `src/appIcon.svg` con el comando de §2.4 (lo corre el Manager si la guarda del coder no lo deja, §2.3).
  - `src/main.ts` y `src/styles.css`: **sin cambios**.
- **Prueba que va primero:** la de aceptación del tester, `home-screen.spec.ts`, **TC-115**:
  - `page.goto("/")`; `link[rel="manifest"]` existe una vez; su `href` resuelto tiene el origen de la página; `context.request.get` de esa dirección → 200 y JSON con `name` = `short_name` = `APP_NAME`;
  - `link[rel="apple-touch-icon"]` existe una vez, mismo origen; su respuesta → 200, `content-type` empieza por `image/png`;
  - decodificado en una página aparte (como `paintedImage` de `published.spec.ts:227-262`): **180 × 180**, el canal alfa de **todos** los píxeles es 255, y los puntos de muestra de §5.1 tienen su color (±12 por canal);
  - `toHaveTitle(APP_NAME)` y `app-title` con `APP_NAME` (sin cambios).
  - **Rojo de verdad:** falla porque no existe `link[rel="manifest"]`. Con una referencia inyectada (L-086: un manifiesto y un PNG de 180 servidos con `page.route`, solo para validar la prueba, sin service worker todavía), pasa; con un PNG de 179 px, con un píxel transparente o con el dibujo A, falla por la razón correcta.
- **Lecciones:** L-049 (se leen los píxeles, no se confía en lo declarado), L-043 (capturas con WebKit), L-070 y L-028 (el Manager genera el PNG y amplía la zona del coder), L-087 (si escribe `\u`, con llaves).
- **Reglas de carpeta o configuración:**
  - `public/` es la carpeta que Vite copia tal cual a la raíz (`/vitejs/vite/v8.3.5`, "The `public` Directory"): las dos `<link>` van con ruta absoluta (`/manifest.webmanifest`, `/apple-touch-icon.png`) y Vite no las toca.
  - `src/appIcon.svg` no se importa: Vite lo ignora y ni ESLint ni TypeScript lo leen. No es código muerto que marque knip (knip mira solo código).
  - La zona del coder hoy no incluye `public` (§2.3).
- **Terminado cuando:**
  - TC-115 en verde;
  - `public/apple-touch-icon.png` mide 180 × 180 (lo dice TC-115) y el SVG coincide con `mockup-icono-c.html:170-176` (revisión visual del designer, lote 1).

### P-2 — Abrir a pantalla completa (esbozo 2)
- **Feature:** F-008 · **Casos:** TC-116, TC-117. Estados 3, 4, 6 y 9 de F-008 §5.6.
- **Capa:** pantalla (lo que la app declara y la parte de arriba).
- **Qué es, en sencillo:** la tarjeta dice "ábreme como app, empezando en la dirección de siempre", y la app le dice al iPhone de qué color pintar la franja de la hora en cada modo. La página empieza debajo de la hora, como hoy debajo de la barra de Safari.
- **Archivos:**
  - `public/manifest.webmanifest`: `start_url`, `scope` y `display` (queda como en §2.4).
  - `index.html`: las tres `<meta>` de §2.4, punto 1 (`color-scheme` y los dos `theme-color`).
  - `src/styles.css`: **sin cambios** (la fila del título ya empieza 8 px debajo del borde de la página).
- **Prueba que va primero:** `home-screen.spec.ts`:
  - **TC-116:** el manifiesto (leído como en TC-115) tiene `display` = `"standalone"`; `start_url` y `scope` resueltos contra la dirección del manifiesto dan **exactamente** el origen + `/`. Abrir esa `start_url` con `page.goto` → título, `Borrar`, etiqueta, campo vacío, `0/0/0/0`, las 4 imágenes pintadas (`expectGroupImages`) y la región del aviso vacía (`expectNoNotice`).
  - **TC-117 (control: pasa en el rojo, salvo la cabecera):**
    - **Cabecera:** un `meta[name="color-scheme"]` con `light dark`; dos `meta[name="theme-color"]`, uno con `media="(prefers-color-scheme: light)"` y otro con `(prefers-color-scheme: dark)`, y el `content` de cada uno = `--color-bg` calculado en ese modo (`rgb(255, 255, 255)` y `rgb(20, 32, 23)`); **ningún** `meta[name="apple-mobile-web-app-status-bar-style"]`; el `content` de `meta[name="viewport"]` **no** contiene `viewport-fit`. Esto es lo que hace válida la simulación (§5.1).
    - **Disposición**, en claro y en oscuro, con las ventanas de §5.1: a 390 × 797 (zona 47) y a 320 × 548 (zona 20), el borde de arriba de `title-row` y de `clear-button` está a **8 px** de la página (±0,5) = 55 y 28 de la pantalla; ningún borde de arriba es menor que 0; `scrollWidth` = `clientWidth`.
    - **Teclado (aproximación)**, con el campo activo y con el campo vacío y con `la casa` + salto + `el sol` (2 líneas, L-052): a **390 × 449**, `clear-button`, `text-field` y las 4 `count-card-*` terminan a **≤ 439 px** de la página (= 486 de la pantalla); a **320 × 288**, `clear-button` y `text-field` terminan a **≤ 278 px** (= 298); a 320 no se mide dónde terminan las fichas (P-D2 a).
    - **Sin cambios:** las pruebas de Safari con la barra (≤ 417, `KEYBOARD_LIMIT`) siguen como están.
    - **Rojo de verdad:** TC-116 falla porque el manifiesto no tiene `display`; la parte "Cabecera" de TC-117 falla porque no hay `theme-color`. "Disposición" y "Teclado" pasan desde el rojo (son control): el tester demuestra que muerden con un daño inyectado (`.app { margin-top: -10px }` → falla la disposición; `.counts { margin-top: 60px }` → falla el teclado a 390), L-094.
- **Lecciones:** L-015 y L-040 (lo que tapa con el teclado se resta entero y se calibra con la foto), L-044 y L-068 (lo que depende de la letra: se prueba "≤ límite", con la reserva de 10 px ya incluida), L-047 (320 y 360, los más angostos de su tramo), L-101 (pruebas que miden posiciones), L-113 (cada valor fijado se lee directo: los `content` de los `meta`), L-010 (lo simulado no es la letra del iPhone), L-094.
- **Reglas de carpeta o configuración:** ninguna nueva. Los `theme-color` repiten dos tokens fuera de `styles.css` (su cabecera dice "They are defined only here"): el coder agrega en el comentario de `:root` "(`--color-bg` is also in the theme-color tags of index.html)"; TC-117 vigila que coincidan.
- **Terminado cuando:** TC-116 y TC-117 en verde; capturas del lote 1 (§4).

### P-3 — Todo igual desde el ícono (esbozo 3)
- **Feature:** F-008 · **Casos:** TC-118, TC-119, TC-120. Estados 4, 5, 7 y 8 de F-008 §5.6.
- **Capa:** prueba de comportamiento en modo app. **Sin código de la app** (si algo falla, es un hallazgo y se consulta).
- **Qué es, en sencillo:** se comprueba que, abriendo por la "dirección de inicio" que la app declara y con la medida de pantalla completa, todo lo que ya hacía la app sigue igual, y que no pide permisos.
- **Archivos:** solo pruebas (`home-screen.spec.ts`). `git diff -- src index.html public` vacío.
- **Prueba que va primero:** `home-screen.spec.ts`, todas abriendo la `start_url` del manifiesto a 390 × 797:
  - **TC-118:** "casa" → pintada `CVCV`, `2/2/0/0` · "ç" (`\u{00E7}`) → `expectCleared` (aviso con `NOTICE_TEXT`) · con el reloj de Playwright (`openAppPaused`-like sobre la `start_url`), el aviso sigue a 4999 ms y no está a 5000 ms (L-092) · "sol" → `1/2/0/0` · `tapClearButton` → `expectEmptied` · 100 "a" + "b" → siguen 100 "a", `100/0/0/0`, sin aviso · `tapClearButton` → pegar `a\u{200B}` → `a`, `1/0/0/0`, sin aviso.
  - **TC-119:** "casa" → `page.close()` → `context.newPage()` y abrir la `start_url` → `expectState(app, "", "0/0/0/0")` y nada pintado; igual con la página restaurada (`page.goBack` / `goForward` sobre la `start_url`, como `notice.spec.ts:1443-1485`, D-017). **Control de P-6:** "casa" → la página pasa a oculta y vuelve a verse **sin recargar ni restaurar** (se cambia `document.visibilityState` y se lanzan `visibilitychange` oculto → visible) → sigue "casa", `CVCV`, `2/2/0/0`, sin aviso, y es el mismo documento (`markDocument` / `expectSameDocument`). El control muerde con un daño: una referencia que vacía el campo en `visibilitychange` lo hace fallar (L-086).
  - **TC-120:** con `addInitScript`, contadores (L-093) de `Notification.requestPermission`, `navigator.geolocation.getCurrentPosition` y `watchPosition`, `navigator.mediaDevices.getUserMedia`, `PushManager.prototype.subscribe` y `navigator.storage.persist`; "casa" → `tapClearButton` → todos los contadores en 0 (el contador se prueba antes llamando una vez a cada función desde la prueba: sube a 1, L-093); `watchRequests` + `expectOnlyTheApp(requests, url, ["casa"])`; `expectNothingStored(page, context)` (en el lote 1 todavía exige cero copias; desde P-4, la regla de D-055, §5.3); el campo vacío, sin palabra propuesta (`inputValue` = `""`).
  - **Rojo de verdad:** TC-118 a TC-120 fallan en el rojo del lote 1 porque leen la `start_url` del manifiesto, que no tiene ese campo hasta P-2. Después de P-2 pasan sin código nuevo: es lo esperado (son pruebas de comportamiento, como P-4 de VS-005). El tester demuestra que muerden con los daños de arriba.
- **Lecciones:** L-092 (borde exacto del aviso con el reloj), L-093 (contadores de lo que no se ve), L-097 (lo silencioso pegado a algo que entra: `a\u{200B}`), L-098 y L-108 (TC-120 llama a `expectNothingStored`, que cambia en P-4: no se fija "cero copias" en el texto de la prueba), L-110.
- **Reglas de carpeta o configuración:** `NOTICES` y `expectScreenNotice` (`field-helpers.ts:16-17`, `:174-195`) no cambian: no hay región ni control nuevo.
- **Terminado cuando:** TC-118 a TC-120 en verde; `git diff -- src index.html public` vacío en P-3.

### P-4 — La copia de la app en el celular, sin lo escrito (esbozo 4)
- **Feature:** F-009 · **Casos:** TC-125 (la parte "con internet": la copia existe, solo con archivos de la app y sin lo escrito). La parte sin conexión de TC-125 termina en P-5.
- **Capa:** datos (la copia guardada).
- **Qué es, en sencillo:** después de abrir la app con internet, el ayudante guarda una copia de los archivos de la app. Lo que el niño escribe nunca entra ahí.
- **Archivos:**
  - `vite.config.ts` (nuevo): §2.4, punto 3.
  - `src/offlineCopy.ts` (nuevo): `COPY_PREFIX`, `appFilesIn` y `saveCopy` **sin** borrar las otras copias (eso es P-8) (§5.2).
  - `src/serviceWorker.ts` (nuevo): tipos locales (§5.2), `install` (guardar la copia si no hay ninguna, `skipWaiting()`); **todavía sin** `fetch`.
  - `src/main.ts`: el registro de §2.4, punto 3.
- **Prueba que va primero:**
  - **Unitarias** (`tests/unit/offline-copy.test.ts`, del tester, contra §5.2): `appFilesIn` (los ejemplos de §5.2) y `saveCopy` con un almacén falso en memoria (nombre `contapp-` + 16 cifras hexadecimales del SHA-256; `addAll` con los archivos; `/` al final con el HTML; si `addAll` falla, la copia nueva no queda y la vieja sigue; si la copia ya tiene `/`, no pide nada). Rojo: no existe `src/offlineCopy.ts` (L-062: el tester cambia por un momento el import por constantes `undefined` para ver el rojo de cada prueba).
  - **E2E** (`offline.spec.ts`, con el servidor de prueba): **TC-125, parte con internet:** abrir con internet → `waitForOfflineCopy` (§5.3) → "casa" → `expectNothingStored(page, context, { typed: ["casa"] })` con la regla de D-055 → además: hay **exactamente** una copia, su `/` es el HTML que sirve la dirección, y cada otra entrada es una ruta de `appFilesIn` de ese HTML. Rojo: `waitForOfflineCopy` agota su espera porque no hay ayudante.
  - **Pruebas viejas que cambian en este paso** (`VS-006.md` §7):
    - `expectNothingStored` (`field-helpers.ts:63-80`) pasa a la regla de §5.3. Sus 17 llamadas en 6 archivos **no se tocan**.
    - **TC-025** (`typing.spec.ts:164-166`): después de `openApp` y de `networkidle`, `await waitForOfflineCopy(page)` antes de contar `requestsAfterLoad`. Sigue exigiendo cero peticiones al escribir "casa" y ninguna con "casa". Sin esa espera, el ayudante podría estar guardando la copia mientras se escribe y la prueba fallaría por peticiones que no llevan el texto (L-098: se conserva el borde "nada sale al escribir").
- **Lecciones:** L-120 (la ayuda de "nada guardado" cambia de regla, no se relaja), L-081 (mutación, §2.5), L-058 y L-106 (exportar solo lo usado; `npx knip` en la carpeta de la rama), L-062, L-098, L-116 (`main.ts` no se prueba con Vitest: el registro lo prueban las E2E).
- **Reglas de carpeta o configuración** (buscadas en el código, 2026-12-03):
  - **Un solo módulo compartido prohibido:** `src/serviceWorker.ts` importa **solo** `src/offlineCopy.ts`, y **ningún** otro archivo de `src/` (tampoco `main.ts`) importa `offlineCopy.ts`. Si no, Rolldown arma un fragmento compartido y `dist/sw.js` tendría un `import` (§2.4, punto 3). Criterio: `dist/sw.js` no contiene la palabra `import`.
  - **Tipos:** `tsconfig.json:6` carga `DOM`, no `WebWorker` (cargar los dos choca). `serviceWorker.ts` declara sus propios tipos mínimos y usa `self as unknown as WorkerScope` (§5.2). `tsconfig.json:11` ya incluye `src` y `*.config.ts`: `vite.config.ts` se revisa con `npm run check`.
  - **ESLint:** `eslint.config.js:8` revisa `**/*.{js,ts}` con `complexity` ≤ 10: funciones cortas.
  - **Vitest** sigue con `vitest.config.ts` (no lee `vite.config.ts`; si lo leyera, solo trae opciones de construcción).
  - **knip** debe reconocer `src/serviceWorker.ts` como entrada (lo nombra `vite.config.ts`). Si `npx knip` lo marca como archivo sin uso, se consulta (R-8): el arreglo sería un `knip.json` (cadena de entrega).
  - **Zona del coder:** `vite.config.ts` (§2.3).
- **Terminado cuando:** las unitarias de `appFilesIn` y `saveCopy` (sin borrar otras copias) y TC-125 parte con internet en verde; TC-025 y las 17 llamadas de `expectNothingStored` en verde; `dist/sw.js` existe y no contiene `import`.

### P-5 — Abrir sin internet (esbozo 5)
- **Feature:** F-009 · **Casos:** TC-122, TC-123 y TC-125 (parte sin conexión). Estados 1 y 7 de F-009 §5.1.
- **Capa:** comportamiento sin conexión (abrir).
- **Qué es, en sencillo:** cuando se abre la app, el ayudante intenta internet; si falla, abre la copia. Si nunca se abrió con internet, no hay copia y el iPhone muestra su propio mensaje.
- **Archivos:**
  - `src/offlineCopy.ts`: `pickOpening(network, readCopy)` **sin** el tercer parámetro (el parámetro opcional `waitMs` llega en P-7; en P-5 la función solo cae a la copia cuando la red falla o no responde `ok`). Las unitarias del lote 2 la llaman con dos argumentos y siguen compilando en el lote 3, porque `waitMs` es opcional.
  - `src/serviceWorker.ts`: el `fetch` de §2.4, punto 3 (navegación con `pickOpening`; demás archivos, primero la copia), **sin** guardar después de abrir con internet (P-8).
- **Prueba que va primero:**
  - **Unitarias:** `pickOpening` con red que responde `ok`, que responde 500, que falla, con y sin copia (§5.2, reglas 1 a 3, sin la del tiempo).
  - **E2E** (`offline.spec.ts`):
    - **TC-122:** con internet abrir → `waitForOfflineCopy` → "casa" → `setNetwork("down")` → `page.reload()` → `expectEmptyScreen`-like: campo vacío, `0/0/0/0`, título, `Borrar`, las 4 imágenes pintadas (`expectGroupImages`), región del aviso vacía (`expectNoNotice`). Lo mismo en `context.newPage()` abriendo la dirección, y otra vez tras una segunda recarga sin conexión.
    - **TC-123:** contexto nuevo, `setNetwork("down")` → `page.goto(url)` **rechaza** (error de red) y no hay `text-field`. `setNetwork("online")` → abrir → `waitForOfflineCopy` → `down` → recargar → como TC-122.
    - **TC-125, parte sin conexión:** con internet → `waitForOfflineCopy` → "casa" → `down` → recargar → "sol" → `expectNothingStored(page, context, { typed: ["casa"], offline: true })` y la copia **idéntica byte por byte** a la tomada antes de escribir nada (ajuste aprobado por el usuario el 2026-12-04: la hoja de estilo construida contiene "sol" en `solid`, así que `typed: ["sol"]` sería rojo para siempre; la igualdad es más estricta) → `online` → "luna" → en `server.requests` (todo lo que llegó a la red) y en `watchRequests`: todo a la dirección de la app, nada con "casa", "sol" ni "luna" (ni con `encodeURIComponent`).
    - **Rojo de verdad:** sin `fetch` en el ayudante, la recarga sin conexión no abre (no hay `text-field`).
- **Lecciones:** L-021 (contra qué versión se corre el rojo), L-119 (guardar la salida completa de las corridas de verificación), L-076.
- **Reglas de carpeta o configuración:** las de P-4.
- **Terminado cuando:** las unitarias de `pickOpening` (reglas 1 a 3) y TC-122, TC-123 y TC-125 completo en verde.

### P-6 — Usar todo sin internet (esbozo 6)
- **Feature:** F-009 · **Casos:** TC-124, TC-126. Estados 3, 4 y 5 de F-009 §5.1.
- **Capa:** comportamiento sin conexión (escribir, contar, avisar, borrar). **Sin código de la app esperado.**
- **Qué es, en sencillo:** sin internet, todo lo de la app funciona igual; si internet se va o vuelve mientras se escribe, nada cambia y nada sale.
- **Archivos:** solo pruebas (`offline.spec.ts`).
- **Prueba que va primero:**
  - **TC-124:** con internet abrir → `waitForOfflineCopy` → `down` → recargar **con el reloj de Playwright instalado antes** (como `withPausedClock`) → "pingüino" (`ping\u{00FC}ino`) → pintado, `4/4/0/0` · "ç" → `expectCleared`; el aviso sigue a 4999 ms y no está a 5000 ms (L-092, más estricto que ±0,5 s) · "sol" → `1/2/0/0` · `tapClearButton` → vacío · 100 "a" + "b" → `100/0/0/0`, sin aviso · `tapClearButton` → "a1" + pegar `\u{0663}` → "a1", `1/0/1/0`, sin aviso · `tapClearButton` → pegar `a\u{200B}` → "a", `1/0/0/0`, sin aviso.
  - **TC-126:** con internet → "ca" → `down` → "sa" → `online` → " sol" → `expectState(app, "casa sol", "3/4/0/0")` y pintado `CVCV_CVC`; en cada momento (después de "ca", de `down`, de "sa", de `online` y de " sol") `expectNoNotice` (texto visible = `screenText`, sin mensaje nuevo, L-075); `server.requests` sin "casa" ni "sol", y cada petición es un `GET` sin cuerpo de `/`, `/sw.js` o un archivo que la página nombra (ajuste aprobado por el usuario el 2026-12-04: toda petición lleva `Safari` en `User-Agent`, así que "sa" siempre aparece; la lista cerrada atrapa cualquier envío de "ca" o "sa").
  - **Rojo de verdad:** TC-124 falla en el rojo del lote 2 porque, sin el ayudante, la recarga sin conexión no abre (no hay `text-field`). TC-126 no recarga, así que pasa desde el rojo: es **control**, y el tester demuestra que muerde con dos daños inyectados (una referencia que escribe "Sin conexión" en la página al recibir el evento `offline`, y otra que manda el texto con `fetch`), L-094.
- **Lecciones:** L-092, L-094, L-097, L-075.
- **Reglas de carpeta o configuración:** ninguna nueva.
- **Terminado cuando:** TC-124 y TC-126 en verde; `git diff` de P-6 sin cambios en `src/` (si hace falta código, es un hallazgo y se consulta).

### P-7 — Wifi sin internet (esbozo 7)
- **Feature:** F-009 · **Casos:** TC-127. Estado 2 de F-009 §5.1.
- **Capa:** comportamiento con red que no responde.
- **Qué es, en sencillo:** si el celular está en un wifi que no contesta, el ayudante no espera para siempre: a los 2,5 s abre la copia, así la app aparece en 3 s o menos.
- **Archivos:**
  - `src/offlineCopy.ts`: `NETWORK_WAIT_MS = 2500` y el parámetro opcional `waitMs` de `pickOpening` (regla 4 de §5.2).
  - `src/serviceWorker.ts`: pasa `NETWORK_WAIT_MS` a `pickOpening`.
- **Prueba que va primero:**
  - **Unitarias** con el reloj falso de Vitest (`vi.useFakeTimers()`): red que nunca responde y copia → a 2499 ms todavía no hay respuesta, a 2500 ms es la copia (borde exacto, L-092); red que responde `ok` a 2499 ms → la red; red que nunca responde y **sin** copia → sigue esperando a la red pasados los 2500 ms.
  - **E2E** (`offline.spec.ts`), **TC-127:** con internet abrir → `waitForOfflineCopy` → `setNetwork("silent")` → tomar la hora → `page.reload({ waitUntil: "commit" })` → esperar `text-field` visible y las 4 `count-*` en `0` → la hora menos la de antes **≤ 3500 ms** (A-003 + 0,5 s de margen de la máquina) → "casa" → `2/2/0/0`.
  - **Rojo de verdad:** sin tiempo límite, con la red callada el ayudante espera para siempre y la pantalla no aparece en 3,5 s.
- **Lecciones:** L-092 (el borde exacto se prueba en la unitaria, no con el reloj real), L-076 (si TC-127 falla por tiempo en la corrida completa local, se confirma con `--workers=1` y en la CI antes de investigar; el reloj de Playwright no sirve aquí porque solo controla la página, no al ayudante).
- **Reglas de carpeta o configuración:** ninguna nueva.
- **Terminado cuando:** las unitarias de tiempo y TC-127 en verde.

### P-8 — Versión nueva (esbozo 8)
- **Feature:** F-009 · **Casos:** TC-128. Estado 6 de F-009 §5.1.
- **Capa:** comportamiento al publicar otra versión (P-3 a).
- **Qué es, en sencillo:** cada vez que la app abre con internet, el ayudante guarda la copia de **esa** versión, entera, y solo cuando quedó completa borra la anterior. Sin internet abre la última que se abrió con internet. Con la app abierta, nada cambia.
- **Archivos:**
  - `src/offlineCopy.ts`: `saveCopy` borra las demás copias `contapp-…` al terminar (regla de §5.2).
  - `src/serviceWorker.ts`: después de abrir con la red (`fromNetwork` y respuesta `ok`, de tipo `basic` y de la misma dirección), `event.waitUntil(saveCopy(html, caches))`. (Que al **instalarse** guarde solo si no hay copia ya viene de P-4: así una versión nueva del propio ayudante no cambia la copia sin que se haya abierto esa versión.)
- **Prueba que va primero:**
  - **Unitarias:** `saveCopy` de una segunda versión con una copia vieja → al final solo queda la nueva; si `addAll` de la nueva falla → queda **solo** la vieja, entera; una caché que no empieza por `contapp-` no se toca.
  - **E2E** (`offline.spec.ts`), **TC-128:** `publishVersion(1)` → abrir con internet → `waitForOfflineCopy` → "casa" → `publishVersion(2)`:
    - **(a)** sin recargar: campo "casa", `CVCV`, `2/2/0/0` y las marcas de la página siguen en `1` (§5.3); se espera 2 s y se vuelve a leer igual;
    - **(b)** `page.reload()` con internet → las tres marcas en `2` y **todas** las entradas `performance.getEntriesByType("resource")` de `/assets/` son de la versión 2 (`/assets/v2-…`) → `waitForOfflineCopy` (la copia ahora es la de la versión 2 y es la única);
    - **(c)** `setNetwork("down")` → recargar → marcas en `2`, recursos de `/assets/` todos `v2-…`, ninguno de la versión 1; campo vacío y `0/0/0/0`.
  - **Rojo de verdad:** sin guardar después de abrir con la red, (b) agota `waitForOfflineCopy` (la copia sigue siendo la de la versión 1) y (c) abre la versión 1.
- **Lecciones:** L-108 (TC-125 de P-4 dice "exactamente una copia": sigue cierto después de P-8, porque se borra la vieja), L-021, L-094 (la parte (a) es control: muerde con una referencia que recarga la página al cambiar el ayudante).
- **Reglas de carpeta o configuración:** las de P-4.
- **Terminado cuando:** las unitarias de borrado y TC-128 en verde.

### P-9 — Prueba de punta a punta en la versión publicada (esbozo 9)
- **Feature:** F-008, F-009 · **Casos:** TC-115 y TC-116 sobre la versión publicada; el camino de TC-122 (abrir, cortar, volver a abrir, "casa" → `2/2/0/0`) sobre lo publicado. Siguen las de VS-001 a VS-005.
- **Capa:** prueba de punta a punta. Sin código de la app.
- **Qué es, en sencillo:** en la dirección publicada de verdad: el nombre y el ícono que publica, que dice "ábreme como app", y el viaje completo sin internet.
- **Archivos:** el tester amplía `tests/e2e/published.spec.ts`:
  - `EVIDENCE` (`published.spec.ts:76`) pasa a `"_project/slices/VS-006/evidence/published"`;
  - **TC-115 y TC-116 publicadas:** como en `home-screen.spec.ts`, sobre `E2E_BASE_URL` (el manifiesto y el PNG salen de la dirección publicada; píxeles leídos, L-049). Captura `tc-116-al-abrir.png`.
  - **Sin conexión, publicada:** `startAppServer({ upstream: E2E_BASE_URL })` (§5.3: el servidor de prueba **pasa** cada petición a la dirección publicada y devuelve su respuesta tal cual, para poder cortarla) → abrir → `waitForOfflineCopy` → `down` → recargar → pantalla de siempre con sus 4 imágenes pintadas (`expectImagesPainted`) → "casa" → `2/2/0/0` → captura `tc-122-sin-conexion.png`. Se usa el servidor y no `setOffline` porque Playwright no documenta su efecto sobre el ayudante fuera de Chromium (§3, convenciones).
  - Las 8 llamadas de `expectNothingStored` en este archivo siguen sin tocarse (la ayuda cambió en P-4).
- **Prueba que va primero:** el Manager corre `published.spec.ts` contra la preview **del último commit del lote 1** (ícono y manifiesto sin ayudante): "Sin conexión, publicada" debe fallar porque la recarga sin conexión no abre (L-021). Las capturas de ese rojo **se borran** (L-050). Después, verde contra la preview del **commit que se va a aceptar**. La dirección sale de `vercel inspect` (L-089) o de `vercel ls contapp -m githubCommitSha=<sha completo>` (L-026).
- **Lecciones:** L-021, L-026, L-050, L-048 / L-054 (barra de Vercel apagada: si no, ensucia lo guardado), L-049, L-055, L-089, L-119.
- **Reglas de carpeta o configuración:** `published.spec.ts` solo corre en el proyecto `published` (`playwright.config.ts:5` y `:27-29`) y guarda en una carpeta fija (`EVIDENCE`). `app-server.ts` en modo `upstream` no necesita `dist/`.
- **Terminado cuando:**
  - `published.spec.ts` en verde sobre la preview del commit a aceptar;
  - las capturas en `_project/slices/VS-006/evidence/published/`;
  - `_project/slices/VS-005/evidence/published/` sin cambios (`git status` lo muestra).

### P-10 — Comprobación en el iPhone del usuario (esbozo 10)
- **Feature:** F-008, F-009 · **Casos:** TC-121 y TC-129 (manuales), y la parte real de TC-117 (teclado), TC-119 (volver desde otra app) y TC-127 (wifi sin internet).
- **Capa:** prueba manual en el dispositivo.
- **Qué es, en sencillo:** usted hace una sola lista (L-017), con foto o grabación de cada punto. Es lo único que confirma de verdad el ícono, la pantalla completa, la hora, lo que se ve al abrir, el modo avión y la versión nueva.
- **Archivos:** el Manager anota el resultado en `_project/slices/VS-006/evidence/iphone-manual.md` y guarda fotos y grabaciones en `_project/slices/VS-006/evidence/iphone/` con nombres `p10-<punto>-<modo>.<jpg|mp4>`.
- **Configuración de referencia** (D-009, L-056): el iPhone del usuario (anotar la versión de iOS), Safari, teclado de letras en español con corrector y sugerencias apagados, y la preview del commit a aceptar. El Manager da la dirección exacta.
- **Prueba que va primero:** no admite prueba automática. El respaldo es la lista de abajo, escrita **antes** de construir (PI-5); su "rojo" es la comprobación temprana del lote 1 (§2.6), que corre los puntos 1 a 6.
- **Lista** (en el orden en que se hace; cada punto con sí / no y foto o grabación; en claro y en oscuro donde lo dice):
  1. **Ícono viejo:** mantener el dedo sobre el ícono de Contapp que haya (el de antes y el del lote 1) → Eliminar. ¿No queda ninguno? (riesgo "ícono viejo", `VS-006.md` §3)
  2. **Agregar:** con internet, abrir la dirección en Safari y esperar a que cargue; Compartir → Agregar a inicio. ¿Propone `Contapp` y el dibujo «a b 1» de colores? ¿El interruptor "Abrir como app web" está encendido? Agregar. (foto; CA-63)
  3. **En la pantalla de inicio:** junto a otros íconos. ¿Se lee `Contapp` completo? ¿Un niño lo reconocería? (foto; F-008 §5.11, punto 2)
  4. **Abrir desde el ícono, con internet** (esta es la apertura que deja la copia de la app instalada): ¿sin barra de Safari? En claro: ¿hora **negra** sobre blanco? En oscuro: ¿hora **blanca** sobre la pizarra o sobre negro? ¿Se ven completos el título y `Borrar`, sin que la isla o muesca los tape? (foto en cada modo; CA-64, CA-65)
  5. **Mientras abre:** en oscuro, cerrar la app desde el selector y **grabar la pantalla** al abrirla desde el ícono. ¿Hay algún destello blanco? (grabación; F-008 §5.5)
  6. **Teclado:** tocar el campo y escribir `el sol sale y la luna se va a dormir en su camita.` (2 líneas). ¿Se ven completos `Borrar`, la línea donde escribe y las 4 fichas? ¿Aparece la barra ⌃ ⌄ Listo? (foto en cada modo; CA-65)
  7. **Lo de siempre:** `Borrar`; escribir `casa` → ¿2 / 2 / 0 / 0, pintada?; mantener la "c" y elegir "ç" → ¿se borra todo y sale el aviso?; `Borrar`. (CA-66)
  8. **Otra app y volver:** con `casa` escrito, ir a Mensajes y volver sin cerrar → ¿sigue `casa`? Cerrar desde el selector de apps y abrir desde el ícono → ¿vacía, 0 / 0 / 0 / 0? (CA-67)
  9. **VoiceOver:** encenderlo en la pantalla de inicio y tocar el ícono una vez. ¿Dice "Contapp"? (F-008 §5.11, punto 7)
  10. **Modo avión:** activarlo y abrir desde el ícono. ¿Abre con la pantalla completa y las 4 imágenes? ¿Tardó 3 s o menos? (foto en cada modo + grabación de la apertura en oscuro; CA-70, CA-74)
  11. **Usar sin internet:** escribir `casa`, `pingüino` (4 / 4 / 0 / 0), una "ç" (aviso), `Borrar`. ¿Todo igual que con internet? ¿Algún mensaje de conexión? (CA-71, CA-73)
  12. **Wifi sin internet** (si se puede: p. ej. conectarse al punto de acceso de otro celular **sin datos**): abrir desde el ícono. ¿Aparece en 3 s o menos? (grabación; CA-74)
  13. **Versión nueva** (Q-3 del reporte): con internet, el Manager publica una versión de prueba que dice `Contapp 2` en el título. Abrir desde el ícono: ¿se ve `Contapp 2` en esa primera apertura? Modo avión → abrir: ¿sigue `Contapp 2`? El Manager publica otra vez la de siempre; con internet, abrir: ¿se ve `Contapp`? (fotos; CA-75)
  14. **Sin el interruptor:** borrar el ícono, agregarlo de nuevo con "Abrir como app web" **apagado**, abrirlo: ¿abre en Safari con su barra y funciona igual (`casa` → 2 / 2 / 0 / 0)? Después borrarlo y agregarlo otra vez **con** el interruptor encendido, para la clase. (foto; CA-64, CA-69)
  15. **Íconos oscuros o tintados** (solo si los usa): foto de cómo queda el dibujo (borde que espera).
  16. **En clase:** ¿la usaría así con un niño, con y sin internet? (CA-69, CA-76; lo responde usted, experto del dominio)
- **Terminado cuando:** los puntos 1 a 14 y 16 tienen resultado y evidencia (el 12 y el 15, si se pudo).
  - Si fallan 2, 4, 7, 8, 10 u 11: bloqueante; mini-lote con diagnóstico primero (L-082) y la foto como evidencia del rojo.
  - Si falla 5 (destello) o 12 (más de 3 s): se trae al usuario con la ficha D-030 (R-3, R-6).
  - Si falla 13: bloqueante (CA-75).

---

## 4. Lotes

| Lote | Pasos | Tester (trabajo A, antes del coder) | Coder | Capturas (el tester las escribe; el coder las corre a `evidence/capturas/lote-N/`) | E2E que el coder corre en su cierre (además de `npm run check` y `npm run test:unit`) | Riesgo |
|---|---|---|---|---|---|---|
| **1** | P-1, P-2, P-3 | `APP_NAME` en `field-helpers.ts`; `home-screen.spec.ts` (TC-115 a TC-120) | `feat(P-1)`: manifiesto, `<link>`, `appIcon.svg` (el Manager genera el PNG); `feat(P-2)`: `start_url`, `scope`, `display`, `<meta>`; P-3 sin código | F-008 estados 4, 5, 6 (vacío, "casa" y la frase de 50, con teclado) y 7, a 390 × 797 y 320 × 548 (y con teclado a 390 × 449 y 320 × 288), en claro y en oscuro; estado 9 también a 360 × 733 | `npm run test:e2e` completo | **Normal** |
| **2** | P-4, P-5, P-6 | `app-server.ts`, `waitForOfflineCopy`, `expectNothingStored` nueva, TC-025; `offline-copy.test.ts` (`appFilesIn`, `saveCopy` sin borrar, `pickOpening` sin tiempo); `offline.spec.ts` (TC-122 a TC-126) | `feat(P-4)`: `vite.config.ts`, `offlineCopy.ts`, `serviceWorker.ts` (`install`), registro en `main.ts`; `feat(P-5)`: `pickOpening` y `fetch`; P-6 sin código | Los del lote 1 + F-009 estados 1 y 5 sin conexión (vacío; "pingüino"; aviso), a 390 × 797 y 320 × 548, en claro y en oscuro | `npm run test:e2e` completo (`expectNothingStored` y el ayudante tocan casi todas) | **Alto (1) y (7)** |
| **3** | P-7, P-8 | `offline-copy.test.ts` (+ tiempo, + borrado); `offline.spec.ts` (+ TC-127, TC-128) | `feat(P-7)`: `NETWORK_WAIT_MS` y `waitMs`; `feat(P-8)`: guardar tras abrir con la red y borrar la copia vieja | Los del lote 2 otra vez (deben salir iguales: hash, L-095) | `npm run test:e2e` completo | **Alto (1) y (5)** |
| **4** | P-9, P-10 | `published.spec.ts` (`EVIDENCE`, TC-115/TC-116 publicadas, sin conexión publicada) | Sin código | — | El Manager corre `test:published`: rojo contra la preview del lote 1 y verde contra la del commit a aceptar. El usuario hace P-10 | **Alto** (regla 1; ver §1) |

- **Tamaño (líneas de app, estimado):**
  - **Lote 1, ~25 (`src/` ~9):** `src/appIcon.svg` ~9; `index.html` +5 (`<link>` 2, `<meta>` 3); `public/manifest.webmanifest` ~8; comentario en `styles.css` 1. El PNG es un archivo generado (no cuenta).
    `Estimación: ~25 líneas · referencia: VS-005 lote 3, estimado ~5 y medido +4 (−20 %): cambios declarativos chicos en index.html y CSS; aquí hay más líneas pero igual de simples`
  - **Lote 2, ~95 (`src/` ~80):** `src/offlineCopy.ts` ~45 (`COPY_PREFIX` y comentario 3, `appFilesIn` ~10, `saveCopy` sin borrado ~16, `pickOpening` sin tiempo ~12, comentarios ~4); `src/serviceWorker.ts` ~30 (tipos ~8, `install` ~8, `fetch` ~14); `src/main.ts` +6; `vite.config.ts` ~14 (fuera de `src/`).
    `Estimación: ~95 líneas · referencia: VS-004 lote 2 (archivo de lógica nuevo notice.ts + región + CSS), estimado ~45 y medido +55 (+22 %), y VS-005 lote 1, estimado ~60 y medido +59 (−2 %); con dos archivos de lógica nuevos, ya lleva ≈ +15 % de margen`
  - **Lote 3, ~25 (`src/` ~25):** `offlineCopy.ts` +15 (tiempo en `pickOpening` ~8, borrar las otras copias ~5, comentario 2); `serviceWorker.ts` +10 (guardar tras abrir con la red, con sus condiciones y su comentario).
    `Estimación: ~25 líneas · referencia: VS-005 lote 2 (lógica agregada a un archivo que ya existe), estimado ~20 y medido +16 (−20 %)`
  - **Lote 4, 0:** solo pruebas, evidencia y la lista del iPhone.
    `Estimación: 0 líneas · referencia: VS-005 P-8 y P-9 (prueba publicada y lista del iPhone, dentro del lote 3), 0 líneas de app`

  Corrección por el desvío de VS-005 (`VS-005/reports/clasificacion-9c.md` → "Métricas de la slice": −2 %, −20 %, −20 %): los lotes chicos se sobreestimaron; los lotes 1 y 3 no llevan margen extra. El lote 2 conserva el margen de VS-004 (+22 %) porque, como allí, crea archivos de lógica nuevos.

  **No hubo que partir ningún paso.** El lote 2 es el más pesado **para el tester** (servidor de prueba, ayudas nuevas, 5 casos E2E y unitarias con un almacén falso); si su sesión pesa, entrega `app-server.ts` y las ayudas con TC-122 y TC-123 primero, con commit, y sigue en otra (PI-4).
- **Revisión visual del designer (trabajo C):** después de los lotes 1 y 2, con su carpeta de capturas. En el lote 3, las capturas que no deben cambiar se comparan por hash con las del lote 2 (L-095).
- **Comprobación temprana en el iPhone:** al cerrar el lote 1 (§2.6). Su punto 3 (título tapado) bloquea el lote 2.
- **CI:** existe desde VS-001; no cambia. El Manager sube la rama al cerrar cada lote y el siguiente no arranca con la CI en rojo. TC-117 (aproximación del teclado) y TC-127 (tiempo) se miran en la CI (Linux) antes de dar el verde por bueno (L-044, L-076).
- **Cierre de cada lote:** `npm run check`, `npm run test:unit` y `npm run test:e2e` **completos** en verde (aquí, y no en cada paso, L-090).

---

## 5. Interfaces públicas (contrato del coder y del tester)

### 5.1 Lo que la app publica y la pantalla
**Pantalla — ruta `/` (única).** Todo lo de VS-001 a VS-005 (plan VS-005 §5.1) **sigue igual**: `title-row`, `app-title`, `clear-button`, `text-field`, `colored-text`, `notice`, `count-grid`, `count-card-<grupo>`, `count-<grupo>`, imágenes, colores, medidas, tiempos. Ningún `data-testid` nuevo. Ningún control ni región de anuncio nueva.

**Textos exactos** (F-008 §5.8, F-009 §5.2):
| Texto | Dónde | Exacto |
|---|---|---|
| Nombre | `<title>`, `app-title`, `name` y `short_name` del manifiesto | `Contapp` («C» mayúscula + `ontapp`; sin espacios ni punto) |
| Textos de la pantalla | Sin cambios | `Borrar`, `Escribe una palabra o frase`, `Vocales`, `Consonantes`, `Números` (con ú; en las pruebas, `N\u{00FA}meros`), `Otros` |
| Aviso para el niño | Sin cambios | `\u{00A1}Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez \u{1F60A}` (espacios normales; el último, entre `vez` y el emoji) = `NOTICE_TEXT` |
| Nunca aparecen | En ningún estado | Ningún texto de conexión ni de versión (p. ej. "Sin conexión", "Sin internet", "Hay una versión nueva", "Actualizar"): lo prueba `expectNoNotice` (texto visible = `screenText`) |

**`<head>` de `index.html`** (todo lo de §2.4, punto 1; el resto del `<head>` no cambia):
| Elemento | Atributos exactos |
|---|---|
| `meta[name="color-scheme"]` | `content="light dark"` |
| `meta[name="theme-color"]` (claro) | `content="#ffffff"` `media="(prefers-color-scheme: light)"` |
| `meta[name="theme-color"]` (oscuro) | `content="#142017"` `media="(prefers-color-scheme: dark)"` |
| `link[rel="manifest"]` | `href="/manifest.webmanifest"` |
| `link[rel="apple-touch-icon"]` | `href="/apple-touch-icon.png"` (sin `sizes`) |
| No existen | `meta[name="apple-mobile-web-app-status-bar-style"]`, `meta[name="apple-mobile-web-app-capable"]`, `link[rel="apple-touch-startup-image"]`, `viewport-fit` en el `meta[name="viewport"]` |

**`/manifest.webmanifest`** (JSON): `name` = `short_name` = `"Contapp"`, `lang` = `"es-CO"`, `start_url` = `"/"`, `scope` = `"/"`, `display` = `"standalone"`. **Sin** `icons`, `background_color` ni `theme_color`.

**`/apple-touch-icon.png`:** PNG de **180 × 180**, todos los píxeles con alfa 255. Puntos de muestra (coordenadas del PNG, color ±12 por canal):
| Punto | Qué es | Color |
|---|---|---|
| (10, 10) y (170, 170) | Pizarra | `#142017` = rgb(20, 32, 23) |
| (64, 120) | Palo de la «a» | `#ff7b72` = rgb(255, 123, 114) |
| (86, 70) | Palo de la «b» | `#82b1ff` = rgb(130, 177, 255) |
| (156, 100) | Palo del «1» | `#ffb74d` = rgb(255, 183, 77) |

(Salen de `translate(4 -2)`: el palo de la «a» queda en x = 64, de y = 90 a 130; el de la «b» en x = 86, de 50 a 130; el del «1» en x = 156, de 50 a 130; los trazos miden 15 de ancho, así que esos puntos están en el centro del trazo, sin borde suavizado.)

**Pantalla completa simulada (TC-117, F-008 §5.3 y §5.4).** Lo que en la pantalla está a `y`, en la página está a `y − zona`:
| Pantalla | Zona de la hora | Ventana (teclado cerrado) | Título y `Borrar` empiezan a | Ventana con teclado | Límite con teclado (pantalla → página) | Se mide con teclado |
|---|---|---|---|---|---|---|
| 390 × 844 | 47 | 390 × 797 | 55 (pantalla) = 8 (página) | 390 × 449 (= 844 − 302 − 46 − 47) | 486 → **439** | `Borrar`, campo y las 4 fichas |
| 320 × 568 | 20 | 320 × 548 | 28 = 8 | 320 × 288 (= 568 − 216 − 44 − 20) | 298 → **278** | `Borrar` y campo (las fichas no, P-D2 a) |
| 360 × 780 (capturas) | 47 | 360 × 733 | 55 = 8 | — | — | — |

Tolerancia de "empiezan a": ±0,5 px. En Safari con su barra sigue `KEYBOARD_LIMIT` = 417 (sin cambios).

**Tiempos:**
| Qué | Valor | Dónde |
|---|---|---|
| Aviso para el niño | A-002 = 5 s: a la vista a 4999 ms, fuera a 5000 ms (reloj de Playwright) | Sin cambios (TC-118, TC-124) |
| Espera máxima a la red al abrir | `NETWORK_WAIT_MS` = 2500 ms | `src/offlineCopy.ts` (P-7) |
| Pantalla a la vista con red que no responde | ≤ 3000 ms (A-003) en el iPhone; ≤ 3500 ms en la prueba (0,5 s de margen de la máquina) | TC-127, P-10 punto 12 |
| Espera de la copia en las pruebas | `waitForOfflineCopy` espera hasta 10 s | §5.3 |

### 5.2 Funciones
**`src/offlineCopy.ts`** (la prueba el tester en `tests/unit/offline-copy.test.ts`, entorno `node` de Vitest: `Response`, `Request` y `crypto.subtle` existen en Node 24):

| Nombre | Firma | Resultado y reglas | Errores |
|---|---|---|---|
| `COPY_PREFIX` | `const COPY_PREFIX = "contapp-"` | Prefijo del nombre de toda copia de la app | — |
| `NETWORK_WAIT_MS` | `const NETWORK_WAIT_MS = 2500` (P-7) | Espera máxima a la red al abrir | — |
| `appFilesIn` | `(html: string) => string[]` | Las rutas que el HTML nombra en atributos `src="…"` o `href="…"` (entre comillas dobles) que empiezan por **una** `/` (no `//`), en el orden en que aparecen, sin repetir y **sin** `/` sola. Ignora direcciones completas (`https://…`), `//…`, `data:…`, `#…` y rutas relativas | Nunca lanza; un HTML sin rutas da `[]` |
| `pickOpening` | `(network: Promise<Response>, readCopy: () => Promise<Response \| undefined>, waitMs?: number) => Promise<{ response: Response; fromNetwork: boolean }>` | (1) Si `network` se cumple con `ok` (200–299) **antes** de `waitMs` → `{ response: esa, fromNetwork: true }` y **no** llama a `readCopy`. (2) Si `network` falla, o se cumple sin `ok`, o pasa `waitMs` primero → llama a `readCopy`; si hay copia → `{ response: copia, fromNetwork: false }`. (3) Si no hay copia → espera a `network` y devuelve `{ response: lo que dé, fromNetwork: true }` (aunque no sea `ok`). (4) `waitMs` (desde P-7) se cuenta en milisegundos desde la llamada; **sin** `waitMs` no hay tiempo límite (P-5: solo reglas 1 a 3). El ayudante siempre pasa `NETWORK_WAIT_MS` desde P-7 | Regla 3 con `network` que falla → rechaza con ese mismo error |
| `saveCopy` | `(html: string, storage: CacheStorage) => Promise<void>` | Nombre = `COPY_PREFIX` + las primeras 16 cifras hexadecimales (minúsculas) del SHA-256 del HTML en UTF-8. Si esa copia ya tiene `/` → no hace nada (ni pide archivos). Si no: abre la copia, `addAll(appFilesIn(html))`, y **al final** `put("/", new Response(html, { headers: { "Content-Type": "text/html; charset=utf-8" } }))`. **Desde P-8:** después, borra toda otra caché cuyo nombre empieza por `COPY_PREFIX`; las demás cachés no se tocan | Si `addAll` falla: borra la copia nueva (`storage.delete(nombre)`) y rechaza con el error; las otras copias quedan como estaban |

**`src/serviceWorker.ts`** (no exporta nada; se construye como `/sw.js`). Tipos mínimos propios, sin la biblioteca `WebWorker`:
```ts
type WorkerEvent = Event & { waitUntil(promise: Promise<unknown>): void };
type FetchWorkerEvent = WorkerEvent & { request: Request; respondWith(response: Promise<Response>): void };
type WorkerScope = {
  location: Location;
  skipWaiting(): Promise<void>;
  addEventListener(type: "install", listener: (event: WorkerEvent) => void): void;
  addEventListener(type: "fetch", listener: (event: FetchWorkerEvent) => void): void;
};
```
Comportamiento observable (lo prueban las E2E): `install` y `fetch` como en §2.4, punto 3. Solo responde peticiones `GET` del mismo origen (`new URL(request.url).origin === worker.location.origin`); las demás las deja pasar sin tocarlas.

**`src/main.ts`:** registra `/sw.js` en el evento `load`, solo en la construcción (`import.meta.env.PROD`). La página nunca escucha `controllerchange`, nunca recarga sola y no tiene manejadores nuevos de `visibilitychange`, `pagehide`, `freeze` ni `resume`: lo único que vacía al volver sigue siendo `pageshow` (D-017).

### 5.3 Herramientas de prueba (lo que el tester puede leer y escribir)
- **`APP_NAME`** (`field-helpers.ts`): `"Contapp"`; `screenText` lo usa (L-042).
- **`expectNothingStored(page, context, options?: { typed?: string[]; offline?: boolean })`** (`field-helpers.ts`, reemplaza la de `:63-80`; las 17 llamadas sin tocarse) — la regla de D-055:
  1. `localStorage`, `sessionStorage`, `document.cookie`, `indexedDB.databases()` y `context.cookies()` vacíos, como hoy;
  2. cada caché (`caches.keys()`) se llama `contapp-…`;
  3. cada entrada de cada caché tiene el origen de la página;
  4. **con conexión** (`offline` ausente o `false`): el cuerpo de cada entrada es **idéntico** al que la dirección sirve hoy para esa ruta, pedido con `context.request.get` (que no pasa por el ayudante). Así se prueba "solo archivos de la app, sin lo escrito" sin saber qué se escribió;
  5. si se da `typed`: ningún cuerpo contiene ninguno de esos textos ni su `encodeURIComponent` (sin distinguir mayúsculas). Con `offline: true`, `typed` es obligatorio y no hay punto 4.
- **`waitForOfflineCopy(page)`** (nueva, `field-helpers.ts`): espera (hasta 10 s, sondeando) a que la copia de **la versión abierta** esté completa: (a) `navigator.serviceWorker.getRegistration()` tiene un ayudante `active`; (b) hay exactamente una caché `contapp-…`; (c) su `/` es un HTML que contiene el `src` del `script[type="module"]` de la página abierta. Falla con un mensaje claro si no.
- **`tests/e2e/app-server.ts`** (nuevo, del tester): un servidor HTTP de Node para las pruebas de F-009.
  - `startAppServer(options?: { upstream?: string }): Promise<AppServer>` — escucha en `localhost` y un puerto libre (dirección distinta por prueba: ayudante y copias aisladas).
  - **Sin `upstream`:** sirve los archivos de `dist/` (lo construye el `webServer` de `playwright.config.ts:36` antes de las pruebas); `/` → `index.html`; tipo por extensión (`.html`, `.js`, `.css`, `.png`, `.svg`, `.webmanifest` → `application/manifest+json`); `Cache-Control: no-cache` en todo (como Vercel); ruta desconocida → 404.
  - **Con `upstream`** (P-9): pasa cada petición a esa dirección y devuelve su estado, sus cabeceras (sin `content-encoding`, `content-length` ni `transfer-encoding`) y su cuerpo.
  - `url: string` — `http://localhost:<puerto>/`.
  - `setNetwork(mode: "online" | "down" | "silent")` — `down`: corta en el acto toda conexión, nueva **y abierta** (el `fetch` falla enseguida, como el modo avión); `silent`: acepta la conexión y nunca responde (red que no responde); `online`: vuelve a servir.
  - `publishVersion(version: 1 | 2)` (solo sin `upstream`; por defecto 1) — marcas que solo ve la prueba: en el HTML, `<meta name="test-version" content="N">` antes de `</head>`; al final de cada `.css`, `:root{--test-version:"N"}`; al final de cada `.js` de `/assets/`, `;document.documentElement.dataset.testVersion="N";`. En la versión 2, además, cada archivo `/assets/<nombre>` se sirve **solo** como `/assets/v2-<nombre>` (y el HTML lo nombra así), como en un despliegue real, donde una versión nueva tiene archivos con otro nombre. `/sw.js`, el manifiesto y el ícono son iguales en las dos versiones.
  - `requests: Array<{ method: string; path: string; headers: Record<string, string>; body: string }>` — todo lo que llegó a la red, también lo que pide el ayudante.
  - `close(): Promise<void>` — cierra y corta todo; va en un `afterEach` o en un *fixture*.
  - **Marcas en la página** (para TC-128): `meta[name="test-version"]`, `getComputedStyle(document.documentElement).getPropertyValue("--test-version")` y `document.documentElement.dataset.testVersion`.
- Lo de VS-005 sigue: `openApp`, `openAppPaused`, `withPausedClock`, `expectState`, `expectCleared`, `expectEmptied`, `expectNoNotice`, `tapClearButton`, `watchRequests`, `expectOnlyTheApp`, `markDocument`, `expectSameDocument`, `expectGroupImages`, `NOTICE_TEXT`, `KEYBOARD_LIMIT`.

---

## 6. Trazabilidad

| Caso | Paso(s) | Dónde |
|---|---|---|
| TC-115 | P-1, P-9 | `home-screen.spec.ts`; `published.spec.ts` |
| TC-116 | P-2, P-9 | `home-screen.spec.ts`; `published.spec.ts` |
| TC-117 | P-2 (y foto en P-10, punto 6) | `home-screen.spec.ts` |
| TC-118 | P-3 | `home-screen.spec.ts` |
| TC-119 | P-3 (y P-10, punto 8) | `home-screen.spec.ts` |
| TC-120 | P-3 | `home-screen.spec.ts` |
| TC-121 | P-10 (puntos 1 a 9 y 14; temprana en §2.6) | `evidence/iphone-manual.md` |
| TC-122 | P-5, P-9 | `offline.spec.ts`; `published.spec.ts` |
| TC-123 | P-5 | `offline.spec.ts` |
| TC-124 | P-6 | `offline.spec.ts` |
| TC-125 | P-4 (con internet), P-5 (sin conexión y al volver) | `offline.spec.ts` |
| TC-126 | P-6 | `offline.spec.ts` |
| TC-127 | P-7 (y P-10, punto 12) | `offline-copy.test.ts`; `offline.spec.ts` |
| TC-128 | P-8 (y P-10, punto 13) | `offline-copy.test.ts`; `offline.spec.ts` |
| TC-129 | P-10 (puntos 10 a 13 y 16) | `evidence/iphone-manual.md` |

Los 15 casos de F-008 (TC-115 a TC-121) y F-009 (TC-122 a TC-129) tienen al menos un paso.

**Archivo → paso** (nada fuera de la slice):
| Archivo | Paso | Feature |
|---|---|---|
| `index.html` | P-1, P-2 | F-008 |
| `public/manifest.webmanifest`, `src/appIcon.svg`, `public/apple-touch-icon.png` | P-1, P-2 | F-008 |
| `src/styles.css` (solo un comentario) | P-2 | F-008 |
| `vite.config.ts`, `src/offlineCopy.ts`, `src/serviceWorker.ts`, `src/main.ts` | P-4, P-5, P-7, P-8 | F-009 |
| `stryker.config.json` (si se aprueba Q-2) | P-4 | F-009 |
| `tests/e2e/home-screen.spec.ts` | P-1, P-2, P-3 | F-008 |
| `tests/e2e/offline.spec.ts`, `tests/e2e/app-server.ts`, `tests/unit/offline-copy.test.ts` | P-4 a P-8 | F-009 |
| `tests/e2e/field-helpers.ts` (`APP_NAME`, `expectNothingStored`, `waitForOfflineCopy`) | P-1, P-4 | F-008, F-009 |
| `tests/e2e/typing.spec.ts` (TC-025) | P-4 | F-009 (C-010) |
| `tests/e2e/captures.spec.ts` | P-2, P-6 | F-008, F-009 |
| `tests/e2e/published.spec.ts` | P-9 | F-008, F-009 |

## 7. Pruebas existentes: qué cambia de verdad y qué sigue en verde
(Partiendo de `VS-006.md` §7 y de una búsqueda propia en `tests/` de `.route(`, `setOffline`, `serviceWorker` y `networkidle`, 2026-12-03: ninguna prueba intercepta la red.)
- **Cambia `expectNothingStored`** (P-4): regla de §5.3; las 17 llamadas no se tocan.
- **Cambia TC-025** (`typing.spec.ts:164-166`, P-4): espera la copia antes de contar peticiones.
- **Cambia `EVIDENCE`** (`published.spec.ts:76`, P-9).
- **Cambia `screenText`** (`field-helpers.ts:29-36`, P-1): usa `APP_NAME` en lugar de la palabra escrita; el texto que devuelve es el mismo.
- **Siguen en verde sin cambios:**
  - `colored-text.spec.ts:544-571`, `group-look.spec.ts:366-405`, `expectOnlyTheApp` (`field-helpers.ts:249-271`): el ayudante pide solo a la dirección de la app y nunca lleva el texto;
  - `notice.spec.ts:1443-1485` (`pageshow`, D-017): con el ayudante, volver atrás y recargar se sirven igual;
  - los títulos (`published.spec.ts:58-68`, `:101`, `screen.spec.ts:63`, `skeleton.spec.ts:7`): siguen `Contapp`;
  - `expectScreenNotice` y TC-100: ningún texto ni control nuevo;
  - las pruebas que miden posiciones (L-101: `didactic-screen.spec.ts` TC-061, las del teclado con `KEYBOARD_LIMIT`): no hay CSS que mueva nada;
  - las unitarias de hoy y las reglas de conteo, filtro y aviso.
- **Deudas que dicen "junto con" algo que se toca (L-057):** DT-020 y DT-022 hablan de copias de "nada guardado" en `published.spec.ts`; DT-017 y DT-019 de `field-helpers.ts`. **No se atienden aquí:** son del "lote de mantenimiento de pruebas" (con DT-017, DT-019, DT-020 y DT-022 juntas), la slice ya es Alta y cambiar esas copias no lo pide ningún criterio. Como `expectNothingStored` es una sola función compartida, la regla nueva de C-010 cambia en un solo lugar, que es lo que DT-020 temía. DT-004 sigue fuera (P-9 del architect).

---

## 8. Riesgos y supuestos técnicos

| # | Riesgo o supuesto | Cómo se detecta | Qué se hace |
|---|---|---|---|
| R-1 | **WebKit de Playwright no ejecuta el ayudante** en Windows o en Linux. Playwright 1.64.1: "Service workers are only supported on Chromium-based browsers" (sus herramientas); no dice si WebKit los corre | La prueba de humo del Manager antes del lote 2 (§2.3, Q-1) | Si falla, el lote 2 no arranca: se decide Q-1 con el usuario (correr las E2E de F-009 en un proyecto de Chromium, o solo en la CI si Linux sí lo corre) |
| R-2 | En iOS 26 la página queda **debajo** de la hora (título tapado) aunque no se pida | Foto del lote 1 (§2.6, punto 3) | Bloquea el lote 2. Salida probable (no verificada en la documentación): `viewport-fit=cover` + `padding-top` con `env(safe-area-inset-top)`; se consulta antes |
| R-3 | **Destello blanco** al abrir en oscuro (la documentación vigente no dice qué muestra el iPhone antes de dibujar, F-008 §5.5) | Grabación del lote 1 (§2.6, punto 4) y P-10, punto 5 | Se trae al usuario con la ficha D-030: aceptarlo como borde que espera, o un mini-lote de imágenes de arranque (`apple-touch-startup-image`, una por tamaño de iPhone y modo, sin documentación vigente encontrada) |
| R-4 | **Mezcla de versiones** (C-017) | TC-128 (marcas y nombres `v2-`) | Nombres con código de contenido (Vite) + copia entera o nada (`saveCopy`) + la copia vieja se borra solo con la nueva completa |
| R-5 | Un wifi de colegio con **página de inicio de sesión** devuelve otra página y se guarda como copia | Revisión de código (breaker-code) | Solo se guarda una respuesta `ok`, de tipo `basic` y de la misma dirección; las redirecciones de navegación llegan como `opaqueredirect` (no `ok`) y la dirección es HTTPS, así que un portal no puede servir los archivos de la app: `addAll` falla y queda la copia anterior |
| R-6 | **TC-127 inestable** por tiempo real en una máquina cargada (L-076) | Corrida completa local y CI | `--workers=1` y CI antes de investigar; el borde exacto de 2500 ms lo prueba la unitaria con reloj falso |
| R-7 | Un módulo compartido mete un `import` en `dist/sw.js` y el ayudante no arranca | Criterio de P-4 (`dist/sw.js` sin `import`) y las E2E | Regla de P-4: solo `serviceWorker.ts` importa `offlineCopy.ts` |
| R-8 | `npx knip` marca `src/serviceWorker.ts` como archivo sin uso | Reviewer (etapa 10) | Se consulta: un `knip.json` con esa entrada (cadena de entrega, lo aprueba el usuario) |
| R-9 | El ayudante en **todas** las E2E viejas las vuelve lentas o inestables (cada prueba instala uno y guarda su copia) | `npm run test:e2e` completo al cerrar el lote 2 y su tiempo en la CI (VS-005 lote 3: 3,8 min) | Si una prueba vieja falla por eso, se trae al Manager antes de tocarla; si el tiempo de la CI sube más de 50 %, se informa |
| R-10 | La app instalada y Safari guardan **copias separadas** (riesgo de `VS-006.md` §5) | P-10, orden de la lista | Abrir una vez con internet **desde el ícono** (punto 4) antes del modo avión |
| R-11 | El iPhone **borra la copia** (semanas sin uso, poco espacio) | — | Borde que espera (`VS-006.md` §6): abre como la primera vez |
| R-12 | Los colores de `theme-color` se separan de `--color-bg` si un día cambia el token | TC-117 (cabecera) | El comentario de `:root` lo recuerda; la prueba lo vigila |
| R-13 | Que el iPhone pinte la zona de la hora con `theme-color` en modo app (solo está documentado para Safari) | Foto del lote 1 | Si la pinta negra en oscuro, F-008 §5.3 lo acepta; si la pinta blanca en oscuro o con hora blanca en claro, se consulta |
| S-1 | **Supuesto:** con `display: "standalone"` y sin `black-translucent` ni `viewport-fit=cover`, la página empieza debajo de la zona de la hora (es lo que permite simular TC-117 con una ventana más baja) | Foto del lote 1 | Si no, R-2 |
| S-2 | **Supuesto:** `localhost` es un contexto seguro para el ayudante en WebKit de Playwright | Prueba de humo (Q-1) | Igual que R-1 |
| S-3 | **Supuesto:** con una sola página y todo cargado al abrir, que el ayudante cambie la copia mientras la app está abierta no cambia nada de lo que se ve (CA-75) | TC-128 (a) | La página no recarga sola ni escucha al ayudante (§5.2) |
