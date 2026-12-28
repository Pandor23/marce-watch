# MARCE WATCH — QA Alpha 0.2.1

Estado: READY_FOR_HUMAN_MARCE_WATCH_ALPHA_021_REVIEW.

Última ejecución: 2026-12-28T23:15:31.049Z (UTC; Buenos Aires UTC−3). 24 PASS, 0 FAIL. TypeScript y compilación de producción correctos.

| Prueba | Resultado |
|---|---|
| Layout reference-1672 | PASS |
| Layout desktop-1920 | PASS |
| Accessibility desktop-1920 | PASS |
| Layout desktop-2560 | PASS |
| Layout laptop | PASS |
| Layout wide-short | PASS |
| Layout tablet | PASS |
| Layout iphone | PASS |
| Accessibility iphone | PASS |
| Layout android | PASS |
| Layout mobile-320 | PASS |
| Minimal viewer interface | PASS |
| Play / pause directly | PASS |
| Mute / volume / seek | PASS |
| Fullscreen enter / exit | PASS |
| Hide chat / expand / restore | PASS |
| Chat demo / unconfirmed links | PASS |
| Keyboard / reduced motion | PASS |
| State offline | PASS |
| State loading | PASS |
| State error | PASS |
| Real media error / retry | PASS |
| Constrained CPU playback | PASS |
| Console / resources / network | PASS |

La geometría sigue la referencia oficial más reciente: columnas aproximadamente 73.3/26.7. Contenedor de vídeo según el marco ilustrado, vídeo real sin distorsión mediante object-fit: contain; en móviles el marco es 16:9. No se usó la captura completa como fondo. Se comprobó ausencia de desplazamiento vertical innecesario en los viewports de escritorio y de desbordamiento horizontal.

axe-core no encontró violaciones automáticas en escritorio/móvil y estado offline. Esto no es una certificación universal. Se verificaron nombres accesibles, teclado, reproducción, pausa, volumen, posición, silencio, fullscreen, ocultar/restaurar chat, entrada de mensajes locales escapada y estados de error/carga. Un fallo 404 intencional aislado permitió comprobar recuperación de vídeo. También se comprobó reproducción con CPU emulada 4× más lenta.

Consola: 0 errores. Recursos fallidos no esperados: 0. Solicitudes externas durante la demo: 0. La tipografía y los recursos gráficos se sirven localmente. El clip no tiene audio y solo reproduce por acción del usuario. El vídeo, anime y cámara de la referencia no se usaron como contenido real.

DOM medido: 146 elementos. Las medidas de transferencia del navegador pueden incluir caché; no se presentan como un benchmark de primera carga. Recursos principales del build:

| Archivo | Bytes | Gzip |
|---|---|---|
| index-BlPXLoaK.js | 233391 | 73530 |
| index-BqSfKZgr.css | 12916 | 3659 |

Decoración estática, sin partículas animadas o WebGL. WebP de ambiente y flores: 262956 bytes, compartidos entre componentes; cabecera adicional: 53220 bytes.

Las pruebas se realizaron en Edge/Chromium instalado. Los viewports móviles emulan dimensiones; no se afirma prueba física de iOS/Safari o Android.

Comparación visual previa a la entrega: [comparison.html](qa/alpha-021/comparison.html). Geometría: [reference-geometry.json](qa/alpha-021/reference-geometry.json). Capturas: [galería](qa/alpha-021/gallery.html). Resultados completos: [results.json](qa/alpha-021/results.json).

No hubo push ni publicación. Respaldo anterior 7890fa9 / alpha-0.2-review intacto.
