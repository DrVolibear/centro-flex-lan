# Arma «Quinteto.exe» con el compilador que trae Windows.
# Uso:  powershell -ExecutionPolicy Bypass -File app\armar.ps1 -Salida <carpeta> [-Zip descargas\Quinteto.zip] [-WebView2 <carpeta con las tres DLL de Microsoft Edge WebView2>]
param([Parameter(Mandatory)][string]$Salida, [string]$Zip = '', [switch]$Entrega, [string]$WebView2 = 'C:\Program Files\Microsoft Office\root\Office16\ADDINS\Microsoft Power Query for Excel Integrated\bin')
$ErrorActionPreference = 'Stop'
$dll = 'Microsoft.Web.WebView2.Core.dll', 'Microsoft.Web.WebView2.WinForms.dll', 'WebView2Loader.dll'
New-Item -ItemType Directory -Force $Salida | Out-Null
foreach ($d in $dll) {
  $f = Join-Path $WebView2 $d
  $s = Get-AuthenticodeSignature -LiteralPath $f
  if ($s.Status -ne 'Valid' -or $s.SignerCertificate.Subject -notmatch 'O=Microsoft Corporation') { throw "$d no viene firmado por Microsoft" }
  Copy-Item -LiteralPath $f -Destination $Salida -Force
}
# La llave con la que se firma cada entrega vive solo en esta PC, cifrada con la cuenta de Windows. La app lleva la mitad pública
Add-Type -AssemblyName System.Security
$fir = Join-Path $env:USERPROFILE '.quinteto\firma.bin'
$rsa = New-Object Security.Cryptography.RSACryptoServiceProvider 3072; $rsa.PersistKeyInCsp = $false
if (Test-Path -LiteralPath $fir) { $rsa.FromXmlString([Text.Encoding]::UTF8.GetString([Security.Cryptography.ProtectedData]::Unprotect([IO.File]::ReadAllBytes($fir), $null, 'CurrentUser'))) }
else { New-Item -ItemType Directory -Force (Split-Path $fir) | Out-Null; [IO.File]::WriteAllBytes($fir, [Security.Cryptography.ProtectedData]::Protect([Text.Encoding]::UTF8.GetBytes($rsa.ToXmlString($true)), $null, 'CurrentUser')) }
$nueva = Join-Path ([IO.Path]::GetTempPath()) 'Quinteto-Nueva.cs'
[IO.File]::WriteAllText($nueva, [IO.File]::ReadAllText("$PSScriptRoot\Nueva.cs").Replace('@LLAVE@', [Convert]::ToBase64String([Text.Encoding]::UTF8.GetBytes($rsa.ToXmlString($false)))), (New-Object Text.UTF8Encoding $true))
$net = Join-Path $env:WINDIR 'Microsoft.NET\Framework64\v4.0.30319'
# el lector de texto que trae Windows 10 y 11 (app\Lector.cs)
$win = @('Foundation', 'Graphics', 'Media', 'Globalization', 'Storage' | ForEach-Object { "/reference:$env:WINDIR\System32\WinMetadata\Windows.$_.winmd" }) + @('System.Runtime', 'System.Runtime.WindowsRuntime', 'System.Runtime.InteropServices.WindowsRuntime' | ForEach-Object { "/reference:$net\$_.dll" })
& "$net\csc.exe" /nologo /target:winexe /platform:x64 /optimize+ /warn:4 /codepage:65001 "/out:$Salida\Quinteto.exe" "/win32icon:$PSScriptRoot\icono.ico" "/win32manifest:$PSScriptRoot\app.manifest" "/resource:$PSScriptRoot\icono.ico,icono.ico" `
  "/reference:$Salida\Microsoft.Web.WebView2.Core.dll" "/reference:$Salida\Microsoft.Web.WebView2.WinForms.dll" $win /reference:System.Net.Http.dll /reference:System.Web.Extensions.dll "$PSScriptRoot\CentroDeFlex.cs" "$PSScriptRoot\Partida.cs" "$PSScriptRoot\Sonidos.cs" "$PSScriptRoot\Registro.cs" "$PSScriptRoot\Repeticion.cs" "$PSScriptRoot\Lector.cs" "$PSScriptRoot\Celular.cs" "$PSScriptRoot\Rendimiento.cs" "$nueva"
if ($LASTEXITCODE) { throw 'No compiló' }
Remove-Item -LiteralPath $nueva
Copy-Item -LiteralPath "$PSScriptRoot\LEEME.txt" -Destination $Salida -Force
Get-ChildItem -LiteralPath $Salida | Select-Object Name, Length
# El zip que se descarga desde la página: la app y los avisos de licencia, dentro de una carpeta
if ($Zip) {
  $t = Join-Path ([IO.Path]::GetTempPath()) ([Guid]::NewGuid()); $c = Join-Path $t 'Quinteto'; New-Item -ItemType Directory -Force $c | Out-Null
  foreach ($n in @('Quinteto.exe') + $dll) { Copy-Item -LiteralPath (Join-Path $Salida $n) -Destination $c }
  Copy-Item -LiteralPath "$PSScriptRoot\LEEME.txt" -Destination $c
  New-Item -ItemType Directory -Force (Split-Path $Zip) | Out-Null
  Compress-Archive -LiteralPath $c -DestinationPath $Zip -Force; Remove-Item -LiteralPath $t -Recurse -Force
  Get-Item -LiteralPath $Zip | Select-Object Name, Length
}
# Lo que bajan solas las apps ya instaladas: el programa, la guía y su lista firmada. Las DLL de Microsoft ya las tienen; si algún día cambian, se agregan aquí
if ($Entrega) {
  $e = Join-Path $PSScriptRoot 'entrega'; New-Item -ItemType Directory -Force $e | Out-Null
  $v = ([regex]'Version = "([\d.]+)"').Match([IO.File]::ReadAllText("$PSScriptRoot\Nueva.cs")).Groups[1].Value
  $lin = @($v); foreach ($n in 'Quinteto.exe', 'LEEME.txt') { Copy-Item -LiteralPath (Join-Path $Salida $n) -Destination $e -Force; $lin += (Get-FileHash -Algorithm SHA256 -LiteralPath (Join-Path $e $n)).Hash.ToLower() + ' ' + $n }
  $lis = $lin -join "`n"; $sig = [Convert]::ToBase64String($rsa.SignData([Text.Encoding]::UTF8.GetBytes($lis), 'SHA256'))
  [IO.File]::WriteAllText("$e\version.json", (ConvertTo-Json -Compress @{ v = $v; lista = $lis; firma = $sig }))
  "Entrega $v firmada"
}
