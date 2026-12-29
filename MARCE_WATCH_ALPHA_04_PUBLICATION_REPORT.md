# MARCE WATCH — Publicación Alpha 0.4

## Autorización y alcance

El usuario autorizó expresamente publicar el checkpoint c188adb el 28-12-2026 (Argentina). Se conserva el código runtime íntegro: distribución 72/28, arte Sakura Neon, video demo original sin audio, chat Kick.CX y enlaces oficiales Kick/Linktree. No se integra WatchParty ni se ejecuta la migración de privacidad.

## Preflight

- Build y TypeScript: PASS.
- Regresión local: 24 PASS, 0 FAIL. Proveedor externo aislado en esa suite; no cuenta como validación autenticada del chat.
- Auditoría de cuatro commits nuevos: 250 versiones de archivos de texto revisadas con patrones de credenciales; cero coincidencias. No es una garantía absoluta de ausencia de secretos.
- Arte y runtime: idénticos a c188adb, validados por manifiesto.
- Producción contiene solo 11 recursos dist minificados, sin source maps, informes, QA, prototipos ni investigaciones. El código ejecutado en navegador sigue siendo público.
- Guarda de publicación actualizada al manifiesto aprobado de Alpha 0.4. Workflow manual y acotado a main.

## Chat: alcance pendiente

No se inicia ni reintenta autenticación Kick.CX. Persistencia de sesión, envío con cuenta real, recepción real sostenida, emotes e insignias continúan pendientes de validación autenticada. Mostrar el iframe y su pantalla de acceso no equivale a integración completamente validada.

## Evidencia

[Preflight y respaldo](qa/alpha-04-publication/approval-and-backup.json) · [Auditoría](qa/alpha-04-publication/publication-audit.json) · [Suite local](qa/alpha-04-publication/local-functional/results.json) · [Build](qa/alpha-04-publication/build-manifest.json).

La verificación pública y los datos del despliegue se incorporarán después de publicar.
