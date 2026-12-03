# Day 6: Immersive motion with GSAP

Brain Thought: one memorable thing. The best sites each have one moment a visitor describes to a friend (United Carriers' globe), not ten effects that blur into "nice". Name the idea of your portfolio in one sentence, choose the one moment that shows it, cut what competes, and test it on a phone. Today's pinned section is that moment.

**Problem:** every portfolio in the room now looks clean and the same. The gallery's best sites each have one thing a visitor remembers. The trainer's scroll animation moves `top` and `width`, ignores reduced motion and drops frames on a phone.

**Targets**

- I can sequence motion with GSAP timelines. This means that motion guides the visitor instead of decorating.
- I can tell a scroll story with ScrollTrigger within a performance budget. This means that the experience works on a phone, not only on my laptop.
- I can direct the agent through visual work it cannot see. This means that I steer by screenshots and recordings, not by reading code.

**Cycle 1: Motion with GSAP**

| Exercise | Done when |
|---|---|
| 1. A hero entrance timeline with staggered steps, wrapped in `gsap.matchMedia` for reduced motion | It plays on load; with reduced motion turned on, nothing big moves |
| 2. A page transition between two of your pages, in your own style; steer with screen recordings | The transition plays both ways; with reduced motion it becomes a simple fade |
| Stretch: a project image grows from its card into the next page's header | The image moves instead of fading |

**Cycle 2: Scroll stories with ScrollTrigger**

| Exercise | Done when |
|---|---|
| 1. Read a React Bits GSAP component (ScrollFloat or ScrollReveal), then rebuild it with no React in an .astro script tag on a project page | You explain it without the agent; it plays both ways and stays still with reduced motion |
| 2. Recreate one scroll interaction from a portfolio you admire in your own style, animating only `transform` and `opacity` | Lighthouse performance 90+ on mobile with every animation in place |
| Stretch: split the hero heading with SplitText for a masked reveal | A screen reader still reads the heading as one line |

**Cycle 3: The lab page**

| Exercise | Done when |
|---|---|
| 1. A `/lab` page with one experiment of your own, built in short loops: describe, screenshot, judge, adjust | Five loops recorded with a screenshot each |
| 2. Decide: does the experiment earn a place on the home page? Write the reason | The decision and reason in the PRD |
| Stretch: build the experiment as a Three.js scene, loaded only when it scrolls into view | The page loads without waiting for it |

**AI in the workflow:** the agent writes the motion code; the trainee steers by screenshots and recordings and checks frame rate and performance.

**Ship it:** one immersive section that respects reduced motion and keeps mobile performance at 90+, and a lab page with one experiment and the decision on it.

**Slop check:** [today's page](https://mosabsomaer.github.io/tamakkan/day-06/slop-check/). The answers are published here before the next session.

**Submit:** put your work in `day-06/<activity>/<your-github-username>/` and open a pull request. In Claude Code, ask: "submit my day 6 work".
