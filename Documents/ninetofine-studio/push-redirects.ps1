# Alihkan alamat Vercel lama tiap demo ke www.ninetofinestudio.com/demos/...
# Jalankan dari folder ninetofine-studio:
#   powershell -ExecutionPolicy Bypass -File .\push-redirects.ps1

$ErrorActionPreference = "Stop"
$base = Split-Path -Parent $MyInvocation.MyCommand.Path

foreach ($folder in @("clinic","pos","estimator","loyalty","company-profile")) {
  Write-Host ""
  Write-Host "=== $folder ===" -ForegroundColor Cyan
  Set-Location (Join-Path $base "demos\$folder")
  git add vercel.json
  git commit -m "Redirect to www.ninetofinestudio.com/demos/$folder/"
  git push
  if ($LASTEXITCODE -ne 0) { throw "Push gagal untuk $folder" }
}

Set-Location $base
Write-Host ""
Write-Host "Selesai. Semua demo sekarang dialihkan ke .com" -ForegroundColor Green
