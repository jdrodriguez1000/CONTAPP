# Comprobación temprana en el iPhone — lote 2 (plan §2.5)

- **Fecha:** 2026-12-01
- **Quién:** el usuario, en su iPhone con Safari (D-009).
- **Dirección:** https://contapp-git-feature-vs-00-a77517-jdrodriguez1000-8207s-projects.vercel.app (preview de la rama; commit `2c1b438`, CI 46698263506 en verde).
- **Sin fotos.** Evidencia: las palabras del usuario.

> "hice la comprobacion en el celular y esta funcionando tal como se espera"

| # | Prueba pedida | Resultado dicho por el usuario |
|---|---|---|
| 1 | `casa` + "ç": el mensaje completo debajo del campo, con el teclado abierto | Funciona como se espera |
| 2 | El mensaje se va solo a los 5 s, más o menos (A-002) | Funciona como se espera |
| 3 | Con el mensaje a la vista, escribir `sol`: entra y se pinta | Funciona como se espera |
| 4 | VoiceOver: lee el mensaje una vez, con la carita al final; otra "ç" antes de que se vaya → lo vuelve a leer (riesgo R-2) | Funciona como se espera |
| 5 | Con el teclado cerrado sigue cerrado; tocar el mensaje no hace nada | Funciona como se espera |

**Límite de esta evidencia:** es una confirmación general del usuario, sin captura ni respuesta punto por punto. El punto 4 (VoiceOver repite un texto idéntico, R-2) y el punto 1 del lote 1 (el teclado sigue abierto) quedan confirmados solo por esa frase; se vuelven a mirar en P-9 (TC-099).
