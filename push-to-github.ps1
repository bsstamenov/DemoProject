# Push DemoProject to GitHub (https://github.com/bsstamenov/DemoProject.git)
# Run from project folder after installing Git.

$ErrorActionPreference = "Stop"
Set-Location $PSScriptRoot

if (-not (Get-Command git -ErrorAction SilentlyContinue)) {
    Write-Host "Git не е намерен. Инсталирайте Git от https://git-scm.com/download/win и добавете го в PATH." -ForegroundColor Red
    exit 1
}

if (-not (Test-Path .git)) { git init }

git add .
$hasChanges = git diff --staged --quiet 2>$null; if ($LASTEXITCODE -ne 0) {
    git commit -m "Initial commit: React + Vite + TypeScript, responsive layout"
}

$remote = git remote get-url origin 2>$null
if (-not $remote) { git remote add origin https://github.com/bsstamenov/DemoProject.git }
else { git remote set-url origin https://github.com/bsstamenov/DemoProject.git }

git branch -M main
Write-Host "`nКачване към origin main..." -ForegroundColor Green
git push -u origin main
Write-Host "`nГотово. Репо: https://github.com/bsstamenov/DemoProject" -ForegroundColor Green
