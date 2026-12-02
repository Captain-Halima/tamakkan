// Answer key for Day 5, used for instant feedback. Matches answer-key.md (4 detector tells, one pin each; the note-in-a-card nesting is covered by the side-tab pin).
// The shadow tell is pinned on the Contact panel so the hero and work grid keep their own pins.
window.SLOP_ZONES = [
  { sel: "#work .grid", rule: "nested-cards", label: "Cards inside a card",
    why: "Each project card sits inside a bordered, shadowed panel: depth with no meaning.", fix: "One level. Drop the outer panel and group with spacing." },
  { sel: "#contact", rule: "gpt-thin-border-wide-shadow", label: "Hairline border plus a wide soft shadow",
    why: "Every panel and card gets a 1px border and a big blurred shadow: the default AI card.", fix: "Pick one: a border or a small shadow, and only where it separates things." },
  { sel: "#about .note", rule: "side-tab", label: "Thick blue left border on a rounded box",
    why: "The coloured side stripe is a stock 'callout' tell, and it clashes with the rounded corners.", fix: "No stripe. If it matters, say it in a heading or bold the sentence." },
  { sel: "main > .panel:first-child h1", rule: "flat-type-hierarchy", label: "Headings barely bigger than the text",
    why: "h1 22px, h2 20px, h3 18px against 17px body: nothing stands out, nothing groups.", fix: "A real scale, each step x1.25 or more: 16, 20, 25, 31, 39." }
];
// Wrong answers: tells that are NOT on this page
window.SLOP_DECOYS = ["Purple to blue background", "Gradient text on the headline", "Glowing halo behind a button", "Big italic serif headline",
  "Emoji used as icons", "Numbers 01, 02, 03 above each section", "Warm beige background", "Logos scrolling forever"];
// Easy mode: list the tells up front, with a Hint button per tell (decided 2026-12-02: the Day 4 check took most trainees 5 to 11 minutes).
window.SLOP_EASY = true;
