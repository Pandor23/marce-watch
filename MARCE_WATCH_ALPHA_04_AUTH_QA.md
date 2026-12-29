# MARCE WATCH — Seguimiento QA de sesión y monitor / Alpha 0.4

Estado: `READY_FOR_HUMAN_MARCE_WATCH_ALPHA_04_REVIEW`, con validación autenticada de Kick **pendiente**. No se acredita funcionalidad completa del chat.

## Ventana del monitor principal

Monitor detectado: 1366×768; área de trabajo de Windows: 1366×728. Se maximizó la ventana de QA existente y se ajustó el área de contenido a 1366×640 para dejar espacio a la interfaz de Edge. Escala visual: 1; devicePixelRatio: 1. Se aplicó Ctrl+0. Sin desbordamiento horizontal ni vertical del documento.

No se cerró el navegador ni se reinició la sesión durante el ajuste. La conexión temporal de depuración del controlador local se cerró después del ajuste; el navegador quedó abierto. No se alteró el diseño de MARCE WATCH para compensar el tamaño de la ventana.

Evidencias: `qa/alpha-04-auth/window-adjustment-final.json` y `qa/alpha-04-auth/screenshots/native-monitor-1366x640.png`. Los bounds nativos de Windows incluyen el marco de maximización; outerWidth/outerHeight confirman el tamaño útil de la ventana.

## Resoluciones solicitadas

| Viewport  | Resultado | Verificación                                                                           |
| --------- | --------- | -------------------------------------------------------------------------------------- |
| 1920×1080 | PASS      | Sin overflow; logo, video, chat y dos enlaces dentro del viewport; etiquetas completas |
| 1600×900  | PASS      | Sin overflow; logo, video, chat y dos enlaces dentro del viewport; etiquetas completas |
| 1366×768  | PASS      | Sin overflow; logo, video, chat y dos enlaces dentro del viewport; etiquetas completas |

Prueba reproducible: `node scripts/qa-alpha04-resolutions.mjs`. Se utilizaron contextos anónimos de Edge con el iframe externo real, sin iniciar autenticaciones. Los viewports son emulados; el ajuste de ventana nativa corresponde al monitor real de 1366×768.

Resultados y capturas: `qa/alpha-04-auth/responsive-requested.json` y galería `qa/alpha-04-auth/gallery.html`.

## Kick.CX y sesión autorizada

El usuario confirmó que inició sesión en Kick y autorizó Kick.CX desde Edge personal. Se registra como **CONFIRMADO POR EL USUARIO**, no como una prueba automatizada de persistencia o envío.

El control habitual de navegador falló antes de arrancar con «El nombre del directorio no es válido»: el cwd original de este chat ya no existe. Edge personal no exponía un endpoint de depuración al que conectarse. No se copiaron su perfil, cookies o credenciales para intentar reutilizar la sesión.

Se abrió una ventana de QA independiente, sin intentar autenticación automáticamente. Tras ajustar su tamaño sin cerrarla, el usuario reportó otro bloqueo de Kick. Desde ese reporte se detuvieron las pruebas de autenticación, sin reintentos automáticos ni elusión. El navegador se conserva abierto por instrucción del usuario.

| Prueba                                                | Estado final                                                           |
| ----------------------------------------------------- | ---------------------------------------------------------------------- |
| Autorización de Kick.CX en Edge personal              | CONFIRMADA POR EL USUARIO                                              |
| Persistencia tras recarga, segunda pestaña o reinicio | PENDIENTE; no se ejecutaron pruebas autenticadas                       |
| Recepción de mensajes reales y actualización en vivo  | PENDIENTE; el transporte observado anteriormente no demuestra mensajes |
| Envío usando la cuenta del usuario                    | PENDIENTE; no se envió ningún mensaje público                          |
| Nombres de usuarios en mensajes reales                | PENDIENTE                                                              |
| Emotes de Kick y 7TV                                  | PENDIENTE; se conserva el error externo de 7TV observado previamente   |
| Insignias de usuarios o moderadores                   | PENDIENTE; no se generaron ni simularon roles                          |

No se solicitan más intentos durante el bloqueo. Cuando el acceso vuelva a estar disponible, se priorizará recuperar el control de Edge personal para usar la sesión ya autorizada. La prueba de persistencia debe respetar la instrucción de no cerrar ni reiniciar la sesión; puede comenzar por otra pestaña y recarga solo cuando el usuario permita continuar.

## GitHub Pages

La URL pública https://pandor23.github.io/marce-watch/ responde HTTP 200 y sigue sirviendo el bundle `assets/index-BlPXLoaK.js` de Alpha 0.3. No se publicó Alpha 0.4, no se modificó main y no se ejecutó un despliegue.

La compatibilidad de iframe bajo el origen Pages fue emulada sin autenticación en la etapa anterior. La sesión autenticada bajo ese origen **no se comprobó**. Una emulación local no equivale a una prueba de la Alpha 0.4 realmente publicada; la comprobación pública final requiere aprobación para desplegar y queda pendiente.

Evidencia de la versión pública actual: `qa/alpha-04-auth/public-baseline.json`.

## Integridad, seguridad y entrega

Ningún archivo de src, public, HTML, configuración o dependencias cambió respecto a `7d0f4b6`. La verificación de alcance mantiene únicamente los tres archivos autorizados de chat/configuración modificados respecto a f250732; los otros 20 archivos protegidos permanecen intactos. Las 24 pruebas de aplicación anteriores conservan su alcance; no se presentan como pruebas autenticadas ni se repitieron sin cambios de aplicación.

No se leyeron/exportaron cookies, tokens, contraseñas, almacenamiento web ni cabeceras de autenticación. Las capturas entregadas contienen solo la página de MARCE WATCH y pruebas anónimas, nunca formularios de acceso. El perfil temporal administrado por el navegador está en .local, ignorado por Git y excluido del ZIP. No se publica ni se inspecciona su contenido.

Entregables actualizados: informe principal, este anexo, QA, galería, ZIP y checkpoint Git. Solo rama local `work/alpha-0.4-kick-social`. Sin cambios de diseño, sin nueva infraestructura ni integración multimedia.
