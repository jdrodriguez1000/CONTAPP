# Lote 1 — VS-005
**Fecha:** 2026-12-02 · **Rama:** feature/VS-005-borrar-todo

## Pasos construidos
| Paso | Commits (test → feat → refactor) | Casos de prueba cubiertos | Razón del rojo |
|---|---|---|---|
| P-1 | `4ebfc3e` test(acceptance) del tester → `63c9128` feat(P-1) → sin refactor (nada que limpiar) | TC-100 (12 pruebas de `clear-button.spec.ts`), TC-001, TC-060, TC-061 (espacios), estados 1, 2, 3, 4, 5, 7 y 8 de F-007 | Tomado del reporte del tester y de la verificación del Manager (273 en rojo / 154 / 27 saltadas): `toHaveCount(1)` de `getByRole("button", { name: "Borrar", exact: true })` = 0; foco tras Tab en `text-field` y no en `clear-button`; texto visible sin `Borrar`. **No** repetí el rojo yo: edité antes de correrlo; lo declaro como no verificado por mí |

## Explicación para el usuario
### P-1 — El botón en la pantalla
Ahora hay un botón verde con la palabra `Borrar` y un borrador dibujado, a la derecha de "Contapp", en la misma fila. Mide al menos 56 píxeles de alto, así que un dedo (o el de un niño) lo toca fácil. Mientras el dedo está encima se oscurece, y con el teclado de un computador se ve un aro alrededor. Todavía no borra nada: eso llega en el lote 2. Archivos: `index.html` (la fila y el botón), `src/styles.css` (colores y medidas, todos con nombres del sistema de diseño, nunca valores sueltos). `src/main.ts` no se tocó.

## Estado de las pruebas
- Cierre del lote: revisión estática ok (`npm run check`) · unitarias 628/628 (`npm run test:unit`) · E2E completa `npm run test:e2e` 427 en verde, 27 saltadas (las mismas del rojo), 0 fallas · capturas `npx playwright test --project=captures --output=_project/slices/VS-005/evidence/capturas/lote-1`: 100/100 (26 f007 y las viejas) · `clear-button.spec.ts` 12/12.
- La carpeta `evidence/capturas/lote-1/` quedó sin agregar a git (no se pidió commitearla).

## Variables de entorno nuevas
- Ninguna.

## Desviaciones del plan
- Ninguna de comportamiento. Nota de proceso: el guarda de comandos bloquea `<` y `>`, así que el commit `63c9128` va **sin** la línea `Co-Authored-By` de la atribución.

## Fallo sin explicar
Ninguno.

## Lecciones propuestas
- El guarda de Bash del coder no deja escribir la línea `Co-Authored-By: … <correo>` en un commit (lleva `<` y `>`): el Manager decide si se ajusta el guarda o se omite la línea.
- Escribir el código antes de correr el rojo me impidió leer yo mismo la aserción que falla; correr primero el archivo de pruebas, y recién después editar.

## Autorrevisión
**Rondas:** 1 · **Ronda 1:** 1 ❌ (punto 2, que no corrige un refactor: es un hecho pasado) · **Ronda 2:** no hizo falta · **Líneas en src/ + index.html:** 59 agregadas / 4 quitadas (estimación del plan: ~60)

| # | Punto | Resultado | Evidencia |
|---|---|---|---|
| 1 | TDD visible | ✅ | `git log --oneline main..HEAD`: `4ebfc3e` test(acceptance) → `63c9128` feat(P-1); el paso es de pantalla y usa el rojo del tester |
| 2 | Rojo leído | ❌ | No lo corrí yo antes de construir; uso las aserciones del reporte del tester y la verificación del Manager (tabla de arriba). Queda a decisión del Manager |
| 3 | Verde fresco | ✅ | Todas las corridas fueron después de la edición, con `playwright` levantando el servidor de Vite del proyecto; `check`, `test:unit`, `test:e2e` y capturas corridos tras el commit |
| 4 | Ninguna prueba ablandada | ✅ | `git diff 4ebfc3e..HEAD --stat -- tests` vacío: el feat no tocó pruebas |
| 5 | Sin `.only`/`.skip` nuevos | ✅ | Búsqueda en `index.html`: 0; el feat solo tocó `index.html` y `src/styles.css`. Las 27 saltadas ya estaban en el rojo (mismo número) |
| 6 | Alcance | ✅ | `git diff main...HEAD --stat -- src index.html`: solo `index.html` y `src/styles.css`, ambos en el mapa de P-1 |
| 7 | Sin configuración tocada | ✅ | `git diff 4ebfc3e..HEAD --stat -- playwright.config.ts package.json` vacío |
| 8 | Interfaces exactas | ✅ | `data-testid` `title-row` y `clear-button`, texto `Borrar`, SVG y tres `path` copiados del plan §2.3; 12/12 de TC-100 lo confirman |
| 9 | Escapes y banderas | ✅ | No hay caracteres especiales ni expresiones regulares nuevas |
| 10 | Pantalla (design-system §9, filas 1 a 7) | ✅ | 1 estructura: título → botón; 2 texto `Borrar` exacto; 3 estados: reposo, presionado, foco (los de este lote); 4 no aplica; 5 solo `var(--…)`, ningún color ni tamaño a mano; 6 56 px, nombre accesible por el texto, ícono `aria-hidden`; 7 320, 359, 360 y 390 px en TC-100 y capturas |
| 11 | Refactor acotado | ✅ | No hubo commit de refactor |
| 12 | Sin `console.log`/TODO/código comentado | ✅ | Búsqueda en `index.html`: 0; el diff de CSS solo agrega comentarios de sección (`/* TitleRow */`, `/* ClearButton */`) |
| 13 | Tamaño | ✅ | `git diff --shortstat 4ebfc3e..HEAD -- src index.html`: +59/−4; estimación ~60 |
| 14 | Prueba del saboteador | ✅ | Quitar `background: var(--color-primary)` → falla TC-100 "con casa" (estilo del botón); quitar `.clear-button:active` → falla TC-100 presionado; quitar `.clear-button:focus-visible` → falla TC-100 con foco. Por razonamiento a partir de las aserciones del tester: **no las ejecuté** |
| 15 | Prueba del usuario | ✅ | Ver "Explicación para el usuario" |

STATUS: DONE
