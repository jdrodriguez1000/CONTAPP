# VS-006 — P-10: comprobación en el iPhone del usuario

**Fecha:** 2026-12-04 · **Dispositivo:** iPhone del usuario, iOS 26, Safari (D-009) · **Dirección:** preview estable de la rama (`contapp-git-feature-vs-00-9c11c6-…vercel.app`) · **Commits:** puntos 1 a 12 sobre `a042c0d`; punto 13A sobre `84e363a` (versión de prueba temporal "Contapp 2", plan Q-3, opción A aprobada por el usuario); 13B a 16 sobre `36e3890` (revert: mismo árbol que `a042c0d`).
**Anotó:** el Manager, con las respuestas del usuario en la sesión. Fotos y grabaciones: en el iPhone del usuario (pendiente copiarlas a `evidence/iphone/` si el usuario las pasa).

| # | Punto | Resultado | Caso |
|---|---|---|---|
| 1 | Ícono viejo eliminado; no queda ninguno | Sí | `VS-006.md` §3 |
| 2 | Agregar: propone `Contapp` y el dibujo «a b 1»; "Abrir como app web" encendido | Sí | CA-63, TC-121 |
| 3 | En la pantalla de inicio se lee `Contapp` completo; un niño lo reconocería | Sí | F-008 §5.11 |
| 4 | Abrir desde el ícono con internet: sin barra; hora negra en claro y blanca en oscuro; título y `Borrar` completos | Sí (claro y oscuro) | CA-64, CA-65 |
| 5 | Destello blanco al abrir en oscuro | No se percibe a simple vista (el usuario no está seguro); grabación guardada. Borde que espera (D-058), no bloquea | F-008 §5.5, R-3 |
| 6 | Teclado con la frase de 2 líneas: `Borrar`, la línea y las 4 fichas a la vista; barra ⌃ ⌄ Listo | Sí (claro y oscuro) | CA-65, TC-117 |
| 7 | `casa` → 2/2/0/0 pintada; "ç" borra todo y avisa; `Borrar` | Sí | CA-66 |
| 8 | Otra app y volver: sigue `casa`; cerrar y abrir: vacía, 0/0/0/0 | Sí | CA-67, TC-119 |
| 9 | VoiceOver dice "Contapp" al tocar el ícono | Sí | F-008 §5.11 |
| 10 | Modo avión: abre con la pantalla completa y las 4 imágenes, en 3 s o menos | Sí (claro y oscuro) | CA-70, CA-74 |
| 11 | Sin internet: `casa`, `pingüino` (4/4/0/0), "ç" con aviso, `Borrar`; ningún mensaje de conexión | Sí | CA-71, CA-73 |
| 12 | Wifi sin internet: abre en 3 s o menos | **No se pudo** (sin otro celular para compartir wifi sin datos). Respaldo: TC-127 automática | CA-74, TC-127 |
| 13A | Versión nueva "Contapp 2": se ve en la primera apertura con internet; en modo avión sigue "Contapp 2" | Sí | CA-75, TC-129 |
| 13B | Vuelve la versión de siempre: con internet se ve "Contapp" | Sí | CA-75, TC-129 |
| 14 | Sin el interruptor: abre en Safari con barra y funciona (`casa` → 2/2/0/0); reinstalado con el interruptor encendido | Sí | CA-64, CA-69 |
| 15 | Íconos oscuros o tintados | No aplica (el usuario no los usa) | Borde que espera |
| 16 | ¿La usaría así en clase, con y sin internet? | Sí, la usaría | CA-69, CA-76 |

**Terminado (plan P-10):** puntos 1 a 14 y 16 con resultado; 12 y 15 no se pudieron o no aplican (permitido). Ningún bloqueante (2, 4, 7, 8, 10, 11 y 13 en sí).
