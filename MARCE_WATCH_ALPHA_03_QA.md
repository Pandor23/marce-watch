# MARCE WATCH — QA Alpha 0.3

## Antes de publicar

- `node scripts/verify-approved-design.mjs`: APPROVED_DESIGN_UNCHANGED, 23 archivos respecto de cd7ba40.
- `npm run build`: TypeScript y Vite correctos.
- `MARCE_QA_OUTPUT=qa/alpha-03/local npm run qa`: 24 PASS, 0 FAIL.
- Hashes de los recursos de producción: `qa/alpha-03/build-manifest.json`.

## Después de publicar

Pendiente de ejecución contra https://pandor23.github.io/marce-watch/. Se comprobarán recursos, hashes de producción, reproducción, pantalla completa, chat, responsive, accesibilidad y consola. No se considera READY_FOR_HUMAN_MARCE_WATCH_ALPHA_03_REVIEW hasta superar esas comprobaciones.

La prueba usa Edge/Chromium. Los tamaños móviles se emulan; no se afirma prueba física de Safari/iOS o Android. El contenido sigue siendo demostración autorizada, sin integración multimedia real.
