# Tamakkan USB setup, part 2 of 2: your own tools, GitHub, the course folder, the self-check.
# Started by Start-Here.cmd. ASCII only: Windows PowerShell 5.1 reads this file as ANSI.

$ErrorActionPreference = 'Continue'
$ProgressPreference = 'SilentlyContinue'
$stick   = $PSScriptRoot
$inst    = Join-Path $stick 'installers'
$arch    = $env:PROCESSOR_ARCHITECTURE
$reports = Join-Path $stick 'reports'
$pc      = $env:COMPUTERNAME
$logLines = New-Object System.Collections.ArrayList   # installed by this setup
$keptLines = New-Object System.Collections.ArrayList  # already there

try { New-Item -ItemType Directory -Force -Path $reports | Out-Null; Start-Transcript -Path (Join-Path $reports "$pc-transcript.txt") -Force | Out-Null } catch { Write-Verbose "no transcript: $($_.Exception.Message)" }

function Update-SessionPath {
  $m = [Environment]::GetEnvironmentVariable('Path', 'Machine')
  $u = [Environment]::GetEnvironmentVariable('Path', 'User')
  $env:Path = "$m;$u"
}
function Test-Cmd($n) { [bool](Get-Command $n -ErrorAction SilentlyContinue) }
function Add-UserPath($dir) {
  $u = [Environment]::GetEnvironmentVariable('Path', 'User')
  if (($u -split ';') -notcontains $dir) {
    [Environment]::SetEnvironmentVariable('Path', ($u.TrimEnd(';') + ';' + $dir), 'User')
  }
  Update-SessionPath
}
function Step($n, $text) { Write-Host ''; Write-Host "[$n/8] $text" -ForegroundColor Cyan }
function Ask($prompt) { do { $a = Read-Host $prompt } while (-not $a.Trim()); return $a.Trim() }

Clear-Host
Write-Host ''
Write-Host '  TAMAKKAN  |  laptop setup' -ForegroundColor Cyan
Write-Host '  Keep this window open. It takes about 10 minutes.' -ForegroundColor Gray
Write-Host "  Computer: $pc   Windows arch: $arch" -ForegroundColor Gray
if (-not (Test-Path $inst)) { Write-Host '  Note: no installers folder on this stick. Everything will come from the internet.' -ForegroundColor Yellow }

# 1. Machine tools (admin window).
Step 1 'Installing Git, Node.js, editor, GitHub CLI, cloudflared, PostgreSQL (admin window opens, click Yes)'
$machineJson = Join-Path $env:TEMP 'tamakkan-machine.json'
Remove-Item $machineJson -ErrorAction SilentlyContinue
try {
  Start-Process powershell.exe -Verb RunAs -Wait -ArgumentList "-NoProfile -ExecutionPolicy Bypass -File `"$stick\machine.ps1`""
} catch {
  Write-Host '  The admin window was cancelled. Run Start-Here.cmd again and click Yes.' -ForegroundColor Red
}
Update-SessionPath
$machine = @()
if (Test-Path $machineJson) { $machine = @(Get-Content $machineJson -Raw | ConvertFrom-Json) }
foreach ($m in $machine) {
  if ($m.status -like 'installed*' -or $m.status -eq 'set') { [void]$logLines.Add("- $($m.name): $($m.command)") }
  elseif ($m.status -eq 'already') { [void]$keptLines.Add("- $($m.name) $($m.version)") }
}

# 2. PowerShell policy and Explorer settings.
Step 2 'Windows settings (scripts allowed for your user, file extensions visible)'
$pol = Get-ExecutionPolicy -Scope CurrentUser
if ($pol -ne 'RemoteSigned' -and $pol -ne 'Unrestricted' -and $pol -ne 'Bypass') {
  Set-ExecutionPolicy -Scope CurrentUser -ExecutionPolicy RemoteSigned -Force
  [void]$logLines.Add("- PowerShell policy (CurrentUser): was $pol, set to RemoteSigned. Undo: Set-ExecutionPolicy -Scope CurrentUser $pol")
}
$adv = 'HKCU:\Software\Microsoft\Windows\CurrentVersion\Explorer\Advanced'
if ((Get-ItemProperty $adv -Name HideFileExt -ErrorAction SilentlyContinue).HideFileExt -ne 0) {
  Set-ItemProperty $adv -Name HideFileExt -Value 0
  [void]$logLines.Add('- Explorer: file extensions shown (HideFileExt = 0)')
}

# 3. Claude Code.
Step 3 'Claude Code'
if (Test-Cmd claude) {
  Write-Host '  already installed, kept' -ForegroundColor DarkGray
  [void]$keptLines.Add("- Claude Code $((& claude --version) 2>$null)")
} else {
  $cl = $null
  if ($arch -eq 'AMD64' -and (Test-Path $inst)) { $cl = Get-ChildItem $inst -Filter 'claude-*-win32-x64.exe' | Sort-Object Name -Descending | Select-Object -First 1 }
  if ($cl) {
    & $cl.FullName install
    [void]$logLines.Add("- Claude Code: $($cl.Name) install")
  } else {
    Write-Host '  not on the stick for this PC, downloading (needs internet)' -ForegroundColor Yellow
    try { Invoke-RestMethod https://claude.ai/install.ps1 | Invoke-Expression; [void]$logLines.Add('- Claude Code: irm https://claude.ai/install.ps1 | iex') } catch { Write-Host "  failed: $($_.Exception.Message)" -ForegroundColor Red }
  }
  Add-UserPath (Join-Path $env:USERPROFILE '.local\bin')
}

# 4. Bun.
Step 4 'Package manager (Bun, unless you already use pnpm or yarn)'
if ((Test-Cmd bun) -or (Test-Cmd pnpm) -or (Test-Cmd yarn)) {
  Write-Host '  already installed, kept' -ForegroundColor DarkGray
  [void]$keptLines.Add('- JavaScript package manager (bun, pnpm or yarn)')
} else {
  $zip = $null
  if ($arch -eq 'AMD64' -and (Test-Path $inst)) { $zip = Get-ChildItem $inst -Filter 'bun-windows-x64.zip' | Select-Object -First 1 }
  $bunDir = Join-Path $env:USERPROFILE '.bun\bin'
  New-Item -ItemType Directory -Force -Path $bunDir | Out-Null
  if ($zip) {
    $tmp = Join-Path $env:TEMP 'tamakkan-bun'
    Remove-Item $tmp -Recurse -Force -ErrorAction SilentlyContinue
    Expand-Archive -Path $zip.FullName -DestinationPath $tmp -Force
    Copy-Item (Get-ChildItem $tmp -Recurse -Filter bun.exe | Select-Object -First 1).FullName (Join-Path $bunDir 'bun.exe') -Force
    Add-UserPath $bunDir
    [void]$logLines.Add("- Bun: unzipped $($zip.Name) to $bunDir and added it to the user PATH")
  } else {
    Write-Host '  not on the stick for this PC, trying winget' -ForegroundColor Yellow
    if (Test-Cmd winget) { winget install --id Oven-sh.Bun -e --silent --accept-package-agreements --accept-source-agreements; [void]$logLines.Add('- Bun: winget install --id Oven-sh.Bun') }
  }
}

# 5. Git identity.
Step 5 'Git identity (your name and email go on every commit)'
$gitName = (& git config --global user.name) 2>$null
$gitMail = (& git config --global user.email) 2>$null
if ($gitName -and $gitMail) {
  Write-Host "  already set: $gitName <$gitMail>, kept" -ForegroundColor DarkGray
} else {
  $n = Ask '  Your full name'
  $e = Ask '  Your email (the one on your GitHub account)'
  & git config --global user.name $n
  & git config --global user.email $e
  [void]$logLines.Add("- git user.name and user.email were empty, set to $n <$e>")
}
& git config --global init.defaultBranch main
& git config --global core.longpaths true
& git config --global core.autocrlf input
& git config --global core.symlinks true

# 6. GitHub login.
Step 6 'GitHub login (a browser opens: copy the code, sign in, approve)'
& gh auth status *> $null
if ($LASTEXITCODE -ne 0) {
  & gh auth login --web --git-protocol https
  & gh auth setup-git
  [void]$logLines.Add('- GitHub CLI login: gh auth login --web --git-protocol https. Undo: gh auth logout')
} else {
  Write-Host '  already logged in, kept' -ForegroundColor DarkGray
}

# 7. Course folder and submit skill.
Step 7 'Course folder on your desktop'
$desktop = [Environment]::GetFolderPath('Desktop')
$tam = Join-Path $desktop 'tamakkan'
New-Item -ItemType Directory -Force -Path $tam | Out-Null
$course = Join-Path $tam 'course'
if (-not (Test-Path $course)) {
  Push-Location $tam
  & gh repo fork mosabsomaer/tamakkan --clone --default-branch-only -- course
  Pop-Location
  [void]$logLines.Add("- Forked mosabsomaer/tamakkan on GitHub and cloned it to $course")
}
$skillSrc = Join-Path $course 'skills\submit'
$skillDst = Join-Path $env:USERPROFILE '.claude\skills\tamakkan-submit'
if ((Test-Path $skillSrc) -and -not (Test-Path $skillDst)) {
  New-Item -ItemType Directory -Force -Path (Split-Path $skillDst) | Out-Null
  Copy-Item $skillSrc $skillDst -Recurse -Force
  [void]$logLines.Add("- Copied the submit skill to $skillDst")
}
if (Test-Cmd code) {
  & code --install-extension anthropic.claude-code --force 2>$null | Out-Null
  [void]$logLines.Add('- VS Code extension: code --install-extension anthropic.claude-code')
}

# 8. Self-check.
Step 8 'Self-check'
Update-SessionPath
function Ver($cmd, $a) { try { $r = (& $cmd $a) 2>$null | Select-Object -First 1; if ($r) { return "$r" } } catch { Write-Verbose $_.Exception.Message }; return '' }
$psql = Get-ChildItem 'C:\Program Files\PostgreSQL\*\bin\psql.exe' -ErrorAction SilentlyContinue | Select-Object -First 1
$pgSvc = Get-Service -Name 'postgresql*' -ErrorAction SilentlyContinue | Select-Object -First 1
& gh auth status *> $null
$ghOk = ($LASTEXITCODE -eq 0)
$editor = ''
foreach ($c in 'code', 'cursor', 'zed', 'windsurf') { if (-not $editor -and (Test-Cmd $c)) { $editor = $c } }
$pkg = ''
foreach ($c in 'bun', 'pnpm', 'yarn') { if (-not $pkg -and (Test-Cmd $c)) { $pkg = $c } }
if (-not $pkg) { $pkg = 'npm' }
$rows = @(
  @('claude --version',      (Ver 'claude' '--version')),
  @('git --version',         (Ver 'git' '--version')),
  @('git user.email',        "$(& git config --global user.email)"),
  @('gh auth status',        $(if ($ghOk) { 'logged in' } else { '' })),
  @('node --version',        (Ver 'node' '--version')),
  @("$pkg --version",        (Ver $pkg '--version')),
  @("editor ($editor)",      $(if ($editor) { Ver $editor '--version' } else { '' })),
  @('cloudflared --version', (Ver 'cloudflared' '--version')),
  @('psql --version',        $(if ($psql) { (& $psql.FullName --version) } else { '' })),
  @('PostgreSQL service',    $(if ($pgSvc -and $pgSvc.Status -eq 'Running') { $pgSvc.Name + ' running' } else { '' })),
  @('course folder',         $(if (Test-Path $course) { $course } else { '' }))
)
$fail = 0
$report = New-Object System.Collections.ArrayList
Write-Host ''
foreach ($r in $rows) {
  if ($r[1]) { Write-Host ('  PASS  {0,-24} {1}' -f $r[0], $r[1]) -ForegroundColor Green; [void]$report.Add(('PASS  {0,-24} {1}' -f $r[0], $r[1])) }
  else       { Write-Host ('  FAIL  {0,-24}' -f $r[0]) -ForegroundColor Red; [void]$report.Add(('FAIL  {0,-24}' -f $r[0])); $fail++ }
}

# Logs: the undo log on the desktop, the check report on the stick.
$log = @('# Tamakkan setup log', '', "Date: $(Get-Date -Format 'yyyy-MM-dd HH:mm')   Computer: $pc", '', '## Installed or changed by this setup', '') + $logLines + @('', '## Already there before (do not remove)', '') + $keptLines
$log | Set-Content -Path (Join-Path $tam 'setup-log.md') -Encoding UTF8
try { $report | Set-Content -Path (Join-Path $reports "$pc.txt") -Encoding UTF8 } catch { Write-Verbose "no report: $($_.Exception.Message)" }

Write-Host ''
if ($fail -eq 0) {
  Write-Host '  ALL PASS. Next: open a new terminal in tamakkan\course, run  claude  and sign in with your Claude Pro account.' -ForegroundColor Green
} else {
  Write-Host "  $fail check(s) failed. Show this window to the trainer." -ForegroundColor Yellow
}
Write-Host "  Log: $tam\setup-log.md"
try { Stop-Transcript | Out-Null } catch { Write-Verbose "no transcript to stop" }
