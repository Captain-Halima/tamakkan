# Hero review: Day 1 (`index.html`)

Scope: the hero section only (`<section class="hero">` in `index.html` and the "الواجهة" block in `style.css`).
I checked it in the code and in screenshots at 1280px (desktop) and 375px (mobile). No code was changed.

## Findings

### 1. The headline doesn't say who this is
- **Problem:** The biggest text on the page is "PORTFOLIO", a generic word that fits anyone's site. The name "Salem Al-Rishi" is only inside a visually hidden `.sr-only` span. Sighted visitors see it only in small type in the nav bar.
- **Reason:** Visitors decide in a few seconds whether to keep reading, and their first question is "whose site is this?". The headline is short (2 words), which is good, but it uses that space on a label instead of on the person.

### 2. No visual in the hero
- **Problem:** The hero is text only: title, two lines, stats and buttons. The only photo (`images/salem.jpg`) appears further down, in the About section.
- **Reason:** A face builds trust and makes the page memorable. For a trainer, whose work is standing in front of people, a photo is part of the message. Without one, the first screen looks like a template.

### 3. Half of the hero is empty on desktop
- **Problem:** At 1280px, all content sits in the left column (about 530px wide inside the 960px container). The right half is empty blue.
- **Reason:** The layout looks unfinished, as if something failed to load. The space is wasted at the exact place where the eye lands first.

### 4. The "350+" stat is vague
- **Problem:** "350+ people trained or reached" adds about 200 trainees (Tamouh Camp) to about 150 talk attendees (Bidayat Wa'i).
- **Reason:** Training someone and giving them a talk are different results. Anyone who checks the timeline will see that the numbers were merged, and it looks inflated. It is the first number on the page, so it sets how much the reader trusts the other numbers.

### 5. Mobile layout breaks awkwardly
- **Problem:** At 375px:
  - "TRAINER · ENGINEER · WEB DEVELOPER" wraps with "DEVELOPER" alone on the second line, split from "WEB".
  - The stats wrap as one item on top ("350+") and two below, so the row looks uneven.
  - The two buttons stack with different widths.
- **Reason:** The extra `letter-spacing: 0.15em` makes the roles line too long for a phone, and nothing controls where it breaks. Flex items size themselves to their label text, so the rows don't line up. On mobile, the hero is the whole first screen, so these breaks are the first impression.

### 6. Screen readers read the title as two words
- **Problem:** Each title line is a `display: block` span, so the heading is read as "Salem Al-Rishi's port folio".
- **Reason:** The `.sr-only` name was added to make the heading meaningful for screen-reader users, but the split word breaks it again.

### 7. Redundant elements
- **Problem:**
  - `<div class="hero-text">` has no CSS. It is left over from a two-column layout that was removed.
  - The `.hello` rule sits in the hero block of `style.css` but is no longer used in the hero, only in the Contact section.
  - The contact section still says "You made it to the end! 🎉". It used to answer a hero note ("My contact is at the end, keep scrolling") that was deleted.
- **Reason:** Leftover code makes the files harder to read and learn from. The orphaned contact line answers a sentence the visitor never saw.

## Contrast check (WCAG 2.1)

The Day 1 hero background is `--blue-dark` `#155D7F`. Contrast passes:

| Text | Colors | Ratio | Needed | Result |
|---|---|---|---|---|
| Body text, roles, stat labels | cream `#FBF6EA` on `#155D7F` | 6.7:1 | 4.5:1 | Pass (AA) |
| Stat numbers (44.8px, large text) | yellow `#F5C542` on `#155D7F` | 4.5:1 | 3:1 | Pass (AA) |
| Yellow button label | ink `#1F2A33` on yellow `#F5C542` | about 10:1 | 4.5:1 | Pass (AAA) |

**Risk for a redesign:** on the lighter brand blue `#1E7BA6`, the numbers change:

| Text | Ratio on `#1E7BA6` | Result |
|---|---|---|
| Cream text | 4.39:1 | Passes only as large text (24px or more, or 19px bold). Fails at normal size. |
| Yellow text | 2.92:1 | Fails at every size. |

So a hero on `#1E7BA6` needs all text set as large text, and yellow only as a background behind dark text.
