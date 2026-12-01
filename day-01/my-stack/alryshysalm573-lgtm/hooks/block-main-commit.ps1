# PreToolUse hook: refuse "git commit" when the target repo is on branch main.
# Claude Code sends the tool call as JSON on stdin.

$raw = [Console]::In.ReadToEnd()
try { $data = $raw | ConvertFrom-Json } catch { exit 0 }

$cmd = [string]$data.tool_input.command
if ($cmd -notmatch '\bgit\b[^\r\n;|&]*\bcommit\b') { exit 0 }

# Work out which folder the commit runs in: the last "cd <dir>" or "git -C <dir>" in the command, else the session folder.
$dir = [string]$data.cwd
$found = [regex]::Matches($cmd, '(?:\bcd|\s-C)\s+(?:"([^"]+)"|''([^'']+)''|([^\s;&|]+))')
# Walk from the last match backwards and use the first one that is a real folder,
# so words like "<dir>" inside a commit message or PR text are ignored.
for ($i = $found.Count - 1; $i -ge 0; $i--) {
  $m = $found[$i]
  $p = @($m.Groups[1].Value, $m.Groups[2].Value, $m.Groups[3].Value) | Where-Object { $_ } | Select-Object -First 1
  $p = $p -replace '^\$env:USERPROFILE', $env:USERPROFILE -replace '^\$USERPROFILE', $env:USERPROFILE -replace '^~', $env:USERPROFILE
  if ($p -match '^/([a-zA-Z])/(.*)') { $p = "$($Matches[1]):\$($Matches[2])" }
  try {
    if (-not [System.IO.Path]::IsPathRooted($p)) { $p = Join-Path ([string]$data.cwd) $p }
    if (Test-Path -LiteralPath $p -PathType Container) { $dir = $p; break }
  } catch { }   # text like "<dir>" is not a valid path; skip it
}

$git = (Get-Command git -ErrorAction SilentlyContinue).Source
if (-not $git) { $git = 'C:\Program Files\Git\cmd\git.exe' }
$branch = (& $git -C $dir branch --show-current 2>$null)

if ($branch -eq 'main' -or $branch -eq 'master') {
  $reason = "Blocked: you are on '$branch'. Create a branch first (git switch -c <name>), then commit there."
  @{ hookSpecificOutput = @{ hookEventName = 'PreToolUse'; permissionDecision = 'deny'; permissionDecisionReason = $reason } } | ConvertTo-Json -Compress -Depth 4
}
exit 0
