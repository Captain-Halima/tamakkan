# Tamakkan USB setup stick

One stick per helper. A trainee plugs it in, double-clicks `Start-Here.cmd`, and the laptop is ready.

Windows does not run anything when a stick is plugged in (autorun was removed in Windows 7), so one double-click is the minimum.

## Build the stick

```
bun day-01/usb/build-usb.ts            # downloads ~1.1 GB into day-01/usb/dist
```

Format the stick exFAT or NTFS (4 GB or more), then copy everything inside `dist/` to its root. Rebuild the day before so the installers are current.

| On the stick | What |
|---|---|
| `Start-Here.cmd` | The double-click |
| `setup.ps1` | Part 2: Claude Code, Bun, git identity, GitHub login, course fork, self-check |
| `machine.ps1` | Part 1 (admin window): Git, Node.js LTS, VS Code, GitHub CLI, cloudflared, PostgreSQL |
| `installers/` | The offline installers and `manifest.json` with SHA-256 |
| `reports/` | Created on first run: one `<PC>.txt` pass/fail table and one transcript per laptop |

## What the trainee sees

1. Double-click, then Yes on the admin prompt.
2. Part 1 installs tools from the stick (about 5 minutes, PostgreSQL is the slow one).
3. Part 2 asks for name and email, opens the GitHub device login in the browser, forks the course repo into `Desktop\tamakkan\course`.
4. A PASS/FAIL table. `reports\<PC>.txt` on the stick gets the same table, so you can read every laptop's result from one place.
5. Left for them: run `claude` in `tamakkan\course` and sign in with the Claude Pro account. The first pull request stays a Day 1 exercise.

## Rules the scripts follow (same as the setup prompt in `setup/setup-guide.md`)

- A tool that already works is kept, never reinstalled or updated. Too-old Node (under 20) is replaced.
- Anything installed or changed is written to `Desktop\tamakkan\setup-log.md`, so the uninstall prompt in the setup guide still works.
- No stick installer for this PC (ARM Windows, or a failed install) falls back to winget, which needs internet.

## Things to know

| Item | Detail |
|---|---|
| PostgreSQL password | `tamakkan`, listening on this laptop only. Fine for a course database, change it before anyone reuses the laptop for real work |
| Stick installers are x64 | ARM laptops (Snapdragon) use winget for everything except Claude Code, which falls back to its online installer |
| Needs internet anyway | GitHub login and the fork, and the Claude sign-in. Not the installs |
| VS Code | Microsoft's licence does not clearly allow handing the installer out. Delete `VSCodeSetup-x64-latest.exe` from `installers/` and the script uses winget instead |
| Checks | `lint.ps1` is clean (parser, PSScriptAnalyzer, PS 5.1 syntax, ASCII). Not run on real Windows yet: do one test laptop before trainees |

## Lint (Apple Silicon Mac, Docker)

```
docker run --rm --platform linux/arm64 -v "$PWD":/w:ro mcr.microsoft.com/dotnet/sdk:9.0 bash -c \
 'dotnet tool install --global PowerShell >/dev/null; export PATH=$PATH:/root/.dotnet/tools; pwsh -NoProfile -File /w/lint.ps1 -Dir /w/src'
```
Microsoft's `powershell` image has no arm64 build, and the x86 one crashes under emulation.
