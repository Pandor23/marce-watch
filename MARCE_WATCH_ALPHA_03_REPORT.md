# MARCE WATCH — Alpha 0.3 / Publicación

Estado: `READY_FOR_HUMAN_MARCE_WATCH_ALPHA_03_REVIEW`.

Aprobación artística definitiva del usuario y director de diseño registrada el 28/12/2026 (Buenos Aires) para `cd7ba400912e768261323718598a6d5f90fc195f`; ver `docs/ARTISTIC_APPROVAL_ALPHA_021.md`.

## Publicación

- Sitio: https://pandor23.github.io/marce-watch/
- Commit desplegado: `d9e66a5829a3329430afa123958cbf524a51bc6f`.
- Actions: https://github.com/Pandor23/marce-watch/actions/runs/52408950974 — build y deploy correctos.
- Pages configurado para GitHub Actions; despliegue manual con aprobación explícita.
- HTTPS con GitHub CLI, autenticación segura de navegador, cuenta Pandor23 y acceso ADMIN verificados. Credenciales en keyring; ninguna credencial incluida en fuentes ni entregables.

## Diseño y respaldo

Los 23 archivos del diseño aprobado permanecen intactos. La comprobación SHA-256 se ejecutó localmente y en Actions. No se modificaron colores, proporciones, fondos, logotipo, distribución, dependencias ni configuración de la aplicación. La versión técnica del paquete continúa en 0.2.1: Alpha 0.3 corresponde a la publicación de esa interfaz aprobada.

Historial preservado sin force push. Ramas y tags Alpha 0.2 / 0.2.1 respaldados en GitHub, incluido `alpha-0.2.1-review-final`. El checkpoint de cierre agrega únicamente documentación, pruebas y evidencias; la aplicación pública corresponde al commit desplegado indicado arriba.

## Validación

24 pruebas locales y 24 pruebas sobre la URL pública aprobadas. Incluyen escritorio, laptop, tablet y móviles, reproducción, pausa, volumen, seek, pantalla completa, ocultar/restaurar chat, teclado, movimiento reducido, accesibilidad, estados de demo, error real y recuperación, CPU limitada y consola/red.

Los 11 recursos de dist responden HTTP 200. Diez coinciden byte por byte, incluidos JS/CSS, imágenes, fuente y video. El HTML es idéntico al normalizar su único salto de línea final CRLF/LF generado en Windows/Linux. Evidencias en `qa/alpha-03/public-assets.json`.

Capturas públicas y resultados en `qa/alpha-03/gallery.html` y `qa/alpha-03/public/results.json`. Las pruebas móviles emulan viewports en Edge/Chromium; no sustituyen pruebas físicas en Safari/iOS. No se afirma validación de transmisiones reales.

## Alcance conservado

Video original silencioso autorizado y chat claramente identificados como demostración. Sin conexión real a Kick, autenticación propia ni integración multimedia. Kick y Patreon siguen deshabilitados hasta confirmar URLs. No se contrataron servicios ni dominios: USD 0 de servicios externos. No se modificaron otros proyectos.
