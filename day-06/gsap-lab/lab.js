gsap.registerPlugin(ScrollTrigger);

// Sentinels wrap control-bound values in the generated code: the highlighter turns them
// into marks, and they are stripped before the same string is executed.
const CH_OPEN = "\u0001", CH_CLOSE = "\u0002", BD_OPEN = "\u0004", BD_CLOSE = "\u0005";
const q = (s) => JSON.stringify(s);
const SCROLLER = "#preview";

const chapters = [
  {
    title: "to, from, fromTo",
    idea: "to() goes from where the box is to your values. from() starts at your values and comes back. fromTo() sets both ends.",
    controls: [
      { key: "method", label: "Method", type: "seg", options: ["to", "from", "fromTo"], value: "to" },
      { key: "x", label: "x", type: "range", min: -250, max: 250, step: 10, value: 200 },
    ],
    stage: () => `
      <div class="stage">
        <div class="track center">
          <div class="ghost"><span>CSS position, x: 0</span></div>
          <div class="box"></div>
        </div>
      </div>`,
    code: (c, v) =>
      c.method === "fromTo"
        ? `gsap.${v("method", "fromTo")}(".box",\n  { x: ${v("x", -c.x)} },\n  { x: ${v("x", c.x)}, duration: 1 }\n);`
        : `gsap.${v("method", c.method)}(".box", { x: ${v("x", c.x)}, duration: 1 });`,
  },
  {
    title: "Duration",
    idea: "duration is how many seconds the tween takes. Same move, different time.",
    controls: [{ key: "duration", label: "duration (s)", type: "range", min: 0.2, max: 3, step: 0.1, value: 1 }],
    stage: () => `
      <div class="stage">
        <div class="track"><div class="box"></div></div>
        <p class="caption">elapsed <b class="clock">0.00</b> s</p>
      </div>`,
    code: (c, v) => `gsap.to(".box", {\n  x: 400,\n  duration: ${v("duration", c.duration)}\n});`,
    after() {
      const box = document.querySelector("#preview .box");
      const clock = document.querySelector("#preview .clock");
      const tick = () => {
        const t = gsap.getTweensOf(box)[0];
        if (t) clock.textContent = t.time().toFixed(2);
      };
      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    },
  },
  {
    title: "Ease",
    idea: "The ease shapes the speed over time. The curve shows progress (up) against time (right).",
    controls: [
      {
        key: "ease", label: "ease", type: "select", value: "power2.out",
        options: ["none", "power1.out", "power2.out", "power4.out", "power2.in", "power2.inOut", "back.out", "elastic.out", "bounce.out"],
      },
    ],
    stage: (c) => {
      const f = gsap.parseEase(c.ease);
      const pts = [];
      for (let i = 0; i <= 120; i++) {
        const t = i / 120;
        pts.push(`${(t * 200).toFixed(1)},${(160 - f(t) * 160).toFixed(1)}`);
      }
      return `
      <div class="stage">
        <svg class="ease-svg" viewBox="-30 -50 250 250" style="align-self:center" aria-label="Ease curve">
          <path class="axis" d="M0 0 V160 H200" />
          <line x1="0" y1="0" x2="200" y2="0" stroke="#d9dce3" stroke-dasharray="4 4" />
          <polyline class="curve" points="${pts.join(" ")}" />
          <circle class="dot" r="6" cx="0" cy="160" />
          <text x="200" y="182" text-anchor="end">time</text>
          <text x="-8" y="4" text-anchor="end">1</text>
          <text x="-8" y="164" text-anchor="end">0</text>
        </svg>
        <div class="track"><div class="box"></div></div>
      </div>`;
    },
    code: (c, v) => `gsap.to(".box", {\n  x: 400,\n  duration: 1.5,\n  ease: ${v("ease", q(c.ease))}\n});`,
    after() {
      const box = document.querySelector("#preview .box");
      const dot = document.querySelector("#preview .dot");
      const tick = () => {
        const t = gsap.getTweensOf(box)[0];
        if (!t) return;
        dot.setAttribute("cx", t.progress() * 200);
        dot.setAttribute("cy", 160 - t.ratio * 160);
      };
      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    },
  },
  {
    title: "Stagger",
    idea: "stagger waits this many seconds between each box. One tween, six boxes.",
    controls: [{ key: "stagger", label: "stagger (s)", type: "range", min: 0, max: 0.3, step: 0.05, value: 0.1 }],
    stage: () => `
      <div class="stage">
        <div class="row6">${'<div class="box"></div>'.repeat(6)}</div>
      </div>`,
    code: (c, v) => `gsap.from(".box", {\n  y: 80,\n  opacity: 0,\n  duration: 0.6,\n  stagger: ${v("stagger", c.stagger)}\n});`,
  },
  {
    title: "Timeline and position",
    idea: "A timeline plays steps one after another. The position parameter moves one step earlier or later.",
    controls: [
      {
        key: "pos", label: "Step 2 position", type: "select", value: "+=0.2",
        options: ["(none)", "+=0.2", "+=0.5", "-=0.3", "<", "<0.2"],
      },
    ],
    stage: () => `
      <div class="stage">
        <div class="hero">
          <p class="title">Hello, GSAP</p>
          <div class="line"></div>
          <span class="button">Get started</span>
        </div>
        <div class="ruler" aria-label="Time ruler"></div>
      </div>`,
    code: (c, v) => {
      const pos = c.pos === "(none)" ? `) ${v("pos", "// none: after step 1")}` : `, ${v("pos", q(c.pos))})`;
      return `const tl = gsap.timeline({\n  defaults: { duration: 0.6 }\n});\n\ntl.from(".title", { y: 40, opacity: 0 })\n  .from(".line", { scaleX: 0 }${pos}\n  .from(".button", { y: 20, opacity: 0 });`;
    },
    after(tl) {
      const ruler = document.querySelector("#preview .ruler");
      const total = tl.duration();
      const pct = (t) => `${(t / total) * 100}%`;
      const names = [".title", ".line", ".button"];
      const lanes = tl.getChildren(false, true, false).map((t, i) =>
        `<div class="lane"><span>${names[i]}</span><div class="bar-area"><div class="bar${i === 1 ? " changed" : ""}" style="left:${pct(t.startTime())};width:${pct(t.duration())}"></div></div></div>`).join("");
      let ticks = "";
      for (let s = 0; s <= total + 1e-6; s += 0.5) ticks += `<span style="left:${pct(s)}">${s}s</span>`;
      ruler.innerHTML = `<div class="lanes">${lanes}<div class="head-wrap" style="position:absolute;inset:0 0 0 5.5em"><div class="head"></div></div></div><div class="ticks">${ticks}</div>`;
      const head = ruler.querySelector(".head");
      const tick = () => { head.style.left = pct(tl.time()); };
      gsap.ticker.add(tick);
      return () => gsap.ticker.remove(tick);
    },
  },
  {
    title: "ScrollTrigger start and end",
    idea: "start and end say where the trigger meets the scroller: \"top 80%\" means the box's top hits 80% down the pane.",
    scroll: true,
    controls: [
      { key: "start", label: "start", type: "select", value: "top 80%", options: ["top bottom", "top 80%", "top center", "top top", "center center"] },
      { key: "end", label: "end", type: "select", value: "bottom 20%", options: ["bottom top", "bottom 20%", "bottom center", "+=100", "+=300"] },
    ],
    note: () => "Scroll inside the right pane. The box turns solid while it is between start and end.",
    stage: () => `
      <div class="scroll-stage">
        <div class="spacer"><span class="scroll-hint">Scroll down in this pane <b>&darr;</b></span></div>
        <div class="st-row"><div class="box idle"><span class="off">inactive</span><span class="on">active</span></div></div>
        <div class="spacer end">The end of the page</div>
      </div>`,
    code: (c, v) => `ScrollTrigger.create({\n  trigger: ".box",\n  scroller: "${SCROLLER}",\n  start: ${v("start", q(c.start))},\n  end: ${v("end", q(c.end))},\n  toggleClass: "active",\n  markers: true\n});`,
  },
  {
    title: "scrub",
    idea: "scrub ties the animation to the scrollbar. Without it, toggleActions decide what plays at each marker.",
    scroll: true,
    controls: [
      { key: "scrub", label: "scrub", type: "seg", options: ["false", "true", "1"], value: "true" },
      {
        key: "actions", label: "toggleActions (onEnter onLeave onEnterBack onLeaveBack)", type: "select", value: "play none none reverse",
        options: ["play none none none", "play none none reverse", "play reverse play reverse", "restart none none none", "play pause resume reset"],
        show: (c) => c.scrub === "false",
      },
    ],
    note: (c) => c.scrub === "1"
      ? "scrub: 1 means the box takes 1 second to catch up with the scrollbar."
      : "Scroll inside the right pane, then scroll back up.",
    stage: () => `
      <div class="scroll-stage">
        <div class="spacer"><span class="scroll-hint">Scroll down in this pane <b>&darr;</b></span></div>
        <div class="st-row"><div class="box"></div></div>
        <div class="spacer end">The end of the page</div>
      </div>`,
    code: (c, v) => {
      const mode = c.scrub === "false"
        ? `    scrub: ${v("scrub", "false")},\n    toggleActions: ${v("actions", q(c.actions))},\n`
        : `    scrub: ${v("scrub", c.scrub)},\n`;
      return `gsap.to(".box", {\n  x: 400,\n  rotation: 360,\n  duration: 1,\n  scrollTrigger: {\n    trigger: ".box",\n    scroller: "${SCROLLER}",\n    start: "top 80%",\n    end: "top 20%",\n${mode}    markers: true\n  }\n});`;
    },
  },
  {
    title: "pin",
    idea: "pin holds the section still while you scroll through end. pinSpacing adds room so the next content waits.",
    scroll: true,
    controls: [
      { key: "pin", label: "pin", type: "seg", options: ["false", "true"], value: "true" },
      { key: "spacing", label: "pinSpacing", type: "seg", options: ["true", "false"], value: "true", show: (c) => c.pin === "true" },
    ],
    note: (c) => c.pin === "true" && c.spacing === "true"
      ? "The striped area is the pin spacing: padding GSAP adds, as tall as end (400px)."
      : c.pin === "true" ? "No spacing: the next content scrolls up over the pinned panel." : "Scroll inside the right pane.",
    stage: () => `
      <div class="scroll-stage">
        <div class="spacer"><span class="scroll-hint">Scroll down in this pane <b>&darr;</b></span></div>
        <section class="panel"><p>.panel</p><div class="box"></div></section>
        <div class="after">Next section. <span class="legend"><i></i> striped = pin spacing</span></div>
      </div>`,
    code: (c, v) => {
      const spacing = c.pin === "true" ? `    pinSpacing: ${v("spacing", c.spacing)},\n` : "";
      return `gsap.to(".panel .box", {\n  x: 400,\n  rotation: 360,\n  scrollTrigger: {\n    trigger: ".panel",\n    scroller: "${SCROLLER}",\n    start: "top top",\n    end: "+=400",\n    scrub: true,\n    pin: ${v("pin", c.pin)},\n${spacing}    markers: true\n  }\n});`;
    },
  },
  {
    title: "Reduced motion",
    idea: "Some people turn motion off in their OS. gsap.matchMedia runs a calmer version for them.",
    controls: [
      { key: "sim", label: "Motion setting", type: "seg", options: ["OS setting", "no-preference", "reduce"], value: "OS setting" },
      { key: "calm", label: "When reduced", type: "seg", options: ["fade", "nothing"], value: "fade" },
    ],
    note: (c) => c.sim === "OS setting"
      ? "Following your real OS setting."
      : `Simulating "${c.sim}": the lab swaps the queries for ones that always or never match. On your site the OS decides.`,
    stage: () => {
      const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
      return `
      <div class="stage">
        <div class="cards">${["Design", "Build", "Ship"].map((t) => `<div class="card"><b></b><span>${t}</span></div>`).join("")}</div>
        <p class="os">This computer: <b>${reduced ? "reduce" : "no-preference"}</b></p>
      </div>`;
    },
    code: (c, v) => {
      const calm = c.calm === "fade"
        ? `    gsap.from(".card", { opacity: 0 });\n    ${v("calm", "return;")}`
        : `    ${v("calm", "return;")}`;
      return `const mm = gsap.matchMedia();\n\nmm.add({\n  motion: ${v("sim", q("(prefers-reduced-motion: no-preference)"))},\n  reduce: ${v("sim", q("(prefers-reduced-motion: reduce)"))}\n}, (context) => {\n  if (context.conditions.reduce) {\n${calm}\n  }\n  gsap.from(".card", {\n    x: -300, rotation: -15, opacity: 0, stagger: 0.15\n  });\n});`;
    },
    exec(src, c) {
      if (c.sim === "OS setting") return src;
      const reduce = c.sim === "reduce";
      return src
        .replace(q("(prefers-reduced-motion: no-preference)"), q(reduce ? "not all" : "all"))
        .replace(q("(prefers-reduced-motion: reduce)"), q(reduce ? "all" : "not all"));
    },
  },
];

const $ = (s) => document.querySelector(s);
const preview = $("#preview");
const codeEl = $("#code code");
const state = {
  i: 0,
  changed: null,
  cfg: chapters.map((ch) => Object.fromEntries(ch.controls.map((c) => [c.key, c.value]))),
  ctx: null,
  handle: null,
  cleanup: [],
};

function generate(ch, cfg, changed) {
  const v = (key, text) => (key === changed ? CH_OPEN + text + CH_CLOSE : BD_OPEN + text + BD_CLOSE);
  return ch.code(cfg, v);
}

function highlight(src) {
  const esc = src.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;");
  return esc
    .replace(/(\/\/[^\n\u0002\u0005]*)|("[^"\n]*")|\b(const|let|if|return|true|false)\b|(-?\b\d+(?:\.\d+)?)/g,
      (m, c, s, k, n) => `<span class="${c ? "c" : s ? "s" : k ? "k" : "n"}">${m}</span>`)
    .replace(/\u0001/g, "<mark>").replace(/\u0002/g, "</mark>")
    .replace(/\u0004/g, '<span class="bound">').replace(/\u0005/g, "</span>");
}

const strip = (s) => s.replace(/[\u0001\u0002\u0004\u0005]/g, "");

function teardown() {
  state.cleanup.forEach((fn) => fn());
  state.cleanup = [];
  if (state.handle && state.handle.revert && !state.handle.getChildren) state.handle.revert();
  if (state.ctx) state.ctx.revert();
  state.ctx = state.handle = null;
}

function run() {
  teardown();
  const ch = chapters[state.i];
  const cfg = state.cfg[state.i];
  preview.scrollTop = 0;
  preview.innerHTML = ch.stage(cfg);
  const raw = generate(ch, cfg, state.changed);
  codeEl.innerHTML = highlight(raw);
  $("#note").textContent = ch.note ? ch.note(cfg) : "";

  let src = strip(raw);
  if (ch.exec) src = ch.exec(src, cfg);
  const fn = new Function("gsap", "ScrollTrigger",
    `${src}\nreturn typeof tl !== "undefined" ? tl : typeof mm !== "undefined" ? mm : null;`);
  state.ctx = gsap.context(() => { state.handle = fn(gsap, ScrollTrigger); });
  if (ch.after) {
    const done = ch.after(state.handle, cfg);
    if (done) state.cleanup.push(done);
  }
  if (ch.scroll) ScrollTrigger.refresh();
}

function fmt(c, raw) {
  const decimals = (String(c.step).split(".")[1] || "").length;
  return Number(Number(raw).toFixed(decimals));
}

function syncVisibility() {
  const cfg = state.cfg[state.i];
  chapters[state.i].controls.forEach((c) => {
    const node = document.querySelector(`[data-ctl="${c.key}"]`);
    if (node) node.hidden = c.show ? !c.show(cfg) : false;
  });
}

function set(key, value) {
  state.cfg[state.i][key] = value;
  state.changed = key;
  syncVisibility();
  run();
}

function renderControls() {
  const box = $("#controls");
  box.innerHTML = "";
  const cfg = state.cfg[state.i];
  chapters[state.i].controls.forEach((c) => {
    const wrap = document.createElement("div");
    wrap.className = "ctl";
    wrap.dataset.ctl = c.key;
    const id = `ctl-${c.key}`;
    if (c.type === "range") {
      wrap.innerHTML = `<label for="${id}">${c.label}</label><div class="row"><input type="range" id="${id}" min="${c.min}" max="${c.max}" step="${c.step}" value="${cfg[c.key]}"><output>${cfg[c.key]}</output></div>`;
      const input = wrap.querySelector("input");
      const out = wrap.querySelector("output");
      let byPointer = false;
      input.addEventListener("pointerdown", () => { byPointer = true; });
      input.addEventListener("input", () => {
        const val = fmt(c, input.value);
        out.textContent = val;
        set(c.key, val);
      });
      input.addEventListener("change", () => { if (byPointer) input.blur(); byPointer = false; });
    } else if (c.type === "select") {
      wrap.innerHTML = `<label for="${id}">${c.label}</label><select id="${id}">${c.options.map((o) => `<option${o === cfg[c.key] ? " selected" : ""}>${o}</option>`).join("")}</select>`;
      const sel = wrap.querySelector("select");
      sel.addEventListener("change", () => { set(c.key, sel.value); sel.blur(); });
    } else {
      wrap.innerHTML = `<span class="lbl" id="${id}">${c.label}</span><div class="seg" role="group" aria-labelledby="${id}">${c.options.map((o) => `<button type="button" aria-pressed="${o === cfg[c.key]}">${o}</button>`).join("")}</div>`;
      wrap.querySelectorAll("button").forEach((b) => b.addEventListener("click", () => {
        wrap.querySelectorAll("button").forEach((x) => x.setAttribute("aria-pressed", String(x === b)));
        set(c.key, b.textContent);
      }));
    }
    box.append(wrap);
  });
  syncVisibility();
}

function go(i) {
  state.i = (i + chapters.length) % chapters.length;
  state.changed = null;
  const ch = chapters[state.i];
  $("#title").innerHTML = `<span class="num">${state.i + 1}</span>${ch.title}`;
  $("#idea").textContent = ch.idea;
  document.title = `${state.i + 1}. ${ch.title} | GSAP Lab`;
  document.querySelectorAll("#nav button").forEach((b, n) => b.setAttribute("aria-current", String(n === state.i)));
  history.replaceState(null, "", `#${state.i + 1}`);
  renderControls();
  run();
}

$("#nav").innerHTML = chapters.map((ch, n) => `<button type="button" title="${ch.title}" aria-label="Chapter ${n + 1}: ${ch.title}">${n + 1}</button>`).join("");
document.querySelectorAll("#nav button").forEach((b, n) => b.addEventListener("click", () => go(n)));
$("#replay").addEventListener("click", run);

addEventListener("keydown", (e) => {
  if (e.metaKey || e.ctrlKey || e.altKey) return;
  const inField = e.target.matches("input, select, textarea");
  if (!inField && e.key === "ArrowRight") { e.preventDefault(); go(state.i + 1); }
  else if (!inField && e.key === "ArrowLeft") { e.preventDefault(); go(state.i - 1); }
  else if (e.key === "r" || e.key === "R") { if (!e.target.matches("textarea, input[type=text]")) run(); }
});

go(Math.max(0, Math.min(chapters.length - 1, (parseInt(location.hash.slice(1), 10) || 1) - 1)));
