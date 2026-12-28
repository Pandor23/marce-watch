# MARCE WATCH — Alpha 0.2.1

READY_FOR_HUMAN_MARCE_WATCH_ALPHA_021_REVIEW

Revisión del 28 diciembre 2026, Buenos Aires. Sin servicios contratados ni pagos realizados.

## Resultado

La página abre directamente en el reproductor. Se eliminaron bienvenida, textos promocionales, sesiones, pie de página, menús, selector de revisión visible y versiones para espectadores. Se conservan logo, player, chat y dos botones.

La referencia visual oficial entregada después define la composición final: cabecera floral nocturna con logo tipográfico, marcos rosa, chat lateral y botones verde/rosa inferiores. Ilustraciones originales optimizadas por separado; controles, texto y paneles son componentes reales. La referencia íntegra solo se usa para QA y está excluida del build y de Git.

El contenido audiovisual sigue siendo el clip original silencioso. No se incorporó anime protegido o la cámara ilustrativa. Una señal futura autorizada deberá incluir la cámara de Marce.

Chat de demostración claramente identificado hasta confirmar el canal; URLs Kick/Patreon deshabilitadas hasta verificarlas. No se añadieron funciones, autenticación, pagos, bases de datos o administración.

## Comparación con la referencia

Captura producida a 1672 × 941, igual que la referencia. Rectángulos de la referencia estimados a partir de sus bordes y medidas del resultado obtenidas del navegador; no es una comparación de píxeles de contenido. Se cotejaron posición, tamaño, separación, bordes, colores y jerarquía.

| Elemento | Referencia x/y/ancho/alto | Resultado x/y/ancho/alto |
|---|---|---|
| player | 20 / 144 / 1192 / 618 | 20 / 144 / 1190 / 619 |
| chat | 1226 / 144 / 435 / 621 | 1227 / 144 / 433 / 619 |
| kick | 174 / 792 / 524 / 90 | 174 / 792 / 524 / 90 |
| patreon | 738 / 792 / 534 / 90 | 738 / 792 / 534 / 90 |

Las ilustraciones y la tipografía son recursos originales o con licencia abierta, no extracciones de la referencia. El contenido de vídeo y mensajes difiere intencionalmente porque sus ejemplos son ilustrativos; no se añadió una webcam ficticia. No se afirma identidad píxel a píxel o aprobación artística automática.

[Comparación lado a lado](qa/alpha-021/comparison.html) · [Galería](qa/alpha-021/gallery.html) · [QA](MARCE_WATCH_ALPHA_021_QA.md) · [Recursos y prompts](docs/ALPHA021_ART_ASSETS.md).

24 pruebas automáticas correctas, 0 fallidas; build y TypeScript correctos. Sin errores de consola o recursos inesperados.

Respaldo: commit 7890fa9, etiqueta alpha-0.2-review y rama work/alpha-0.2-sakura-neon. Revisión en rama work/alpha-0.2.1-minimal, sin modificar main. No se hizo push ni publicación. No avanzar sin aprobación humana.
