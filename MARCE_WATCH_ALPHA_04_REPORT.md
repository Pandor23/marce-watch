# MARCE WATCH — Alpha 0.4

Estado de entrega: revisión local preparada con integración de chat PARCIAL; la participación autenticada NO está certificada.

## Resultado y alcance

Rama `work/alpha-0.4-kick-social`, desde `f250732`. No se publica, no se modifica main remoto ni se ejecuta el workflow de Pages. Producción permanece en Alpha 0.3. Se conserva el checkpoint y ZIP anterior.

Solo cambian tres archivos de aplicación: `src/components/Chat.tsx`, `src/config/chat.ts` y `src/config/site.ts`. Los otros 20 archivos del ámbito artístico/técnico aprobado permanecen sin cambios. Estilos, proporciones, logo, fondos, componentes del reproductor, video de prueba y dependencias intactos. El CSS generado conserva `index-BqSfKZgr.css`.

Dos enlaces inferiores, abiertos en pestañas nuevas con `noopener noreferrer`:

- **SUSCRÍBETE EN KICK** → https://kick.com/marceocamppo (estética verde existente).
- **MIS REDES** → https://linktr.ee/marceocamppo (estética rosa existente, icono de redes del sistema gráfico existente).

La reproducción continúa al abrirlos. El texto de suscripción lleva al canal; no ejecuta una compra.

## Chat investigado e implementado

Se probó primero https://kick.com/popout/marceocamppo/chat: carga en iframe y abre un WebSocket, pero el acceso y envío autenticados no quedaron validados. El issue público https://github.com/KickEngineering/KickDevDocs/issues/262 documenta problemas CSRF con este uso; su cierre no acredita que estén resueltos.

Se integró https://chat.kick.cx/embed/marceocamppo sin readonly=true. Kick.CX documenta OAuth de Kick y emotes en https://chat.kick.cx/ y https://kick.cx/tools. Es un proveedor independiente, no Kick oficial ni el proveedor completo de Watch Party. La autenticación se gestiona dentro del servicio y su popup oficial, sin claves en nuestra aplicación.

Se eliminó el chat simulado local: ningún mensaje ficticio se presenta como real. El panel identifica el servicio externo y sus funciones en verificación, y conserva un enlace de respaldo al popout oficial. No se creó chat propio, proxy, backend ni sistema de usuarios.

## Matriz de verificación

| Función                                       | Resultado                   | Evidencia / límite                                                       |
| --------------------------------------------- | --------------------------- | ------------------------------------------------------------------------ |
| Iframe real de Kick.CX                        | CONFIRMADO                  | HTTP 200 y panel visible en aplicación local                             |
| Carga desde origen Pages                      | CONFIRMADO EN EMULACIÓN     | Harness controlado con origen pandor23.github.io; Alpha 0.4 no publicada |
| Compatibilidad móvil visual                   | CONFIRMADO EN EDGE EMULADO  | Login visible, sin overflow horizontal; capturas móvil/tablet            |
| Transporte WebSocket                          | CONFIRMADO                  | Conexión a ws-chat.kick.cx y tramas recibidas/enviadas                   |
| Mensajes reales del canal                     | PENDIENTE                   | No hubo mensajes visibles en las ventanas de observación                 |
| Actualización de mensajes en tiempo real      | PENDIENTE                   | Transporte abierto no equivale a recepción de un mensaje real            |
| Entrada a inicio de sesión                    | CONFIRMADO                  | Botón abre el formulario oficial en id.kick.com/login                    |
| Inicio de sesión completo y retorno al iframe | PENDIENTE HUMANO            | Requiere cuenta y autorización OAuth de una persona                      |
| Envío de mensaje desde la página              | PENDIENTE HUMANO            | No se envió ningún mensaje ni se asumió identidad del usuario            |
| Emotes Kick                                   | DOCUMENTADO / NO VERIFICADO | Sin mensajes ni sesión autenticada para comprobarlo                      |
| Emotes 7TV                                    | LIMITACIÓN OBSERVADA        | El proveedor registra Error fetching 7TV profile                         |
| Insignias de usuarios/moderadores             | PENDIENTE                   | Sin mensajes con insignias observados                                    |
| Safari/iPhone físico y cookies restringidas   | PENDIENTE                   | Se emularon viewports en Edge; no se prueba hardware iOS                 |

No se presenta esta integración como completamente funcional. Un iframe que carga y un socket abierto no certifican acceso, envío, emotes o insignias.

## QA, respaldo y revisión

24 pruebas de la aplicación aprobadas, con el iframe externo aislado para que el QA del reproductor/layout no dependa de un tercero. Separadamente se probó el proveedor real en escritorio, móvil y emulación de origen Pages: carga y acceso visibles, sin HTTP fallidos, con error externo de 7TV registrado. Estos resultados no se mezclan ni se oculta el error del proveedor.

Build y TypeScript correctos; las capturas reales finales están en `qa/alpha-04/screenshots/final-*.png`. Galería: `qa/alpha-04/gallery.html`. Investigación detallada y fuentes: `qa/alpha-04/research/RESEARCH.md`. Resultados: `qa/alpha-04/application/results.json`, `qa/alpha-04/live-integration.json`, `qa/alpha-04/design-scope.json`.

Se abrió una ventana temporal de Edge para que el usuario inicie sesión y decida sobre los permisos de Kick.CX. No se inspecciona el formulario de credenciales, no se captura su contenido y no se guardan perfiles, cookies ni tokens. Mientras la intervención no se complete, acceso/envío permanecen pendientes.

Vista previa: http://127.0.0.1:4173/marce-watch/ — o `ABRIR_MARCE_WATCH.cmd` desde el ZIP con Node instalado. El ZIP contiene código, dist, informes y evidencias; excluye .git, node_modules, .local, perfiles y secretos.

El workflow de publicación conserva la barrera de aprobación de Alpha 0.2.1/0.3. Tras aprobar Alpha 0.4 habrá que registrar el nuevo alcance autorizado antes de actualizar su manifest de integridad. No se debilitó esa barrera para esta revisión.

Sin contratación, dominios, nuevas dependencias ni integración multimedia. Presupuesto de servicios: USD 0.

`READY_FOR_HUMAN_MARCE_WATCH_ALPHA_04_REVIEW`

## Actualización de autorización humana

El usuario reportó el mensaje de Kick «Demasiados intentos. Por favor, inténtalo más tarde» y ordenó detener los intentos de autenticación. Se cerró la sesión temporal de navegador y no se programan ni ejecutan reintentos automáticos. No se intentará eludir el bloqueo. El bloqueo fue reportado por el usuario; no se capturó su formulario ni se inspeccionaron credenciales.

Inicio de sesión completo y envío de mensajes: **PENDIENTES POR BLOQUEO TEMPORAL REPORTADO**. Se retomarán manualmente cuando Kick permita el acceso y el usuario lo indique. Las pruebas sin autenticación ya realizadas y el diseño aprobado permanecen sin cambios.

## Seguimiento de sesión y monitor

Ver `MARCE_WATCH_ALPHA_04_AUTH_QA.md` para la actualización más reciente. El usuario confirmó autorización en Edge personal, pero reportó otro bloqueo al completar el acceso en la ventana de QA. Autenticación y envío automatizados siguen pendientes; no se realizaron reintentos ni se envió un mensaje público.

Ventana existente maximizada para monitor 1366×768, zoom 100 %, sin cerrar navegador ni reiniciar sesión. Resoluciones 1920×1080, 1600×900 y 1366×768: PASS, sin overflow ni componentes principales recortados. Código visual y reproductor intactos respecto a 7d0f4b6.

Producción sigue en Alpha 0.3. La verificación autenticada de Alpha 0.4 sobre Pages no está realizada; se conserva la prohibición de publicar antes de aprobación humana. Nueva galería: `qa/alpha-04-auth/gallery.html`.
