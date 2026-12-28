import fs from "node:fs/promises";
import zlib from "node:zlib";
const r = JSON.parse(await fs.readFile("qa/alpha-021/results.json", "utf8")),
  g = JSON.parse(
    await fs.readFile("qa/alpha-021/reference-geometry.json", "utf8"),
  );
const pass = r.results.filter((x) => x.status === "PASS").length,
  fail = r.results.filter((x) => x.status === "FAIL").length;
const names = {
  "reference-1672.png": "Referencia · 1672 × 941",
  "desktop-1920.png": "Escritorio · 1920 × 1080",
  "desktop-2560.png": "Escritorio · 2560 × 1440",
  "laptop.png": "Laptop · 1366 × 768",
  "wide-short.png": "Escritorio ancho · 1920 × 800",
  "tablet.png": "Tablet",
  "iphone.png": "iPhone · viewport emulado",
  "android.png": "Android · viewport emulado",
  "mobile-320.png": "Móvil · 320 px",
  "chat-hidden.png": "Chat oculto",
  "fullscreen.png": "Pantalla completa",
  "offline.png": "Fuera de directo",
  "loading.png": "Carga de video",
  "error.png": "Error de prueba",
};
let gallery =
  '<!doctype html><html lang="es"><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>MARCE WATCH — revisión 0.2.1</title><style>body{background:#100c18;color:#f8e8ff;font:16px/1.6 system-ui;margin:0;padding:24px}h1{font-size:25px;color:#ffb5df}a{color:#ffb5df}.grid{display:grid;grid-template-columns:repeat(auto-fit,minmax(280px,1fr));gap:20px}figure{margin:0;background:#21182e;border:1px solid #a584ff40;border-radius:10px;overflow:hidden}img{width:100%;height:250px;object-fit:contain;object-position:top;display:block}figcaption{padding:13px;font-size:14px}</style><h1>MARCE WATCH — Alpha 0.2.1</h1><p>' +
  pass +
  " comprobaciones correctas; " +
  fail +
  ' fallidas. Pendiente aprobación humana.</p><p><a href="comparison.html">Comparación con la referencia oficial</a> · <a href="http://127.0.0.1:4173/marce-watch/">Abrir página local</a></p><div class="grid">' +
  Object.entries(names)
    .map(
      ([f, t]) =>
        `<figure><a href="screenshots/${f}"><img src="screenshots/${f}" alt="${t}" loading="lazy"></a><figcaption>${t}</figcaption></figure>`,
    )
    .join("") +
  "</div></html>";
await fs.writeFile("qa/alpha-021/gallery.html", gallery);
const size = [];
for (const n of await fs.readdir("dist/assets")) {
  const b = await fs.readFile("dist/assets/" + n);
  size.push({ name: n, bytes: b.length, gzip: zlib.gzipSync(b).length });
}
await fs.writeFile(
  "MARCE_WATCH_ALPHA_021_QA.md",
  `# MARCE WATCH — QA Alpha 0.2.1\n\nEstado: READY_FOR_HUMAN_MARCE_WATCH_ALPHA_021_REVIEW.\n\nÚltima ejecución: ${r.utc} (UTC; Buenos Aires UTC−3). ${pass} PASS, ${fail} FAIL. TypeScript y compilación de producción correctos.\n\n| Prueba | Resultado |\n|---|---|\n${r.results.map((x) => `| ${x.name} | ${x.status}${x.error ? " — " + x.error : ""} |`).join("\n")}\n\nLa geometría sigue la referencia oficial más reciente: columnas aproximadamente 73.3/26.7. Contenedor de vídeo según el marco ilustrado, vídeo real sin distorsión mediante object-fit: contain; en móviles el marco es 16:9. No se usó la captura completa como fondo. Se comprobó ausencia de desplazamiento vertical innecesario en los viewports de escritorio y de desbordamiento horizontal.\n\naxe-core no encontró violaciones automáticas en escritorio/móvil y estado offline. Esto no es una certificación universal. Se verificaron nombres accesibles, teclado, reproducción, pausa, volumen, posición, silencio, fullscreen, ocultar/restaurar chat, entrada de mensajes locales escapada y estados de error/carga. Un fallo 404 intencional aislado permitió comprobar recuperación de vídeo. También se comprobó reproducción con CPU emulada 4× más lenta.\n\nConsola: ${r.errors.length} errores. Recursos fallidos no esperados: ${r.badResources.length}. Solicitudes externas durante la demo: ${r.external.length}. La tipografía y los recursos gráficos se sirven localmente. El clip no tiene audio y solo reproduce por acción del usuario. El vídeo, anime y cámara de la referencia no se usaron como contenido real.\n\nDOM medido: ${r.performance.domNodes} elementos. Las medidas de transferencia del navegador pueden incluir caché; no se presentan como un benchmark de primera carga. Recursos principales del build:\n\n| Archivo | Bytes | Gzip |\n|---|---|---|\n${size.map((x) => `| ${x.name} | ${x.bytes} | ${x.gzip} |`).join("\n")}\n\nDecoración estática, sin partículas animadas o WebGL. WebP de ambiente y flores: 262956 bytes, compartidos entre componentes; cabecera adicional: 53220 bytes.\n\nLas pruebas se realizaron en Edge/Chromium instalado. Los viewports móviles emulan dimensiones; no se afirma prueba física de iOS/Safari o Android.\n\nComparación visual previa a la entrega: [comparison.html](qa/alpha-021/comparison.html). Geometría: [reference-geometry.json](qa/alpha-021/reference-geometry.json). Capturas: [galería](qa/alpha-021/gallery.html). Resultados completos: [results.json](qa/alpha-021/results.json).\n\nNo hubo push ni publicación. Respaldo anterior 7890fa9 / alpha-0.2-review intacto.\n`,
);
await fs.writeFile(
  "MARCE_WATCH_ALPHA_021_REPORT.md",
  `# MARCE WATCH — Alpha 0.2.1\n\nREADY_FOR_HUMAN_MARCE_WATCH_ALPHA_021_REVIEW\n\nRevisión del 28 diciembre 2026, Buenos Aires. Sin servicios contratados ni pagos realizados.\n\n## Resultado\n\nLa página abre directamente en el reproductor. Se eliminaron bienvenida, textos promocionales, sesiones, pie de página, menús, selector de revisión visible y versiones para espectadores. Se conservan logo, player, chat y dos botones.\n\nLa referencia visual oficial entregada después define la composición final: cabecera floral nocturna con logo tipográfico, marcos rosa, chat lateral y botones verde/rosa inferiores. Ilustraciones originales optimizadas por separado; controles, texto y paneles son componentes reales. La referencia íntegra solo se usa para QA y está excluida del build y de Git.\n\nEl contenido audiovisual sigue siendo el clip original silencioso. No se incorporó anime protegido o la cámara ilustrativa. Una señal futura autorizada deberá incluir la cámara de Marce.\n\nChat de demostración claramente identificado hasta confirmar el canal; URLs Kick/Patreon deshabilitadas hasta verificarlas. No se añadieron funciones, autenticación, pagos, bases de datos o administración.\n\n## Comparación con la referencia\n\nCaptura producida a 1672 × 941, igual que la referencia. Rectángulos de la referencia estimados a partir de sus bordes y medidas del resultado obtenidas del navegador; no es una comparación de píxeles de contenido. Se cotejaron posición, tamaño, separación, bordes, colores y jerarquía.\n\n| Elemento | Referencia x/y/ancho/alto | Resultado x/y/ancho/alto |\n|---|---|---|\n${Object.keys(
    g.actual,
  )
    .map(
      (k) =>
        `| ${k} | ${Object.values(g.reference[k]).map(Math.round).join(" / ")} | ${Object.values(g.actual[k]).map(Math.round).join(" / ")} |`,
    )
    .join(
      "\n",
    )}\n\nLas ilustraciones y la tipografía son recursos originales o con licencia abierta, no extracciones de la referencia. El contenido de vídeo y mensajes difiere intencionalmente porque sus ejemplos son ilustrativos; no se añadió una webcam ficticia. No se afirma identidad píxel a píxel o aprobación artística automática.\n\n[Comparación lado a lado](qa/alpha-021/comparison.html) · [Galería](qa/alpha-021/gallery.html) · [QA](MARCE_WATCH_ALPHA_021_QA.md) · [Recursos y prompts](docs/ALPHA021_ART_ASSETS.md).\n\n${pass} pruebas automáticas correctas, ${fail} fallidas; build y TypeScript correctos. Sin errores de consola o recursos inesperados.\n\nRespaldo: commit 7890fa9, etiqueta alpha-0.2-review y rama work/alpha-0.2-sakura-neon. Revisión en rama work/alpha-0.2.1-minimal, sin modificar main. No se hizo push ni publicación. No avanzar sin aprobación humana.\n`,
);
console.log(
  JSON.stringify({
    pass,
    fail,
    captures: Object.keys(names).length,
    sizes: size,
  }),
);
