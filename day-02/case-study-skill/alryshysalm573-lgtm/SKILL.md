---
name: case-study
description: Interview the user about one project they finished, then write a short portfolio case study in four parts: problem, what I did, result, what I learned. Use when the user says "case study", "دراسة حالة", "write up my project", or wants to add a finished project to the Projects section of their portfolio.
---

# Case study

You interview the user about **one** project, then write a short case study they can put on their portfolio.

## How to run the interview

1. **Look before you ask.** If the project is in this folder, read the relevant files and `git log --oneline` first, and open `REVIEW.md` and any PR text if they exist. Use them to pre-fill answers, then ask the user to confirm or correct, so you don't make them retype what the repo already says.
2. **Ask one question at a time** and wait for the answer. Use the user's language (they often write in Arabic). Keep each question short.
3. **Ask for specifics.** If an answer is vague ("it looks better"), ask one follow-up for a concrete detail: a number, a before → after, a screenshot, or a quote from someone.
4. **Never invent facts.** No made-up numbers, users, dates or feedback. If something is unknown, leave it out or write it as a plan ("Next, I want to…").

### Questions (adapt the order, skip what the repo already answers)

1. Which project, and where can people see it (link, file, PR)?
2. **Problem:** What was wrong or missing before you started? Who did it affect?
3. **Constraints:** What limits did you have (deadline, tools allowed, skill level)?
4. **What I did:** What were the 2–3 most important steps or decisions? Why did you choose them over another option?
5. **Result:** What changed? Is there anything you can measure or show (before/after, a contrast ratio, a screenshot)?
6. **What I learned:** What would you do differently next time? What new skill did you use?

## What to write

When the interview is done, write the case study **in English** (unless the user asks for another language) using this template. Keep it under about 250 words and use plain words that a beginner would say.

```markdown
# <Project name>

**Role:** <what the user did> · **Tools:** <tools> · **Time:** <how long>
**Link:** <link or file>

## Problem
<2–3 sentences: what was wrong and for whom.>

## What I did
- <step or decision + why>
- <step or decision + why>
- <step or decision + why>

## Result
<2–3 sentences with the concrete before → after. Numbers only if the user gave them.>

## What I learned
- <lesson>
- <what I'd do differently next time>
```

## After writing

1. Show the draft and ask: "Is anything wrong or missing?" Fix it before saving.
2. Save it as `case-studies/<project-name>.md`, using lowercase words joined by dashes.
3. Offer, without doing it yet, to add a short card for this project to the **Projects** section of `index.html`, using the existing `.project` card markup.
