# Registro de cambios (CHANGELOG)

Versionado `X.YYY.ZZZ`: **X** mayor (cambio que rompe lo anterior: plataforma o metodología) · **YYY** menor (funcionalidad nueva compatible) · **ZZZ** parche (correcciones y ajustes). Al subir un número, los de la derecha vuelven a cero. `0.YYY.ZZZ` = en construcción; `1.000.000` = la app se usa con los niños en el celular, con los 4 grupos y sus imágenes.
Solo versionan los cambios al producto (catálogo, reglas o app); los cambios a la memoria del agente no. Cada versión lleva etiqueta git `vX.YYY.ZZZ`. Lo más reciente va arriba.

## [0.009.000] — 2026-12-04
### Agregado
- VS-006 "Instalar y usar sin internet" en producción: Contapp se agrega a la pantalla de inicio del iPhone con su nombre y el ícono «a b 1» de colores, y se abre como cualquier app, sin la barra de Safari (F-008).
- Después de abrirla una vez con internet, abre y funciona **sin internet** (modo avión o salón sin wifi), con todo lo que ya hacía; con internet trae la versión nueva en esa misma apertura; con una red que no responde, aparece en 3 s o menos. Nunca guarda lo escrito (F-009, C-010, D-055).
### Conocido
- Al publicar una versión nueva, con un wifi que falla: dos aperturas cruzadas pueden dejar el celular sin la copia, o esa apertura puede quedar sin dibujos ni conteo; con una red siempre lenta la versión nueva no llega (DT-029, DT-030 y borde que espera). Abrir en Safari la dirección de un archivo de la app daña la copia de Safari (DT-031).
- Al abrir en modo oscuro puede verse un destello blanco muy corto (borde que espera, D-058).

## [0.008.000] — 2026-12-03
### Agregado
- VS-005 "Borrar y empezar de nuevo" en producción: botón **Borrar** con un borrador en la fila del título. Vacía la palabra o frase, sus colores y los 4 conteos, y deja el cursor en el campo con el teclado abierto para escribir la siguiente (F-007). Lo borrado no se recupera y no pide confirmación.
- Si el aviso para el niño está a la vista, sigue hasta sus 5 segundos. Deshacer y rehacer no traen de vuelta lo borrado.
### Conocido
- Después de tocar Borrar, deshacer queda apagado hasta recargar la página (DT-003, aprobado).
- Con un teclado que siga componiendo una letra (chino, japonés o el dictado), la letra podría volver después de borrar (borde que espera, `VS-005.md` §6).

## [0.007.000] — 2026-12-01
### Agregado
- VS-004 "Aviso amable" en producción: si llega una letra o un acento de otro idioma (ç, è, ß, α…), escrito, pegado o compuesto, la app borra todo y muestra debajo del campo "¡Uy! Esa letra es de otro idioma. Escribe tu palabra otra vez 😊" durante 5 segundos; VoiceOver lo lee (F-006).
### Cambiado
- Antes, solo la letra de otro idioma no entraba y lo demás se quedaba, sin aviso (C-016, D-005); ahora se borra todo (D-006, D-033). Lo que no es letra (٣, invisibles, tildes sueltas, el carácter 101) sigue sin entrar en silencio.
### Conocido
- Pegar una letra con ciertos caracteres invisibles raros, o con el cuadrito de tono de piel suelto, también borra todo y muestra el aviso (DT-026, DT-027).

## [0.006.000] — 2026-11-30
### Agregado
- VS-003 "Ver cada letra en su grupo" en producción: mientras se escribe, cada carácter se pinta en el mismo campo con el color de su grupo (vocales, consonantes, números y otros); los espacios sin color y los emojis con sus propios colores (F-004).
### Conocido
- Con un guion junto a un número (teléfonos, restas) o con signos y emojis mezclados, al final de una línea los colores y el cursor pueden quedar corridos (DT-023).
- Al componer una letra sobre una selección, las fichas se atrasan un instante (DT-021).

## [0.005.000] — 2026-11-27
### Agregado
- VS-002 "Imágenes y diseño para niños" en producción: cada grupo con su dibujo al lado del número (boca que canta, rompecabezas, mano que cuenta, carita feliz) y su color, en modo claro y oscuro (F-002).
- Pantalla más compacta: con el teclado abierto se ven los 4 grupos y la línea donde se escribe, con hasta 2 líneas y 50 caracteres (F-003). Se ajusta desde 320 px de ancho.
### Cambiado
- La app se soporta desde iOS 16.4 (D-026).
### Conocido
- Bordes que esperan una slice "Ver bien en otros tamaños": pantallas más bajas o de 360 a 369 px, teclado de emojis, celular girado y otros (`VS-002.md` §6).

## [0.004.000] — 2026-11-26
### Agregado
- VS-001 "Contar en el celular" en producción (`https://contapp-tawny.vercel.app`): se escribe o pega una palabra o frase y la app muestra al instante cuántas vocales, consonantes, números y otros caracteres tiene (F-001).
- Letras de otros idiomas, números de otros alfabetos e invisibles no entran, sin aviso; tope de 100 caracteres en silencio; al recargar o volver atrás, todo vacío (D-017).
- Tildes sueltas sobre algo que no es letra no entran (D-018); solo la tecla de número y el emoji pasan completos.
### Conocido
- Deshacer y rehacer dejan de funcionar después de la primera corrección del campo, hasta recargar (DT-003).

## [0.003.000] — 2026-11-26
### Agregado
- VS-001 definida y aprobada: F-001 (42 casos de prueba), sistema de diseño C2 "Pizarra con fichas" con modo claro y oscuro, stack (D-011) y plan en 5 lotes.
- Reglas C-014 (letras en dos piezas), C-015 (caracteres raros y tilde suelta) y C-016 (pegar texto mezclado); A-001: los espacios ocupan lugar en los 100.
### Cambiado
- Letra de otro idioma desde VS-004: mensaje amable y se borra todo el texto (D-006). El carácter 101 se ignora en silencio; se retira F-005 (D-007).

## [0.002.000] — 2026-11-25
### Agregado
- Definición del producto (Fase 0): reglas de conteo C-001 a C-013, supuesto A-001 (largo máximo de 100 caracteres), catálogo de grupos GRP-001 a GRP-004 y roadmap VS-001 a VS-006.

## [0.001.000] — 2026-11-25
### Agregado
- Proyecto creado desde VEGU 2.0.
