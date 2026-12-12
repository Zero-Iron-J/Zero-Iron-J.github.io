# CV HTML -> PDF (public/cv/). 실행: powershell -File cv/build.ps1
$edge = "${env:ProgramFiles(x86)}\Microsoft\Edge\Application\msedge.exe"
$root = Split-Path -Parent $PSScriptRoot
foreach ($lang in 'ko', 'en') {
  $src = Join-Path $PSScriptRoot "cv-$lang.html"
  $out = Join-Path $root "public\cv\jeon-youngcheol-cv-$lang.pdf"
  & $edge --headless=new --disable-gpu --no-pdf-header-footer --virtual-time-budget=5000 "--print-to-pdf=$out" ("file:///" + ($src -replace '\\', '/')) | Out-Null
  Write-Output "$lang -> $out"
}
