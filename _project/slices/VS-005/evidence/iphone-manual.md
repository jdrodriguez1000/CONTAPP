# Comprobación en el iPhone del usuario — P-9 (lote 3)
**Fecha:** 2026-12-03 · **Quién:** el usuario, en su iPhone con Safari · **Preview:** https://contapp-git-feature-vs-00-9e6f86-jdrodriguez1000-8207s-projects.vercel.app (código de la app de `7f756a5`, CI 47128665535 en verde; la preview estable apuntaba a `e06597c`, que solo agrega documentos)

Lista escrita antes de construir (plan §3, P-9). Respuesta del usuario: "todas las pruebas funcionaron como lo describes"; su única duda fue el punto 6, donde no vio zoom ni lupa, que es el resultado esperado.

| # | Qué se miró | Resultado |
|---|---|---|
| 1 | Seguir escribiendo: "casa" → Borrar → "sol" sin tocar el campo | ✅ Vacío, 0/0/0/0, teclado abierto; "sol" da 1/2/0/0 |
| 2 | Con el teclado cerrado → Borrar | ✅ Se abre el teclado con el cursor en el campo vacío |
| 3 | Teclado abierto con la frase de 2 líneas | ✅ Botón, línea de escritura y las 4 fichas completas |
| 4 | Dedo quieto sobre Borrar | ✅ Se oscurece, sin gris del iPhone |
| 5 | Aviso a la vista ("ç") → Borrar | ✅ Vacío; el aviso sigue y se va solo a los ≈ 5 s |
| 6 | Dos toques rápidos y toque largo | ✅ **No** se agranda la pantalla y **no** aparece lupa ni menú |
| 7 | VoiceOver | ✅ Dice "Borrar, botón" y al activarlo borra |
| 8 | Un niño (criterio del usuario, CA-62) | ✅ |

## Consecuencias según el plan (P-9, "Terminado cuando")
- Ningún bloqueante (1, 2, 3 y 5 bien): no hay mini-lote.
- Punto 4 cambia de color: P-5 del diseño (§5.7) no hace falta.
- Punto 6 sin zoom: no se agrega `touch-action: manipulation`; el borde queda para la slice "Ver bien en otros tamaños". Toque largo sin lupa ni menú: nada que anotar.

## Fotos
El usuario confirmó los resultados de palabra y **no entregó fotos** (la lista las pedía en los dos modos). Queda como en VS-004 (D-047, "aceptada sin fotos"); A-001 sigue abierto con su foto propia.
