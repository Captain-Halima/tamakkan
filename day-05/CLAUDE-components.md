# Components rules: starter for your CLAUDE.md

Copy this section into your project's CLAUDE.md and change it to fit your site.

## Components
- Colours, sizes and radii come from the tokens in src/styles/global.css.
  No hex codes, no raw px, no arbitrary values like text-[17px].
- Project cards use ProjectCard (src/components/ProjectCard.astro).
  Tags use Tag. Sections use Section.
- Props are typed with `interface Props`. No inline styles.
- A new section reuses these components first.
- Projects live in src/content/projects/, checked by the schema in src/content.config.ts.

## Check
- `grep -rEn '#[0-9a-fA-F]{3,8}' src --exclude-dir=ui --exclude-dir=assets` prints nothing.
- `grep -rn '\-\[' src --exclude-dir=ui` prints nothing.
