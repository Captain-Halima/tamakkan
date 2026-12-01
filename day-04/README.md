# Day 4: Structure, your component library and a prototype

Brain Thought, Delegation: never let the agent build alone. You pick the parts (existing components, packages and skills), the agent puts the parts together. Name the level of delegation in the prompt (from "look and report" to "do it, don't tell me"), and set the scope, size, stop points and report format before it starts.

**Problem:** asked to build the home page from nothing, the agent invents its own buttons, cards and layout. The result is div soup with fixed widths that looks AI-made and breaks at 360px.

**Targets**

- I can build my component library in three layers: behaviour from Base UI or Radix, the look from shadcn/ui, my brand in tokens. This means that every part looks like me and works with the keyboard.
- I can find the parts an agent invented and swap them for real ones, with semantic HTML. This means that the structure makes sense to people, search engines and screen readers.
- I can build a prototype from existing components and packages. This means that the agent assembles proven parts instead of inventing weak ones.

**Cycle 1: Build your component library**

Teach first, from the shadcn creator's video on shadcn/ui, Base UI and UI SDK (redrawn as slides, not played): shadcn/ui gives defaults whose code you own; Base UI makes the part work; UI SDK (beta) goes one level down to behaviours an agent combines into parts. Every component is three layers: behaviour (Base UI or Radix: keyboard, focus, screen readers), the look (shadcn/ui, copied into your repo), and your design system on top (tokens for colour, radius and font).

| Exercise | Done when |
|---|---|
| 1. Pick your preset in shadcn/create (Base UI, your colour, radius and font) and apply it | Every shadcn part shows your colour, radius and font; parts that did not change are noted as invented for cycle 2 |
| 2. Have the agent build a project filter for the work page from shadcn parts, with the level of delegation in the prompt | It works with the keyboard only: Tab, arrows, Enter, Escape |
| Stretch: one part shadcn does not have, built on a Base UI primitive and styled with your tokens | It behaves like the other parts with the keyboard |

**Cycle 2: Upgrade the portfolio you already have**

Trainees continue on the portfolio they built on Day 3, now carrying their tokens from cycle 1. The trainer does each step live on their own portfolio first, then trainees do it on theirs.

| Exercise | Done when |
|---|---|
| 1. Read your portfolio's accessibility tree in the DevTools and list every part the agent invented | Every generic box that should be a button, link, nav or heading is on the list |
| 2. Have the agent swap each invented part for a library part you picked, with level 3 in the prompt; it arrives in your tokens | The tree shows a header, a nav, a main, one h1 and headings in order |
| Stretch: add one part from a motion library to your hero | It still works with the keyboard only |

**Cycle 3: The clickable prototype**

| Exercise | Done when |
|---|---|
| 1. Link every page with mock data from `projects.json`; add a Cal.com booking embed to the contact page (free plan) | A visitor can reach every page and book a test call |
| 2. "Latest work" from the public GitHub API with a plain fetch: loading, empty and error states drawn | Your real repos show; turning off the network shows the error state |
| Stretch: a partner does three tasks on your prototype; note where they hesitate | Three notes, one fix made |

**AI in the workflow:** the agent assembles from existing parts; the trainee checks the structure through the accessibility tree and every part with the keyboard.

**Ship it:** a clickable prototype built from existing components, covering every page of your portfolio and working at 360px.

**Slop check:** [today's page](https://mosabsomaer.github.io/tamakkan/day-04/slop-check/). The answers are published here before the next session.

**Submit:** put your work in `day-04/<activity>/<your-github-username>/` and open a pull request. In Claude Code, ask: "submit my day 4 work".
