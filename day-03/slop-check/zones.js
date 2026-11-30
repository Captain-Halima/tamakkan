// Answer key for Day 3, used for instant feedback. Zones may overlap (everything in the hero sits on the grid and glow).
// Merged: ai-color-palette + gradient-text are the same words on the page, so one answer.
// Left out: overused-font (Space Grotesk on the whole page has no single spot to pin).
window.SLOP_ZONES = [
  { sel: ".grad", rule: "gradient-text", label: "Gradient text on the headline",
    why: "Cyan to purple text is the default AI palette, and gradient fill makes words harder to read.", fix: "One solid colour. Make it stand out with weight or size." },
  { sel: ".hero, .btn", rule: "dark-glow", label: "Glowing halo and glowing button",
    why: "A neon glow on a dark background is the stock 'tech' look.", fix: "Drop the glow. Use contrast and spacing instead." },
  { sel: ".hero", rule: "codex-grid-background", label: "Faint grid lines behind the section",
    why: "A hairline grid behind the hero is a template background that adds nothing.", fix: "A plain background." },
  { sel: ".hello", rule: "blinking-cursor", label: "Fake terminal with a blinking cursor",
    why: "A blinking caret promises you can type, and you can't.", fix: "Remove it, or say who you are in plain words." },
  { sel: ".marquee", rule: "marquee", label: "Logos or words scrolling forever",
    why: "A strip that never stops moving pulls the eye and says little.", fix: "A short static list, or show the tools inside real projects." }
];
// Wrong answers: tells that are NOT on this page
window.SLOP_DECOYS = ["Purple to blue background", "Icon tile above each heading", "Small pill label above the headline",
  "Thick coloured left border on cards", "Text too small to read", "Everything centred", "Emoji used as icons"];
