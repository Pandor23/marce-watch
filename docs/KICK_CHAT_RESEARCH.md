# Integración pública de chat — revisión 2026-12-28

La [guía oficial de Kick](https://help.kick.com/en/articles/8010826-how-to-embed-your-kick-livestream) documenta `player.kick.com` para el vídeo. Esa guía no establece el contrato de un chat oficial embebible.

[Kick.CX](https://kick.cx/tools) documenta un embed de chat `chat.kick.cx/embed/username` y el modo `readonly=true`, que oculta botones de acceso. Kick.CX se presenta como proveedor independiente y no afiliado a Kick.

Decisión para Alpha 0.2: no adivinar el usuario de Marce. `siteConfig.chat.channel = null` mantiene el espacio de demostración claramente rotulado. El adaptador `getKickChatUrl` acepta únicamente nombres alfanuméricos, guion y guion bajo; utiliza un host HTTPS fijo y codifica el nombre. No hay endpoint de scraping ni autenticación falsa.

Cuando se confirme el canal y se apruebe el proveedor, configurar ese valor permite cargar el iframe público de solo lectura. La app no recibe credenciales, cookies o claves de Kick. El iframe está aislado mediante sandbox y no recibe referrer. Conectar un tercero requerirá revisar su disponibilidad, condiciones y comportamiento de privacidad. No hay una integración real activa en esta entrega.

Fuentes consultadas públicamente en la sesión, sin iniciar sesión ni enviar mensajes. No se interpreta el chat de Kick.CX como proveedor completo de Watch Party.
