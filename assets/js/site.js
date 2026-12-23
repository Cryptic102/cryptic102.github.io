import { heroEngineer, carrier, sitter, builder, photographer, strider, calm } from "./engineer.js";

const $ = (s, r = document) => r.querySelector(s);
const $$ = (s, r = document) => [...r.querySelectorAll(s)];

// ---------------------------------------------------------------- light and dark
const root = document.documentElement;
const themeButton = $(".theme");
const systemDark = matchMedia("(prefers-color-scheme: dark)");
const isDark = () => (root.dataset.theme ? root.dataset.theme === "dark" : systemDark.matches);
const label = () => {
  themeButton.textContent = isDark() ? "Paper" : "Blueprint";
  themeButton.setAttribute("aria-label", isDark() ? "Paper, the light theme" : "Blueprint, the dark theme");
};
themeButton.hidden = false;
label();
systemDark.addEventListener("change", label);
themeButton.addEventListener("click", () => {
  const flip = () => {
    root.dataset.theme = isDark() ? "light" : "dark";
    try { localStorage.setItem("theme", root.dataset.theme); } catch {}
    label();
  };
  if (!document.startViewTransition || calm.matches) return flip();
  const b = themeButton.getBoundingClientRect();
  root.style.setProperty("--vx", `${b.left + b.width / 2}px`);
  root.style.setProperty("--vy", `${b.top + b.height / 2}px`);
  root.classList.add("flip");
  document.startViewTransition(flip).finished.finally(() => root.classList.remove("flip"));
});

// ---------------------------------------------------------------- the engineer
const hero = $("#engineer");
const jump = hero && heroEngineer(hero);
const camera = $(".photographer");
if (camera) photographer(camera);

const seen = (el, fn, threshold = 0.6) => {
  const io = new IntersectionObserver((entries) => {
    if (entries.some((x) => x.isIntersecting)) {
      io.disconnect();
      fn();
    }
  }, { threshold });
  io.observe(el);
};

// ---------------------------------------------------------------- the menu line that follows the reader
const track = $(".track");
if (track) {
  const links = $$("a", track), marks = links.map((a) => document.getElementById(a.hash.slice(1)));
  const line = $(".trackline", track), start = $("h1");
  track.hidden = false;
  document.fonts.ready.then(() => {
    const walk = strider(line);
    let now = null, queued = false;
    const update = () => {
      queued = false;
      const vh = innerHeight, max = Math.max(1, root.scrollHeight - vh), y = scrollY;
      track.classList.toggle("on", start.getBoundingClientRect().bottom < 0);
      const here = y + vh * (0.3 + 0.7 * Math.min(1, y / max) ** 6);
      const seen = links.map((a, i) => [a, marks[i]]).filter(([a, m]) => m && a.offsetParent);
      const top = seen.map(([, m]) => (m.closest("section, footer") || m).getBoundingClientRect().top + y);
      const mid = seen.map(([a]) => a.offsetLeft + a.offsetWidth / 2);
      let i = top.findLastIndex((t) => t <= here);
      const last = Math.max(0, i), next = Math.min(seen.length - 1, last + 1);
      const f = i < 0 || next === last ? 0 : Math.min(1, (here - top[last]) / Math.max(1, top[next] - top[last]));
      if (seen.length) walk(mid[last] + (mid[next] - mid[last]) * f);
      const a = seen[last]?.[0];
      if (a !== now) {
        now?.removeAttribute("aria-current");
        a?.setAttribute("aria-current", "true");
        now = a;
      }
    };
    const ask = () => {
      if (!queued) requestAnimationFrame(update);
      queued = true;
    };
    addEventListener("scroll", ask, { passive: true });
    addEventListener("resize", ask);
    update();
  });
}

// Counts from the baseline to the result while he walks.
const counter = (stage) => {
  const sign = $(".sign", stage), done = sign.textContent;
  const read = (t) => t.match(/^(.*?)(-?[\d,]*\.?\d+)(.*)$/);
  const a = read($(".base b", stage).textContent), b = read(done);
  if (!a || !b) return () => {};
  const from = +a[2].replaceAll(",", ""), to = +b[2].replaceAll(",", ""), places = (b[2].split(".")[1] || "").length;
  return (k) => (sign.textContent = k >= 1 ? done : b[1] + (from + (to - from) * k).toFixed(places) + b[3]);
};

document.fonts.ready.then(() => {
  for (const stage of $$(".stage[data-a]")) {
    const c = carrier(stage), a = +stage.dataset.a, b = +stage.dataset.b;
    const count = counter(stage);
    let arrived = calm.matches;
    if (!arrived) count(0);
    c.show(arrived ? b : a, 0, 0, a);
    if (!arrived) seen(stage, () => { arrived = true; c.go(b, a, a, count); });
    stage.addEventListener("click", () => c.go(b, a, a, count));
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

// ---------------------------------------------------------------- how I build: he walks to the step you press
const line = $(".buildline");
if (line) {
  const steps = $$(".step", line), details = $$(".detail"), next = $(".nextstep");
  let at = 0;
  const mark = () => {
    steps.forEach((b, i) => b.setAttribute("aria-pressed", String(i === at)));
    details.forEach((d, i) => (d.hidden = i !== at));
    next.textContent = at === steps.length - 1 ? "Start again" : "Next step";
  };
  mark();
  next.hidden = false;
  document.fonts.ready.then(() => {
    const walker = builder(line, steps, steps.map((b) => b.dataset.tool));
    const go = (i) => {
      at = i;
      mark();
      walker.go(i);
    };
    steps.forEach((b, i) => b.addEventListener("click", () => go(i)));
    next.addEventListener("click", () => go((at + 1) % steps.length));
    let width = line.clientWidth;
    new ResizeObserver(() => {
      if (line.clientWidth === width) return;
      width = line.clientWidth;
      walker.place();
    }).observe(line);
  });
}

// ---------------------------------------------------------------- the terminal
const term = $(".terminal");
if (term) {
  const d = JSON.parse($("#terminal-data").textContent);
  const screen = $(".screen", term), field = $("#command");
  const past = [];
  let back = 0;
  // A line is a list of parts: text, [text, class] or { text, url }.
  const print = (...parts) => {
    const p = document.createElement("p");
    for (const x of parts) {
      if (typeof x === "string") p.append(x);
      else {
        const e = document.createElement(x.url ? "a" : "span");
        e.textContent = x.url ? x.text : x[0];
        if (x.url) e.href = x.url;
        else e.className = x[1];
        p.append(e);
      }
    }
    screen.append(p);
  };
  const find = (q) => d.projects.find((p) => p.id === q || p.name.toLowerCase() === q) || d.projects.find((p) => p.id.includes(q) || p.name.toLowerCase().includes(q));
  const commands = {
    help: ["what you can type", () => {
      for (const [name, [about]] of Object.entries(commands)) print([name.padEnd(12), "hot"], about);
      print(["open dhara".padEnd(12), "hot"], "open a project, by any part of its name");
    }],
    projects: ["every project, with a link", () => d.projects.forEach((p) => print([p.cat.padEnd(10), "dim"], { text: p.name, url: p.url }))],
    test: ["run the credit models through the quality gate", () => {
      for (const m of d.gate.models) {
        print([m.name, "strong"]);
        for (const c of m.checks) print([c.pass ? "  pass  " : "  FAIL  ", c.pass ? "ok" : "hot"], `${c.what} ${c.got}, needs ${c.needs}`);
        print(["  " + m.verdict, "dim"]);
      }
    }],
    skills: ["what I work with", () => d.skills.forEach(([g, list]) => print([`${g}: `, "strong"], list.join(", ")))],
    experience: ["teaching and photography", () => d.experience.forEach(([role, place]) => print([`${role}, `, "strong"], place))],
    contact: ["how to reach me", () => {
      print("email     ", { text: d.contact.email, url: `mailto:${d.contact.email}` });
      print("linkedin  ", { text: d.contact.linkedin.replace("https://www.", ""), url: d.contact.linkedin });
      print("github    ", { text: d.contact.github.replace("https://", ""), url: d.contact.github });
    }],
    resume: ["open my resume", () => print({ text: "Ishmam-Ahmed-CV.pdf", url: d.contact.resume })],
    jump: ["make the engineer at the top jump and juggle", () => {
      print("Up he goes.");
      hero.scrollIntoView({ block: "center", behavior: calm.matches ? "auto" : "smooth" });
      setTimeout(jump, 700);
    }],
    theme: ["switch between paper and blueprint", () => {
      print(isDark() ? "Back on paper." : "Here’s the blueprint.");
      themeButton.click();
    }],
    clear: ["empty the screen", () => screen.replaceChildren()],
  };
  const run = (typed) => {
    const text = typed.trim();
    if (!text) return;
    past.push(text);
    back = past.length;
    print(["ishmam $ ", "dim"], text);
    const from = screen.lastElementChild;
    const [word, ...rest] = text.toLowerCase().split(/\s+/);
    const project = find(word === "open" ? rest.join(" ") : text.toLowerCase());
    if (Object.hasOwn(commands, word)) commands[word][1]();
    else if (word === "open" && project) {
      print("Opening ", { text: project.name, url: project.url }, ".");
      location.href = project.url;
    } else if (word !== "open" && text.length > 2 && project) {
      print([project.name, "strong"]);
      print(project.short);
      print({ text: "Case study", url: project.url }, ...(project.demo ? ["  ", { text: "Live demo", url: project.demo }] : []), "  ", { text: "Code", url: project.code });
    } else print(word === "open" ? "No project has that name. Type " : `There’s no command called ${word}. Type `, [word === "open" ? "projects" : "help", "hot"], word === "open" ? " to see them all." : " to see what works.");
    if (!from.isConnected) return;
    screen.scrollTop = from.offsetTop - 12;
    if (calm.matches) return;
    const lines = [...screen.children].slice([...screen.children].indexOf(from) + 1); // the answer prints line by line
    const gap = Math.min(80, 900 / Math.max(1, lines.length));
    lines.forEach((p, i) => p.animate({ opacity: [0, 0, 1] }, { duration: gap * (i + 1), easing: "steps(1,end)" }));
  };
  $(".prompt", term).addEventListener("submit", (e) => {
    e.preventDefault();
    run(field.value);
    field.value = "";
  });
  field.addEventListener("keydown", (e) => {
    if (e.key !== "ArrowUp" && e.key !== "ArrowDown") return;
    e.preventDefault();
    back = Math.min(past.length, Math.max(0, back + (e.key === "ArrowUp" ? -1 : 1)));
    field.value = past[back] ?? "";
  });
  $(".runs").addEventListener("click", (e) => {
    const b = e.target.closest("button");
    if (b) run(b.dataset.run);
  });
  term.addEventListener("click", (e) => {
    if (!e.target.closest("a") && !String(getSelection())) field.focus({ preventScroll: true });
  });
  // The first command types itself when the terminal comes into view.
  if (calm.matches) run("test");
  else seen(term, async () => {
    for (const n of [1, 2, 3, 4]) {
      if (past.length || document.activeElement === field) break;
      field.value = "test".slice(0, n);
      await new Promise((done) => setTimeout(done, 130));
    }
    if (past.length || (document.activeElement === field && field.value !== "test")) return;
    run("test");
    field.value = "";
  }, 0.5);
}

// ---------------------------------------------------------------- project filter
const filters = $(".filters");
const choose = (b, first) => {
  if (!b) return;
  for (const x of $$("button", filters)) x.setAttribute("aria-pressed", String(x === b));
  const cards = $$(".all > li");
  const show = () => cards.forEach((li) => (li.hidden = b.dataset.filter !== "All" && li.dataset.cat !== b.dataset.filter));
  if (!document.startViewTransition || calm.matches || first) return show();
  cards.forEach((li, i) => (li.style.viewTransitionName = `card-${i}`)); // the cards glide to their new places
  document.startViewTransition(show).finished.finally(() => cards.forEach((li) => (li.style.viewTransitionName = "")));
};
filters?.addEventListener("click", (e) => choose(e.target.closest("button")));
// A link such as /#software opens the page with that filter on.
const fromAddress = () => {
  const b = filters && $$("button", filters).find((x) => `#${x.dataset.filter.toLowerCase()}` === location.hash);
  if (!b || b.dataset.filter === "All") return;
  choose(b, true);
  $("#all").scrollIntoView();
};
fromAddress();
addEventListener("hashchange", fromAddress);

// ---------------------------------------------------------------- copy the email address
const copy = $(".copy");
if (copy && navigator.clipboard) {
  copy.hidden = false;
  copy.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText($("#address").textContent);
      copy.textContent = "Address copied";
    } catch {
      copy.textContent = "Couldn’t copy, select it by hand";
    }
    setTimeout(() => (copy.textContent = "Copy address"), 2500);
  });
}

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
  // The example types itself once: each Bangla word appears when its English letters are in.
  if (!calm.matches) {
    const text = input.value, bangla = out.textContent.split(" ");
    let live = true;
    const finish = () => {
      if (!live) return;
      live = false;
      input.value = text;
      out.textContent = bangla.join(" ");
    };
    input.addEventListener("focus", finish, { once: true });
    seen(input, async () => {
      if (!live) return;
      for (let n = 0; live && n <= text.length; n++) {
        input.value = text.slice(0, n);
        const words = n === text.length ? bangla.length : text.slice(0, n).split(" ").length - 1;
        out.textContent = bangla.slice(0, words).join(" ") || "\u00a0";
        await new Promise((done) => setTimeout(done, 55));
      }
      finish();
    }, 1);
  }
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
