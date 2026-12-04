# Prueba de humo del ayudante (service worker) en WebKit de Playwright — Q-1
**Fecha:** 2026-12-03 · **Quién:** Manager · **Máquina:** Windows 11, Node 24.19.0, playwright-core 1.64.1 (instalado aparte, fuera del proyecto)

- Página mínima en `http://localhost:<puerto>/` que registra `/sw.js`; el ayudante guarda `/` al instalarse y responde la red o, si falla, la copia.
- Con ayudante: `serviceWorker` en `navigator` = true; ayudante activo y caché `c1`; con el servidor cortando toda conexión, `page.reload()` muestra `desde-red` (servido por la copia).
- Control sin ayudante (misma página sin registro): la recarga con el servidor cortado falla: `page.reload: Server returned nothing (no headers, no data)`.
- **Conclusión:** WebKit de Playwright en Windows sí ejecuta el ayudante y `localhost` vale como contexto seguro (S-2). **Linux (CI): sin comprobar**; se comprueba con la primera subida del lote 2 (aprobado por el usuario).
- **Linux (CI), 2026-12-04:** comprobado con la primera subida del lote 2. CI `47370141535` sobre `16ac1dc`, en verde: `offline.spec.ts` 9/9 en WebKit sobre Linux (TC-122 a TC-126, con el ayudante activo y la recarga sin conexión servida por la copia); en total 667 unitarias y 502 E2E + 27 omitidas. Q-1 cerrada.
