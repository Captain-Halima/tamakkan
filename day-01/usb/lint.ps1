# Static checks for the stick scripts. Runs on any OS: parser, PSScriptAnalyzer, PS 5.1 syntax compatibility, ASCII-only.
param([string]$Dir = (Join-Path $PSScriptRoot 'src'))
$ErrorActionPreference = 'Stop'
if (-not (Get-Module -ListAvailable PSScriptAnalyzer)) {
  Set-PSRepository PSGallery -InstallationPolicy Trusted
  Install-Module PSScriptAnalyzer -Scope CurrentUser -Force
}
$bad = 0
foreach ($f in Get-ChildItem $Dir -Filter *.ps1) {
  $errs = $null; $tok = $null
  [void][System.Management.Automation.Language.Parser]::ParseFile($f.FullName, [ref]$tok, [ref]$errs)
  foreach ($e in $errs) { "PARSE  $($f.Name):$($e.Extent.StartLineNumber) $($e.Message)"; $bad++ }
  $bytes = [IO.File]::ReadAllBytes($f.FullName)
  if ($bytes | Where-Object { $_ -gt 127 }) { "ASCII  $($f.Name) has non-ASCII bytes (PS 5.1 reads it as ANSI)"; $bad++ }
  # Excluded on purpose: Write-Host is the UI of an interactive installer; ShouldProcess is for cmdlets; the Invoke-Expression line is Anthropic's official installer.
  $settings = @{ ExcludeRules = @('PSAvoidUsingWriteHost','PSUseShouldProcessForStateChangingFunctions','PSAvoidUsingInvokeExpression'); Rules = @{ PSUseCompatibleSyntax = @{ Enable = $true; TargetVersions = @('5.1') } } }
  $r = Invoke-ScriptAnalyzer -Path $f.FullName -Severity Error, Warning -Settings $settings
  foreach ($x in $r) { "$($x.Severity)  $($f.Name):$($x.Line) $($x.RuleName): $($x.Message)"; $bad++ }
}
if ($bad) { "FAILED: $bad finding(s)"; exit 1 } else { 'CLEAN: parser, PSScriptAnalyzer, PS 5.1 syntax, ASCII' }
