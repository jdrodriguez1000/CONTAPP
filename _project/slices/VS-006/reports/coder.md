# Lote 1 — VS-006
**Fecha:** 2026-12-04 · **Rama:** feature/VS-006-instalar-sin-internet

## Pasos construidos
| Paso | Commits (test → feat → refactor) | Casos de prueba cubiertos | Razón del rojo |
|---|---|---|---|
| P-1 | `c5e4284` (tester) → `9050662` → sin refactor | TC-115 (2 pruebas) | `link rel="manifest"`: esperado 1, hay 0 · `link rel="apple-touch-icon"`: esperado 1, hay 0 |
| P-2 | `c5e4284` (tester) → `16bbdcf` → sin refactor | TC-116, TC-117 (13 pruebas) | Con solo P-1: TC-116 `display of the manifest`: esperado `standalone`, recibido `undefined` · TC-117 cabecera `theme-color tags`: esperado 2, hay 0. Disposición y teclado de TC-117 son control (pasan desde el rojo) |
| P-3 | `c5e4284` (tester) → sin código → — | TC-118, TC-119 (6), TC-120 | Rojo del lote: sin manifiesto no hay `start_url` que abrir (visto en la corrida de rojo: `link rel="manifest"`, hay 0). En verde con P-2 sin código nuevo |

## Explicación para el usuario
### P-1 — Nombre e ícono para la pantalla de inicio
La app ahora publica una "tarjeta de presentación" (`public/manifest.webmanifest`) que dice que se llama `Contapp`. También publica una imagen cuadrada de 180 × 180 con el dibujo «a b 1» (`public/apple-touch-icon.png`). Esa imagen se obtuvo tomándole una "foto" con el motor de Safari al dibujo original (`src/appIcon.svg`). En `index.html`, dos líneas `<link>` le dicen al iPhone dónde están la tarjeta y la imagen.

### P-2 — Abrir a pantalla completa
En la tarjeta se agregó "ábreme como app" (`display: standalone`), empezando en la dirección de siempre. En `index.html`, tres líneas `<meta>` le dicen al iPhone que la página tiene modo claro y oscuro y de qué color pintar la franja de la hora en cada uno: blanco o pizarra. En `src/styles.css` solo cambió un comentario que recuerda que ese color está escrito en los dos sitios. Dentro de la pantalla no cambia nada.

### P-3 — Todo igual desde el ícono
No lleva código. Las pruebas abren la app por la dirección de inicio que declara la tarjeta, con el tamaño de pantalla completa, y comprueban que contar, avisar y borrar funcionan igual, que abre vacía y que no pide permisos.

## Estado de las pruebas
- **Revisión estática** (`npm run check`): ok.
- **Unitarias** (`npm run test:unit`): 628/628.
- **E2E completa** (`npm run test:e2e`, con `--output` en el scratchpad y `--reporter=line`): 520 pruebas, 8 procesos: **485 en verde, 8 en rojo por tiempo agotado (30 s), 27 omitidas** (7,2 min).
- **Repetición L-076** (`--last-failed --workers=1`): **8/8 en verde** (15,6 s). Total efectivo: 493 en verde, 0 en rojo, 27 omitidas.
  - Los 8: TC-063 (3), TC-053, TC-118, TC-119 "atrás y adelante", TC-087 (2).
- **E2E del lote** (`home-screen.spec.ts`, 24): en verde dentro de la completa, contando TC-118 y TC-119 "atrás y adelante" con su repetición.
- **P-3:** TC-118 a TC-120 en verde. P-3 no tiene commit ni cambios en `src/`, `index.html` o `public/` (`git diff --stat HEAD -- src index.html public` vacío tras el commit de P-2).
- **Capturas** (`npx playwright test --project=captures --output=_project/slices/VS-006/evidence/capturas/lote-1`): 140/140; **32 archivos `f008-…`** en la carpeta (16 en claro y 16 en oscuro). Miré dos (recién abierta 390 × 797 claro; aviso con teclado 320 × 288 oscuro): se ven como se espera.

## Líneas de app
`git diff --numstat c5e4284 -- src index.html public`: `index.html` +5, `public/manifest.webmanifest` +8, `src/appIcon.svg` +8, `src/styles.css` +2 −1. **Total 23 agregadas** (estimación ~25); en `src/`, 10 agregadas y 1 quitada (estimación ~9). El PNG (4330 bytes) es generado y no cuenta.

## Variables de entorno nuevas
- Ninguna.

## Desviaciones del plan
- Ninguna en el código. El PNG lo generé yo con el comando exacto de §2.4 (la guarda lo permitió).
- Los commits `feat(P-1)` y `feat(P-2)` **no llevan la línea `Co-Authored-By`**: la guarda bloquea los caracteres `<` y `>` en los comandos y no busqué otra vía.

## Pendientes para el Manager
- **Revisar el puerto 4173** (L-067): la corrida colgada (tarea `bj50linia`, ver abajo) terminó sola o la cerraron, con código 127 y sin resumen, después de escrito este reporte. No pude comprobar si su servidor sigue vivo.
- Quedan sin commit `_project/slices/VS-006/evidence/capturas/` y este reporte.

## Fallo sin explicar
1. **Corrida colgada.** Comando: `npx playwright test tests/e2e/home-screen.spec.ts --project=iphone --reporter=line` (con P-2 en la carpeta, antes de su commit). Imprimió el comienzo de la prueba 24 de 24 (TC-120) y no imprimió resumen; seguía así más de 20 min después de lanzada y yo no podía detenerla. Más tarde terminó con **código de salida 127**, también sin resumen; no sé qué la cerró, ni si se colgó en TC-120 o al cerrar. TC-120 sola pasó (8,3 s) y pasó en la completa.
2. **TC-119 "volver atrás y otra vez adelante": falló 2 de 4** por `Test timeout of 30000ms exceeded`: falló en la corrida colgada y en la completa con 8 procesos (ahí, en `locator.textContent`); pasó sola (28,5 s, con la corrida colgada todavía abierta) y en la repetición con 1 proceso. En la corrida colgada, la foto de la página del error muestra la app vacía con los 4 conteos en 0.
   - Evidencia: `test-results/home-screen-TC-119-—-casa--020b8-in-aviso-CA-67-C-010-D-017--iphone/` (`error-context.md` y `trace.zip`, de la corrida colgada; la próxima corrida de Playwright sin `--output` la borra). Salida completa de la corrida con 8 procesos: `C:\Users\USUARIO\AppData\Local\Temp\claude\293a3372e17fa8eb\bb071061-29dd-4e4a-9bb4-7fedaeb23d0e\tasks\be81nub4i.output`.
   - Causa que sospecho, sin comprobar: carga de la máquina (L-076), agravada por la corrida colgada. El tiempo de 28,5 s sola está muy cerca del límite: conviene mirarla en la CI.

## Lecciones propuestas
- En el paquete o en la guarda del coder, prever la línea `Co-Authored-By` (p. ej. permitir `<` `>` dentro del mensaje de commit) — hoy la guarda y la atribución chocan.
- Dar a los agentes una forma de detener sus propias corridas colgadas, o poner `--global-timeout` en las corridas E2E — una corrida sin tope quedó viva y no se pudo cerrar.

## Autorrevisión
**Rondas:** 2 · **Ronda 1:** 0 ❌ → sin commits de refactor · **Ronda 2:** 0 ❌ · **Líneas en src/:** 10 (+23 contando `index.html` y `public/`; estimación del plan: ~25, `src/` ~9)

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | TDD visible | ✅ | `git log --oneline main..HEAD`: `c5e4284 test(acceptance)` → `9050662 feat(P-1)` → `16bbdcf feat(P-2)`. P-3 sin código |
| 2 | Rojo leído | ✅ | Columna "Razón del rojo"; TC-116 y la cabecera se corrieron en rojo con P-1 ya en su commit |
| 3 | Verde fresco | ✅ | `npm run build` antes de las corridas por paso; sin cambios de código desde `16bbdcf`. No pude revisar el puerto 4173 (`netstat` no permitido); el paso de rojo a verde con archivos que solo existen en esta carpeta muestra que se sirvió esta compilación. La completa pudo reutilizar el servidor de la corrida colgada, que sirve el mismo `dist/` |
| 4 | Ninguna prueba ablandada | ✅ | `git diff c5e4284..HEAD --stat -- tests` vacío |
| 5 | Sin "solo esta" ni "saltar" | ✅ | Búsqueda de `.only(` y `test.skip(` en `tests/`: 0 resultados. Las 27 omitidas son `test.fixme` anteriores (reporte del tester) |
| 6 | Alcance | ✅ | `git diff c5e4284..HEAD --stat`: `index.html`, `public/apple-touch-icon.png`, `public/manifest.webmanifest`, `src/appIcon.svg`, `src/styles.css`, todos en los archivos de P-1 y P-2 |
| 7 | Configuración sin tocar | ✅ | `playwright.config.ts`, `package.json`, `tsconfig.json`, `eslint.config.js`: sin diferencias; `vite.config.ts` no se creó (es del lote 2) |
| 8 | Interfaces exactas | ✅ | `<head>` y manifiesto copiados de §2.4 y §5.1; TC-115, TC-116 y TC-117 cabecera comparan los valores exactos |
| 9 | Caracteres especiales y banderas | ✅ | No agregué escapes ni expresiones regulares |
| 10 | Pantalla (filas 1 a 7 de design-system) | ✅ | 1–4: la pantalla no cambia (E2E completa y capturas). 5: sin CSS nuevo; los colores escritos en `theme-color` y en `appIcon.svg` los fija el plan (§2.4) y F-008 §5.1. 6: sin controles ni textos nuevos. 7: TC-117 disposición a 390 y 320 |
| 11 | Refactor acotado | ✅ | No hubo refactor |
| 12 | Sin restos | ✅ | Búsqueda de `console.log`, `TODO`, `FIXME` en `src/`: 0 resultados |
| 13 | Tamaño | ✅ | 23 líneas agregadas contra ~25 (sección "Líneas de app") |
| 14 | Saboteador | ✅ | P-1: sin `<link rel="manifest">` falla TC-115 (nombre); sin `<link rel="apple-touch-icon">`, TC-115 (ícono). P-2: sin `"display": "standalone"` falla TC-116; sin los `theme-color`, TC-117 cabecera. P-3 (sin código propio; depende de `"start_url"`): sin ese campo fallan TC-118 a TC-120. Razonado sobre las aserciones y visto en los rojos; no hice daños nuevos |
| 15 | Prueba del usuario | ✅ | "Explicación para el usuario"; no hay funciones nuevas |

STATUS: DONE
