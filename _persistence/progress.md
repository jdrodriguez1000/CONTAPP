# Progreso del proyecto
**Última actualización:** 2026-12-04 · **Versión del producto:** 0.009.000

> **Reglas del archivo:** gerencial, no acumulativo: se **reemplaza** en cada cierre (historial en git). Máx. **50 líneas**. Estructura fija: Última actualización · Dónde estamos · Última sesión · En curso · Próximos pasos (desde `tasks.md`) · Bloqueos / pendientes del usuario.

## Dónde estamos
- **Proyecto cerrado el 2026-12-04** con el roadmap completo (Fase 0 ✓ · VS-001 a VS-006 ✓). Producción: `https://contapp-tawny.vercel.app` (v0.009.000). Página de avance: `https://claude.ai/artifact/GkYgfLAmdVDan5trEmSDhE` (D-019).
- **Informes de cierre (D-062):**
  - Patrocinador: `_project/stakeholder-report.html` → `https://claude.ai/artifact/6iyQrq43SG8JBRrGpiU165` (slug `2e59f3de-21d0-4750-ae08-ef3ad6ac3b8e`).
  - Empresa: `_project/final-report.html` → `https://claude.ai/artifact/H9oAAGbTwFhgwTbyBvxUFo` (slug `82cc9d53-6092-4fc7-80cf-b5045d7d864e`).
- **Lo aprendido ya está en VEGU** (T-004 cerrada, D-063): VEGU 2.005.000, etiquetas `v2.001.000` a `v2.005.000`, según `para-vegu.md` (raíz de Contapp). Verificado el 2026-12-04: guardas de VEGU 6/6, búsquedas de nombres propios vacías.
- Sin ramas ni carpetas de slice abiertas.

## Última sesión
- **2026-12-04 (33.ª):** lista de traslado `para-vegu.md` (108 lecciones y 15 decisiones, cada una con evidencia, veredicto, destino y texto genérico; cobertura y genericidad comprobadas con un script). El usuario la aplicó en VEGU (lotes 1, 2a, 2b, 3 y 4) y decidió dejar en espera, con disparador: plantillas HTML (1.6), lista de 10 puntos del debugger (2.9; queda autorrevisión de ronda única), tope de tiempo E2E (4.7) y sandbox con guardas del Manager. T-004 cerrada (D-063).

## En curso
- Nada.

## Próximos pasos (desde tasks.md)
1. **Revisión del usuario de los dos informes en su iPhone** (la captura de teléfono no se pudo verificar a 390 px, L-146); correcciones → republicar con el slug de arriba.
2. **Decidir T-010 y T-011:** su contenido ya quedó "en espera" en `VEGU/_vegu/progress.md` (D-063); propuesta: retirarlas de Contapp como `Suspended` con D-063.
3. Si se reabre el proyecto: (a) lote de mantenimiento: DT-029, DT-030, DT-032 (antes de publicar otra versión), deudas de pruebas DT-017/019/020/022, DT-001 y DT-025; (b) slice "Ver bien en otros tamaños"; (c) `1.000.000` cuando la app se use con los niños. Al volver a cerrar, repetir la skill `project-close-report`.
4. **Pendientes del Manager:** glosario de `project-context` (VS-003 a VS-006); `edge-cases` §3 y §5 con C-018; resumir los índices de `lessons.md` y `decisions.md`. (El análisis por punto de la autorrevisión pasa a la retrospectiva del próximo proyecto en VEGU.)
5. **Para decidir con el usuario (con ficha):** `z-index` (propuesta: descartar); `test:e2e:fresh` y `.last-run.json` en `.gitignore` (L-070); `gitleaks-action@v2` con Node 20; F-004 §5.7 (L-071); `npx knip` en la guarda del coder (L-132).
6. **Otra tarea:** T-008 (MANT-002).

## Bloqueos / pendientes del usuario
- Fotos y grabaciones de P-10: siguen en el iPhone; copiarlas a `_project/slices/VS-006/evidence/iphone/` si el usuario las pasa.
- **A-001 por revisar:** foto en producción con el teclado cerrado y la frase de 100 caracteres.
- Decisiones de producto (también en el informe del patrocinador): letra + invisible raro (DT-026), letra + tono de piel suelto (DT-027); además, dónde se comprueban a mano el teclado y arrastrar y soltar, y los bordes de VS-005 §6 y VS-006 §6.
- Compartir los informes: lo hace el usuario desde cada página en claude.ai (nacen privados).
