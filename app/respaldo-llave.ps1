# Copia de la llave que firma las actualizaciones de Quinteto. Sin ella no se pueden publicar versiones nuevas que las apps instaladas acepten.
# La copia va cifrada con una contraseña que solo se escribe aquí: no se guarda ni se manda a ningún lado.
#   powershell -ExecutionPolicy Bypass -File app\respaldo-llave.ps1                          hace la copia en Documentos
#   powershell -ExecutionPolicy Bypass -File app\respaldo-llave.ps1 -Probar  copia.txt      comprueba que abre
#   powershell -ExecutionPolicy Bypass -File app\respaldo-llave.ps1 -Devolver copia.txt     la pone en esta PC, si no hay otra
param([string]$Probar, [string]$Devolver, [string]$Destino = [Environment]::GetFolderPath('MyDocuments'), [string]$Llave = (Join-Path $env:USERPROFILE '.quinteto\firma.bin'), [Security.SecureString]$Clave)
$ErrorActionPreference = 'Stop'; Add-Type -AssemblyName System.Security
function Get-Bytes([Security.SecureString]$s) { $p = [Runtime.InteropServices.Marshal]::SecureStringToGlobalAllocUnicode($s); try { , [Text.Encoding]::UTF8.GetBytes([Runtime.InteropServices.Marshal]::PtrToStringUni($p)) } finally { [Runtime.InteropServices.Marshal]::ZeroFreeGlobalAllocUnicode($p) } }
function Get-Claves([byte[]]$c, [byte[]]$sal) { $k = New-Object Security.Cryptography.Rfc2898DeriveBytes($c, $sal, 600000, [Security.Cryptography.HashAlgorithmName]::SHA256); , $k.GetBytes(64) }
function Get-Sello([byte[]]$k, [byte[]]$d) { $h = New-Object Security.Cryptography.HMACSHA256(, [byte[]]$k[32..63]); , $h.ComputeHash($d) }
function Protect-Copia([byte[]]$d, [byte[]]$c) {
  $r = [Security.Cryptography.RandomNumberGenerator]::Create(); $sal = New-Object byte[] 16; $iv = New-Object byte[] 16; $r.GetBytes($sal); $r.GetBytes($iv); $k = Get-Claves $c $sal
  $a = [Security.Cryptography.Aes]::Create(); $a.Key = [byte[]]$k[0..31]; $a.IV = $iv; $x = [byte[]]($sal + $iv + $a.CreateEncryptor().TransformFinalBlock($d, 0, $d.Length)); , [byte[]]($x + (Get-Sello $k $x))
}
function Unprotect-Copia([byte[]]$t, [byte[]]$c) {
  if ($t.Length -lt 80) { throw 'El archivo está incompleto.' }; $x = [byte[]]$t[0..($t.Length - 33)]; $k = Get-Claves $c ([byte[]]$x[0..15]); $s = Get-Sello $k $x; $mal = 0; for ($i = 0; $i -lt 32; $i++) { $mal = $mal -bor ($s[$i] -bxor $t[$t.Length - 32 + $i]) }
  if ($mal) { throw 'La contraseña no es esa, o el archivo está dañado.' }; $a = [Security.Cryptography.Aes]::Create(); $a.Key = [byte[]]$k[0..31]; $a.IV = [byte[]]$x[16..31]; , $a.CreateDecryptor().TransformFinalBlock($x, 32, $x.Length - 32)
}
function Get-Publica([byte[]]$d) { $r = New-Object Security.Cryptography.RSACryptoServiceProvider; $r.PersistKeyInCsp = $false; $r.FromXmlString([Text.Encoding]::UTF8.GetString($d)); if ($r.PublicOnly) { throw 'No es una llave completa.' }; $r.ToXmlString($false) }
function Read-Copia($f) { , [Convert]::FromBase64String(((Get-Content -LiteralPath $f | Where-Object { $_ -and $_ -notmatch '^#' }) -join '')) }
if ($Probar -or $Devolver) {
  $f = @($Probar, $Devolver | Where-Object { $_ })[0]; $t = Read-Copia $f; if (-not $Clave) { $Clave = Read-Host 'Contraseña de la copia' -AsSecureString }; $d = Unprotect-Copia $t (Get-Bytes $Clave); $pub = Get-Publica $d
  if ($Probar) { if ((Test-Path -LiteralPath $Llave) -and (Get-Publica ([Security.Cryptography.ProtectedData]::Unprotect([IO.File]::ReadAllBytes($Llave), $null, 'CurrentUser'))) -ne $pub) { throw 'La copia abre, pero es de otra llave.' }; 'La copia abre bien.'; return }
  if (Test-Path -LiteralPath $Llave) { throw "Ya hay una llave en $Llave. No se cambió nada." }
  New-Item -ItemType Directory -Force (Split-Path $Llave) | Out-Null; [IO.File]::WriteAllBytes($Llave, [Security.Cryptography.ProtectedData]::Protect($d, $null, 'CurrentUser')); 'Listo: la llave ya está en esta PC.'; return
}
if (-not (Test-Path -LiteralPath $Llave)) { throw 'En esta PC no está la llave.' }
if (-not $Clave) {
  'Inventa una contraseña de 12 letras o más. Si la olvidas, la copia no sirve: anótala aparte.'; $Clave = Read-Host 'Contraseña' -AsSecureString; $b = Read-Host 'Otra vez' -AsSecureString
  if ([Convert]::ToBase64String((Get-Bytes $Clave)) -ne [Convert]::ToBase64String((Get-Bytes $b))) { throw 'No son iguales. No se hizo nada.' }
}
if ($Clave.Length -lt 12) { throw 'Muy corta: usa 12 letras o más. No se hizo nada.' }
$d = [Security.Cryptography.ProtectedData]::Unprotect([IO.File]::ReadAllBytes($Llave), $null, 'CurrentUser'); $c = Get-Bytes $Clave; $t = Protect-Copia $d $c
$f = Join-Path $Destino ('Quinteto-llave-' + (Get-Date -Format 'yyyy-MM-dd') + '.txt'); if (Test-Path -LiteralPath $f) { throw "Ya existe $f. Bórralo o muévelo primero." }
[IO.File]::WriteAllText($f, "# Copia cifrada de la llave de Quinteto. Guárdala fuera de esta PC (una memoria USB o tu nube).`r`n# Para usarla: app\respaldo-llave.ps1 -Devolver este-archivo`r`n" + (([Convert]::ToBase64String($t) -split '(.{76})' | Where-Object { $_ }) -join "`r`n") + "`r`n", (New-Object Text.UTF8Encoding $true))
if ((Get-Publica (Unprotect-Copia (Read-Copia $f) $c)) -ne (Get-Publica $d)) { throw 'La copia no se pudo comprobar.' }
"Listo y comprobado: $f"; 'Ahora pásala a una memoria USB o a tu nube.'
