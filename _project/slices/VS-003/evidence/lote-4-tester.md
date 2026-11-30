# VS-003 — Lote 4 — Evidencia del tester (trabajo A)
**Fecha:** 2026-11-30 · **Commit de partida:** f096452 · **Equipo:** Windows, WebKit (iPhone 13)

## Corridas
| Comando | Resultado |
|---|---|
| `npx playwright test tests/e2e/colored-text.spec.ts --project=iphone` (antes de mover `changeMode` y `expectReadOnce` a las ayudas) | 125 / 125 en verde, 1,4 min, 1 proceso |
| `npx playwright test --project=captures` | 60 / 60 en verde, 3,0 min (64 imágenes, 8 del estado 8) |
| `npm run test:e2e -- --reporter=dot` (estado final) | **286 en verde / 19 en rojo**, 12,9 min, 8 procesos |
| Los 6 archivos de esos rojos, con `--workers=1` (estado final) | 136 / 136 en verde, 8,2 min |
| `npm run test:unit` | 461 / 461 en verde |
| `npm run check` (estado final) | sin errores |
| `npx playwright test --project=published --list` | 12 pruebas listadas; **no se ejecutaron** |

## Demostración L-045 de TC-078
Línea temporal (ya retirada) en las 2 pruebas principales:
`.char--vowel { color: rgb(198, 40, 40) !important; }` (el rojo del modo claro).

Resultado: **2 de 2 en rojo**. Mensaje: `the colors of the screen are the ones of dark mode`.
Lo único distinto en la comparación son las 2 vocales:

```
-       "color": "rgb(255, 123, 114)",   (esperado en oscuro)
+       "color": "rgb(198, 40, 40)",     (recibido: se quedó en claro)
```

- La prueba que empieza en claro falla al pasar a oscuro.
- La que empieza en oscuro falla en la primera lectura, antes de cambiar.

Quedan 6 controles permanentes en `colored-text.spec.ts`, en verde: vocal pintada, número,
borde, imagen o cursor fijos en claro (la prueba falla al pasar a oscuro) y página
recargada (se pierde la marca).

## Margen de la medida de alineación (la usa TC-074 publicada)
Registro temporal (ya retirado), `"¡Hola, 2026! 😀"`:

| Ancho | Píxeles de tinta (campo / capa) | Diferencia del recuadro (se permite 1 px) | Píxeles distintos (se permite 3 %) |
|---|---|---|---|
| 390 | 1197 / 1197 | 0 px | 0 % |
| 320 | 1197 / 1197 | 0 px | 0 % |

## Los 19 rojos de la corrida completa con 8 procesos
| Archivo | Pruebas | Cuántas |
|---|---|---|
| `didactic-screen.spec.ts` | TC-063 (4), TC-064 con "0", "9" y "10" | 7 |
| `foreign-letters.spec.ts` | TC-016, TC-017 (3) | 4 |
| `group-look.spec.ts` | TC-053, TC-054 (2) | 3 |
| `max-length.spec.ts` | TC-021 (3) | 3 |
| `screen.spec.ts:231` | P-3, el campo crece letra por letra | 1 |
| `typing.spec.ts:129` | TC-024 | 1 |

- En el resumen filtrado de la salida, 18 muestran tiempo de prueba agotado (30 s) y
  TC-024 muestra `Timeout 5000ms exceeded while waiting on the predicate`.
- Ninguna de `colored-text.spec.ts` falló.
- Los 6 archivos pasan completos con 1 proceso.
