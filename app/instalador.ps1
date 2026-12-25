# Arma «descargas\Instalar-Quinteto.exe» con la versión que ya está en app\entrega. No toca la app ni su firma.
# Uso, siempre después de armar.ps1 -Entrega:  powershell -ExecutionPolicy Bypass -File app\instalador.ps1
param([string]$Salida = "$PSScriptRoot\..\descargas\Instalar-Quinteto.exe", [string]$WebView2 = 'C:\Program Files\Microsoft Office\root\Office16\ADDINS\Microsoft Power Query for Excel Integrated\bin')
$ErrorActionPreference = 'Stop'
$t = Join-Path ([IO.Path]::GetTempPath()) ('Quinteto-' + [Guid]::NewGuid()); New-Item -ItemType Directory -Force $t | Out-Null
foreach ($d in 'Microsoft.Web.WebView2.Core.dll', 'Microsoft.Web.WebView2.WinForms.dll', 'WebView2Loader.dll') {
  $f = Join-Path $WebView2 $d; $s = Get-AuthenticodeSignature -LiteralPath $f
  if ($s.Status -ne 'Valid' -or $s.SignerCertificate.Subject -notmatch 'O=Microsoft Corporation') { throw "$d no viene firmado por Microsoft" }
  Copy-Item -LiteralPath $f -Destination $t
}
# el programa tiene que ser el mismo que reciben las apps instaladas: se compara con la lista firmada
$lis = ((Get-Content -Raw -Encoding UTF8 "$PSScriptRoot\entrega\version.json" | ConvertFrom-Json).lista -split "`n") | Where-Object { $_ -like '* Quinteto.exe' }
if ((Get-FileHash -Algorithm SHA256 "$PSScriptRoot\entrega\Quinteto.exe").Hash.ToLower() -ne ($lis -split ' ')[0]) { throw 'app\entrega\Quinteto.exe no es el de la lista firmada' }
Copy-Item -LiteralPath "$PSScriptRoot\entrega\Quinteto.exe", "$PSScriptRoot\LEEME.txt" -Destination $t
# van sueltos y sin comprimir: con un zip adentro, Defender lo marcaba por parecido (Wacatac.H!ml)
$res = Get-ChildItem -LiteralPath $t -File | ForEach-Object { "/resource:$($_.FullName),$($_.Name)" }
New-Item -ItemType Directory -Force (Split-Path $Salida) | Out-Null
& "$env:WINDIR\Microsoft.NET\Framework64\v4.0.30319\csc.exe" /nologo /target:winexe /platform:x64 /optimize+ /warn:4 /codepage:65001 "/out:$Salida" "/win32icon:$PSScriptRoot\icono.ico" "/win32manifest:$PSScriptRoot\app.manifest" $res "$PSScriptRoot\Instalador.cs"
if ($LASTEXITCODE) { throw 'No compiló' }
Remove-Item -LiteralPath $t -Recurse -Force
Get-Item -LiteralPath $Salida | Select-Object Name, Length
