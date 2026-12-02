# Day 5: Design system, components, content and taste

Brain Thought, Discernment (التمييز): build timeless, not trendy. Discernment is the other side of Description (Day 3): Description is what you ask for, Discernment checks what comes back, against the same 3Ps. Product: is the output good and right for the client? Process: how did the AI get there, and are there gaps in its reasons? Performance: how did it behave with you, did it follow your rules and listen? (Anthropic Academy, AI Fluency: Framework and Foundations, Dakan, Feller and Anthropic, CC BY-NC-SA 4.0.) Example: asked for drink icons for a Tripoli cafe, the AI adds a beer mug; asked for a phone field with a country picker, it shows Israel's flag. It does not know the client's beliefs, so the check is yours. The design focus stays: trends spread fast and die fast, and AI copies whatever is popular. Judge every style choice by what the client needs, not by what is in fashion this month.

**Slop check:** runs in easy mode from Day 5. The tells are listed up front, each with a Hint button that scrolls to its section and outlines it; hints are counted in the submission, next to undos.

**Problem:** Day 4 gave every trainee the component library's default look. Their Day 2 prototype had their own look. Most project pages are still missing or empty. (The room is split: about a quarter finished at the trainer's level, most set up Astro and shadcn but built no pages.)

**Shape of the day:** one exercise per cycle with two parts done at once. A trainee with no pages builds the page while doing the cycle's new task; a trainee who is done does the new task on what they have. Every exercise is on the trainee's own portfolio, not a side project.

**Targets**

- I can define design tokens and apply them through the theme. This means that changing the look is one edit, not fifty.
- I can build reusable components and keep content in one typed file. This means that one change updates every place it is used.
- I can build a page per project from one data file. This means that every project card opens its own page.

**Cycle 1: Your look in one theme file**

| Exercise | Done when |
|---|---|
| 1. Home page built or cleaned with the Day 2 prototype's look (the agent reads the prototype and writes shadcn tokens into `global.css`), with a type scale picked on type-scale.com (new today; palette, spacing and radius were set on Day 4) | Every page you have loads in your look |
| 2. Every raw value swapped for a token | The bracket check (`grep -rnE '(bg\|text\|rounded\|p\|px\|py\|gap)-\[' src --exclude-dir=ui`) prints nothing |
| Stretch: dark mode, same token names, other values | The toggle restyles with no component edits |

**Cycle 2: Components and content**

| Data | Where it belongs | Why |
|---|---|---|
| Projects | One typed `.ts` file in the repo | Changes with the code, checked by the type |
| Reviews, applications | Database | Written by visitors |
| Payment key | `.env`, never committed | Secret |
| Instagram posts | Fetched live | Someone else changes them |

| Exercise | Done when |
|---|---|
| 1. Projects section from one data file and a `ProjectCard` | Adding a project is one edit in the data file |
| 2. `Header` and `Footer` as components, plus the Biome GritQL lint rule (`day-05/repo/biome-rule`); `build` becomes `astro check && astro build` | `text-[17px]` fails the check; a wrong type stops the build |
| Stretch: a tag filter on the projects list, state in the URL | A filtered URL can be shared |

Biome 2.6 runs GritQL plugins on `.ts`, `.tsx` and `.css`, not on `.astro` markup; the repo folder has a grep script for `.astro`.

**Cycle 3: A page for every project** (exercise only, no teaching or demo)

| Exercise | Done when |
|---|---|
| 1. A page for every project from the data file (`[slug].astro`, built statically) | Every project card opens its page |
| 2. Each page says what the project is, what you built, and links to it | Every page opens on a phone at 360px |
| Stretch: review your hero against the slop tells from the daily checks | Every tell fixed or kept with a reason |

**AI in the workflow:** the agent moves the prototype's look into tokens and builds the project pages from the data file; the lint rule and `astro check` hold it to the rules.

**Ship it:** the portfolio with its own theme, shared components, every project from one typed file, and a page per project.

**Slop check:** [today's page](https://mosabsomaer.github.io/tamakkan/day-05/slop-check/). The answers are published here before the next session.

**Submit:** put your work in `day-05/<activity>/<your-github-username>/` and open a pull request. In Claude Code, ask: "submit my day 5 work".
