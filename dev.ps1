# Start Vite dev server; prepend Node install dir to PATH for this session if needed.
Set-Location $PSScriptRoot

function Test-NpmAvailable {
  return $null -ne (Get-Command npm -ErrorAction SilentlyContinue)
}

if (-not (Test-NpmAvailable)) {
  $candidates = @(
    "${env:ProgramFiles}\nodejs",
    "${env:ProgramFiles(x86)}\nodejs"
  ) | Where-Object { $_ -and (Test-Path $_) }

  foreach ($dir in $candidates) {
    $env:Path = "$dir;$env:Path"
    if (Test-NpmAvailable) { break }
  }
}

if (-not (Test-NpmAvailable)) {
  Write-Host "npm not found. Install Node.js from https://nodejs.org/ or restart Cursor." -ForegroundColor Red
  Write-Host "Or double-click dev.cmd in this folder." -ForegroundColor Yellow
  exit 1
}

Write-Host "Starting Vite..." -ForegroundColor Cyan
npm run dev
