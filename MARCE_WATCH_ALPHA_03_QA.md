# QA — MARCE WATCH Alpha 0.3

Resultado final: 24 PASS / 0 FAIL en local y 24 PASS / 0 FAIL sobre https://pandor23.github.io/marce-watch/.

- TypeScript y build: correctos, tanto localmente como en GitHub Actions.
- Diseño: 23 archivos idénticos al checkpoint artístico cd7ba40.
- Publicación: workflow 52408950974 concluido correctamente, commit d9e66a5829a3329430afa123958cbf524a51bc6f.
- Recursos: 11 respuestas HTTP 200; 10 hashes exactos y HTML equivalente salvo CRLF/LF final.
- Consola: sin errores inesperados; recursos: sin fallos; red: sin conexiones de terceros.
- Accesibilidad automatizada: sin infracciones detectadas en escritorio, móvil y offline.
- Reproducción, pausa, seek, mute, volumen y pantalla completa: correctos.
- Chat demo, ocultar/mostrar y expansión del reproductor: correctos.
- Responsive: 1672×941, 1920×1080, 2560×1440, 1366×768, 1920×800, 768×1024, 390×844, 360×800 y 320×568.
- Sin scroll horizontal; sin scroll vertical innecesario en escritorio.
- Offline, carga, error y recuperación de fallo multimedia: correctos.
- Movimiento reducido, teclado y reproducción con CPU limitada: correctos.

Evidencias: `qa/alpha-03/local/results.json`, `qa/alpha-03/public/results.json`, `qa/alpha-03/public-assets.json`, `qa/alpha-03/deployment.json`, `qa/alpha-03/screenshot-comparison.json` y galería `qa/alpha-03/gallery.html`.

Límites: Edge/Chromium con viewports móviles emulados, sin dispositivos físicos iOS. Solo contenido autorizado de demostración; no se prueba un backend de streaming ni una conexión real a Kick.

Estado: `READY_FOR_HUMAN_MARCE_WATCH_ALPHA_03_REVIEW`.

Comparación visual local/pública: misma composición observada en la captura de referencia 1672×941. La comparación binaria de PNG no es un criterio de identidad artística: 13 capturas difieren en bytes y una coincide; los 23 archivos fuente y los recursos gráficos mantienen identidad verificada por hash.
