# A lint rule for raw values

CLAUDE.md asks the agent to use tokens. This rule makes the build refuse anything else.

1. Copy `no-raw-values.grit` to `.biome/plugins/no-raw-values.grit` in your project.
2. Add it to `biome.json`:

   ```json
   "plugins": ["./.biome/plugins/no-raw-values.grit"]
   ```

3. Turn the rule off for shadcn's own files, which use brackets on purpose: in `biome.json` `overrides`, the `components/ui/**` entry already sets `"linter": { "enabled": false }`.
4. Test it: write `text-[17px]` in a `.tsx` file and run `bun run check`. It must fail.

Biome 2.6 runs plugins on `.ts`, `.tsx` and `.css`, not on `.astro` markup. For `.astro` files add this to `package.json` scripts and run it with the lint:

```json
"check:tokens": "! grep -rnE '\\b(bg|text|border|rounded|p|px|py|m|gap|w|h)-\\[' src --include='*.astro' --exclude-dir=ui"
```

It prints the lines with raw values and fails; no output means it passed.
