# Comprobación temprana en el iPhone — lote 1 (plan §2.5)

- **Fecha:** 2026-12-01
- **Quién:** el usuario, en su iPhone con Safari (D-009).
- **Dirección:** https://contapp-git-feature-vs-00-a77517-jdrodriguez1000-8207s-projects.vercel.app (preview de la rama; commit `c13c396`, CI 46669634627 en verde).
- **Sin fotos:** el usuario no tuvo forma de tomarlas y pidió usar sus palabras como evidencia.

> "realice las tres pruebas y funcionaron correctamente, no tuve forma de tomar fotografia pero utiliza mis palabras coo evidencia."

| # | Prueba | Resultado dicho por el usuario |
|---|---|---|
| 1 | Escribir `casa`, mantener la tecla "c" y elegir "ç": se borra todo, 4 conteos en 0, teclado abierto | Funcionó correctamente |
| 2 | Escribir `casa`, seleccionar toda la palabra y pegar `façade`: se borra todo | Funcionó correctamente |
| 3 | Escribir `casa` y pegar "٣": no pasa nada y `casa` se queda | Funcionó correctamente |

**Límite de esta evidencia:** es la palabra del usuario, sin captura. En el punto 1 no se confirmó por separado que el teclado siguiera abierto. Se vuelve a mirar en la comprobación del lote 2 y en P-9.
