# Aprobación artística definitiva — Alpha 0.2.1

Fecha del consentimiento: 28 de diciembre de 2026, America/Buenos_Aires.

Checkpoint aprobado: `cd7ba400912e768261323718598a6d5f90fc195f` (`cd7ba40`).

El usuario y el director de diseño aprobaron definitivamente el resultado visual y autorizaron avanzar a Alpha 0.3 exclusivamente para publicar en el repositorio oficial y GitHub Pages, verificar la URL pública y mantener QA, respaldos, informes y checkpoint Git.

## Alcance autorizado

- Preservar íntegramente colores, proporciones, logotipo, fondos, distribución y funcionamiento visual del checkpoint aprobado.
- Repositorio: https://github.com/pandor23/marce-watch
- URL: https://pandor23.github.io/marce-watch/
- Publicar la demo existente, claramente identificada y sin conexiones simuladas con Kick.
- No avanzar a integración multimedia, servidores, pagos, dominios o servicios contratados.

## Control de integridad

`qa/alpha-03/approved-design-manifest.json` registra SHA-256 de los archivos aprobados de `src/`, `public/`, HTML, configuración de build y dependencias. `scripts/verify-approved-design.mjs` comprueba que el árbol publicado conserve esos contenidos y rechaza archivos visuales adicionales o modificaciones pendientes.

Esta revisión de distribución puede agregar documentación, verificaciones y configuración de despliegue. No autoriza una nueva dirección artística.

## Respaldo

La etiqueta `alpha-0.2.1-review-final` conserva `cd7ba40`; la rama de revisión y el respaldo anterior `alpha-0.2-review` no se reescriben. No se utiliza force push.
