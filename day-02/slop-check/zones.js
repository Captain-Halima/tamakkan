// Answer key for Day 2, used for instant feedback. Zones may overlap (the chip sits inside the hero).
// Left out: overused-font (Inter on the whole page has no single spot to pin).
window.SLOP_ZONES = [
  { sel: ".hero", rule: "ai-color-palette", label: "Purple to blue gradient",
    why: "The purple-blue gradient is the default AI palette.", fix: "Pick one brand colour and a calm neutral background." },
  { sel: ".chip", rule: "hero-eyebrow-chip", label: "Small pill label above the headline",
    why: "An uppercase pill above a huge headline is a template move.", fix: "Drop it, or say something real in the headline." },
  { sel: ".dot", rule: "pulsing-dot", label: "Dot that pulses forever",
    why: "A pulsing green dot implies live data, and there is none.", fix: "Remove it unless it reflects a real status." },
  { sel: ".hero h1, .hero p", rule: "marketing-buzzword", label: "Buzzwords: cutting-edge, empower",
    why: "Words like cutting-edge and empower say nothing about the work.", fix: "Say what you build and for whom, in plain words." },
  { sel: ".service .icon", rule: "icon-tile-stack", label: "Icon tile above each card heading",
    why: "A rounded icon tile stacked over every heading is the stock card.", fix: "Lead with the heading. Use an icon only when it adds meaning." },
  { sel: ".quote", rule: "side-tab", label: "Thick coloured left border on cards",
    why: "The thick side stripe on rounded cards is a common AI tell.", fix: "A plain quote with the name underneath." }
];
// Wrong answers: tells that are NOT on this page
window.SLOP_DECOYS = ["Everything centred", "Glowing card shadows", "Gradient text on the headline",
  "Text too small to read", "Emoji used as icons", "Bounce animation on buttons", "Stripes behind a section"];
