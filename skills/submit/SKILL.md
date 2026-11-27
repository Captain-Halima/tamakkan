---
name: tamakkan-submit
description: Submit Tamakkan course work to the course repo as a pull request. Use when the trainee says "submit", "send my work", or names a day and an activity to hand in.
---

# Submit course work

The course repo is `mosabsomaer/tamakkan`. The trainee's fork is cloned in the `tamakkan/course` folder on their desktop.

1. Find the fork folder: `~/Desktop/tamakkan/course` (on Windows, the desktop from `[Environment]::GetFolderPath('Desktop')`). Work there.
2. Ask for the day and the activity if the trainee did not say them. Activity folder names are lowercase with hyphens, as in the day's README (`architecture-studio`, `exercise-1`).
3. Get the GitHub username: `gh api user -q .login`. For team work, ask for the teammates' usernames and name the folder with all of them, joined by hyphens.
4. Sync the fork on GitHub, then locally: `gh repo sync <username>/tamakkan --source mosabsomaer/tamakkan`, `git switch main`, `git pull origin main`.
5. Branch: `git switch -c day-XX-<activity>-<folder>`.
6. Put the files in `day-XX/<activity>/<folder>/`. Copy them from where the trainee says; never edit files outside that folder. For the architecture studio, the file is `design.md` from `templates/design.md`.
7. Show the trainee the list of files and wait for a yes.
8. `git add day-XX/<activity>/<folder>`, commit with `Day N <activity>: <folder>`, push to `origin`.
9. `gh pr create --repo mosabsomaer/tamakkan --title "Day N <activity>: <folder>" --body "Day N, <activity>, by <folder>"`.
10. Give the trainee the pull request link.

For a second commit on the same pull request (the studio twist), switch to the same branch, edit, commit and push. Do not open a new pull request.
