# Progreso del proyecto
**Última actualización:** 2026-12-04 · **Versión del producto:** 0.009.000

> **Reglas del archivo:** gerencial, no acumulativo: se **reemplaza** en cada cierre (historial en git). Máx. **50 líneas**. Estructura fija: Última actualización · Dónde estamos · Última sesión · En curso · Próximos pasos (desde `tasks.md`) · Bloqueos / pendientes del usuario.

## Dónde estamos
- **Proyecto cerrado el 2026-12-04** con el roadmap completo (Fase 0 ✓ · VS-001 a VS-006 ✓). Producción: `https://contapp-tawny.vercel.app` (v0.009.000). Página de avance: `https://claude.ai/artifact/GkYgfLAmdVDan5trEmSDhE` (D-019).
- **Informes de cierre (D-062):**
  - Patrocinador (solo la app, sin método ni horas): `_project/stakeholder-report.html` → `https://claude.ai/artifact/6iyQrq43SG8JBRrGpiU165` (slug `2e59f3de-21d0-4750-ae08-ef3ad6ac3b8e`).
  - Empresa (completo): `_project/final-report.html` → `https://claude.ai/artifact/H9oAAGbTwFhgwTbyBvxUFo` (slug `82cc9d53-6092-4fc7-80cf-b5045d7d864e`).
- Sin ramas ni carpetas de slice abiertas.

## Última sesión
- **2026-12-04 (32.ª):** cierre del proyecto:
  - tabla de tiempos con los commits, aprobada por el usuario: ≈ 31 h, 14 bloques, 9 días con trabajo; Fase 0 "sin medida";
  - informe final, después separado por audiencia (decisiones del usuario: sin horas para el patrocinador, fechas sí, limitaciones en lenguaje sencillo, una línea de calidad, sin "lo aprendido");
  - skill `project-close-report` (regla de separación, fuentes, `hours.py`, lista de terminado), llamada desde `AGENTS.md` §4 y `orchestrator-playbook` §9 paso 9; marcada para VEGU en T-004 (D-062, L-145).
- L-145 a L-147.

## En curso
- Nada.

## Próximos pasos (desde tasks.md)
1. **Revisión del usuario de los dos informes en su iPhone** (la captura de teléfono no se pudo verificar a 390 px, L-146); correcciones → republicar con el slug de arriba.
2. Si se reabre el proyecto: (a) lote de mantenimiento: DT-029, DT-030, DT-032 (antes de publicar otra versión), deudas de pruebas DT-017/019/020/022, DT-001 y DT-025; (b) slice "Ver bien en otros tamaños"; (c) `1.000.000` cuando la app se use con los niños. Al volver a cerrar, repetir la skill `project-close-report`.
3. **Pendientes del Manager:** análisis por punto de la autorrevisión con 3 slices (pregunta 2 de la retrospectiva); glosario de `project-context` (VS-003 a VS-006); `edge-cases` §3 y §5 con C-018; resumir los índices de `lessons.md` y `decisions.md`.
4. **Para decidir con el usuario (con ficha):** `z-index` (propuesta: descartar); `test:e2e:fresh` y `.last-run.json` en `.gitignore` (L-070); `gitleaks-action@v2` con Node 20; F-004 §5.7 (L-071); `npx knip` en la guarda del coder (L-132).
5. **Otras tareas:** T-004 (incluye L-112 a L-147 y D-062), T-008, T-010 y T-011 (VEGU).

## Bloqueos / pendientes del usuario
- Fotos y grabaciones de P-10: siguen en el iPhone; copiarlas a `_project/slices/VS-006/evidence/iphone/` si el usuario las pasa.
- **A-001 por revisar:** foto en producción con el teclado cerrado y la frase de 100 caracteres.
- Decisiones de producto (también en el informe del patrocinador): letra + invisible raro (DT-026), letra + tono de piel suelto (DT-027); además, dónde se comprueban a mano el teclado y arrastrar y soltar, y los bordes de VS-005 §6 y VS-006 §6.
- Compartir los informes: lo hace el usuario desde cada página en claude.ai (nacen privados).
