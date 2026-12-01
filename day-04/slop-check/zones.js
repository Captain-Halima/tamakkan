// Answer key for Day 4, used for instant feedback. Zones may overlap (the headline carries two tells, the beige is pinned on the hero, its biggest open patch, so the rest of the page keeps clean spots).
// Merged: overused-font (Fraunces) goes with italic-serif-display, same words on the page.
window.SLOP_ZONES = [
  { sel: ".hero h1", rule: "italic-serif-display", label: "Big italic serif headline",
    why: "A huge italic Fraunces headline is the stock 'tasteful studio' look AI reaches for.", fix: "An upright face at a normal weight. Let the words do the work." },
  { sel: ".hero h1", rule: "oversized-h1", label: "Headline is far too big",
    why: "A whole sentence at 72px fills the first screen and shouts.", fix: "Cap it near 48px and cut the sentence shorter." },
  { sel: ".kicker", rule: "hero-eyebrow-chip", label: "Tiny uppercase label above the headline",
    why: "A small tracked label over every heading is template filler; it repeats what the heading says.", fix: "Drop it. If it matters, put it in the sentence." },
  { sel: ".num", rule: "numbered-section-labels", label: "Numbers 01, 02, 03 above each section",
    why: "Numbering sections adds no meaning; the visitor isn't following steps.", fix: "Remove the numbers. The headings are enough." },
  { sel: ".hero", rule: "cream-palette", label: "Warm beige background",
    why: "Cream and brown is the default 'warm and premium' palette.", fix: "White or a colour from the client's own brand." }
];
// Wrong answers: tells that are NOT on this page
window.SLOP_DECOYS = ["Purple to blue background", "Gradient text on the headline", "Glowing halo behind a button", "Icon tile above each heading",
  "Thick coloured left border on cards", "Emoji used as icons", "Fake terminal with a blinking cursor", "Logos scrolling forever"];
