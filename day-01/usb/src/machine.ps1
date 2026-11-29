# Tamakkan USB setup, part 1 of 2: machine-wide tools. Runs elevated (admin).
# Keeps what is already installed. Installs from the stick first, winget second.
# ASCII only: Windows PowerShell 5.1 reads this file as ANSI.

$ErrorActionPreference = 'Continue'
$ProgressPreference = 'SilentlyContinue'
$inst = Join-Path $PSScriptRoot 'installers'
$arch = $env:PROCESSOR_ARCHITECTURE
$out  = Join-Path $env:TEMP 'tamakkan-machine.json'
$pgPassword = 'tamakkan'
$results = New-Object System.Collections.ArrayList

function Update-SessionPath {
  $m = [Environment]::GetEnvironmentVariable('Path', 'Machine')
  $u = [Environment]::GetEnvironmentVariable('Path', 'User')
  $env:Path = "$m;$u"
}
function Test-Cmd($n) { [bool](Get-Command $n -ErrorAction SilentlyContinue) }
function Add-MachinePath($dir) {
  $m = [Environment]::GetEnvironmentVariable('Path', 'Machine')
  if (($m -split ';') -notcontains $dir) {
    [Environment]::SetEnvironmentVariable('Path', ($m.TrimEnd(';') + ';' + $dir), 'Machine')
  }
  Update-SessionPath
}
function Get-FirstDir($glob) {
  Get-ChildItem $glob -Directory -ErrorAction SilentlyContinue | Sort-Object Name -Descending | Select-Object -First 1
}

Write-Host ''
Write-Host '  Tamakkan setup: installing tools (admin window). Leave it open.' -ForegroundColor Cyan
Write-Host ''

# Windows settings the course needs.
New-ItemProperty -Path 'HKLM:\SYSTEM\CurrentControlSet\Control\FileSystem' -Name 'LongPathsEnabled' -Value 1 -PropertyType DWord -Force | Out-Null
# Developer Mode lets non-admin users create symlinks (pnpm and some build tools need it).
$devKey = 'HKLM:\SOFTWARE\Microsoft\Windows\CurrentVersion\AppModelUnlock'
if (-not (Test-Path $devKey)) { New-Item -Path $devKey -Force | Out-Null }
New-ItemProperty -Path $devKey -Name 'AllowDevelopmentWithoutDevelopmentEnvironment' -Value 1 -PropertyType DWord -Force | Out-Null
[void]$results.Add(@{ name = 'Windows Developer Mode (symlinks)'; status = 'set'; version = ''; command = 'HKLM AppModelUnlock AllowDevelopmentWithoutDevelopmentEnvironment = 1' })
[void]$results.Add(@{ name = 'Windows long paths'; status = 'set'; version = ''; command = 'HKLM FileSystem LongPathsEnabled = 1' })

$items = @(
  @{ Name = 'Git';         Cmd = 'git';         File = 'Git-*-64-bit.exe';       Args = '/VERYSILENT /NORESTART /NOCANCEL /SP-'; Winget = 'Git.Git' },
  @{ Name = 'Node.js';     Cmd = 'node';        File = 'node-*-x64.msi';         Msi = $true; Winget = 'OpenJS.NodeJS.LTS'; MinMajor = 20 },
  @{ Name = 'Code editor'; Cmd = 'code';        Alt = @('cursor', 'zed', 'windsurf'); File = 'VSCodeSetup-x64-*.exe'; Args = '/VERYSILENT /NORESTART /MERGETASKS=!runcode,addcontextmenufiles,addcontextmenufolders,addtopath'; Winget = 'Microsoft.VisualStudioCode' },
  @{ Name = 'GitHub CLI';  Cmd = 'gh';          File = 'gh_*_windows_amd64.msi'; Msi = $true; Winget = 'GitHub.cli' },
  @{ Name = 'cloudflared'; Cmd = 'cloudflared'; File = 'cloudflared-windows-amd64.msi'; Msi = $true; Winget = 'Cloudflare.cloudflared'; PathGlob = 'C:\Program Files*\cloudflared' },
  @{ Name = 'PostgreSQL';  Cmd = 'psql';        File = 'postgresql-*-windows-x64.exe'; Args = "--mode unattended --unattendedmodeui none --superpassword $pgPassword --serverport 5432 --disable-components pgAdmin,stackbuilder"; Winget = 'PostgreSQL.PostgreSQL.18'; WingetOverride = "--mode unattended --unattendedmodeui none --superpassword $pgPassword --serverport 5432 --disable-components pgAdmin,stackbuilder"; PathGlob = 'C:\Program Files\PostgreSQL\*\bin'; Slow = $true }
)

function Test-Installed($i) {
  Update-SessionPath
  if (Test-Cmd $i.Cmd) {
    if ($i.MinMajor) {
      $v = (& $i.Cmd --version) 2>$null
      if ($v -match '^v?(\d+)') { return ([int]$Matches[1] -ge $i.MinMajor) }
      return $false
    }
    return $true
  }
  foreach ($a in @($i.Alt)) { if ($a -and (Test-Cmd $a)) { return $true } }
  if ($i.Name -eq 'Code editor' -and (Test-Path "$env:LOCALAPPDATA\Programs\Microsoft VS Code\Code.exe")) { return $true }
  if ($i.PathGlob) {
    $hit = Get-ChildItem $i.PathGlob -Directory -ErrorAction SilentlyContinue | Select-Object -First 1
    if ($hit -and $i.Cmd -eq 'psql') { return (Test-Path (Join-Path $hit.FullName 'psql.exe')) }
  }
  return $false
}

function Get-Version($i) {
  Update-SessionPath
  try {
    switch ($i.Cmd) {
      'code'        { return ((& code --version) 2>$null | Select-Object -First 1) }
      'cloudflared' { return ((& cloudflared --version) 2>$null | Select-Object -First 1) }
      'gh'          { return ((& gh --version) 2>$null | Select-Object -First 1) }
      default       { return ((& $i.Cmd --version) 2>$null | Select-Object -First 1) }
    }
  } catch { return '' }
}

$n = 0
foreach ($i in $items) {
  $n++
  $label = "[$n/$($items.Count)] $($i.Name)"
  if (Test-Installed $i) {
    Write-Host "$label : already installed, kept" -ForegroundColor DarkGray
    [void]$results.Add(@{ name = $i.Name; status = 'already'; version = (Get-Version $i); command = '' })
    continue
  }
  $slow = ''
  if ($i.Slow) { $slow = ' (this one takes 2 to 3 minutes)' }
  Write-Host "$label : installing$slow" -ForegroundColor Yellow

  $ok = $false
  $how = ''
  $cmdline = ''
  $file = $null
  if ($arch -eq 'AMD64' -and (Test-Path $inst)) {
    $file = Get-ChildItem $inst -Filter $i.File -ErrorAction SilentlyContinue | Sort-Object Name -Descending | Select-Object -First 1
  }
  if ($file) {
    try {
      if ($i.Msi) {
        $cmdline = "msiexec /i `"$($file.Name)`" /qn /norestart"
        $p = Start-Process msiexec.exe -ArgumentList "/i `"$($file.FullName)`" /qn /norestart" -Wait -PassThru
      } else {
        $cmdline = "$($file.Name) $($i.Args)"
        $p = Start-Process $file.FullName -ArgumentList $i.Args -Wait -PassThru
      }
      $ok = ($p.ExitCode -eq 0 -or $p.ExitCode -eq 3010)
      $how = 'stick'
      if (-not $ok) { Write-Host "    stick installer exit code $($p.ExitCode)" -ForegroundColor DarkYellow }
    } catch { Write-Host "    stick installer failed: $($_.Exception.Message)" -ForegroundColor DarkYellow }
  }
  if (-not $ok -and $i.Winget -and (Test-Cmd winget)) {
    Write-Host '    trying winget (needs internet)' -ForegroundColor DarkYellow
    $wargs = @('install', '--id', $i.Winget, '-e', '--silent', '--accept-package-agreements', '--accept-source-agreements')
    if ($i.WingetOverride) { $wargs += @('--override', $i.WingetOverride) }
    & winget @wargs
    $ok = ($LASTEXITCODE -eq 0)
    $how = 'winget'
    $cmdline = "winget $($wargs -join ' ')"
  }

  Update-SessionPath
  if ($i.PathGlob -and -not (Test-Cmd $i.Cmd)) {
    $hit = Get-FirstDir $i.PathGlob
    if ($hit) { Add-MachinePath $hit.FullName }
  }
  $have = Test-Installed $i
  if ($have) {
    Write-Host "$label : done" -ForegroundColor Green
    [void]$results.Add(@{ name = $i.Name; status = "installed ($how)"; version = (Get-Version $i); command = $cmdline })
  } else {
    Write-Host "$label : FAILED. The trainer will finish this one." -ForegroundColor Red
    [void]$results.Add(@{ name = $i.Name; status = 'FAILED'; version = ''; command = $cmdline })
  }
}

$results | ConvertTo-Json -Depth 4 | Set-Content -Path $out -Encoding UTF8
Write-Host ''
Write-Host '  Part 1 done. This window closes in 5 seconds.' -ForegroundColor Cyan
Start-Sleep -Seconds 5
