# Rollback a Alpha 0.3

Requiere decisión humana si no existe una incidencia que exija restauración inmediata. No se ha ejecutado.

## Respaldos preservados

- Commit anterior de main: f25073255e70b8eab188a98be066fdd45d53cd95.
- Tag: backup-alpha-03-before-alpha04-20261228.
- Bundle local: .local/alpha04-publication/backup/alpha03-f250732.bundle.
- Copia exacta de 11 recursos antes de publicación: .local/alpha04-publication/backup/public-alpha03. El HTML coincide con la verificación pública previa de Alpha 0.3; su diferencia con el manifiesto de build histórico corresponde a saltos de línea documentados.

## Restauración sin force push

Crear rama de rollback desde main actualizado. Restaurar desde el tag los archivos versionados anteriores, incluidos source, public, configuración, scripts de build/guarda y manifiesto Alpha 0.3; no copiar perfiles, .local ni node_modules. Revisar el diff, compilar y ejecutar la suite histórica Alpha 0.3 recuperada del mismo checkpoint. Crear un commit nuevo y avanzar main por fast-forward normal.

Ejecutar manualmente el workflow pages.yml sobre main con art_approved=true. La guarda restaurada debe apuntar al manifiesto Alpha 0.3 original. Esperar el deploy, comparar los 11 recursos públicos con el respaldo y repetir QA de escritorio/móvil, reproductor y enlaces de aquella versión. No reiniciar login de Kick. Registrar motivo y checkpoint.

Alternativa de emergencia bajo autorización: desplegar el dist respaldado mediante una rama/workflow de restauración revisados. No resetear ni forzar main y no activar ramas de investigación.

## Secuencia Git de referencia

Ejecutar desde el clon de MARCE WATCH, después de autorizar rollback y comprobar un árbol limpio:

```powershell
git fetch origin main
git switch -c rollback/alpha-03 origin/main
git restore --source backup-alpha-03-before-alpha04-20261228 -- src public index.html vite.config.ts tsconfig.json package.json package-lock.json scripts .github/workflows/pages.yml qa/alpha-03/approved-design-manifest.json
git add -- src public index.html vite.config.ts tsconfig.json package.json package-lock.json scripts .github/workflows/pages.yml qa/alpha-03/approved-design-manifest.json
git commit -m "rollback: restore approved Alpha 0.3 runtime and deployment guard"
node scripts/verify-approved-design.mjs
npm ci --no-fund
npm run build
```

Ejecutar el QA histórico antes del push. Si pasa, `git push origin HEAD:main` sin force y `gh workflow run pages.yml --ref main -f art_approved=true`. Esperar el workflow y verificar hashes contra el respaldo Alpha 0.3. Este procedimiento es una guía; **no se ha ejecutado ningún rollback**.
