# MARCE WATCH — Alpha 0.4

**MARCE_WATCH_ALPHA_04_PUBLISHED_QA_PASS**

[Ver MARCE WATCH](https://pandor23.github.io/marce-watch/) · [Informe de publicación](MARCE_WATCH_ALPHA_04_PUBLICATION_REPORT.md) · [Capturas y QA](https://github.com/pandor23/marce-watch/blob/alpha-0.4-published-qa-pass/qa/alpha-04-publication/index.html) · [Rollback](MARCE_WATCH_ALPHA_04_ROLLBACK.md).

Página sencilla de Watch Party, Sakura Neon. Diseño aprobado c188adb: ancho completo, distribución escritorio 72/28, reproductor 16:9 sin recortes y chat lateral Kick.CX. En móviles: video, dos enlaces y chat. Kick y MIS REDES/Linktree abren otra pestaña sin detener el video.

El contenido multimedia sigue siendo un clip original de prueba, silencioso y claramente identificado. No existe todavía señal multimedia de producción ni cámara simulada. Kick.CX es un servicio independiente: carga anónima verificada desde Pages, pero autenticación, persistencia y envío continúan pendientes. No se realizan reintentos automáticos de login.

## Desarrollo local

Requiere Node 24 y npm.

```sh
npm ci
npm run build
npm run preview
```

Vista local: http://127.0.0.1:4173/marce-watch/. QA: npm run qa (Edge instalado y Playwright/axe existentes). React/TypeScript/Vite, sin backend propio ni sistema de usuarios. Configuración pública en src/config/site.ts; no añadir secretos. Base /marce-watch/, producción minificada sin source maps.

## Publicación y antecedentes

Pages solo despliega dist mediante workflow manual y aprobación explícita sobre main. Mantener repositorio público y hosting actual durante Alpha. Respaldo Alpha 0.3: backup-alpha-03-before-alpha04-20261228. Sin force push.

Los informes Alpha 0.2–0.4 anteriores se conservan como antecedentes; sus estados de revisión local corresponden a esas fechas. El estado vigente es el informe de publicación enlazado arriba. Investigación WatchParty y privacidad se conservan en ramas independientes, fuera de esta entrega; no autorizan integración ni migración.

## Higiene y publicación

`src/`, `public/` y la configuración contienen el desarrollo aprobado. Los manifiestos mínimos de diseño y artefacto viven en `.github/`. Las evidencias QA históricas permanecen en el tag `alpha-0.4-published-qa-pass` y en los respaldos existentes; no se añaden capturas, sesiones, LAB ni archivos multimedia nuevos a main. El QA local puede generar residuos ignorados en `qa/`; retirarlos al finalizar.

Cada push/PR a main verifica higiene, diseño y los 11 archivos exactos de `dist`. No despliega: Pages sigue requiriendo ejecución manual con aprobación. No se conserva caché npm en Actions. Comprobación local: `node scripts/verify-cleanup-guards.test.mjs`, `node scripts/verify-repository-hygiene.mjs`, `node scripts/verify-approved-design.mjs`, `npm run build`, `node scripts/verify-pages-artifact.mjs`. `node scripts/verify-public-assets.mjs` consulta la publicación sin escribir evidencias. Los controles son preventivos; no impiden a un administrador autorizado modificar las propias reglas.
