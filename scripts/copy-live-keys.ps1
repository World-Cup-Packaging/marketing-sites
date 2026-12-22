# Gets the site's secret settings ready to paste into Vercel (csi-site > Settings > Environment Variables).
#   .\scripts\copy-live-keys.ps1
# Asks for the database password and the storage key (hidden, and tried first), makes a new editor secret, fetches the
# sign-in secret from the Transparency Plus server, and puts all five on the clipboard. Nothing is shown or saved.
# Press Enter after pasting: the clipboard is then emptied.
param(
  [string]$ProjectRef = 'kpbstzjkjtowbllfysux',
  [string]$PoolerHost = 'aws-1-us-east-2.pooler.supabase.com',
  [string]$Region = 'us-east-2',
  [string]$Bucket = 'csi-media',
  [string]$HubServer = 'root@5.222.50.108',
  [string]$HubId = 'site-converting-systems'
)
$ErrorActionPreference = 'Stop'
Set-Location (Split-Path $PSScriptRoot -Parent)
Add-Type -AssemblyName System.Windows.Forms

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
    # port 6543: the "transaction pooler", meant for websites
    $env:DATABASE_URL = "postgresql://postgres.${ProjectRef}:$([Uri]::EscapeDataString($password))@${PoolerHost}:6543/postgres"
    $password = $null
    if (Test-Key 'database') { $ok = $true; break }
  }
  if (-not $ok) { throw 'Stopped: the database password was not accepted.' }

  $env:S3_BUCKET = $Bucket
  $env:S3_ENDPOINT = "https://$ProjectRef.storage.supabase.co/storage/v1/s3"
  $env:S3_REGION = $Region
  $ok = $false
  foreach ($try in 1..5) {
    $env:S3_ACCESS_KEY_ID = Read-Hidden '2 of 3  Storage key: Access key ID'
    $env:S3_SECRET_ACCESS_KEY = Read-Hidden '3 of 3  Storage key: Secret access key'
    if (Test-Key 'storage') { $ok = $true; break }
  }
  if (-not $ok) { throw 'Stopped: the storage key was not accepted.' }

  $hub = (ssh -o ConnectTimeout=15 $HubServer "tp-portal secret $HubId" | Out-String).Trim()
  if ($LASTEXITCODE -ne 0 -or $hub.Length -lt 32) { throw 'Stopped: the sign-in secret could not be fetched from the server.' }
  $bytes = New-Object byte[] 32
  [Security.Cryptography.RandomNumberGenerator]::Create().GetBytes($bytes)
  $editor = [Convert]::ToBase64String($bytes).TrimEnd('=').Replace('+', '-').Replace('/', '_')

  $text = @(
    "DATABASE_URL=$env:DATABASE_URL"
    "PAYLOAD_SECRET=$editor"
    "S3_ACCESS_KEY_ID=$env:S3_ACCESS_KEY_ID"
    "S3_SECRET_ACCESS_KEY=$env:S3_SECRET_ACCESS_KEY"
    "TP_SIGNIN_CLIENT_SECRET=$hub"
  ) -join "`r`n"
  # keep it out of Windows' clipboard history and cloud clipboard
  $data = New-Object Windows.Forms.DataObject
  $data.SetData([Windows.Forms.DataFormats]::UnicodeText, $text)
  $no = New-Object IO.MemoryStream(, [byte[]](0, 0, 0, 0))
  foreach ($format in 'ExcludeClipboardContentFromMonitorProcessing', 'CanIncludeInClipboardHistory', 'CanUploadToCloudClipboard') { $data.SetData($format, $no) }
  $onClipboard = $true
  [Windows.Forms.Clipboard]::SetDataObject($data, $true)
  $text = $null; $data = $null; $hub = $null; $editor = $null

  Write-Host "`nReady: five settings are on your clipboard." -ForegroundColor Green
  Write-Host 'In Vercel: click in the first "Key" box, press Ctrl+V, then Save.'
  Read-Host "`nWhen Vercel says it's saved, press Enter here (this empties the clipboard)" | Out-Null
  Write-Host 'Done. Tell Claude: done' -ForegroundColor Green
}
finally {
  foreach ($name in 'DATABASE_URL', 'S3_BUCKET', 'S3_ENDPOINT', 'S3_REGION', 'S3_ACCESS_KEY_ID', 'S3_SECRET_ACCESS_KEY') {
    [Environment]::SetEnvironmentVariable($name, $null)
  }
  # also after Ctrl+C or an error
  if ($onClipboard) { [Windows.Forms.Clipboard]::Clear() }
}
