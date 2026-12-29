# MARCE WATCH — Alpha 0.4 publicada

Estado: **MARCE_WATCH_ALPHA_04_PUBLISHED_QA_PASS**. Fecha: 28-12-2026 (Argentina).

## Publicación autorizada

[Producción](https://pandor23.github.io/marce-watch/) · [Workflow exitoso](https://github.com/Pandor23/marce-watch/actions/runs/52423343810). Commit desplegado: 656a8bb6a27cc0639e08e9d19280ff1518e8ad68. Checkpoint artístico/técnico de referencia: c188adb.

El usuario autorizó expresamente esta publicación. Los 23 archivos del ámbito runtime/configuración coinciden con c188adb: Sakura Neon, distribución 72/28, video demo original sin audio, chat más amplio y enlaces oficiales Kick/Linktree. No se rediseñó ni modificó el reproductor. El botón conserva el texto aprobado del checkpoint, SUSCRÍBETE EN KICK, y MIS REDES abre Linktree. Ambos abren pestaña nueva sin interrumpir reproducción.

La única modificación de herramienta previa al despliegue fue apuntar la guarda de aprobación al manifiesto Alpha 0.4. El workflow sigue manual, limitado a main y art_approved=true. GitHub Pages y repositorio público permanecen activos.

## QA ejecutado

- Build y TypeScript: PASS local y CI.
- Regresión local: 24 PASS, 0 FAIL.
- Regresión sobre la página pública: 24 PASS, 0 FAIL. En estas suites se aísla el iframe para probar la aplicación; no sustituyen QA autenticado del chat.
- Prueba pública adicional sin interceptar recursos: siete resoluciones, todas PASS: 2560×1440, 1920×1080, 1600×900, 1366×768, tablet 768×1024, móvil 390×844 y 360×800. Sin overflow horizontal; en escritorio sin scroll vertical innecesario; video contain, relación 16:9; proporción 72/28. En móvil el chat se apila debajo y admite scroll vertical.
- Reproducción/pausa, volumen, silencio, seek, fullscreen, ocultar/restaurar chat, enlaces seguros y continuidad: PASS. Estados demo offline/carga/error, recuperación tras error y CPU limitada: PASS. Accesibilidad automatizada: cero infracciones detectadas en los estados evaluados; no certificación exhaustiva.
- Los 11 recursos públicos coinciden con el build autorizado; minificación activa y sin source maps. Solo dist se sube a Pages: no informes, QA ni investigaciones.
- Prueba live: cero pageerrors, errores de consola de aplicación y respuestas HTTP fallidas observadas.

## Kick.CX: límite explícito

Iframe real visible desde GitHub Pages; pantalla anónima de acceso cargada y WebSocket con actividad. Se visualizaron mensajes públicos existentes del canal, sin enviar ninguno ni registrar sus textos en JSON. Eso no demuestra actualización en tiempo real ni permisos de envío.

**Autenticación completa, persistencia de sesión, envío con cuenta real, recepción sostenida en tiempo real, emotes e insignias siguen pendientes.** No se pulsó login ni se reintentó autenticación. La página conserva la identificación de funciones del proveedor en verificación; el video lleva Vídeo de prueba.

Pruebas de móvil en Edge emulado, no dispositivo iPhone/Safari o Android físico. Sin integración multimedia de producción.

## Auditoría y separación

Patrones conocidos de credenciales revisados en 250 versiones de texto de los cuatro commits previos nuevos: cero coincidencias. Los archivos de publicación también se revisan antes del checkpoint final. No es garantía absoluta de ausencia de cualquier secreto. No se publican perfiles, cookies, tokens ni claves de emisión.

Las ramas work/alpha-0.5-watchparty-research (d301796) y work/alpha-0.4.1-privacy-research (889c67e) permanecen independientes. No se mezclaron sus commits ni se migró privacidad. No contratación ni pagos.

## Respaldo y rollback

Alpha 0.3 preservada: f250732 y tag backup-alpha-03-before-alpha04-20261228, publicado como respaldo. Bundle verificado con historia completa y copia de los 11 recursos públicos anteriores. El HTML coincide con la verificación pública histórica (diferencia de finales de línea respecto del build antiguo documentada). [Procedimiento sin force push](MARCE_WATCH_ALPHA_04_ROLLBACK.md). No se ejecutó rollback.

## Evidencias

[Galería](qa/alpha-04-publication/index.html) · [Deploy](qa/alpha-04-publication/deployment.json) · [Auditoría](qa/alpha-04-publication/publication-audit.json) · [QA local](qa/alpha-04-publication/local-functional/results.json) · [QA público funcional](qa/alpha-04-publication/public-functional/results.json) · [QA público live](qa/alpha-04-publication/public-live/results.json) · [Hashes públicos](qa/alpha-04-publication/public-assets.json).

El PASS corresponde a la publicación y funcionamiento verificado de Alpha 0.4 con las limitaciones del chat explícitas; no certifica la autenticación del proveedor.
