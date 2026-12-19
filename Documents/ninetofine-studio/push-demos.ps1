# Push 5 demo Ninetofine ke GitHub (1 demo = 1 repo)
# Jalankan dari folder ninetofine-studio:
#   powershell -ExecutionPolicy Bypass -File .\push-demos.ps1

$ErrorActionPreference = "Stop"
$base  = Split-Path -Parent $MyInvocation.MyCommand.Path
$owner = "ninetofine-studio"
$email = "ninetofinestudio@gmail.com"

$demos = [ordered]@{
  "clinic"          = "halden-dental"
  "pos"             = "blaze-pos"
  "estimator"       = "plinth-estimates"
  "loyalty"         = "crumb-club"
  "company-profile" = "arkwell-builders"
}

foreach ($folder in $demos.Keys) {
  $repo = $demos[$folder]
  $path = Join-Path $base "demos\$folder"
  Write-Host ""
  Write-Host "=== $folder  ->  $owner/$repo ===" -ForegroundColor Cyan
  Set-Location $path

  if (-not (Test-Path ".git")) {
    git init -b main
    git config user.name  "Ninetofine Studio"
    git config user.email $email
    git remote add origin "https://$owner@github.com/$owner/$repo.git"
  }

  git add -A
  git diff --cached --quiet
  if ($LASTEXITCODE -ne 0) { git commit -m "Initial commit: $repo demo" }

  git push -u origin main
  if ($LASTEXITCODE -ne 0) { throw "Push gagal untuk $repo" }
}

Set-Location $base
Write-Host ""
Write-Host "Selesai. Cek: https://github.com/${owner}?tab=repositories" -ForegroundColor Green
