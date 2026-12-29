# QA — MARCE WATCH Alpha 0.4

## Aplicación: 24 PASS / 0 FAIL

`npm run build`: TypeScript y Vite correctos. `npm run qa`: pruebas de aplicación con iframe externo aislado, sin errores de aplicación ni recursos fallidos en ese ámbito. Se validaron layout de referencia, escritorios 1920/2560, laptop, tablet, iPhone/Android emulados y móvil de 320 px; teclado, accesibilidad automática, movimiento reducido, reproducción/pausa, seek, volumen/mute, pantalla completa, ocultar/restaurar chat, enlaces oficiales en nuevas pestañas y continuidad de video, offline/carga/error y recuperación, CPU limitada.

Evidencia: `qa/alpha-04/application/results.json`. Las capturas de esa subcarpeta muestran un sustituto controlado del proveedor y NO demuestran chat real.

## Integración externa real: PARCIAL

`node scripts/qa-kick-live.mjs`: iframe real y acceso visibles en escritorio y móvil, WebSocket activo, sin HTTP fallidos observados. Harness de origen Pages probado sin publicar. Un error externo de consulta a 7TV se registra en todas las sesiones probadas. No se observaron mensajes nuevos. La prueba no valida login completo, envío, emotes ni insignias.

Evidencias: `qa/alpha-04/live-integration.json`, `qa/alpha-04/research/browser-probes.json`, `qa/alpha-04/research/login-entry.json`. Capturas reales finales: `qa/alpha-04/screenshots/final-*.png`. Galería: `qa/alpha-04/gallery.html`.

## Integridad del diseño y despliegue

`node scripts/verify-alpha04-scope.mjs`: PASS; solo tres archivos de chat/configuración modificados en el ámbito de aplicación. Otros 20 archivos protegidos intactos, incluidos CSS, logo, fondos, reproductor y dependencias. No se altera la versión publicada. Se confirmó main remoto en f250732.

## Prueba humana imprescindible pendiente

La entrada OAuth abre id.kick.com/login. Se necesita que el usuario inicie sesión y apruebe o rechace los permisos mostrados. No se solicitan credenciales en el chat. Después podrá comprobarse el retorno al iframe y un envío real; hasta entonces se registra PENDIENTE, no PASS. Se necesitan mensajes reales con emotes/insignias para validar esas representaciones.

Los navegadores con bloqueo de cookies externas y Safari/iOS físico aún requieren verificación. Las pruebas automatizadas no certifican todos los dispositivos ni disponibilidad futura del proveedor.

`READY_FOR_HUMAN_MARCE_WATCH_ALPHA_04_REVIEW` — revisión preparada con limitaciones de integración explícitas; no aprobación de funcionalidad total.

Accesibilidad con iframe real: el análisis automatizado no detectó infracciones en escritorio/móvil, pero marcó comprobaciones incompletas de contraste sobre fondos, etiquetado de región, enlace dentro de texto y subtítulos. No equivale a una certificación WCAG; el video de prueba es silencioso. Detalle en `qa/alpha-04/live-accessibility.json`.

Actualización humana: Kick muestra «Demasiados intentos. Por favor, inténtalo más tarde», según el usuario. Se detienen todos los intentos y se cierra el navegador temporal de autenticación. No hay reintentos automáticos ni elusión. Login completo y envío: PENDIENTES por bloqueo temporal; se validarán manualmente cuando se levante. Las pruebas sin inicio de sesión conservan sus resultados.

## Seguimiento posterior

Tres pruebas responsive adicionales solicitadas: 1920×1080, 1600×900 y 1366×768, todas PASS. Ventana de QA existente maximizada, contenido 1366×640 en monitor 1366×768, escala 1 y sin overflow. No se cierra ni reinicia la sesión.

La autorización desde Edge personal está confirmada por el usuario; las pruebas autenticadas no se pudieron ejecutar porque el control de ese navegador falló y el usuario reportó otro bloqueo en QA. Persistencia, envío/recepción real, emotes, nombres e insignias continúan PENDIENTES. Sin reintentos ni mensajes públicos enviados.

Detalle y límites: `MARCE_WATCH_ALPHA_04_AUTH_QA.md`. Evidencias nuevas en `qa/alpha-04-auth/`. Alpha 0.4 no publicada; Pages sigue en Alpha 0.3.
