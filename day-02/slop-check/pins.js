/* Slop check pins: click the page to pin a tell, pick what it is, get told instantly, then submit as a PR.
   Pins anchor to the element you click, so they survive any screen width.
   Needs zones.js (answer key). ?trainer shows the room's pins as a heatmap. */
(() => {
  const KEY = "slop-pins:" + location.pathname;
  const REPO = window.SLOP_REPO || "mosabsomaer/tamakkan"; // submissions become a PR here
  const ZONES = window.SLOP_ZONES || [], DECOYS = window.SLOP_DECOYS || [];
  const isTrainer = new URLSearchParams(location.search).has("trainer");
  const css = `
  #sp-bar{position:fixed;z-index:99999;left:50%;bottom:18px;transform:translateX(-50%);display:flex;gap:10px;align-items:center;
    background:#111;color:#fff;font:600 14px system-ui,sans-serif;padding:10px 12px 10px 18px;border-radius:999px;box-shadow:0 8px 30px #0006}
  #sp-bar button{font:inherit;border:0;border-radius:999px;padding:9px 16px;cursor:pointer}
  #sp-submit{background:#ffd166;color:#111} #sp-undo{background:#333;color:#fff} #sp-submit[disabled]{opacity:.35;cursor:default}
  body.sp-on, body.sp-on *{cursor:crosshair !important}
  #sp-layer{position:absolute;left:0;top:0;width:0;height:0;z-index:99998}
  .sp-pin{position:absolute;width:30px;height:30px;margin:-30px 0 0 -15px;background:#888;color:#fff;border-radius:50% 50% 50% 0;
    transform:rotate(-45deg);font:700 13px system-ui;display:grid;place-items:center;box-shadow:0 3px 10px #0005;pointer-events:auto;cursor:pointer;
    animation:sp-drop .28s cubic-bezier(.2,.9,.3,1.3)}
  .sp-pin>span{transform:rotate(45deg)}
  @keyframes sp-drop{from{opacity:0;translate:0 -24px}}
  .sp-pin.hit{background:#06a77d} .sp-pin.miss{background:#ef476f}
  .sp-note{position:absolute;z-index:99999;background:#fff;color:#111;border-radius:14px;padding:12px;width:270px;box-shadow:0 10px 36px #0005;font:14px/1.4 system-ui}
  .sp-note, .sp-note *, #sp-done div, #sp-done div *{color:#111;letter-spacing:normal;text-transform:none;text-align:left;line-height:1.4}
  #sp-done div{text-align:center} #sp-done div *{text-align:inherit}
  .sp-note p{margin:0 0 8px;font-weight:700;font-size:14px}
  .sp-note button.opt{display:block;width:100%;text-align:left;font:inherit;padding:9px 11px;margin:0 0 6px;border:2px solid #111;border-radius:9px;background:#fff;cursor:pointer}
  .sp-note button.opt:hover{background:#ffd166}
  .sp-note button.fine{border-style:dashed;color:#555}
  .sp-res{padding:2px 2px 0} .sp-res b{display:block;font-size:15px;margin-bottom:4px} .sp-note .sp-res.ok b{color:#06a77d} .sp-note .sp-res.no b{color:#d6264f}
  .sp-heat{position:absolute;width:44px;height:44px;margin:-22px 0 0 -22px;border-radius:50%;background:radial-gradient(#ef476fcc,#ef476f00 70%);pointer-events:none;mix-blend-mode:multiply}
  #sp-panel{position:fixed;z-index:99999;right:16px;top:16px;width:300px;background:#111;color:#fff;font:14px system-ui;padding:16px;border-radius:14px;box-shadow:0 10px 36px #0006}
  #sp-panel h4{margin:0 0 10px;font-size:15px} #sp-panel .row{display:flex;justify-content:space-between;gap:8px;padding:6px 0;border-top:1px solid #333}
  #sp-panel button{margin-top:10px;font:inherit;border:0;border-radius:8px;padding:8px 12px;cursor:pointer}
  #sp-done{position:fixed;z-index:100000;inset:0;background:#000a;display:grid;place-items:center}
  #sp-done div{background:#fff;color:#111;font:16px system-ui;padding:28px 32px;border-radius:18px;max-width:380px;text-align:center}
  #sp-done b{display:block;font-size:22px;margin-bottom:8px}
  #sp-gh{display:inline-block;background:#ffd166;color:#111;padding:10px 18px;border-radius:999px;font-weight:700;text-decoration:none;cursor:pointer}`;
  document.head.append(Object.assign(document.createElement("style"), { textContent: css }));

  const $ = (h) => { const t = document.createElement("template"); t.innerHTML = h.trim(); return t.content.firstChild; };
  const shuffle = (a) => [...a].sort(() => Math.random() - 0.5);
  const layer = $('<div id="sp-layer"></div>'); document.body.append(layer);
  const ui = (el) => el.closest("#sp-bar,#sp-panel,#sp-done,.sp-note,.sp-pin");

  // anchor = element path + position inside it, so a pin follows its element when the layout changes
  const path = (el) => { const p = []; while (el && el !== document.body) { p.unshift(el.tagName.toLowerCase() + ":" + ([...el.parentNode.children].indexOf(el) + 1)); el = el.parentElement; } return p.join(">"); };
  const resolve = (p) => { let el = document.body; for (const s of p.split(">")) { const [t, n] = s.split(":"); el = el?.children[n - 1]; if (!el || el.tagName.toLowerCase() !== t) return null; } return el; };
  const place = (pin) => { const el = resolve(pin.path); if (!el) return null; const r = el.getBoundingClientRect();
    return { x: r.left + scrollX + pin.fx * r.width, y: r.top + scrollY + pin.fy * r.height }; };
  // a pin is "in" a tell if its point lies inside that tell's box
  // zones can overlap (a chip inside a gradient hero), so a point can be inside several tells
  const zonesAt = (pin) => { const pt = place(pin); if (!pt) return [];
    return ZONES.filter((z) => [...document.querySelectorAll(z.sel)].some((el) => { const r = el.getBoundingClientRect();
      return pt.x >= r.left + scrollX && pt.x <= r.right + scrollX && pt.y >= r.top + scrollY && pt.y <= r.bottom + scrollY; })); };

  const draw = (list, cls = (p) => (p.ok === undefined ? "" : p.ok ? "hit" : "miss")) => {
    layer.replaceChildren();
    list.forEach((p, i) => { const pt = place(p); if (!pt) return;
      const d = $(`<div class="sp-pin ${cls(p)}" style="left:${pt.x}px;top:${pt.y}px"><span>${i + 1}</span></div>`);
      d.onclick = (e) => { e.stopPropagation(); if (!isTrainer) { document.querySelector(".sp-note")?.remove(); pins.splice(i, 1); redraw(); } }; layer.append(d); });
  };

  if (isTrainer) return trainer();

  let pins = [];
  const bar = $(`<div id="sp-bar"><span id="sp-count">Click the page to pin each tell</span><button id="sp-undo">Undo</button><button id="sp-submit" disabled>Submit</button></div>`);
  document.body.append(bar); document.body.classList.add("sp-on");
  const redraw = () => { draw(pins);
    const done = pins.filter((p) => p.ok !== undefined), right = done.filter((p) => p.ok).length;
    bar.querySelector("#sp-count").textContent = done.length ? `${right} of ${done.length} right` : "Click the page to pin each tell";
    bar.querySelector("#sp-submit").disabled = !done.length; };
  addEventListener("resize", redraw);

  document.addEventListener("click", (e) => {
    if (ui(e.target)) return;
    e.preventDefault(); e.stopPropagation();
    document.querySelector(".sp-note")?.remove();
    pins = pins.filter((p) => p.ok !== undefined); // drop a pin the trainee never labelled
    const el = e.target.closest("svg") || e.target; // an svg is one object
    const r = el.getBoundingClientRect();
    const pin = { path: path(el), fx: (e.clientX - r.left) / (r.width || 1), fy: (e.clientY - r.top) / (r.height || 1) };
    pins.push(pin); redraw();

    const zs = zonesAt(pin), labels = zs.map((z) => z.label);
    const opts = shuffle([...shuffle(labels).slice(0, 2), ...shuffle(DECOYS.filter((d) => !labels.includes(d)))].slice(0, 3));
    const note = $(`<div class="sp-note" style="left:${Math.min(e.pageX + 14, innerWidth - 290)}px;top:${e.pageY + 10}px"><p>What is wrong here?</p>
      ${opts.map((o) => `<button class="opt">${o}</button>`).join("")}<button class="opt fine">Looks fine</button></div>`);
    document.body.append(note);
    note.onclick = (ev) => { const b = ev.target.closest("button.opt"); if (!b) return;
      const pick = b.textContent, fine = b.classList.contains("fine");
      const zone = zs.find((z) => z.label === pick) || zs[0]; // the tell they named, else the first one here
      pin.label = pick; pin.rule = zone?.rule || null; pin.ok = zs.length ? labels.includes(pick) : fine;
      let head, body;
      if (zone && pin.ok) [head, body] = ["Yes, found one", `${zone.why}<br><b style="display:inline">Fix:</b> ${zone.fix}`];
      else if (zone && fine) [head, body] = ["There is a tell here", `${zone.label}. ${zone.why}`];
      else if (zone) [head, body] = ["Right spot, wrong name", `It is: ${zone.label}. ${zone.why}`];
      else if (fine) [head, body] = ["Correct, this part is clean", "Not every part is slop. Knowing what is fine matters too."];
      else [head, body] = ["Nothing wrong here", "This part is clean. Don't flag it."];
      note.innerHTML = `<div class="sp-res ${pin.ok ? "ok" : "no"}"><b>${head}</b>${body}</div>`;
      setTimeout(() => note.remove(), 5000); redraw(); };
  }, true);

  bar.querySelector("#sp-undo").onclick = () => { document.querySelector(".sp-note")?.remove(); pins.pop(); redraw(); };
  bar.querySelector("#sp-submit").onclick = () => {
    pins = pins.filter((p) => p.ok !== undefined);
    const right = pins.filter((p) => p.ok).length;
    const sub = { t: Date.now(), vw: innerWidth, score: `${right}/${pins.length}`, pins };
    localStorage.setItem(KEY, JSON.stringify([...JSON.parse(localStorage.getItem(KEY) || "[]"), sub])); // local copy
    const day = location.pathname.match(/day-\d+/)?.[0] || "day-XX";
    // GitHub's "new file" page, pre-filled. No write access? GitHub writes it to their fork and offers "Create pull request".
    // No username needed: the PR author says who it is. A unique file name means PRs never touch the same path.
    const id = new Date().toISOString().slice(0, 10) + "-" + Math.random().toString(36).slice(2, 8);
    const url = `https://github.com/${REPO}/new/main/${day}/slop-check/submissions?filename=${id}.json&value=${encodeURIComponent(JSON.stringify(sub, null, 1))}`;
    window.open(url, "_blank"); // inside the click, so popup blockers allow it
    document.body.classList.remove("sp-on");
    const m = $(`<div id="sp-done"><div><b>${right} of ${pins.length} right</b>GitHub opened in a new tab. Press <b style="display:inline;font-size:inherit">Commit changes</b>, then <b style="display:inline;font-size:inherit">Create pull request</b>.<br><br><a id="sp-gh" href="${url}" target="_blank" rel="noopener">Didn't open? Click here</a></div></div>`);
    document.body.append(m); bar.remove(); m.onclick = (e) => { if (e.target === m) m.remove(); }; // braces: returning false from onclick cancels the link
  };

  /* ---------- trainer view: heatmap + per-tell count ---------- */
  function trainer() {
    const subs = () => JSON.parse(localStorage.getItem(KEY) || "[]");
    const panel = $(`<div id="sp-panel"></div>`); document.body.append(panel);
    const render = () => {
      const all = subs(), pins = all.flatMap((s) => s.pins);
      layer.replaceChildren();
      pins.forEach((p) => { const pt = place(p); if (pt) layer.append($(`<div class="sp-heat" style="left:${pt.x}px;top:${pt.y}px"></div>`)); });
      const rows = ZONES.map((z) => { const n = all.filter((s) => s.pins.some((p) => zonesAt(p).includes(z))).length;
        return `<div class="row"><span>${z.rule}</span><b>${n}/${all.length}</b></div>`; }).join("");
      const noise = pins.filter((p) => !zonesAt(p).length).length;
      panel.innerHTML = `<h4>Room: ${all.length} submitted, ${pins.length} pins</h4>${rows}<div class="row"><span>Pins on clean parts</span><b>${noise}</b></div>
        <button id="sp-demo">Add 8 demo trainees</button> <button id="sp-clear">Clear</button>`;
      panel.querySelector("#sp-clear").onclick = () => { localStorage.removeItem(KEY); render(); };
      panel.querySelector("#sp-demo").onclick = () => { const out = subs();
        for (let i = 0; i < 8; i++) { const ps = ZONES.filter(() => Math.random() < 0.65).map((z) => ({ path: path(document.querySelector(z.sel)), fx: .2 + Math.random() * .6, fy: .2 + Math.random() * .6 }));
          if (Math.random() < .5) ps.push({ path: path(document.querySelector("footer")), fx: Math.random(), fy: .5 });
          out.push({ t: Date.now(), vw: innerWidth, pins: ps }); }
        localStorage.setItem(KEY, JSON.stringify(out)); render(); };
    };
    render(); addEventListener("resize", render);
  }
})();
