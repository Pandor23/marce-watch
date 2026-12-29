# MARCE WATCH — Alpha 0.4 / Ajuste final responsive

Estado: `READY_FOR_HUMAN_MARCE_WATCH_ALPHA_04_REVIEW` — aprobación visual pendiente. No publicado.

## Resultado

Desde `b6866ec`, rama local `work/alpha-0.4-responsive-review`. Se elimina el límite que encajaba todo el lienzo en un rectángulo 16:9 y dejaba franjas laterales en ventanas anchas o con barras de navegador. El contenedor ocupa ahora todo el ancho y la altura disponible en escritorio.

La distribución utiliza aproximadamente 72 % para el reproductor y 28 % para el chat. El chat ocupa también la altura situada junto a los botones inferiores. La cabecera se compacta de 15,3 % a aproximadamente 14 % de la altura del viewport, con límites adecuados. Los dos botones mantienen sus colores, bordes, iluminación, tipografías y destinos oficiales.

El marco del reproductor se adapta al espacio disponible; el video conserva su proporción intrínseca 16:9 mediante object-fit: contain, sin recortarlo ni estirarlo. Si la ventana no coincide con esa proporción, pueden permanecer bandas dentro del propio reproductor. Las franjas exteriores del contenedor se han eliminado.

En móvil se conserva el orden video → dos botones → chat. El chat gana altura y el documento permite el desplazamiento natural necesario para acceder a su parte inferior.

## Preservación artística

Solo cambia `src/styles.css` en el ámbito de aplicación. Otros 22 archivos protegidos permanecen idénticos a b6866ec. Sin nuevos recursos gráficos, librerías, componentes o funciones. Se verificaron los mismos literales de color, familias tipográficas y referencias de imágenes. Logo, SVG, ilustraciones WebP, flores, fuente local, reproductor TSX, fuente multimedia y configuración de Kick permanecen intactos.

Los fondos conservan escalado proporcional con dimensión automática; no se estiran las ilustraciones. La revisión visual de las capturas mantiene los elementos principales de cabecera y flores originales.

## Medidas antes / después

| Vista                      | Chat: ancho anterior → nuevo | Chat: alto anterior → nuevo | Aumento de área visible del video |
| -------------------------- | ---------------------------- | --------------------------- | --------------------------------- |
| 2560×1440                  | 664 → 694 px                 | 948 → 1210 px               | +19,0 %                           |
| 1920×1080                  | 498 → 519 px                 | 711 → 907 px                | +18,8 %                           |
| 1600×900                   | 415 → 433 px                 | 592 → 756 px                | +19,0 %                           |
| 1366×768                   | 354 → 369 px                 | 505 → 642 px                | +19,3 %                           |
| Área de navegador 1366×640 | 295 → 369 px                 | 421 → 532 px                | +19,8 %                           |
| Ventana ancha 2560×1080    | 498 → 694 px                 | 711 → 907 px                | +23,9 %                           |

El reparto 72/28 reduce ligeramente el ancho del marco del reproductor en los viewports 16:9 que antes ya llenaban el ancho. La ganancia de altura aumenta el área real del video contenido, sin deformarlo. En ventanas anchas crecen también el ancho del marco y el lienzo completo.

## QA y comparativas

- Build de Vite y TypeScript: correctos.
- 10 vistas antes y después: 2560×1440, 1920×1080, 1600×900, 1366×768, 1366×640, 2560×1080, tablet 768×1024, iPhone 390×844, Android 360×800 y móvil 320×568.
- 10 comprobaciones posteriores: PASS, sin scroll horizontal; sin scroll vertical innecesario ni controles principales recortados en escritorio. Video contenido con fuente 16:9 y controles dentro de su marco.
- 24 pruebas funcionales: PASS. Reproducción, pausa, volumen, seek, pantalla completa, ocultar/mostrar chat, expansión, enlaces en nuevas pestañas sin detener el video, teclado, movimiento reducido, estados de demo, accesibilidad automatizada y errores de media.
- 4 comprobaciones con proveedor anónimo real: su botón de acceso en el pie es alcanzable en escritorio, tablet, iPhone y móvil de 320 px. Nunca se pulsó.
- Integridad artística: PASS, 22 archivos protegidos sin cambios.

Galería ANTES/DESPUÉS a iguales resoluciones: `qa/alpha-04-responsive/comparison.html`. Mediciones exactas: `comparison-metrics.json` en esa misma carpeta.

El QA funcional aísla el iframe externo; las comparativas y la prueba de su pie utilizan Kick.CX real sin sesión. No se confunden ambos alcances. Las pruebas móviles emulan viewports en Edge; no se afirma validación física en Safari/iOS ni del teclado virtual.

## Limitaciones de Kick.CX

No se realizaron intentos de autenticación, no se recargó ni reinició la sesión de QA anterior y no se enviaron mensajes públicos. Persistencia, envío, recepción real, lectura de nombres/emotes/insignias en mensajes y campo de escritura autenticado siguen pendientes hasta que se levante el bloqueo y exista autorización humana. El contenido del iframe y su tipografía interna pertenecen al proveedor externo.

## Respaldo y publicación

b6866ec y su ZIP anterior se conservan. La comparación utiliza una copia inmutable de su build en un servidor local aparte. El ZIP nuevo tiene nombre independiente: `MARCE_WATCH_ALPHA_04_RESPONSIVE_REVIEW.zip`.

Sin push, despliegue, cambio de visibilidad ni modificación de GitHub Pages. La página pública continúa en Alpha 0.3. El workflow y los manifests de aprobación anteriores no se modifican; este ajuste requiere aprobación visual humana antes de publicación.

La investigación Alpha 0.4.1 de privacidad se preservó en su rama independiente; no forma parte de la modificación visual ni habilita una migración.
