# Comprobación temprana en el iPhone — lote 2 (plan §2.5)
**Fecha:** 2026-12-03 · **Quién:** el usuario, en su iPhone con Safari · **Preview:** https://contapp-git-feature-vs-00-9e6f86-jdrodriguez1000-8207s-projects.vercel.app (commit de la app 8d5333f, CI 47117579658 en verde)

| # | Qué se miró | Resultado (palabras del usuario, resumidas) |
|---|---|---|
| 1 | "casa" con el teclado abierto → Borrar | ✅ Se borró todo, el teclado siguió abierto y escribió la palabra nueva sin tocar el campo |
| 2 | "casa", teclado cerrado tocando fuera → Borrar | ✅ El teclado se volvió a abrir con el cursor en el campo |
| 3 | Dedo sobre Borrar sin soltar | ✅ El botón se oscurece (no reportó recuadro gris; se confirma en P-9) |
| 4 | VoiceOver | ✅ Dice "Borrar, botón" |

Conclusión: la técnica de P-3 (`mousedown` + `preventDefault` y `focus()` en el `click`) funciona en el iPhone real. No hace falta el plan B de P-5 para el presionado. La comprobación completa sigue siendo P-9 (lote 3).
