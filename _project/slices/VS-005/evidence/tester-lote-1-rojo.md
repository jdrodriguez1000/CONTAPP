# VS-005 — Lote 1, trabajo A: el rojo y los controles (tester, 2026-12-02)

Corridas **sin** la app cambiada (rama `feature/VS-005-borrar-todo`, línea base 124a39f) y con una referencia temporal escrita solo desde el plan §2.3 (ya retirada; los dos archivos `zz-*` quedan vacíos o sin uso, ver el reporte).

## E2E `iphone` completa, sin referencia (`--workers=3`, reporter compacto)
`SUMMARY passed=154 failed=273 skipped=27` (454 = 415 de la línea base + 12 nuevas de `clear-button.spec.ts` + 27 saltadas de DT-023).

| Razón del rojo (primera línea del error) | Pruebas |
|---|---|
| `visible text: <qué>` · esperado `Contapp Borrar Escribe una palabra o frase …`, recibido sin `Borrar` (vía `expectScreenNotice`) | 257 |
| `expect(locator).toHaveCount(1)` de `getByRole("button", { name: "Borrar", exact: true })` (TC-100, 2) | 2 |
| `the button of the page` · `toHaveCount(1)` de `clear-button` (TC-100 por ancho, 4) | 4 |
| `toMatchAriaSnapshot`: no existe `title-row` (TC-100, 2) | 2 |
| `toBeVisible` de `clear-button` (presionado, 2) | 2 |
| `after the first Tab`: el foco cae en `text-field`, no en `clear-button` (2) | 2 |
| TC-001 y TC-060: texto visible exacto sin `Borrar` | 2 |
| TC-061 espacios: `the title row` · `toHaveCount(1)` (2; antes agotaban el tiempo, corregido a fallar rápido) | 2 |

Las 154 que pasan son pruebas viejas que no pasan por `expectScreenNotice` ni miran el título (medidas de fichas, colores, capa de letras pintadas, escritura y red). Ninguna de las nuevas o reescritas pasa.

## Capturas `captures`, `--grep f007`, sin referencia
`passed=0 failed=26`: 20 por `toBeVisible` de `clear-button`, 4 por texto visible del aviso sin `Borrar` (estado 4) y 2 por foco (estado 7).

## Con la referencia (solo para probar las pruebas)
- `clear-button.spec.ts`: 12 de 12 en verde. `screen.spec.ts` + `didactic-screen.spec.ts`: 53 de 53. `notice.spec.ts --grep TC-093`: 6 de 6. Capturas `f007`: 26 de 26 (vista revisada: `f007-estado-1-con-texto-390x844-claro.png`).
- Daños, uno por corrida, cada uno en rojo por su razón: alto 44 (`height of the button: 44px`, fila 44, `bottom 52`); fondo `#2F7B43` (`backgroundColor`); sin `:active` (el fondo queda `rgb(255, 221, 85)`); sin foco (`outlineStyle: auto`, offset `0px`); letra siempre 20 px (359 px: `18px` esperado, `20px` recibido); margen del título (`centers: button 36, title 32`, `margins ["0px","0px","8px","0px"]`); `<svg>` sin `aria-hidden` (`Received: null`); texto `Borrar todo` (TC-100 y TC-060); `aria-label` (no hay botón con nombre exacto `Borrar`); un `<button>` oculto de más (`controls of the page: no notice`).
