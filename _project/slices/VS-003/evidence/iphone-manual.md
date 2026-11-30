# VS-003 — P-8: comprobación en el iPhone del usuario

- **Fecha:** 2026-11-30
- **Preview:** `https://contapp-git-feature-vs-00-07c853-jdrodriguez1000-8207s-projects.vercel.app`, commit `3dc3757` (la app es la misma de `b55b99f`: después solo entraron documentos).
- **Configuración:** iPhone con Safari, la de D-009 (barra abajo, teclado en español, corrector y sugerencias apagados).
- **Lista:** la del plan §3 P-8, más tres puntos que se agregaron: "pingüino" al final de un texto largo (g y p completas), borrar mientras la burbuja está abierta (D-029) y que el cambio de modo sea sin parpadeo (designer, lote 4).

| # | Punto | Claro | Oscuro |
|---|---|---|---|
| 1 | Teclado real: `pingüino` (Vocales no sube hasta soltar la ü), `Mamá`, `¡Hola, 2026! 😀`, "pingüino" al final de un texto largo, borrar mientras se compone | Sí | Sí |
| 2 | Teclado "123": `a1b2`, números en naranja | Sí | Sí |
| 3 | 1️⃣ como emoji, sin morado, +1 en Otros | Sí | Sí |
| 4 | Selección legible sobre el resaltado | Sí | Sí |
| 5 | Cursor en el color del texto | Sí | Sí |
| 6 | 8 líneas con desplazamiento, sin colores corridos ni letras dobles | Sí | Sí |
| 7 | Cambio de modo con la app abierta, sin parpadeo, texto y conteos iguales | Sí | Sí |
| 8 | Teclado abierto con la frase de 50: 4 grupos y la línea donde escribe a la vista | Sí | Sí |

**Resultado:** el usuario informa "todo salió bien" en los 8 puntos (2026-11-30). **Fotos:** el Manager no las recibió; este registro se basa en lo que informa el usuario. Si las envía, se guardan aquí como `p8-<punto>-<modo>.jpg`.

**Consecuencia:** ningún bloqueante. El punto 4 pasa, así que no hay borde que espera por "texto seleccionado". Se confirma con el teclado real lo de `findPending` sin espera al solo borrar (plan §5.2, D-029).
