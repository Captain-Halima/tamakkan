# Day 1: Setup and your AI stack

No Brain Thought. Trainees leave with working tools and their own AI stack: an instruction file, permission rules, a skill and a hook, built from ideas they studied in public stacks. Every later day is prompting, so the stack is set up before the first real prompt, not on the last day.

**Problem:** without a stack, every session starts from zero. Trainees retype the same instructions, the agent forgets the rules it was given yesterday, and nothing runs unless someone remembers to run it.

**The risk:** most trainees are already developers. Many will arrive with VS Code, git and Claude Code installed and could be idle while others install. The morning is planned in two tracks so nobody waits.

- **Before Day 1:** Tanmia 360 sends every trainee the setup guide three days ahead. Each trainee installs Claude Code (the desktop app or the terminal, their choice), then pastes one setup prompt. The agent checks what the computer already has, installs only what is missing with the tools already there, connects GitHub, creates the `tamakkan` folder on the desktop, forks the course repo and runs the self-check. The same guide holds an optional uninstall prompt that removes only what the setup added.
- **Self-check (10 min):** everyone runs the same six checks. Anyone with all six passing moves to Track B.
- **Track A** installs with the trainer. **Track B** starts the one-prompt challenge early.

| Self-check | Pass when |
|---|---|
| `claude --version`, then `claude` answers in a folder | A reply from the agent |
| `git --version` and `git config user.email` | An email is set |
| `gh auth status` | Logged in to GitHub |
| `node --version`, and the version of the trainee's package manager | Both print a version |
| The editor's command (`code`, or the trainee's own editor) | The editor opens from the terminal |
| `cloudflared --version`, and a first pull request to the course repo | The pull request shows on GitHub |

**The one-prompt challenge:** before any stack exists, each trainee asks the agent, in a single prompt, for the hero section of their portfolio and commits it. This is the baseline. On Day 2 the same hero is reviewed and rebuilt with the stack, so trainees see what their own setup changed. No prompt is given: each trainee writes their own. The rules are in the course repo at `day-01/one-prompt/README.md`.

**Targets**

- I can turn repeated work into a skill. This means that the agent does the job my way every time.
- I can enforce a rule with a hook or a permission. This means that the check runs even when I forget.
- I can study someone else's AI stack and take only the ideas that fit me. This means that my setup is mine and I know why each part is there.

**Stack tour (I do).** The trainer opens three public stacks on screen: Garry Tan's gstack, poteto's pstack (from Cursor) and Matt Pocock's skills. For each, the room reads a few of its skills, plugins and hooks and names the idea behind them: a grilling interview before building, roles that review a plan, a test-first loop, a guard that blocks a destructive command. The rule for the course: never install a stack as it is. Study it, take the idea, and build your own version that fits how you work. gstack's own published test makes the point: on 100 everyday GitHub tasks the agent fixed 58 with gstack installed and 61 without it. A stack gives you a way of working, not a smarter agent, and every extra instruction is context the agent has to carry.

**Loops: the agent checks its own work (I do).** A stack sets up the agent; a loop is how it checks its own work before it says done. The ideas come from Lauren Tan (poteto) and Matt Pocock, redrawn as our own diagrams. In order: what a loop is (act, check, fix, until the checks pass); low trust, where you find the bugs, against high trust, where the agent checks itself; the three checks an agent can run alone (types, tests, a browser); test first to keep steps small; a passing test that proves nothing, and the question that catches it ("what change would make this fail?"); runtime proof, where the agent drives the real app and attaches a screenshot; where trust should live (a rule in code or lint is enforced, a rule in CLAUDE.md is a request), and turning each repeated correction into a lint rule. It closes on triage, from Matt Pocock's triage skill: the agent first checks each open task (can it reproduce it, is it already built, was it refused before), then gives it one state: needs info, won't fix, ready for human (it needs judgment, a design decision, outside access or manual testing) or ready for agent (fully specified, with a brief). The agent takes only ready-for-agent tasks: it works test first, reviews its own code and commits; the human still QAs and reviews the result.

**Build your stack (you do)**

| Exercise | Done when |
|---|---|
| 1. A global instruction file with your preferences (language, package manager, commit style) and permission rules: block reading `.env` and destructive commands; allow the safe ones you approve every day | A new session follows the preferences without being told, and a blocked command is refused |
| 2. Pick one idea from the tour, or the instruction you type most in your own work, and build it as your own skill with its steps and checks | A new session uses it on request without extra explanation |
| 3. A hook that stops the agent from committing to `main`, and one that runs the linter after every edit and reports problems back to the agent | The commit is refused; a lint error is fixed without you asking |
| Stretch: package your skill and hooks as a plugin and install it from your fork | A fresh session on another folder has them |
| Stretch: write a triage step into your instructions or a skill, following Matt Pocock's triage: check each task, then give it one state (needs info, won't fix, ready for human, ready for agent) | Three tasks from your own list each get one state, with a reason |

Done when every trainee passes the six checks, has a one-prompt hero committed, and has an instruction file, permission rules, a skill and a hook working.

**AI in the workflow:** the agent is the system the trainee designs: skills, hooks and permissions replace typed instructions.

**Submit:** put your work in `day-01/<activity>/<your-github-username>/` and open a pull request. In Claude Code, ask: "submit my day 1 work".
