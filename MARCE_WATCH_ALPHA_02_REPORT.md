# MARCE WATCH — Alpha 0.2

Estado: READY_FOR_HUMAN_MARCE_WATCH_ALPHA_02_REVIEW

Fecha: 28 diciembre 2026, Buenos Aires. Presupuesto consumido: USD 0.

## Resultado

Sala funcional y sencilla con dirección Sakura Neon: logo y paisaje originales, reproductor 16:9 con controles completos, chat lateral de demo ocultable, dos botones de apoyo pendientes y pantalla offline. Modo cine y movimiento reducido disponibles. Sin calendarios, administración, bases de datos, usuarios propios o servicios de producción.

Repositorio clonado con historial intacto desde pandor23/marce-watch. Commit original: b2ad5fa. Rama de trabajo local: work/alpha-0.2-sakura-neon. El checkpoint exacto se registra en el ZIP y en el historial Git local. No se modificó main, no se hizo push y no se publicó Alpha 0.2.

## Arte y stack

Paleta: #100C18, #21182E, #FFB5DF, #A584FF, #F8E8FF. SVG original y clip silencioso propio, sin material de anime o fotografías ajenas. React/TypeScript/Vite, sin librerías de UI o player adicionales; se conservó la arquitectura solicitada inicialmente, con solo React y ReactDOM en ejecución. Vidstack fue evaluado y pospuesto por simplicidad.

## Integraciones

La guía oficial de Kick documenta su reproductor de vídeo. Kick.CX documenta un embed público de chat de solo lectura, independiente de Kick. Se preparó un adaptador validado; permanece desactivado porque el canal de Marce no fue confirmado. Las URLs Kick y Patreon también están pendientes y deshabilitadas. No se adivinaron identidades.

La cámara de Marce deberá venir integrada en una futura señal autorizada. HLS y player externo están previstos como puntos de extensión; no se implementó infraestructura, captura de cámara o pago.

## Verificación

Build y TypeScript correctos. 32 pruebas automáticas correctas y 0 fallidas en la última ejecución; axe-core sin violaciones automáticas en los estados revisados. Siete tamaños responsive, reproducción, fullscreen, chat oculto, cine, offline, carga/error, recuperación y CPU limitada comprobados. Detalles, métricas y límites en [MARCE_WATCH_QA.md](MARCE_WATCH_QA.md).

## Entrega y revisión

- [Vista local](http://127.0.0.1:4173/marce-watch/)
- [Galería](qa/gallery.html)
- [README](README.md)
- Código, recursos originales y package-lock.json.
- ZIP de revisión con dist y lanzador local que no requiere instalar dependencias.
- Checkpoint Git local, sin publicación.

GitHub Pages está preparado con base correcta y workflow manual restringido a main y aprobación explícita. Sus condiciones y límites están referenciados en README. La demo estática no se trata como servidor multimedia.

No avanzar a Alpha 0.3 ni publicar antes de la aprobación humana. No se contrataron servicios ni se modificaron otros proyectos.
