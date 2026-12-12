param(
    [int]$Port = 8130,
    [string]$HostAddress = '127.0.0.1',
    [switch]$NoBrowser
)

$ErrorActionPreference = 'Stop'
Set-Location -LiteralPath $PSScriptRoot

$exe = $null
$prefix = @()

if (Get-Command py -ErrorAction SilentlyContinue) {
    $exe = 'py'
    $prefix = @('-3')
} elseif (Get-Command python -ErrorAction SilentlyContinue) {
    $exe = 'python'
}

if (-not $exe) {
    Write-Host ''
    Write-Host '  Nie znaleziono Pythona w PATH.' -ForegroundColor Yellow
    Write-Host '  NetQuest dziala tez bez serwera - otwieram index.html bezposrednio.' -ForegroundColor DarkGray
    Write-Host ''
    if (-not $NoBrowser) {
        Start-Process (Join-Path $PSScriptRoot 'index.html')
    }
    exit 0
}

$url = "http://${HostAddress}:${Port}/"

Write-Host ''
Write-Host '  NetQuest - akademia sieci' -ForegroundColor Cyan
Write-Host "  $url" -ForegroundColor DarkGray
Write-Host '  Zatrzymanie serwera: Ctrl+C' -ForegroundColor DarkGray
Write-Host ''

if (-not $NoBrowser) {
    Start-Job -ScriptBlock {
        param($target)
        Start-Sleep -Milliseconds 1200
        Start-Process $target
    } -ArgumentList $url | Out-Null
}

& $exe @prefix -m http.server $Port --bind $HostAddress
