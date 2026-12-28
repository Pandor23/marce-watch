# MARCE WATCH — Alpha 0.2

**Un lugar para los Chiquillxs.** Sala de Watch Party ligera, con identidad original Sakura Neon. Estado de entrega: `READY_FOR_HUMAN_MARCE_WATCH_ALPHA_02_REVIEW`.

Esta Alpha es una demostración local. No transmite contenido de Marce ni consulta el estado real de Kick. No se publicó en producción.

## Revisión inmediata

Vista local: http://127.0.0.1:4173/marce-watch/

La entrega incluye `dist/` dentro del ZIP de revisión. Con Node.js ya instalado, abrir `ABRIR_MARCE_WATCH.cmd` inicia un servidor local y el navegador, sin instalar dependencias. Para editar:

```sh
npm ci
npm run dev
```

Desarrollo: http://127.0.0.1:5173/marce-watch/. Compilación y revisión de producción:

```sh
npm run build
npm run preview
```

## Alcance simple

- Encabezado MARCE WATCH, estado de demo, efectos ligeros y modo cine.
- Reproductor 16:9: play/pausa, posición, volumen, silencio, pantalla completa, carga y recuperación de errores.
- Paisaje, logotipo y clip silencioso originales. Sin imágenes de anime ni fotografías de Marce.
- Chat lateral de demostración, ocultable; sus mensajes de prueba son locales y no se conservan al recargar. Sin sistema de usuarios o autenticación propia.
- Dos botones: suscripción Kick y Patreon. Permanecen deshabilitados hasta confirmar URLs oficiales.
- Pantalla offline. Herramientas de revisión plegadas permiten elegir online/offline/carga/error simulados.
- Diseño adaptable. En móviles el player aparece antes del chat. Se respeta prefers-reduced-motion; la interfaz funciona sin localStorage.

Sin paneles, calendarios, bases de datos, sistemas de pago o servidores multimedia. Sin backend ni peticiones externas durante la demo.

## Configuración pública

`src/config/site.ts` centraliza los textos, medios y URLs. No agregar claves de emisión, secretos o tokens.

- `links`: reemplazar `null` únicamente por URLs públicas verificadas de Marce.
- `chat.channel`: `null` conserva la demo. Tras confirmar el canal y aprobar el proveedor, el adaptador construye un iframe público de Kick.CX en modo de solo lectura. Kick.CX es independiente de Kick y su uso puede implicar solicitudes a terceros.
- `media.src`: archivo autorizado de prueba. `MediaSource` documenta las variantes futuras file/HLS/external. HLS.js o un player externo deben incorporarse mediante un adaptador cuando exista una fuente autorizada; no hay servidor HLS incluido.

La cámara de Marce deberá estar incluida en la señal autorizada recibida. Esta Alpha no la captura, simula ni solicita acceso al dispositivo.

En teléfonos el volumen también se controla con el dispositivo; el botón de silencio permanece visible. El clip actual no tiene audio. Pantalla completa usa Fullscreen API y contempla la alternativa nativa de vídeo de Safari cuando esté disponible. Los dispositivos que no permitan fullscreen reciben un aviso y conservan modo cine.

## Decisión del reproductor

Vidstack fue evaluado: ofrece API React, controles y proveedores HLS/DASH. Para esta demo de un único archivo se eligió HTMLVideoElement, con controles React accesibles, evitando otra dependencia de ejecución. No se afirma compatibilidad HLS universal en Alpha 0.2. Fuentes: [Vidstack](https://vidstack.io/docs/player/), [instalación React](https://vidstack.io/docs/player/getting-started/installation/react/).

## GitHub Pages y USD 0

`vite.config.ts` utiliza base `/marce-watch/`. Las rutas de assets usan `import.meta.env.BASE_URL`; el build genera HTML estático.

[GitHub Pages](https://docs.github.com/en/pages/getting-started-with-github-pages/github-pages-limits) tiene límites: sitio de 1 GB y límite blando de 100 GB de transferencia/mes. Está dirigido a sitios estáticos; no es un backend ni un servidor multimedia. Sus [condiciones](https://docs.github.com/en/site-policy/github-terms/github-terms-for-additional-products-and-features#pages) restringen negocios/e-commerce/SaaS comerciales; admiten ciertos enlaces de donación y crowdfunding. Se revisó el alcance de demo estática y enlaces de apoyo; cualquier evolución comercial deberá volver a evaluarse. No se garantiza idoneidad para emisiones masivas.

El workflow preparado es **manual**, no se dispara con push. Solo permite desplegar desde `main` y con `art_approved` activado. No se ejecutó ni se hizo push. La aprobación humana debe preceder a cualquier publicación o Alpha 0.3. No se habilitó ningún servicio pago.

## QA y capturas

```sh
npm run typecheck
npm run build
npm run qa
```

QA usa Playwright, axe-core y el Edge ya instalado en Windows. Variable opcional `MARCE_BROWSER` para otra ruta de Chromium. No descarga un navegador durante las pruebas.

Resultados: `qa/results.json`, `MARCE_WATCH_QA.md`; galería: `qa/gallery.html`. Incluye escritorio, laptop, tablet, móviles, offline, cine, chat oculto y pantalla completa. Móviles son emulación de viewport en Chromium; no se afirma una prueba física de iPhone/Safari o Android.

El pipeline fue IMPLEMENT → BUILD → BROWSER → QA → CORRECT → REPEAT → CHECKPOINT. Las comprobaciones automatizadas no sustituyen una auditoría manual universal de accesibilidad.

## Estructura

- `src/components/Player.tsx`: reproducción y estados.
- `src/components/Chat.tsx`: demo local / iframe público configurado.
- `src/config/site.ts`, `chat.ts`: configuración y URL pública validada.
- `src/hooks/preferences.ts`: efectos, cine/chat persistidos, movimiento reducido.
- `public/art/`, `public/media/`: recursos originales.
- `scripts/`: generación reproducible, QA, servidor de revisión y empaquetado.
- `.github/workflows/pages.yml`: despliegue manual, pendiente de aprobación.

No se modificaron otros proyectos. El historial inicial se conserva en una rama de trabajo independiente.
