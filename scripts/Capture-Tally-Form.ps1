# Funding for ANY Reason — local screen-capture launcher (Windows PowerShell)
# Keep this PS1 beside capture-tally-form.cjs.
# Installs Playwright in LOCALAPPDATA (never modifies the Git repo).
# Output video/screenshots go to existing Forms production archive.
param(
  [string]$OutputDir = (Join-Path $env:USERPROFILE 'OneDrive\Desktop\Moonshine Capital\Forms\Funding for Any Reason\03. Video Production\Screen Recordings')
)
$ErrorActionPreference = 'Stop'
$deps = Join-Path $env:LOCALAPPDATA 'MoonshineTallyCapture'
$js = Join-Path $PSScriptRoot 'capture-tally-form.cjs'
if (-not (Test-Path $js)) { throw "Missing file: $js. Keep both scripts together." }
if (-not (Get-Command node -ErrorAction SilentlyContinue)) { throw 'Node.js is required: https://nodejs.org/' }
if (-not (Get-Command npm -ErrorAction SilentlyContinue)) { throw 'npm is required (normally comes with Node.js).' }
New-Item -ItemType Directory -Path $deps -Force | Out-Null
$playwright = Join-Path $deps 'node_modules\playwright'
if (-not (Test-Path $playwright)) {
  Write-Host 'Installing Playwright in local user app data (not in your repository)...'
  & npm.cmd install --prefix $deps --no-save --no-package-lock --no-audit --no-fund playwright
  if ($LASTEXITCODE -ne 0) { throw 'Playwright package installation failed.' }
}
$cli = Join-Path $deps 'node_modules\.bin\playwright.cmd'
Write-Host 'Checking/installing Playwright Chromium browser...'
& $cli install chromium
if ($LASTEXITCODE -ne 0) { throw 'Chromium installation failed.' }
$env:NODE_PATH = Join-Path $deps 'node_modules'
Write-Host "Recording first two public form steps into: $OutputDir"
& node $js $OutputDir
if ($LASTEXITCODE -ne 0) { throw 'Only a partial capture was produced. Check the output and messages above.' }
Write-Host 'Finished. This script did not submit the form or change GitHub.'
