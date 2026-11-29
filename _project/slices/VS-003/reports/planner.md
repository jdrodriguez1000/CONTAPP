# VS-003 — Plan

# Reporte del planner — VS-003
**Fecha:** 2026-11-29

## Resumen
Plan en `_project/slices/VS-003/plan.md`: los 8 pasos del esbozo aprobado (P-1 a P-8), sin agregar, partir ni juntar, en **4 lotes**:
- lote 1: P-1 y P-2, pruebas de DT-010 y el grupo de cada carácter (~55 líneas);
- lote 2: P-3, la capa de colores (~60 líneas);
- lote 3: P-4 y P-5, editar, componer y desplazarse (~35 líneas);
- lote 4: P-6, P-7 y P-8, cambio de modo, versión publicada e iPhone (0 líneas).

Riesgo esperado: **Alto (2)** en los lotes 1 a 3 y **Bajo** en el 4. Cero dependencias nuevas.

**Técnica elegida para pintar dentro del campo: una "capa de colores" encima del `<textarea>`.**
- El campo de verdad no cambia de elemento ni de atributos. Su texto se vuelve transparente (`-webkit-text-fill-color`) y el cursor queda en `--color-text`, como aprobó el usuario.
- Encima va un `<div aria-hidden="true">` del mismo tamaño y la misma letra, que no recibe toques. Cada carácter va en un `<span>` del color de su grupo, y la capa se desplaza junto con el campo.
- Teclado, cursor, selección, pegar, deshacer, el corrector apagado y la composición de tildes siguen siendo del navegador.

Comparé 3 opciones (plan §2.3):
- `contenteditable`: cambia el elemento del campo y pierde el deshacer nativo;
- CSS Custom Highlight API: no llega al texto de un `<textarea>`.

Como la elegida **no cambia el elemento del campo ni agrega dependencias**, no hizo falta bloquear. Su riesgo (colores corridos respecto de su letra) tiene una prueba automática píxel a píxel y una comprobación temprana con 3 fotos en el iPhone al cerrar el lote 2.

## Librerías verificadas
| Librería | Versión | Fuente (ID de Context7) | Para qué |
|---|---|---|---|
| — (ninguna nueva) | — | — | — |
| Documentación de la plataforma web (MDN) | vigente (2026-11-29) | `/mdn/content` | `caret-color` (`auto` = color del texto), `-webkit-text-fill-color`, `InputEvent.isComposing` y su constructor, y que el Custom Highlight API marca `Range` de nodos del DOM |
| @playwright/test (ya instalada) | 1.64.1 | `/microsoft/playwright` | `locator.dispatchEvent` y `keyboard.insertText`. No existe una función para simular un teclado que compone, por eso TC-083 se simula con eventos |
| Compatibilidad de navegadores | — | `/mdn/browser-compat-data` | **Sin resultado:** no devolvió la versión de Safari del Custom Highlight API. No hace falta: esa opción se descarta por otra razón |

## Piezas del stack por decidir
- Ninguna.

## Lo que debe hacer el usuario
- **Antes de empezar:** aprobar el plan y responder las preguntas de abajo.
- **Al cerrar el lote 2 (P-3):** 3 fotos en su iPhone, unos 5 minutos (plan §2.5):
  - `¡Hola, 2026! 😀` de cerca;
  - el cursor en medio de una frase;
  - una palabra seleccionada.
- **Lote 4 (P-8):** la lista completa de TC-082, 8 puntos en claro y en oscuro, con fotos.
- **Lote 4 (P-7), solo si pasa:** apagar la barra de Vercel en las previews.
- **Al final:** aceptar la preview y el mensaje de fusión.

## Preguntas para el usuario
1. **¿Aprueba la técnica de la "capa de colores" encima del campo?**
   - **Recomendación:** sí. Es la única de las 3 opciones que no cambia el campo. Todo lo que hoy funciona (teclado, cursor, pegar, deshacer, tildes, corrector apagado) lo sigue haciendo el navegador. No agrega librerías.
   - **Contra:** el texto queda dos veces en la página: invisible en el campo y pintado en la capa. Las dos tienen que coincidir al píxel; si no, un color se ve corrido de su letra. Además, 3 pruebas viejas que leen el texto de toda la pantalla cambian para no contar la capa (plan §7).
   - **Suposición:** con la misma letra, el mismo relleno y la misma forma de partir líneas, Safari dibuja las dos capas en el mismo lugar. Lo mide una prueba automática y lo confirman sus fotos del lote 2.
2. **Si las fotos del lote 2 muestran los colores corridos unos píxeles a un lado, ¿aprueba desde ya un ajuste que solo aplica en el iPhone?** El CSS exacto está en P-3: `@supports (-webkit-touch-callout: none)`, con el corrimiento medido en la foto.
   - **Recomendación:** sí, para no parar la slice por una corrección de 1 línea.
   - **Contra:** es una condición propia de Safari del iPhone, que las pruebas del computador no pueden ver. Solo la confirma la foto repetida.
   - **Suposición:** si existe un corrimiento, es el mismo en todo el campo (un relleno interno del iPhone). Si no se corrige con eso, la slice se detiene y el Manager le consulta antes del lote 3.
3. **DT-019 (L-057):** el lote 2 toca `tests/e2e/field-helpers.ts`, y DT-019 (quitar el `export` de `numberRow`, más el tipo `Key` de `group-helpers.ts`) dice "al tocar otra vez esas ayudas".
   - **Recomendación:** dejarla fuera, como usted decidió el 2026-11-29 (solo entra DT-010). El plan no la incluye.
   - **Contra:** son 2 líneas de pruebas y nivel Bajo. Se podrían hacer de paso.
   - **Suposición:** DT-019 se atiende con DT-020, como dice su fila.

## Decisiones o lecciones propuestas
- **Decisión (al aprobar el plan):** las letras se pintan con una capa `colored-text` (`aria-hidden`, `pointer-events: none`) encima del `<textarea>`, que no cambia. El texto del campo va con `-webkit-text-fill-color: transparent` y el cursor en `caret-color: var(--color-text)`. La capa se arma con `textContent`, nunca con `innerHTML`, y se desplaza junto con el campo. Se descartan `contenteditable` y el Custom Highlight API. Por qué: conserva todo lo de F-001 y no agrega dependencias.
- **Decisión (cambio de comportamiento de F-001, pedido por CA-33):** mientras el teclado compone una letra, los conteos muestran los del texto ya aceptado. Hoy suman la letra a medio componer. Por qué: es lo que dice CA-33, "los conteos no cambian hasta que entra".
- **Decisión (regla técnica de "lo que el iPhone dibuja como emoji"):** `isEmoji` = el carácter trae U+FE0F, U+20E3 o un carácter con la propiedad `Emoji_Presentation` o `Regional_Indicator`. Así © sin selector va en morado y ©️ con selector conserva sus colores. ❤ y ☺ sin selector siguen como borde que espera, y siempre suman 1 en Otros. Por qué: es una aproximación verificable que cubre todos los casos claros de F-004.
- **Glosario (`project-context` §2), términos nuevos:**
  - "Capa de colores" → `colored-text` (elemento) · `coloredText.ts` (módulo);
  - "Letra pintada" → `char--<grupo>` (CSS), y `char--emoji` para el emoji;
  - "Carácter clasificado" → `ClassifiedCharacter` / `classifyCharacters`;
  - "Letra a medio componer" → `pending`.

  Recoge las propuestas `coloredText` del architect y `char--<grupo>` del designer.
- **Lección:** para pintar letras sueltas en un campo de texto sin cambiarlo, se pone una capa con la misma geometría encima y se prueba su alineación comparando píxeles. La tolerancia se calibra con un corrimiento inyectado a propósito, que debe hacer fallar la prueba. Por qué: la alineación es el único riesgo nuevo, y una prueba que nunca falla no lo vigila (L-045).

STATUS: DONE
