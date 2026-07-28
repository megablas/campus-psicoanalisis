# Prepara una publicación segura del campus sin hacer commit ni push automático.
$ErrorActionPreference = "Stop"

Write-Host "Construyendo el contenido público..." -ForegroundColor Cyan

if (!(Test-Path .git)) {
    throw "Este directorio no es un repositorio Git."
}

python scripts/build_public.py
if ($LASTEXITCODE -ne 0) {
    throw "La publicación contiene errores. No se continuará."
}

Write-Host "`nContenido público generado y validado en dist/." -ForegroundColor Green
Write-Host "Los datos privados, scripts y documentos docentes no se copiaron." -ForegroundColor Green
Write-Host "`nRevisa los cambios antes de crear un commit:" -ForegroundColor Yellow
git status --short
Write-Host "`nEl despliegue se ejecutará mediante GitHub Actions después de un push a main." -ForegroundColor Cyan
Write-Host "Este script no crea commits ni realiza push automáticamente." -ForegroundColor Cyan
