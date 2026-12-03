# Supuestos del proyecto
**Última actualización:** 2026-12-03
**Último ID usado:** A-003

> **Reglas del archivo:**
> - Un supuesto es un **valor del dominio** que se usa sin estar confirmado (una tasa, un límite, un plazo). Las decisiones de diseño o técnicas van en `decisions.md`.
> - Tablas por categoría con: `ID` · `Supuesto` · `Valor` · `Unidad` · `Fuente` · `Fecha` · `Estado` · `Confianza` · `Revisar el` · `Dónde se usa` (regla o ID donde se aplica: `C-XXX`, `F-XXX`…).
> - Estados: `Propuesto` (referencia del agente) · `Validado` · `Por validar con experto` · `Obsoleto` (sale del archivo). Confianza: Alta / Media / Baja.
> - **Solo supuestos activos.** Si un valor cambia, se actualiza la fila; el anterior queda en git y el commit de cierre lista `A-XXX: anterior → nuevo — motivo` (`git log --grep "A-XXX"`).
> - Un cambio que altere conclusiones del modelo genera además una decisión `D-XXX`.
> - Antes de usar o proponer un valor, revisar si ya existe; nunca inventar uno distinto al vigente.
> - Supuestos con `Revisar el` vencido se reportan en `progress.md` como pendientes.

## Presentación en pantalla
| ID | Supuesto | Valor | Unidad | Fuente | Fecha | Estado | Confianza | Revisar el | Dónde se usa |
|---|---|---|---|---|---|---|---|---|---|
| A-001 | Largo máximo del texto que se puede escribir, para que el resultado quepa en la pantalla del celular | 100 | caracteres (un emoji cuenta como 1; los espacios **sí** ocupan lugar; al pegar de más entra el comienzo hasta 100, sin aviso — D-007) | Propuesta del Manager, aceptada por el usuario; confirmada en su iPhone el 2026-11-26 (una frase de 100 caracteres ocupa 4 líneas del campo y nada se corta) | 2026-11-26 | Validado | Alta | Al ver las fichas con imagen de VS-002 en el celular | `edge-cases` §3, F-001 |
| A-002 | Tiempo que el aviso para el niño se ve en pantalla antes de irse solo | 5 | segundos (máximo fijado por el usuario: 5) | Propuesta del architect dentro del máximo del usuario; confirmada por el usuario en su iPhone (TC-099, P-9: "se va solo mas o menos en 5 segundos") | 2026-12-01 | Validado | Alta | Si un niño no alcanza a leerlo | F-006 (CA-39, TC-091), D-033, D-034 |
| A-003 | Tiempo máximo que la app espera a una red que no responde (wifi conectado sin salida a internet) antes de abrir con la copia guardada | 3 | segundos | Propuesta del architect (un adulto con un niño delante espera unos 3 s antes de pensar que algo falló), aprobada por el usuario el 2026-12-03 | 2026-12-03 | Validado | Media | Al probarlo en el iPhone (TC-129) | F-009 (CA-74, TC-127) |
