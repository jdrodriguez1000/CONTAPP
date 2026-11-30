# Evidencia — tester, lote 2, trabajo A (VS-003)
**Fecha:** 2026-11-30 · Base: commit `339b710` · WebKit de Playwright 1.64.1 en Windows

## Estado entregado (sin la capa de colores)
| Comando | Resultado |
|---|---|
| `npm run check` | Verde |
| `npm run test:unit` | 416 en verde (6 archivos) |
| Las 8 E2E que ya existían (todas menos `colored-text.spec.ts`) | 180 en verde |
| `npx playwright test tests/e2e/colored-text.spec.ts --project=iphone --workers=1` | 49 en rojo, 3 en verde |
| `npx playwright test --project=captures` (sin `--output`) | 28 en rojo |

Patrón con `--reporter=dot --workers=1`:
`FFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFFF·FFFFF··`
Los 3 puntos son los controles de TC-080: atributos (a), textos visibles (e) y peticiones y guardado (f).

## Razones del rojo leídas
- Notación: `"painted": "(no colored-text layer)"`.
- Contrato de la capa, control de la herramienta y TC-080 (b): `getByTestId('colored-text')` esperaba 1 y recibió 0.
- Cursor y texto transparente (claro y oscuro): `fill` esperado `rgba(0, 0, 0, 0)`, recibido el color del texto. `caret`, `color` y `background` ya coinciden hoy.
- TC-080 (d), claro y oscuro: `pixels drawn by the field itself`, esperado 0, recibido 938.
- Capturas: `"(no colored-text layer)"`.
La salida de la terminal llega recortada: no leí los 49 mensajes uno por uno. Leí completos los 6 de TC-071, los 2 de TC-079, los 5 rojos de TC-080 y una parte de los demás.

## Calibración con una capa de referencia temporal (L-045)
Inyecté desde la prueba una capa hecha solo con el plan §2.3 y §5 (nada de `src/`). **Ya está retirada** (no queda `addInitScript` ni `beforeEach` en `tests/`).

| Corrida | Resultado |
|---|---|
| Referencia con la geometría que lista el plan | 51 en verde, 1 en rojo: frase de 50 a 320 px, difiere el 4,8 % de la tinta |
| + `font-kerning: none` y `font-variant-ligatures: none` en las dos capas | Las 6 de alineación: 0 % |
| Solo `font-kerning: none` en las dos capas | 52 de 52 en verde |
| Capturas con la referencia (solo kerning) | 28 de 28 en verde; revisé a la vista 2 imágenes |

Parte de tinta que difiere (límite de la prueba: 3 %; recuadro ±1 px):

| Caso | Sin `font-kerning: none` | Con él |
|---|---|---|
| "¡Hola, 2026! 😀", 390 y 320 | 0 % | 0 % |
| 100 "m", 390 y 320 | 0 % | 0 % |
| Frase de 50, 390 | 0,6 % (borde derecho 1 px) | 0 % |
| Frase de 50, 320 | **4,8 %** | 0 % |
| Capa corrida 2 px a un lado / hacia abajo | — | 60 % / 52 % (la medida falla, como debe) |

Esto es con mi referencia y la letra de Windows. No está comprobado con la implementación del coder, ni en la CI (Linux), ni en el iPhone.
