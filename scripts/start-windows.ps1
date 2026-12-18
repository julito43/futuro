# Elfuturo - inicio local para Windows
$ErrorActionPreference = "Stop"

$node = Get-Command node -ErrorAction SilentlyContinue
if (-not $node) {
  throw "No se encontró Node.js. Instalá Node.js 20 o superior y volvé a ejecutar este script."
}

$nodeMajor = [int](node -p "process.versions.node.split('.')[0]")
if ($nodeMajor -lt 20) {
  throw "Elfuturo requiere Node.js 20 o superior. Versión detectada: $(node --version)"
}

if (-not (Test-Path "node_modules")) {
  Write-Host "Instalando dependencias..." -ForegroundColor Cyan
  npm install
  if ($LASTEXITCODE -ne 0) { throw "Falló npm install." }
}

Write-Host "Iniciando Elfuturo únicamente en esta PC: http://127.0.0.1:3000" -ForegroundColor Green
npm run dev -- --hostname 127.0.0.1
