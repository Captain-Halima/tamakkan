# Tamakkan: Web Development with AI

The course repo for Tamakkan Cohort 1 (Tanmia 360). The trainer shares each day's material here, and you submit your work here by pull request.

| Path | What |
|---|---|
| `day-XX/README.md` | The day's targets and exercises. It appears shortly before the session |
| `day-XX/<activity>/` | One folder per activity, for example `architecture-studio` |
| `day-XX/<activity>/<your-github-username>/` | Your submission. Team work uses every member's username: `huda-omar-sara` |
| `day-XX/slop-check/` | The day's slop check page, and the answers the next day |
| `templates/` | Templates you copy into your folder |
| `skills/submit/` | The Claude Code skill that submits your work |

Before Day 1: [setup guide (PDF)](day-01/setup/setup-guide.pdf). About 30 minutes.

Slop check pages: https://mosabsomaer.github.io/tamakkan/

## How to submit

Your fork lives in `tamakkan/course` on your desktop. In Claude Code, ask: "submit my day 7 architecture studio". The skill syncs your fork, puts your files in the right folder, and opens the pull request.

By hand:

```bash
gh repo sync <your-username>/tamakkan --source mosabsomaer/tamakkan
git switch main
git pull origin main
git switch -c day-08-architecture-studio
# add your files under day-08/architecture-studio/<your-username>/
git add day-08/architecture-studio/<your-username>
git commit -m "Day 8 architecture studio: <your-username>"
git push -u origin day-08-architecture-studio
gh pr create --repo mosabsomaer/tamakkan --fill
```

Rules: change only your own folder. One pull request per activity. The trainer reviews, comments and merges.
