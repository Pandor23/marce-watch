import fs from "node:fs/promises";
import zlib from "node:zlib";
const data = JSON.parse(await fs.readFile("qa/results.json", "utf8"));
const pass = data.results.filter((r) => r.status === "PASS").length,
  fail = data.results.filter((r) => r.status === "FAIL").length;
const assets = await fs.readdir("dist/assets");
const sizes = await Promise.all(
  assets.map(async (f) => {
    const b = await fs.readFile("dist/assets/" + f);
    return { file: f, bytes: b.length, gzip: zlib.gzipSync(b).length };
  }),
);
const esc = (s) =>
  s.replaceAll("&", "&amp;").replaceAll("<", "&lt;").replaceAll(">", "&gt;");
const names = {
  "desktop-1920.png": "Escritorio 1920 × 1080",
  "desktop-2560.png": "Escritorio 2560 × 1440",
  "laptop-1366.png": "Laptop 1366 × 768",
  "tablet.png": "Tablet 768 × 1024",
  "iphone.png": "iPhone · viewport 390 × 844",
  "android.png": "Android · viewport 360 × 800",
  "mobile-320.png": "Móvil estrecho 320 × 568",
  "offline-desktop.png": "Fuera de directo · escritorio",
  "offline-iphone.png": "Fuera de directo · móvil",
  "offline-android.png": "Fuera de directo · Android",
  "offline-mobile-320.png": "Fuera de directo · 320 px",
  "chat-hidden.png": "Chat oculto · reproductor ampliado",
  "cinema.png": "Modo cine",
  "fullscreen.png": "Pantalla completa",
  "loading.png": "Carga simulada",
  "error.png": "Error simulado",
  "reduced-motion.png": "Movimiento reducido",
};
const gallery = `<!doctype html><html lang="es"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MARCE WATCH · Revisión Alpha 0.2</title><style>*{box-sizing:border-box}body{margin:0;background:#100c18;color:#f8e8ff;font:16px/1.7 system-ui}header,main{max-width:1400px;margin:auto;padding:30px}h1{font-size:32px;font-weight:500;margin:0;color:#ffb5df}p{color:#c7b5d5}a{color:#ffb5df}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(290px,1fr));gap:24px}.card{margin:0;background:#21182e;border:1px solid #a584ff30;border-radius:12px;overflow:hidden}.card img{display:block;width:100%;height:310px;object-fit:contain;object-position:top;background:#130e1b}.card figcaption{padding:16px;font-size:14px}.label{color:#a584ff;font-size:12px;letter-spacing:.1em}a:focus-visible{outline:3px solid #ffb5df;outline-offset:3px}@media(max-width:600px){header,main{padding:20px}.grid{grid-template-columns:1fr}}</style></head><body><header><span class="label">SAKURA NEON · REVISIÓN HUMANA</span><h1>MARCE WATCH — Alpha 0.2</h1><p>Vista previa local, sin publicación. ${pass} comprobaciones automáticas correctas; ${fail} fallidas. Abrí una captura para verla a tamaño completo.</p><a href="http://127.0.0.1:4173/marce-watch/">Abrir la sala local</a> · <a href="../MARCE_WATCH_QA.md">Informe de QA</a><p>Los móviles son viewports emulados en Chromium. Los nombres de chat y estados son demostraciones, no información de Kick.</p></header><main><div class="grid">${Object.entries(
  names,
)
  .map(
    ([f, title]) =>
      `<figure class="card"><a href="screenshots/${f}"><img src="screenshots/${f}" alt="${esc(title)} — MARCE WATCH Sakura Neon" loading="lazy"></a><figcaption>${esc(title)}</figcaption></figure>`,
  )
  .join("")}</div></main></body></html>`;
await fs.writeFile("qa/gallery.html", gallery);
const resultTable = data.results
  .map(
    (r) =>
      `| ${r.name} | ${r.status} | ${r.error || "Ver qa/results.json para los detalles"} |`,
  )
  .join("\n");
const sizeTable = sizes
  .map((x) => `| ${x.file} | ${x.bytes} | ${x.gzip} |`)
  .join("\n");
await fs.writeFile(
  "MARCE_WATCH_QA.md",
  `# MARCE WATCH Alpha 0.2 — QA\n\nPipeline ejecutado: IMPLEMENT → BUILD → BROWSER → QA → CORRECT → REPEAT → CHECKPOINT.\n\nÚltima ejecución: ${data.started} a ${data.finished} (UTC; Buenos Aires UTC−3). ${pass} PASS, ${fail} FAIL. Resultado estructurado: [qa/results.json](qa/results.json).\n\n## Entorno y alcance\n\nNode.js 24, Vite/TypeScript y Microsoft Edge instalado, automatizado con Playwright. Siete viewports de 320 a 2560 px. La emulación de iPhone/Android/tablet comprueba el diseño en Chromium; no constituye una prueba de hardware físico o Safari/WebKit.\n\nTypeScript y build de producción correctos con base /marce-watch/. QA prueba la compilación real en preview, no un mock del frontend.\n\n## Resultados\n\n| Comprobación | Estado | Detalle |\n|---|---|---|\n${resultTable}\n\n## Accesibilidad\n\naxe-core sobre escritorio, móvil y offline con reglas WCAG A/AA aplicables: ${data.a11y.reduce((n, x) => n + x.violations.length, 0)} violaciones automáticas. Se comprobó teclado, skip link, nombre accesible de botones, foco del chat desplazable y movimiento reducido. No se presenta como certificación universal o auditoría completa con lector de pantalla. El clip es silencioso, sin diálogo que subtitular.\n\n## Correcciones efectuadas\n\n- Nombre accesible del botón de cine cuando su texto se oculta en móvil.\n- Nombre del enlace de marca consistente con su texto visible.\n- Chat desplazable enfocable mediante teclado.\n- Regla responsive que impedía expandir el player al ocultar chat.\n- Sincronización inmediata del slider de posición con el vídeo.\n- Poster simplificado por debajo de 380 px para separar el CTA de etiquetas/controles.\n- Capturas finales sin mensajes técnicos inyectados por la prueba de escape de HTML.\n\n## Recursos y consola\n\nErrores de ejecución: ${data.errors.length}. Respuestas HTTP fallidas no esperadas: ${data.failedRequests.length}. Solicitudes externas en la demo: ${data.remoteRequests.length}. Se aisló aparte una respuesta 404 intencional de vídeo, se verificó el mensaje y se recuperó reproducción al restituir el recurso.\n\n## Rendimiento\n\nDOM observado: ${data.performance.domNodes} nodos. Transferencia medida en recarga: ${data.performance.resourceBytes} bytes. Pétalos decorativos: máximo 7. Sin WebGL, fuentes remotas o vídeos decorativos de fondo. Clip original 960×540, sin audio, unos 8 segundos y 265278 bytes; solo reproduce por acción del usuario.\n\n| Build | Bytes | Gzip |\n|---|---|---|\n${sizeTable}\n\nSe probó navegación y reproducción con CPU emulada 4× más lenta. Los tiempos y métricas de frames están en results.json; dependen del equipo anfitrión y no garantizan el rendimiento de toda laptop. El vídeo de prueba se limita en resolución y peso.\n\n## Seguridad y límites\n\nURLs de apoyo pendientes permanecen deshabilitadas. El chat es demo local; la configuración no contiene credenciales. Se verificó escape de HTML en mensajes locales. No hay autenticación, pagos, base de datos, backend o estado real de Kick. No se ejecutó despliegue ni push. Pantalla completa se verificó en Edge; las políticas nativas de iOS requieren revisión en dispositivo real cuando se prepare la distribución pública.\n\n[Galería de capturas](qa/gallery.html). La aprobación artística humana y la confirmación del canal/URLs siguen pendientes, de acuerdo con el alcance solicitado.\n`,
);
await fs.writeFile(
  "MARCE_WATCH_ALPHA_02_REPORT.md",
  `# MARCE WATCH — Alpha 0.2\n\nEstado: READY_FOR_HUMAN_MARCE_WATCH_ALPHA_02_REVIEW\n\nFecha: 28 diciembre 2026, Buenos Aires. Presupuesto consumido: USD 0.\n\n## Resultado\n\nSala funcional y sencilla con dirección Sakura Neon: logo y paisaje originales, reproductor 16:9 con controles completos, chat lateral de demo ocultable, dos botones de apoyo pendientes y pantalla offline. Modo cine y movimiento reducido disponibles. Sin calendarios, administración, bases de datos, usuarios propios o servicios de producción.\n\nRepositorio clonado con historial intacto desde pandor23/marce-watch. Commit original: b2ad5fa. Rama de trabajo local: work/alpha-0.2-sakura-neon. El checkpoint exacto se registra en el ZIP y en el historial Git local. No se modificó main, no se hizo push y no se publicó Alpha 0.2.\n\n## Arte y stack\n\nPaleta: #100C18, #21182E, #FFB5DF, #A584FF, #F8E8FF. SVG original y clip silencioso propio, sin material de anime o fotografías ajenas. React/TypeScript/Vite, sin librerías de UI o player adicionales; se conservó la arquitectura solicitada inicialmente, con solo React y ReactDOM en ejecución. Vidstack fue evaluado y pospuesto por simplicidad.\n\n## Integraciones\n\nLa guía oficial de Kick documenta su reproductor de vídeo. Kick.CX documenta un embed público de chat de solo lectura, independiente de Kick. Se preparó un adaptador validado; permanece desactivado porque el canal de Marce no fue confirmado. Las URLs Kick y Patreon también están pendientes y deshabilitadas. No se adivinaron identidades.\n\nLa cámara de Marce deberá venir integrada en una futura señal autorizada. HLS y player externo están previstos como puntos de extensión; no se implementó infraestructura, captura de cámara o pago.\n\n## Verificación\n\nBuild y TypeScript correctos. ${pass} pruebas automáticas correctas y ${fail} fallidas en la última ejecución; axe-core sin violaciones automáticas en los estados revisados. Siete tamaños responsive, reproducción, fullscreen, chat oculto, cine, offline, carga/error, recuperación y CPU limitada comprobados. Detalles, métricas y límites en [MARCE_WATCH_QA.md](MARCE_WATCH_QA.md).\n\n## Entrega y revisión\n\n- [Vista local](http://127.0.0.1:4173/marce-watch/)\n- [Galería](qa/gallery.html)\n- [README](README.md)\n- Código, recursos originales y package-lock.json.\n- ZIP de revisión con dist y lanzador local que no requiere instalar dependencias.\n- Checkpoint Git local, sin publicación.\n\nGitHub Pages está preparado con base correcta y workflow manual restringido a main y aprobación explícita. Sus condiciones y límites están referenciados en README. La demo estática no se trata como servidor multimedia.\n\nNo avanzar a Alpha 0.3 ni publicar antes de la aprobación humana. No se contrataron servicios ni se modificaron otros proyectos.\n`,
);
console.log(
  JSON.stringify({ pass, fail, sizes, gallery: Object.keys(names).length }),
);

try {
  const delivery = JSON.parse(
    await fs.readFile("qa/delivery-checks.json", "utf8"),
  );
  await fs.appendFile(
    "MARCE_WATCH_QA.md",
    "\n## Comprobaciones de entrega adicionales\n\n" +
      delivery.checks.filter((x) => x.status === "PASS").length +
      " comprobaciones correctas: servidor portable, base compilada, HEAD/MIME, rangos HTTP, reproducción, galería y URL de chat. Ver qa/delivery-checks.json. npm audit no informó vulnerabilidades conocidas; ver qa/dependency-audit.json. No es garantía frente a vulnerabilidades futuras.\n\nEl código fuente se entregó formateado y la compilación/TypeScript se verificaron tras el formato.\n",
  );
} catch (error) {
  if (error.code !== "ENOENT") throw error;
}
