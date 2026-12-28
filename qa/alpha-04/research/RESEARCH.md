# Investigación — Kick y enlaces oficiales / Alpha 0.4

Fecha: 28/12/2026, Buenos Aires. Trabajo desde f250732, sin publicación.

## Fuentes y decisiones

1. https://kick.com/popout/marceocamppo/chat — iframe probado primero: HTTP 200, sin X-Frame-Options ni CSP frame-ancestors en la respuesta observada. Cargó la interfaz real y abrió WebSocket de Kick. Esto demuestra que la lectura puede incrustarse en esta ejecución; no demuestra acceso ni envío autenticado. No se observaron mensajes nuevos del canal durante esta prueba.
2. https://github.com/KickEngineering/KickDevDocs/issues/262 — reporte de CSRF al iniciar sesión/enviar desde popout en iframe externo. Cerrado por remisión a soporte, no como demostración de una corrección. Es una limitación documentada; no se reprodujo autenticado en esta investigación.
3. https://github.com/KickEngineering/KickDevDocs/issues/466 — solicitud pública reciente sobre soporte de embeds; es contexto comunitario, no garantía técnica oficial.
4. https://chat.kick.cx/ y https://kick.cx/tools — documentación del proveedor independiente. Ofrece iframe, OAuth de Kick y emotes Kick/7TV. El parámetro readonly=true oculta el acceso; se omite para permitir participar. Kick.CX declara que no está afiliado a Kick.
5. https://chat.kick.cx/embed/marceocamppo — endpoint público probado: HTTP 200, sin restricciones de frame observadas; conecta con wss://ws-chat.kick.cx y muestra el acceso de Kick. Su botón abre id.kick.com/login. No se entraron credenciales de forma automatizada.
6. https://linktr.ee/marceocamppo — página pública de Marce; destino oficial aportado por el usuario. Se enlaza sin copiar ni fijar sus redes secundarias. No se afirma haber verificado la cantidad de Patreon presentes.
7. https://kick.com/marceocamppo — destino oficial confirmado expresamente por el usuario; el texto del botón no implica compra automática ni un enlace directo al checkout.

## Alternativas

- Popout oficial: carga visual confirmada, participación autenticada no garantizada; disponible como enlace de respaldo dentro del mismo panel.
- Kick.CX: elegido como iframe específico para sitios externos con acceso oficial de Kick; sus prestaciones autenticadas requieren validación real. No es el proveedor del sistema Watch Party ni un reproductor multimedia de esta implementación.
- Widgets de OBS como KickBot/StreamElements: orientados a overlays/configuración de cuentas; no aportan una ventaja verificada para un chat participativo incrustado. No se instalaron ni contrataron.
- Chat propio, proxy para eludir restricciones o extracción de cookies: fuera del alcance, no implementados.

## Método y límites

Playwright con Edge instalado, sesiones temporales sin credenciales preexistentes. Solo recursos públicos; no se guardan cookies, tokens, cabeceras de autenticación ni perfiles. Las pruebas de origen Pages utilizan un documento local servido por interceptación dentro del navegador en el origen pandor23.github.io: comprueban la política de iframe en ese contexto, pero no son un despliegue público Alpha 0.4. GitHub Pages sigue en Alpha 0.3.

Los eventos WebSocket prueban transporte, no la recepción de mensajes de usuarios. Un canal sin actividad no permite confirmar emotes o insignias de moderador en mensajes reales. Los problemas externos de 7TV se registran separados de la aplicación y no se ocultan como éxito total.

Evidencias: browser-probes.json, login-entry.json, capturas de investigación y ../live-integration.json. La matriz final de funciones y la intervención humana se registran en el informe de Alpha 0.4.
