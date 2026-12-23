import { heroEngineer, carrier, sitter, calm } from "./engineer.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// ---------------------------------------------------------------- light and dark
const root = document.documentElement;
const themeButton = $(".theme");
const systemDark = matchMedia("(prefers-color-scheme: dark)");
const isDark = () => (root.dataset.theme ? root.dataset.theme === "dark" : systemDark.matches);
const label = () => {
  themeButton.textContent = isDark() ? "Light" : "Dark";
  themeButton.setAttribute("aria-label", isDark() ? "Light mode" : "Dark mode");
};
themeButton.hidden = false;
label();
systemDark.addEventListener("change", label);
themeButton.addEventListener("click", () => {
  root.dataset.theme = isDark() ? "light" : "dark";
  try { localStorage.setItem("theme", root.dataset.theme); } catch {}
  label();
});

// ---------------------------------------------------------------- the engineer
const hero = $("#engineer");
if (hero) heroEngineer(hero);

const seen = (el, fn, threshold = 0.6) => {
  const io = new IntersectionObserver((entries) => {
    if (entries.some((x) => x.isIntersecting)) {
      io.disconnect();
      fn();
    }
  }, { threshold });
  io.observe(el);
};

document.fonts.ready.then(() => {
  for (const stage of $$(".stage[data-a]")) {
    const c = carrier(stage), a = +stage.dataset.a, b = +stage.dataset.b;
    let arrived = calm.matches;
    c.show(arrived ? b : a, 0, 0, a);
    if (!arrived) seen(stage, () => { arrived = true; c.go(b, a, a); });
    stage.addEventListener("click", () => c.go(b, a, a));
    let width = stage.clientWidth;
    new ResizeObserver(() => {
      if (stage.clientWidth === width) return;
      width = stage.clientWidth;
      c.show(c.at, 0, 0, a);
    }).observe(stage);
  }
  scorecard();
});

const seat = $(".sitter");
if (seat) {
  const swing = sitter(seat);
  seen(seat, swing, 0.9);
}

// ---------------------------------------------------------------- project filter
const filters = $(".filters");
filters?.addEventListener("click", (e) => {
  const b = e.target.closest("button");
  if (!b) return;
  for (const x of $$("button", filters)) x.setAttribute("aria-pressed", String(x === b));
  for (const li of $$(".all > li")) li.hidden = b.dataset.filter !== "All" && li.dataset.cat !== b.dataset.filter;
});

// ---------------------------------------------------------------- skills
for (const group of $$(".skillgroup")) {
  const where = $(".where", group);
  group.addEventListener("click", (e) => {
    const b = e.target.closest("button.tag");
    if (!b) return;
    const open = b.getAttribute("aria-expanded") === "true";
    for (const x of $$("button.tag", group)) x.setAttribute("aria-expanded", "false");
    where.replaceChildren();
    if (open) return;
    b.setAttribute("aria-expanded", "true");
    b.classList.remove("swing");
    void b.offsetWidth;
    b.classList.add("swing");
    where.append(`${b.firstChild.textContent} is in `);
    const list = JSON.parse(b.dataset.where);
    list.forEach(([name, url], i) => {
      const a = document.createElement("a");
      a.href = url;
      a.textContent = name;
      where.append(a, i === list.length - 1 ? "." : i === list.length - 2 ? " and " : ", ");
    });
  });
}

// ---------------------------------------------------------------- Likhi, loaded from its own project page on this site
const input = $("#banglish");
if (input) {
  const out = $("#bangla"), status = $("#likhi-status");
  const BASE = "/likhi-bangla-transliteration/app/";
  let worker, ready = false, busy = false, want = null, id = 0, timer;
  const fail = () => {
    ready = false;
    out.classList.remove("wait");
    status.innerHTML = 'The model couldn’t load here. <a href="https://ishmam0ahmed.github.io/likhi-bangla-transliteration/">Open Likhi on its own page</a>.';
  };
  const send = () => {
    if (!ready || busy || want === null) return;
    busy = true;
    worker.postMessage({ type: "convert", id: ++id, text: want });
    want = null;
  };
  const start = async () => {
    if (worker) return;
    worker = true;
    status.textContent = "Loading the model…";
    try {
      const ok = await fetch(`${BASE}model/config.json`);
      if (!ok.ok) throw new Error("missing");
      worker = new Worker(`${BASE}js/worker.js`, { type: "module" });
    } catch {
      return fail();
    }
    worker.onerror = fail;
    worker.onmessage = ({ data: m }) => {
      if (m.type === "progress") status.textContent = `Loading the model… ${Math.min(100, Math.round((100 * m.loaded) / m.total))}%`;
      else if (m.type === "ready") {
        ready = true;
        send();
      } else if (m.type === "result") {
        busy = false;
        out.textContent = m.parts.map((p) => p.text).join("") || " ";
        const n = m.parts.filter((p) => p.roman).length;
        status.textContent = n ? `${n} ${n === 1 ? "word" : "words"} in ${Math.max(1, Math.round(m.ms))} ms, on your device.` : "Type a few words.";
        out.classList.toggle("wait", want !== null);
        send();
      } else if (m.type === "error") fail();
    };
    worker.postMessage({ type: "init", base: new URL(`${BASE}model/`, location.href).href });
  };
  input.addEventListener("input", () => {
    out.classList.add("wait");
    start();
    clearTimeout(timer);
    timer = setTimeout(() => {
      want = input.value;
      send();
    }, 120);
  });
}

// ---------------------------------------------------------------- the points scorecard
function scorecard() {
  const blob = $("#scorecard");
  if (!blob) return;
  const d = JSON.parse(blob.textContent);
  const stage = $("#score-stage"), sign = $(".sign", stage), verdict = $("#verdict");
  const sliders = $$(".slider input");
  const place = (pts) => ((pts - d.min) / (d.max - d.min)) * 100;
  const cut = place(d.cutoff);
  stage.style.setProperty("--a", `${cut}%`);
  const c = carrier(stage);
  const total = () => sliders.reduce((sum, s, i) => sum + d.features[i].bins[s.value].p, d.fixed);
  const say = (pts) => {
    const pd = 1 / (1 + Math.exp((pts - d.offset) / d.factor));
    sign.textContent = pts;
    verdict.textContent = `${pts >= d.cutoff ? "Approved" : "Declined"}. The chance of not repaying is ${(pd * 100).toFixed(1)}%.`;
  };
  say(total());
  c.show(place(total()), 0, 0, cut);
  sliders.forEach((s, i) => s.addEventListener("input", () => {
    const text = d.features[i].bins[s.value].t;
    s.previousElementSibling.textContent = text;
    s.setAttribute("aria-valuetext", text);
    say(total());
    c.go(place(total()), cut);
  }));
  sliders.forEach((s, i) => s.setAttribute("aria-valuetext", d.features[i].bins[s.value].t));
  new ResizeObserver(() => c.show(c.at, 0, 0, cut)).observe(stage);
}
