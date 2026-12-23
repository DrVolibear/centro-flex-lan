# Arma «Centro de Flex LAN.exe» con el compilador que trae Windows.
# Uso:  powershell -ExecutionPolicy Bypass -File app\armar.ps1 -Salida <carpeta> [-Zip descargas\Centro-de-Flex-LAN.zip] [-WebView2 <carpeta con las tres DLL de Microsoft Edge WebView2>]
param([Parameter(Mandatory)][string]$Salida, [string]$Zip = '', [string]$WebView2 = 'C:\Program Files\Microsoft Office\root\Office16\ADDINS\Microsoft Power Query for Excel Integrated\bin')
$ErrorActionPreference = 'Stop'
$dll = 'Microsoft.Web.WebView2.Core.dll', 'Microsoft.Web.WebView2.WinForms.dll', 'WebView2Loader.dll'
New-Item -ItemType Directory -Force $Salida | Out-Null
foreach ($d in $dll) {
  $f = Join-Path $WebView2 $d
  $s = Get-AuthenticodeSignature -LiteralPath $f
  if ($s.Status -ne 'Valid' -or $s.SignerCertificate.Subject -notmatch 'O=Microsoft Corporation') { throw "$d no viene firmado por Microsoft" }
  Copy-Item -LiteralPath $f -Destination $Salida -Force
}
$net = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319'
& "$net\csc.exe" /nologo /target:winexe /platform:x64 /optimize+ /warn:4 /codepage:65001 "/out:$Salida\Centro de Flex LAN.exe" "/win32icon:$PSScriptRoot\icono.ico" "/win32manifest:$PSScriptRoot\app.manifest" "/resource:$PSScriptRoot\icono.ico,icono.ico" `
  "/reference:$Salida\Microsoft.Web.WebView2.Core.dll" "/reference:$Salida\Microsoft.Web.WebView2.WinForms.dll" /reference:System.Net.Http.dll /reference:System.Web.Extensions.dll "$PSScriptRoot\CentroDeFlex.cs"
if ($LASTEXITCODE) { throw 'No compiló' }
Get-ChildItem -LiteralPath $Salida | Select-Object Name, Length
# El zip que se descarga desde la página: la app y los avisos de licencia, dentro de una carpeta
if ($Zip) {
  $t = Join-Path ([IO.Path]::GetTempPath()) ([Guid]::NewGuid()); $c = Join-Path $t 'Centro de Flex LAN'; New-Item -ItemType Directory -Force $c | Out-Null
  foreach ($n in @('Centro de Flex LAN.exe') + $dll) { Copy-Item -LiteralPath (Join-Path $Salida $n) -Destination $c }
  Copy-Item -LiteralPath "$PSScriptRoot\LEEME.txt" -Destination $c
  New-Item -ItemType Directory -Force (Split-Path $Zip) | Out-Null
  Compress-Archive -LiteralPath $c -DestinationPath $Zip -Force; Remove-Item -LiteralPath $t -Recurse -Force
  Get-Item -LiteralPath $Zip | Select-Object Name, Length
}
