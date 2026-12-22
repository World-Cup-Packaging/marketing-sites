# Puts CSI's content into the existing Supabase project, in CSI's own part (schema "csi", bucket "csi-media"):
#   1. makes the editor's tables, 2. copies the pages, machines, photos and PDFs in (scripts/import-content.ts).
# The live website, the older shared editor and its password stay as they are. Safe to run again: it only adds what's missing.
#
#   .\scripts\fill-live-database.ps1            add -Quotes <file.json> to bring over the saved quote requests
#
# It asks for the database password and a storage key. They stay hidden, are tried before anything is changed, and are
# only kept in memory while this runs. (Both open the whole Supabase project, not only CSI's part.)
param(
  [string]$ProjectRef = 'kpbstzjkjtowbllfysux',
  [string]$PoolerHost = 'aws-1-us-east-2.pooler.supabase.com',
  [string]$Region = 'us-east-2',
  [string]$AdminEmail = 'steve@transparency.plus',
  [string]$Bucket = 'csi-media',
  [string]$Quotes,
  [switch]$StartOver # first removes the earlier copy (scripts/remove-live-copy.mjs says what, and refuses once it's in use)
)
$ErrorActionPreference = 'Stop'
Set-Location (Split-Path $PSScriptRoot -Parent)

function Read-Hidden([string]$Ask) {
  $secure = Read-Host $Ask -AsSecureString
  (New-Object Net.NetworkCredential('', $secure)).Password.Trim()
}
function Test-Key([string]$What) {
  $answer = node scripts/check-live-keys.mjs $What
  if ($LASTEXITCODE -eq 0) { Write-Host '   Works.' -ForegroundColor Green; return $true }
  Write-Host "   $answer. Please try again." -ForegroundColor Yellow
  return $false
}

try {
  Write-Host "`nWhat you paste stays hidden: you won't see anything appear. Paste, then press Enter.`n"
  $ok = $false
  foreach ($try in 1..5) {
    $password = Read-Hidden '1 of 3  Database password of the World Cup Supabase project'
    $env:DATABASE_URL = "postgresql://postgres.${ProjectRef}:$([Uri]::EscapeDataString($password))@${PoolerHost}:5432/postgres"
    $password = $null
    if (Test-Key 'database') { $ok = $true; break }
  }
  if (-not $ok) { throw 'Stopped: the database password was not accepted. Nothing was changed.' }

  $env:S3_BUCKET = $Bucket
  $env:S3_ENDPOINT = "https://$ProjectRef.storage.supabase.co/storage/v1/s3"
  $env:S3_REGION = $Region
  $ok = $false
  foreach ($try in 1..5) {
    $env:S3_ACCESS_KEY_ID = Read-Hidden '2 of 3  Storage key: Access key ID'
    $env:S3_SECRET_ACCESS_KEY = Read-Hidden '3 of 3  Storage key: Secret access key'
    if (Test-Key 'storage') { $ok = $true; break }
  }
  if (-not $ok) { throw 'Stopped: the storage key was not accepted. Nothing was changed.' }

  $env:IMPORT_ADMIN = $AdminEmail
  if ($Quotes) { $env:IMPORT_QUOTES = (Resolve-Path $Quotes).Path }
  if ($StartOver) {
    Write-Host "`nRemoving the earlier copy..." -ForegroundColor Cyan
    node scripts/remove-live-copy.mjs
    if ($LASTEXITCODE -ne 0) { throw 'The earlier copy was not removed (see the message above). Nothing else was done.' }
  }
  Write-Host "`nMaking the editor's tables..." -ForegroundColor Cyan
  pnpm -s payload migrate
  if ($LASTEXITCODE -ne 0) { throw 'Making the tables failed (see the messages above).' }
  Write-Host "`nCopying the content in (a few minutes)..." -ForegroundColor Cyan
  pnpm -s import-content
  if ($LASTEXITCODE -ne 0) { throw 'Copying stopped part way (see the messages above). It is safe to run again.' }
  Write-Host "`nAll done. Tell Claude: done" -ForegroundColor Green
}
finally {
  foreach ($name in 'DATABASE_URL', 'S3_BUCKET', 'S3_ENDPOINT', 'S3_REGION', 'S3_ACCESS_KEY_ID', 'S3_SECRET_ACCESS_KEY', 'IMPORT_ADMIN', 'IMPORT_QUOTES') {
    [Environment]::SetEnvironmentVariable($name, $null)
  }
}
