# MARCE WATCH — Alpha 0.2.1

Estado: `READY_FOR_HUMAN_MARCE_WATCH_ALPHA_021_REVIEW`.

Revisión de la página de Watch Party siguiendo la referencia visual oficial del usuario. Sin pantallas de bienvenida, menús, títulos promocionales, información de sesiones o versiones visibles. La página abre directamente en el reproductor.

## Revisar

- Vista local: http://127.0.0.1:4173/marce-watch/
- Comparación con la referencia: `qa/alpha-021/comparison.html`.
- Galería: `qa/alpha-021/gallery.html`.
- QA: `MARCE_WATCH_ALPHA_021_QA.md`.
- Informe: `MARCE_WATCH_ALPHA_021_REPORT.md`.

`ABRIR_MARCE_WATCH.cmd` abre la compilación local incluida en el ZIP, sin instalar dependencias, usando el Node.js ya disponible.

## Interfaz

Logotipo floral con tipografía local de licencia abierta; cabecera nocturna; marcos Sakura Neon del vídeo y chat; dos botones inferiores Kick/Patreon. La proporción de columnas sigue la imagen oficial más reciente, aproximadamente 73/27. En móviles: vídeo, dos botones y chat, en ese orden.

Los controles reales son reproducción/pausa, posición, volumen, silencio, pantalla completa y ocultar/restaurar chat. No hay cámara simulada, paneles, calendarios, usuarios propios o pagos. La señal futura deberá incluir la cámara de Marce en su propia composición.

El vídeo es el clip original y silencioso de prueba de Alpha 0.2. Las bandas que pueda mostrar el contenedor conservan la proporción original del vídeo mediante object-fit: contain. No se copió el anime, la cámara ni los mensajes de la referencia.

El chat es una demo local claramente identificada hasta confirmar el canal público. Su adaptador Kick.CX, independiente de Kick, continúa preparado y desactivado. Las URLs Kick/Patreon siguen pendientes y los botones permanecen deshabilitados; su título lo informa. No se inventaron identidades ni se solicitó acceso a cuentas.

## Desarrollo

```sh
npm ci
npm run dev
npm run build
npm run preview
npm run qa
```

React/TypeScript/Vite ya existentes; no se añadió una librería de interfaz. Base de GitHub Pages: `/marce-watch/`. Configuración pública en `src/config/site.ts`. No agregar secretos o claves de emisión.

La integración HLS o un reproductor externo sigue siendo una extensión futura autorizada, no un servidor incluido en esta revisión. Las URLs reales y la cámara no se simulan.

La prueba de navegador usa Playwright/axe-core y el Edge ya instalado. Los tamaños móviles se emulan en Chromium, sin afirmar prueba física de iPhone/Safari o Android.

## Referencia y recursos

La referencia completa se conserva únicamente para comparar; no se utiliza como fondo o componente de la aplicación y no forma parte de `dist/`. Ilustraciones, SVG, logotipo, fuente local, bordes, vídeo, controles, chat y botones son elementos independientes.

`docs/ALPHA021_ART_ASSETS.md` documenta los recursos originales, sus prompts y la licencia de la tipografía. Los WebP de ambiente y flores pesan aproximadamente 263 KB en total. No se contrataron servicios ni se realizaron pagos.

## Git y publicación

Respaldo intacto: commit `7890fa9`, etiqueta `alpha-0.2-review` y rama `work/alpha-0.2-sakura-neon`.

Esta revisión trabaja en `work/alpha-0.2.1-minimal`. No se hizo push ni despliegue. El workflow de Pages continúa manual, restringido a main y aprobación explícita. Las [condiciones de Pages](https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features#pages) y sus [límites](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) no convierten este alojamiento estático en servidor multimedia.

No publicar ni avanzar a otra Alpha antes de la aprobación humana. Los informes de Alpha 0.2 se conservan como antecedentes; los de 0.2.1 y la carpeta `qa/alpha-021/` corresponden a esta revisión.

## Publicación Alpha 0.3

La aprobación artística definitiva del usuario y director de diseño corresponde a `cd7ba40` y se registra en [ARTISTIC_APPROVAL_ALPHA_021.md](docs/ARTISTIC_APPROVAL_ALPHA_021.md). Alpha 0.3 es una fase de distribución de ese mismo diseño: no añade funciones multimedia ni modifica la interfaz. El manifiesto y verificador de `qa/alpha-03/` / `scripts/verify-approved-design.mjs` comprueban la integridad del diseño antes del build de Pages.

Los informes de esta fase están en `MARCE_WATCH_ALPHA_03_REPORT.md` y `MARCE_WATCH_ALPHA_03_QA.md`; su estado de publicación y QA público se actualizará al finalizar. Las instrucciones previas de no publicar de Alpha 0.2.1 quedan satisfechas por esta aprobación explícita. El paquete de la aplicación conserva su versión técnica del checkpoint aprobado para no alterar sus archivos congelados.

## Alpha 0.4 — rama local de revisión

Desde f250732, trabajo en `work/alpha-0.4-kick-social`. Dos enlaces oficiales activos e iframe externo de Kick.CX para marceocamppo. Diseño y reproductor conservados. No publicar antes de revisión humana. El chat es una integración parcial: carga y acceso oficial probados; login completo, envío, mensajes en vivo, emotes e insignias pendientes. Véanse `MARCE_WATCH_ALPHA_04_REPORT.md` y `MARCE_WATCH_ALPHA_04_QA.md`.

Comandos actuales: `npm run build`, `npm run qa`, `node scripts/qa-kick-live.mjs` y `node scripts/verify-alpha04-scope.mjs`. El QA de aplicación aísla el iframe; el segundo script prueba el proveedor real por separado. Galería: `qa/alpha-04/gallery.html`. Producción continúa en Alpha 0.3.

## Revisión visual responsive de Alpha 0.4

Rama `work/alpha-0.4-responsive-review`, desde b6866ec. Solo CSS de distribución: ancho completo, 72/28 y chat más alto, manteniendo arte y reproductor. Comparativas: `qa/alpha-04-responsive/comparison.html`. Informes actuales: `MARCE_WATCH_ALPHA_04_RESPONSIVE_REPORT.md` y `MARCE_WATCH_ALPHA_04_RESPONSIVE_QA.md`. Kick.CX autenticado continúa pendiente y no se realizan nuevos intentos. No publicar sin aprobación visual humana.
