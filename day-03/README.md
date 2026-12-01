# Day 3: From brief to PRD and proposal

Brain Thought, Description. The second of the 4Ds (listed on Day 2). Today's D: the AI can't read your mind, so describe three things. Product: what you want (output, format, audience, style). Process: how to get there (steps, data, method). Performance: how to act with you (short or detailed, challenge or follow). A one-line cafe prompt gets a generic page; the same request with all three parts gets the right one. The room then names the missing part in three short prompts. Closing line: AI is not a vending machine. Source: Anthropic Academy, AI Fluency: Framework and Foundations, "A closer look at Description".

**Problem:** the client brief says "we need our own registration system". Asked to start, the agent builds a full app on guesses, and half of it is not what the client wanted.

**Targets**

- I can find the gaps in a client brief and ask about them. This means that I build what the client needs, not what I guessed.
- I can decide when a proposal needs a proof of concept. This means that I spend time proving only what is risky.
- I can write a PRD and a proposal from my own templates. This means that I start every client job the same professional way.

**Cycle 1: Reading a brief and the client call**

Everyone works on Brief B from the brief pack: the registration system they build from Day 8. The trainer plays Tanmia 360 in one group call.

| Exercise | Done when |
|---|---|
| 1. Read the brief alone, list every gap; ask the agent to find more, keep only the ones that change scope, cost or deadline | 5 questions, each tied to a gap |
| 2. Group client call (15 min): the room asks its questions, the trainer answers as Tanmia; everyone notes every answer | Answers recorded next to each question |
| Stretch: write the one question you would ask in a second call | The question and why it matters |

**Cycle 2: POC or no POC, and choosing the stack**

A proof of concept (POC) proves something can be built. It goes into a proposal only when the work is risky.

| Client asks for | POC? | Why |
|---|---|---|
| Arabic voice notes turned into text in a CRM | Yes | Unproven. A POC shows you can deliver it |
| Live sync with an old government system | Yes | Unknown API, high risk |
| An online store | No | Common work. Show past work instead |
| A registration form with an admin dashboard | No | CRUD. Any developer can build it |

| Exercise | Done when |
|---|---|
| 1. Classify six client requests as POC or no POC, one line of reason each | Six decisions, compared with a partner |
| 2. On better-t-stack.dev, assemble a stack for the registration system and one for the portfolio; justify every choice in one line | Two stacks, each choice justified |
| Stretch: Brief B hides one risky part. Find it and list what a 2-hour POC would prove | The POC's scope and its pass condition |

**Cycle 3: PRD and proposal templates**

| Exercise | Done when |
|---|---|
| 1. Build your PRD template (problem, users, pages, features with acceptance criteria, data, out of scope, risks); let the agent interview you about your portfolio, one question at a time, before it fills anything in | `PRD.md` with at least 5 acceptance criteria a test could check |
| 2. Build your proposal template (understanding, approach, scope, timeline, not included, what we need from you, after launch, POC if needed); write the proposal for the registration system using the call answers | `proposal.md` that answers every gap from Cycle 1, gives every feature an ID and a check, and opens with the client's problem, not a feature (why, how, what) |
| Stretch: ask the agent to read your proposal as a skeptical client and list three objections | Objections answered in the proposal |

Pricing is taught in the online phase, where trainees price this same proposal.

**AI in the workflow:** the agent finds gaps, interviews, drafts. The trainee decides scope and owns every promise.

**Ship it:** a `freelance-kit` repo holding the PRD and proposal templates, the portfolio PRD and the registration system proposal.

**Slop check:** [today's page](https://mosabsomaer.github.io/tamakkan/day-03/slop-check/). The answers are published here before the next session.

**Submit:** put your work in `day-03/<activity>/<your-github-username>/` and open a pull request. In Claude Code, ask: "submit my day 3 work".
