# MARCE WATCH Alpha 0.2 — QA

Pipeline ejecutado: IMPLEMENT → BUILD → BROWSER → QA → CORRECT → REPEAT → CHECKPOINT.

Última ejecución: 2026-12-28T22:31:30.240Z a 2026-12-28T22:31:55.113Z (UTC; Buenos Aires UTC−3). 32 PASS, 0 FAIL. Resultado estructurado: [qa/results.json](qa/results.json).

## Entorno y alcance

Node.js 24, Vite/TypeScript y Microsoft Edge instalado, automatizado con Playwright. Siete viewports de 320 a 2560 px. La emulación de iPhone/Android/tablet comprueba el diseño en Chromium; no constituye una prueba de hardware físico o Safari/WebKit.

TypeScript y build de producción correctos con base /marce-watch/. QA prueba la compilación real en preview, no un mock del frontend.

## Resultados

| Comprobación | Estado | Detalle |
|---|---|---|
| Responsive desktop-1920 | PASS | Ver qa/results.json para los detalles |
| Accessibility desktop-1920 | PASS | Ver qa/results.json para los detalles |
| Responsive desktop-2560 | PASS | Ver qa/results.json para los detalles |
| Responsive laptop-1366 | PASS | Ver qa/results.json para los detalles |
| Responsive tablet | PASS | Ver qa/results.json para los detalles |
| Responsive iphone | PASS | Ver qa/results.json para los detalles |
| Poster control separation iphone | PASS | Ver qa/results.json para los detalles |
| Accessibility iphone | PASS | Ver qa/results.json para los detalles |
| Responsive android | PASS | Ver qa/results.json para los detalles |
| Poster control separation android | PASS | Ver qa/results.json para los detalles |
| Responsive mobile-320 | PASS | Ver qa/results.json para los detalles |
| Poster control separation mobile-320 | PASS | Ver qa/results.json para los detalles |
| Video metadata | PASS | Ver qa/results.json para los detalles |
| Play and pause | PASS | Ver qa/results.json para los detalles |
| Mute toggle | PASS | Ver qa/results.json para los detalles |
| Volume keyboard | PASS | Ver qa/results.json para los detalles |
| Seek keyboard | PASS | Ver qa/results.json para los detalles |
| Fullscreen enter / exit | PASS | Ver qa/results.json para los detalles |
| Hide / restore chat and expand player | PASS | Ver qa/results.json para los detalles |
| Cinema mode | PASS | Ver qa/results.json para los detalles |
| Effects and persisted preference | PASS | Ver qa/results.json para los detalles |
| Local demo chat | PASS | Ver qa/results.json para los detalles |
| Disabled unconfirmed links | PASS | Ver qa/results.json para los detalles |
| Offline state | PASS | Ver qa/results.json para los detalles |
| Loading state | PASS | Ver qa/results.json para los detalles |
| Simulated error state | PASS | Ver qa/results.json para los detalles |
| Keyboard navigation / skip link | PASS | Ver qa/results.json para los detalles |
| Reduced motion override | PASS | Ver qa/results.json para los detalles |
| No external requests / runtime errors / bad resources | PASS | Ver qa/results.json para los detalles |
| Lightweight budgets | PASS | Ver qa/results.json para los detalles |
| Real media failure / recovery | PASS | Ver qa/results.json para los detalles |
| 4x CPU constrained playback | PASS | Ver qa/results.json para los detalles |

## Accesibilidad

axe-core sobre escritorio, móvil y offline con reglas WCAG A/AA aplicables: 0 violaciones automáticas. Se comprobó teclado, skip link, nombre accesible de botones, foco del chat desplazable y movimiento reducido. No se presenta como certificación universal o auditoría completa con lector de pantalla. El clip es silencioso, sin diálogo que subtitular.

## Correcciones efectuadas

- Nombre accesible del botón de cine cuando su texto se oculta en móvil.
- Nombre del enlace de marca consistente con su texto visible.
- Chat desplazable enfocable mediante teclado.
- Regla responsive que impedía expandir el player al ocultar chat.
- Sincronización inmediata del slider de posición con el vídeo.
- Poster simplificado por debajo de 380 px para separar el CTA de etiquetas/controles.
- Capturas finales sin mensajes técnicos inyectados por la prueba de escape de HTML.

## Recursos y consola

Errores de ejecución: 0. Respuestas HTTP fallidas no esperadas: 0. Solicitudes externas en la demo: 0. Se aisló aparte una respuesta 404 intencional de vídeo, se verificó el mensaje y se recuperó reproducción al restituir el recurso.

## Rendimiento

DOM observado: 213 nodos. Transferencia medida en recarga: 267078 bytes. Pétalos decorativos: máximo 7. Sin WebGL, fuentes remotas o vídeos decorativos de fondo. Clip original 960×540, sin audio, unos 8 segundos y 265278 bytes; solo reproduce por acción del usuario.

| Build | Bytes | Gzip |
|---|---|---|
| index-BJEWTCHv.css | 23690 | 6081 |
| index-CslElyv-.js | 239156 | 75280 |

Se probó navegación y reproducción con CPU emulada 4× más lenta. Los tiempos y métricas de frames están en results.json; dependen del equipo anfitrión y no garantizan el rendimiento de toda laptop. El vídeo de prueba se limita en resolución y peso.

## Seguridad y límites

URLs de apoyo pendientes permanecen deshabilitadas. El chat es demo local; la configuración no contiene credenciales. Se verificó escape de HTML en mensajes locales. No hay autenticación, pagos, base de datos, backend o estado real de Kick. No se ejecutó despliegue ni push. Pantalla completa se verificó en Edge; las políticas nativas de iOS requieren revisión en dispositivo real cuando se prepare la distribución pública.

[Galería de capturas](qa/gallery.html). La aprobación artística humana y la confirmación del canal/URLs siguen pendientes, de acuerdo con el alcance solicitado.

## Comprobaciones de entrega adicionales

7 comprobaciones correctas: servidor portable, base compilada, HEAD/MIME, rangos HTTP, reproducción, galería y URL de chat. Ver qa/delivery-checks.json. npm audit no informó vulnerabilidades conocidas; ver qa/dependency-audit.json. No es garantía frente a vulnerabilidades futuras.

El código fuente se entregó formateado y la compilación/TypeScript se verificaron tras el formato.
