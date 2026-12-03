# Progreso del proyecto
**Última actualización:** 2026-12-03 · **Versión del producto:** 0.008.000

> **Reglas del archivo:** gerencial, no acumulativo: se **reemplaza** en cada cierre (historial en git). Máx. **50 líneas**. Estructura fija: Última actualización · Dónde estamos · Última sesión · En curso · Próximos pasos (desde `tasks.md`) · Bloqueos / pendientes del usuario.

## Dónde estamos
- **Fase 0 ✓ · VS-001 a VS-005 ✓ (5 de 6) · VS-006 "Instalar y usar sin internet" en curso: definida y aprobada; sigue el diseño.** Producción: `https://contapp-tawny.vercel.app` (v0.008.000). Página de avance: `https://claude.ai/artifact/GkYgfLAmdVDan5trEmSDhE` (D-019).
- No hay paneles abiertos ni carpeta de slice (la rama se crea al aprobar el plan).

## Última sesión
- **2026-12-03 (26.ª):** definición de VS-006 (etapas 1, 1a y 1b):
  - architect: VS-006.md, F-008, F-009, CA-63 a CA-76, TC-115 a TC-129, esbozo de 10 pasos, preguntas P-1 a P-9; autorrevisión verificada por el Manager (16 puntos, el 16 ❌ solo por las preguntas);
  - el usuario aprobó todas las recomendaciones, A-003 = 3 s y el esbozo; el architect las aplicó (sin marcas "Pendiente"); commit `5b8690e`;
  - designer lanzado (trabajo B) y **detenido por el usuario** (se quedaba sin tokens) sin escribir nada.
- D-054, D-055; A-003; L-120.

## En curso
- T-012 (VS-006): etapa 2, diseño. Nada a medio escribir en disco.

## Próximos pasos (desde tasks.md)
1. **Relanzar al designer (trabajo B de F-008 y F-009)** con el paquete guardado en `_project/slices/VS-006/manager/paquete-designer.txt` (pane nuevo en la carpeta principal; reporte `VS-006/reports/designer.md`, sección `# Diseño de feature — VS-006`). Trae 2 o 3 dibujos del ícono para que el usuario elija, la parte de arriba a pantalla completa (390 y 320 px), lo que se ve al abrir y teclado abierto.
2. Etapa 2a: verificar los 16 puntos del designer y **tomar las capturas** de sus maquetas (WebKit, 320 · 360 · 390, claro y oscuro); etapa 3: aprobación del usuario (ícono elegido); luego el planner (debe verificar con documentación vigente el ícono de 180 × 180 px, copias separadas ícono/Safari e iOS 26).
3. **Pendientes del Manager:** glosario de `project-context` (VS-003 a VS-005: `ClearButton`, `TitleRow`, `clearAll`, `notice`; VS-006: `appIcon`/`AppIcon`, `offlineCopy`, `offline`); `edge-cases` §3 y §5 con C-018; resumir el índice de `lessons.md`.
4. **Para decidir con el usuario (con ficha):** `z-index` (propuesta: descartar); `test:e2e:fresh` y `.last-run.json` en `.gitignore` (L-070); `gitleaks-action@v2` con Node 20; F-004 §5.7 (L-071).
5. **Otras tareas:** T-008 (MANT-002); T-004 (incluye L-112 a L-120), T-010 y T-011 (VEGU).

## Bloqueos / pendientes del usuario
- **Elegir el dibujo del ícono** cuando el designer traiga las opciones.
- En la comprobación final de VS-006: borrar el ícono viejo de Contapp del iPhone y agregarlo de nuevo.
- **A-001 por revisar:** foto en producción con el teclado cerrado y la frase de 100 caracteres.
- Intermitente sin explicar en los ataques del breaker-user (VS-005): si vuelve, proponer el debugger.
- Para decidir cuando convenga: (a) regla contra invisibles (L-018, DT-026); (b) letra + tono de piel suelto (DT-027); (c) lote de mantenimiento con DT-001, DT-025, DT-017, DT-019, DT-020, DT-022 y DT-011 (b); (d) slice "Ver bien en otros tamaños"; (e) dónde se comprueban a mano el teclado y arrastrar y soltar; (f) bordes de VS-005 §6.
