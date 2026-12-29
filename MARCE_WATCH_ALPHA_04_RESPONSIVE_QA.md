# QA — Ajuste final responsive de Alpha 0.4

## Resultados

| Comprobación                            | Resultado               | Evidencia                                |
| --------------------------------------- | ----------------------- | ---------------------------------------- |
| TypeScript + build                      | PASS                    | Vite 7.3.8, sin errores                  |
| Comparativas de 10 vistas antes/después | PASS posterior en 10/10 | before/results.json y after/results.json |
| Regresión funcional                     | 24 PASS, 0 FAIL         | functional/results.json                  |
| Pie anónimo del chat alcanzable         | 4 PASS, 0 FAIL          | provider-footer.json                     |
| Integridad del diseño conservado        | PASS                    | integrity.json                           |

Todos los archivos de evidencia se encuentran en `qa/alpha-04-responsive/`.

## Alcance visual

Se verifican 2560×1440, 1920×1080, 1600×900 y 1366×768; además, 1366×640 y 2560×1080 reproducen el problema de franjas laterales. Tablet e iPhone/Android emulados y un móvil de 320 px completan la revisión. La app llena el ancho en escritorio y mantiene 72/28, sin overflow horizontal ni scroll vertical innecesario. Los controles del reproductor se mantienen dentro de su marco y las dos etiquetas inferiores caben.

La fuente conserva sus dimensiones 960×540 y object-fit: contain. No se recorta ni se estira el contenido; el marco puede tener otra proporción según el viewport. Los fondos siguen usando escala proporcional, con las mismas imágenes originales.

## Alcance funcional y de accesibilidad

El QA de aplicación utiliza el iframe externo aislado y no detectó errores de consola de aplicación, recursos fallidos ni infracciones automáticas de accesibilidad en los estados comprobados. Incluye controles multimedia, pantalla completa, expansión al ocultar chat, enlaces externos y continuidad de reproducción, teclado, movimiento reducido, demo offline/carga/error, recuperación de error real y CPU limitada.

Las capturas comparativas y los cuatro checks del pie usan el proveedor real, anónimo y sin pulsar el acceso. Su interfaz propia y los errores externos previamente observados, como la consulta a 7TV, no se certifican ni corrigen mediante CSS de la página.

## Pendientes

Autenticación detenida. Campo de escritura autenticado, sesión persistente, mensajes en tiempo real, nombres, emotes e insignias no se dan por verificados. No se prueba un teclado virtual físico ni Safari/iOS real. La aprobación visual humana sigue pendiente. No se publica nada.

## Reproducción interna

- `npm run build`
- `npm run qa`
- `MARCE_LAYOUT_PHASE=after` al ejecutar `node scripts/qa-responsive-alpha04.mjs` sobre la vista previa de 4173.
- `node scripts/qa-chat-footer-alpha04.mjs`
- `node scripts/verify-responsive-scope.mjs`

Las capturas anteriores se obtuvieron desde la copia de build b6866ec en 4175 antes de modificar CSS. No se deben regenerar usando el build nuevo.
