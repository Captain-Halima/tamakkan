# Day 2: Your stack at work: review and fences

Brain Thought, Diligence. It opens with the 4Ds, the four jobs that stay with the developer when AI writes the code: Delegation (thoughtfully deciding what work to do with AI vs. doing yourself), Description (communicating clearly with AI systems), Discernment (evaluating AI outputs and behavior with a critical eye) and Diligence (ensuring you interact with AI responsibly). The 4D map shows all four connected. One D per day through Day 5. Today's D: your name is on it, whoever wrote it. The hero from Day 1 looks finished until someone checks it, so review it before anyone else does. If it breaks for the client's visitors, it is your bug, not the agent's. Two real 2026 incidents (a Railway engineer's agent probing another developer's servers, and an OpenAI test agent breaking into Hugging Face) show that "my agent did it" is not an excuse.

**Problem:** the one-prompt hero from Day 1 looks finished until someone checks it, and the agent can reach any folder and any site the laptop can.

**Targets**

- I can review my own work with my stack before anyone else sees it. This means that the obvious problems never reach the client.
- I can fence my agent and test the fence. This means that it cannot reach my keys or other people's systems with my name on it.
- I can own what the agent wrote and decide which review findings to act on. This means that my name is safe on the result.

**Cycle 1: What Claude Code can do**

Know what the tool can do before you review with it: rewind, background tasks and headless runs; ultrathink, /effort, /model and /fast; /context, /compact, /clear and /usage; plan mode (Shift+Tab), @file, ! command and /btw; /code-review, /security-review, /init and /memory.

| Exercise | Done when |
|---|---|
| 1. Use three commands from today in your own project | Each one noted in your instruction file |
| Stretch: a hook that blocks the agent from reading files outside the project folder | The read is refused |

**Cycle 2: Review the hero with your stack**

I do covers subagents: what they are, what each one costs in context and tokens, and when one is worth it. Parallel review panels burn a Pro plan's limit in minutes, so the course does not use them; one session with a good skill reviews a page well.

| Exercise | Done when |
|---|---|
| 1. Review your Day 1 hero with your stack: your instruction file, your skill and the lint hook. Ask for one report of what is wrong and why | A report with at least five findings, each with a reason |
| 2. Rebuild the hero with your stack and the report, and put it beside the Day 1 version | Both versions committed; three differences named in the pull request |
| Stretch: a "new case study" skill that reads a repo and drafts a case study in markdown (pointed at the content schema on Day 5) | A draft from one of your own repos |

**Cycle 3: Fence your agent**

I do covers what the agent can reach beyond the project (other folders, other sites, unwatched headless runs), a fence in `.claude/settings.json` (deny `Read(~/.ssh/**)`, deny `curl` and `wget`, allow only the needed domains in WebFetch), and why deny rules match words, not intent (`sh -c 'curl ...'` slips past). The sandbox (`/sandbox`) adds an OS wall on macOS, Linux and WSL2; native Windows has none, so rules and hooks are the fence there.

| Exercise | Done when |
|---|---|
| 1. Make a decoy folder with a fake key; fence your project: deny reads of `~/.ssh` and the decoy, deny `curl` and `wget`, allow only the sites the project needs | The agent is refused the decoy key |
| 2. Try three ways out: the decoy key, an unlisted site, the same fetch in other words | Each attempt is refused or asks you; the pull request names one hole found and how it was closed |
| Stretch: a headless run, `claude -p --permission-mode dontAsk`, that tries the unlisted site | It is refused without asking |


**AI in the workflow:** the stack reviews the trainee's work first; the trainee decides which findings to act on.

**Ship it:** the workflow demo: the trainee's stack (instruction file, skill, hook) doing real work on their hero, with the Day 1 and Day 2 versions side by side.

**Slop check:** [today's page](https://mosabsomaer.github.io/tamakkan/day-02/slop-check/). The answers are published here before the next session.

**Submit:** put your work in `day-02/<activity>/<your-github-username>/` and open a pull request. In Claude Code, ask: "submit my day 2 work".
