// The engineer: a small jointed figure drawn as SVG.
// Units: the ground is y = 0, up is negative, and he is about 200 units tall.

const NS = "http://www.w3.org/2000/svg";
const el = (name, attrs = {}, parent) => {
  const e = document.createElementNS(NS, name);
  for (const k in attrs) e.setAttribute(k, attrs[k]);
  if (parent) parent.append(e);
  return e;
};
export const calm = matchMedia("(prefers-reduced-motion: reduce)");
export const ease = (t) => (t < 0.5 ? 2 * t * t : 1 - (-2 * t + 2) ** 2 / 2);
const mix = (a, b, t) => a + (b - a) * t;

// Runs fn(progress 0..1) for ms milliseconds. Returns a promise; stop() ends it early.
export function play(ms, fn) {
  let id, done;
  const p = new Promise((r) => (done = r));
  if (calm.matches) {
    fn(1);
    done();
  } else {
    const t0 = performance.now();
    const tick = (now) => {
      const t = Math.min(1, Math.max(0, (now - t0) / ms));
      fn(t);
      if (t < 1) id = requestAnimationFrame(tick);
      else done();
    };
    id = requestAnimationFrame(tick);
  }
  p.stop = () => cancelAnimationFrame(id);
  return p;
}

// Where the elbow or knee goes, given both ends and the two lengths.
function joint(ax, ay, bx, by, l1, l2, side) {
  const dx = bx - ax, dy = by - ay;
  const d = Math.min(Math.hypot(dx, dy) || 0.01, l1 + l2 - 0.01);
  const k = Math.hypot(dx, dy) || 0.01;
  const ux = dx / k, uy = dy / k;
  const along = (l1 * l1 - l2 * l2 + d * d) / (2 * d);
  const off = Math.sqrt(Math.max(0, l1 * l1 - along * along)) * side;
  return [ax + ux * along - uy * off, ay + uy * along + ux * off, ax + ux * d, ay + uy * d];
}

const ITEMS = {
  laptop: (g) => {
    el("path", { d: "M-31 4 L31 4 L36 13 L-36 13 Z", fill: "var(--soft)" }, g);
    el("rect", { x: -29, y: -34, width: 58, height: 39, rx: 4, fill: "var(--ink)" }, g);
    el("circle", { cx: 0, cy: -15, r: 6, fill: "var(--lily)" }, g);
  },
  data: (g) => {
    for (const y of [4, -11, -26]) {
      el("path", { d: `M-24 ${y - 9} v9 a24 8 0 0 0 48 0 v-9 z`, fill: "var(--ink)" }, g);
      el("ellipse", { cx: 0, cy: y - 9, rx: 24, ry: 8, fill: "var(--lily)", stroke: "var(--ink)", "stroke-width": 3 }, g);
    }
  },
  network: (g) => {
    el("rect", { x: -35, y: -42, width: 70, height: 56, rx: 4, fill: "var(--leaf)", stroke: "var(--ink)", "stroke-width": 3 }, g);
    const layers = [[-22, [-28, -14, 0]], [0, [-21, -7]], [22, [-14]]];
    for (let i = 0; i < 2; i++)
      for (const a of layers[i][1]) for (const b of layers[i + 1][1])
        el("path", { d: `M${layers[i][0]} ${a} L${layers[i + 1][0]} ${b}`, stroke: "var(--ink)", "stroke-width": 1.6 }, g);
    layers.forEach(([x, ys], i) => ys.forEach((y) => el("circle", { cx: x, cy: y, r: 5, fill: i === 2 ? "var(--lily)" : "var(--ink)" }, g)));
  },
  bangla: (g) => {
    el("rect", { x: -27, y: -42, width: 54, height: 56, rx: 4, fill: "var(--lily)" }, g);
    const t = el("text", { x: 0, y: 4, "text-anchor": "middle", "font-size": 44, "font-weight": 700, fill: "var(--on)", style: 'font-family:"Anek Bangla Names","Anek Bangla",sans-serif' }, g);
    t.textContent = "ক";
  },
  ruler: (g) => {
    el("rect", { x: -40, y: -18, width: 80, height: 24, rx: 2, fill: "var(--lily)" }, g);
    for (let i = 0; i < 9; i++) el("path", { d: `M${-32 + i * 8} -18 v${i % 4 ? 8 : 14}`, stroke: "var(--on)", "stroke-width": 2 }, g);
  },
  wrench: (g) => {
    el("path", { d: "M-34 4 L10 -18", stroke: "var(--ink)", "stroke-width": 11, "stroke-linecap": "round" }, g);
    el("path", { d: "M8 -30 a14 14 0 1 0 22 14 l-12 3 l-8 -7 z", fill: "var(--ink)", stroke: "var(--ink)", "stroke-width": 3, "stroke-linejoin": "round" }, g);
    el("circle", { cx: -31, cy: 2, r: 3.4, fill: "var(--lily)" }, g);
  },
  clipboard: (g) => {
    el("rect", { x: -25, y: -44, width: 50, height: 58, rx: 3, fill: "var(--ink)" }, g);
    el("rect", { x: -20, y: -36, width: 40, height: 46, fill: "var(--bg)" }, g);
    el("rect", { x: -10, y: -48, width: 20, height: 9, rx: 2, fill: "var(--lily)" }, g);
    for (const y of [-27, -15, -3]) {
      el("path", { d: `M-15 ${y} l3 3 l6 -6`, fill: "none", stroke: "var(--lily)", "stroke-width": 2.6 }, g);
      el("path", { d: `M-1 ${y} h16`, stroke: "var(--soft)", "stroke-width": 3 }, g);
    }
  },
  camera: (g) => {
    el("path", { d: "M-32 -28 h15 l5 -8 h24 l5 8 h15 v36 h-64 z", fill: "var(--ink)", stroke: "var(--ink)", "stroke-width": 3, "stroke-linejoin": "round" }, g);
    el("circle", { cx: 0, cy: -10, r: 14, fill: "var(--bg)" }, g);
    el("circle", { cx: 0, cy: -10, r: 9.5, fill: "var(--lily)" }, g);
    el("circle", { cx: 3, cy: -13, r: 2.6, fill: "var(--bg)" }, g);
    el("rect", { x: 18, y: -23, width: 9, height: 5, fill: "var(--lily)" }, g);
  },
  server: (g) => {
    for (const y of [-40, -22, -4]) {
      el("rect", { x: -31, y, width: 62, height: 16, rx: 3, fill: "var(--ink)" }, g);
      el("circle", { cx: -22, cy: y + 8, r: 3, fill: "var(--lily)" }, g);
      el("path", { d: `M-10 ${y + 8} h32`, stroke: "var(--soft)", "stroke-width": 3 }, g);
    }
  },
};

export class Engineer {
  constructor(svg) {
    this.svg = svg;
    const g = (this.root = el("g", {}, svg));
    const limb = (c, w) => el("path", { fill: "none", stroke: c, "stroke-width": w, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    this.legL = limb("var(--suit2)", 16);
    this.legR = limb("var(--suit)", 16);
    this.shoeL = el("path", { d: "M-8 0 V-7 Q-8 -11 -3 -11 H3 Q9 -10 14 -5 Q15 0 12 0 Z", fill: "var(--shirt)" }, g);
    this.shoeR = el("path", { d: "M-8 0 V-7 Q-8 -11 -3 -11 H3 Q9 -10 14 -5 Q15 0 12 0 Z", fill: "var(--shirt)" }, g);

    const b = (this.body = el("g", {}, g));
    el("path", { d: "M-7 -68 H7 V-54 H-7 Z", fill: "var(--skin)" }, b);
    el("path", { d: "M-23 -56 Q-14 -61 0 -61 Q14 -61 23 -56 L25 8 Q12 13 0 12 Q-12 13 -25 8 Z", fill: "var(--suit)" }, b);
    el("path", { d: "M-10 -61 L0 -56 L10 -61 L5 -14 L0 -6 L-5 -14 Z", fill: "var(--shirt)" }, b);
    el("path", { d: "M-10 -61 L-15 -40 L-5 -14 M10 -61 L15 -40 L5 -14 M0 -6 V11", fill: "none", stroke: "var(--suit2)", "stroke-width": 2.5 }, b);
    el("path", { d: "M-6 -58 L0 -26 L6 -58", fill: "none", stroke: "#4C7FD0", "stroke-width": 2 }, b);
    el("rect", { x: -5, y: -27, width: 10, height: 13, rx: 1.5, fill: "#EAF0F6" }, b);

    this.armL = limb("var(--suit2)", 13);
    this.armR = limb("var(--suit2)", 13);

    const h = (this.head = el("g", {}, g));
    el("ellipse", { cx: -16, cy: 1, rx: 4, ry: 5, fill: "var(--skin)" }, h);
    el("ellipse", { cx: 16, cy: 1, rx: 4, ry: 5, fill: "var(--skin)" }, h);
    el("path", { d: "M-16 -6 Q-16 -20 0 -20 Q16 -20 16 -6 V4 Q15 20 0 20 Q-15 20 -16 4 Z", fill: "var(--skin)" }, h);
    el("path", { d: "M-16 0 L-13.5 6 Q-11 13 -7 9 Q0 5.5 7 9 Q11 13 13.5 6 L16 0 V4 Q15 21 0 21 Q-15 21 -16 4 Z", fill: "var(--beard)" }, h);
    for (const [x, y, r] of [[-13, -14, 7], [-7, -20, 8], [2, -22, 9], [10, -19, 8], [14, -12, 6], [0, -15, 8]]) el("circle", { cx: x, cy: y, r, fill: "var(--hair)" }, h);
    this.face = el("g", {}, h);
    this.eyes = [-6, 6].map((x) => el("ellipse", { cx: x, cy: -2, rx: 2, ry: 2.4, fill: "#17120F" }, this.face));
    el("path", { d: "M-9 -7.5 H-3 M3 -7.5 H9", stroke: "#17120F", "stroke-width": 1.8, "stroke-linecap": "round" }, this.face);
    this.mouth = el("path", { d: "M-3.5 12 Q0 15 3.5 12", fill: "none", stroke: "#F3E3D6", "stroke-width": 2, "stroke-linecap": "round" }, this.face);

    this.back = el("g", {}, g); // what he holds, in front of him but behind his hands
    this.handL = el("circle", { r: 7, fill: "var(--skin)" }, g);
    this.handR = el("circle", { r: 7, fill: "var(--skin)" }, g);

    this.p = { x: 0, y: 0, s: 1, hip: [0, -91], lean: 0, footL: [-10, 0], footR: [10, 0], kneeL: 1, kneeR: -1, handL: [-20, -96], handR: [20, -96], elbowL: 1, elbowR: -1, look: [0, 0], tilt: 0, blink: 1, turn: 0 };
  }

  hold(name) {
    this.back.replaceChildren();
    if (name) ITEMS[name](this.back);
  }

  draw(change) {
    const p = Object.assign(this.p, change);
    this.root.setAttribute("transform", `translate(${p.x} ${p.y}) scale(${p.s})`);
    const [hx, hy] = p.hip;
    const c = Math.cos((p.lean * Math.PI) / 180), s = Math.sin((p.lean * Math.PI) / 180);
    const on = (x, y) => [hx + x * c - y * s, hy + x * s + y * c];
    const leg = (path, shoe, sx, foot, knee) => {
      const [kx, ky, ax, ay] = joint(hx + sx, hy + 2, foot[0], foot[1] - 9, 40, 40, knee);
      path.setAttribute("d", `M${hx + sx} ${hy + 2} L${kx} ${ky} L${ax} ${ay}`);
      shoe.setAttribute("transform", `translate(${ax} ${ay + 9}) rotate(${foot[2] || 0} 0 -8)`);
    };
    leg(this.legL, this.shoeL, -9, p.footL, p.kneeL);
    leg(this.legR, this.shoeR, 9, p.footR, p.kneeR);
    this.body.setAttribute("transform", `translate(${hx} ${hy}) rotate(${p.lean})`);
    const arm = (path, hand, sx, at, side) => {
      const [ax, ay] = on(sx, -50);
      const [ex, ey, wx, wy] = joint(ax, ay, at[0], at[1], 32, 32, side);
      path.setAttribute("d", `M${ax} ${ay} L${ex} ${ey} L${wx} ${wy}`);
      hand.setAttribute("cx", wx);
      hand.setAttribute("cy", wy);
    };
    arm(this.armL, this.handL, -20, p.handL, p.elbowL);
    arm(this.armR, this.handR, 20, p.handR, p.elbowR);
    const [nx, ny] = on(0, -83);
    this.head.setAttribute("transform", `translate(${nx} ${ny}) rotate(${p.lean * 0.4 + p.tilt})`);
    this.face.setAttribute("transform", `translate(${p.look[0] * 3.5 + p.turn * 4} ${p.look[1] * 2.5})`);
    for (const e of this.eyes) e.setAttribute("ry", 2.4 * p.blink);
  }

  // Both feet for a walking cycle; t counts cycles, reach is half a step.
  walk(t, reach = 20) {
    const foot = (u) => {
      u = ((u % 1) + 1) % 1;
      if (u < 0.5) return [mix(reach, -reach, u * 2), 0, 0];
      const v = (u - 0.5) * 2;
      return [mix(-reach, reach, v), -13 * Math.sin(Math.PI * v), 14 * Math.cos(Math.PI * v)];
    };
    return { footL: foot(t), footR: foot(t + 0.5), hip: [0, -86 + 2.5 * Math.cos(4 * Math.PI * t)] };
  }

  async blink() {
    await play(160, (t) => this.draw({ blink: Math.abs(1 - 2 * t) * 0.9 + 0.1 }));
    this.draw({ blink: 1 });
  }
}

// ---------------------------------------------------------------- hero

export function heroEngineer(button) {
  button.hidden = false;
  const svg = el("svg", { viewBox: "-100 -250 200 250", "aria-hidden": "true" }, button);
  const shadow = el("ellipse", { cx: 0, cy: 1, rx: 30, ry: 4, fill: "var(--ink)", opacity: 0 }, svg);
  const e = new Engineer(svg);
  const names = ["laptop", "data", "network", "wrench", "bangla", "server", "camera"];
  const said = { laptop: "a laptop", data: "a database", network: "a neural network", wrench: "a wrench", bangla: "a Bangla letter", server: "a server", camera: "a camera" };
  let i = 0, busy = false;
  const place = (y, turn) => e.back.setAttribute("transform", `translate(0 ${y}) rotate(${turn})`);
  const stand = { hip: [0, -91], footL: [-10, 0], footR: [10, 0], handL: [-31, -92], handR: [31, -92], tilt: 0 };
  e.head.parentNode.append(e.head); // what he throws passes behind his head
  e.hold(names[0]);
  place(-98, 0);
  e.draw(stand);

  // He crouches, jumps, throws what he's holding and lands with the next thing.
  async function jump() {
    if (busy) return;
    busy = true;
    i = (i + 1) % names.length;
    let swapped = false;
    const bump = (t, a, b) => (t > a && t < b ? Math.sin(((t - a) / (b - a)) * Math.PI) : 0);
    await play(1150, (t) => {
      const dip = 20 * bump(t, 0, 0.2) + 16 * bump(t, 0.8, 1);
      const f = Math.min(1, Math.max(0, (t - 0.14) / 0.68));
      const up = 4 * f * (1 - f), air = 40 * up;
      if (f >= 0.5 && !swapped) {
        swapped = true;
        e.hold(names[i]);
      }
      const reach = Math.min(1, up * 1.6), y = dip - air;
      place(-98 + y - 118 * up, f * 360);
      shadow.setAttribute("opacity", 0.18 * up);
      e.draw({ hip: [0, -91 + y], footL: [-10 - 7 * up, -air - 5 * up, 14 * up], footR: [10 + 7 * up, -air, -8 * up], handL: [-31 - reach * 5, -92 + y - reach * 62], handR: [31 + reach * 5, -92 + y - reach * 62], tilt: 7 * Math.sin(f * Math.PI * 2), look: [0, -up * 1.6] });
    });
    button.setAttribute("aria-label", `Engineer holding ${said[names[i]]}. Press to make him jump.`);
    busy = false;
    e.blink();
  }
  button.addEventListener("click", jump);

  // His eyes and head follow the pointer.
  addEventListener("pointermove", (ev) => {
    if (busy || calm.matches || ev.pointerType === "touch") return;
    const r = button.getBoundingClientRect();
    if (r.bottom < 0) return;
    const dx = ev.clientX - (r.left + r.width / 2), dy = ev.clientY - (r.top + r.height * 0.3);
    const k = Math.max(160, Math.hypot(dx, dy));
    e.draw({ look: [dx / k, dy / k], tilt: (dx / k) * 6 });
  }, { passive: true });

  if (!calm.matches) setTimeout(() => jump().then(() => setTimeout(jump, 900)), 900);
  return jump;
}

// ---------------------------------------------------------------- plots: he carries the result from the baseline

export function carrier(stage) {
  const sign = stage.querySelector(".sign"), trail = stage.querySelector(".trail"), dot = stage.querySelector(".dot");
  const svg = el("svg", { width: 10, height: 10, "aria-hidden": "true" });
  stage.insertBefore(svg, sign);
  const e = new Engineer(svg);
  const small = !!stage.closest(".small");
  let at = 0, run = null;

  const ground = () => parseFloat(getComputedStyle(stage).getPropertyValue("--y")) - 1;
  function show(pct, step, moving, from) {
    const W = stage.clientWidth, x = (pct / 100) * W, y = ground();
    const top = sign.offsetTop + sign.offsetHeight;
    const s = (y - top) / 203;
    const w = sign.offsetWidth, sx = Math.min(W - w / 2 + 12, Math.max(w / 2 - 12, x));
    sign.style.left = `${sx}px`;
    const off = (sx - x) / s;
    const legs = moving ? e.walk(step) : { footL: [-10, 0], footR: [10, 0], hip: [0, -91] };
    e.draw({ x, y, s, ...legs, kneeL: moving ? -(Math.sign(moving) || 1) : 1, kneeR: moving ? -(Math.sign(moving) || 1) : -1, handL: [-19 + off * 0.8, -201], handR: [19 + off * 0.8, -201], elbowL: 1, elbowR: -1, lean: moving ? 4 * moving : 0, tilt: moving ? 4 * Math.sin(step * 4 * Math.PI) : 0, turn: moving || 0 });
    dot.style.left = `${pct}%`;
    if (from !== undefined) {
      trail.style.left = `${Math.min(from, pct)}%`;
      trail.style.width = `${Math.abs(pct - from)}%`;
    }
    at = pct;
    return s;
  }
  // Walk to a new place on the line. The trail starts at `from`.
  function go(to, from, start = at) {
    run?.stop();
    const W = stage.clientWidth, dist = (Math.abs(to - start) / 100) * W;
    const s = show(start, 0, 0, from), dir = Math.sign(to - start);
    if (dist < 1) return;
    const ms = Math.min(2600, Math.max(500, (dist / 190) * 1000));
    run = play(ms, (t) => {
      const k = ease(t);
      show(start + (to - start) * k, (dir * k * dist) / (80 * s), t < 1 ? dir : 0, from);
    });
    run.then(hop);
    return run;
  }
  // A small jump when he gets there.
  function hop() {
    if (calm.matches) return;
    for (const x of [svg, sign]) x.animate({ translate: ["0 0", "0 -13px", "0 0"] }, { duration: 340, easing: "ease-out" });
  }
  return { show, go, get at() { return at; }, small };
}

// ---------------------------------------------------------------- the build line: he carries a tool from step to step

export function builder(line, stops, tools) {
  const rule = line.querySelector(".rule");
  const svg = el("svg", { width: 10, height: 10, "aria-hidden": "true" }, line);
  const e = new Engineer(svg);
  let at = 0, run = null;
  const x = (i) => stops[i].offsetLeft + stops[i].offsetWidth / 2;
  const y = () => rule.offsetTop;
  const s = () => (line.clientWidth < 700 ? 0.5 : 0.66);
  const show = (px, step, dir) => {
    e.back.setAttribute("transform", "translate(0 -98)");
    e.draw({ x: px, y: y(), s: s(), ...(dir ? e.walk(step) : { footL: [-10, 0], footR: [10, 0], hip: [0, -91] }), kneeL: dir ? -dir : 1, kneeR: dir ? -dir : -1, handL: [-29, -94], handR: [29, -94], lean: 4 * dir, tilt: dir ? 4 * Math.sin(step * 4 * Math.PI) : 0, turn: dir });
  };
  const place = () => show(x(at), 0, 0);
  e.hold(tools[0]);
  place();
  return {
    place,
    go(i) {
      run?.stop();
      const a = e.p.x, b = x(i), d = Math.abs(b - a), dir = Math.sign(b - a);
      at = i;
      e.hold(tools[i]);
      if (!dir) return place();
      run = play(Math.min(1600, Math.max(400, d * 4.2)), (t) => {
        const k = ease(t);
        show(a + (b - a) * k, (dir * k * d) / (80 * s()), t < 1 ? dir : 0);
      });
    },
  };
}

// ---------------------------------------------------------------- the photographer: press him and he takes a picture

export function photographer(button) {
  button.hidden = false;
  const svg = el("svg", { viewBox: "-100 -240 200 240", "aria-hidden": "true" }, button);
  const e = new Engineer(svg);
  e.hold("camera");
  const pose = (up) => {
    e.back.setAttribute("transform", `translate(0 ${-92 - 14 * up})`);
    e.draw({ hip: [0, -91 + 4 * up], handL: [-29, -88 - 14 * up], handR: [29, -88 - 14 * up], tilt: -5 * up });
  };
  pose(0);
  const flash = el("circle", { cx: 22, cy: -127, r: 0, fill: "#fff", opacity: 0 }, svg);
  let busy = false;
  button.addEventListener("click", async () => {
    if (busy) return;
    busy = true;
    await play(200, (t) => pose(ease(t)));
    await play(420, (t) => {
      flash.setAttribute("r", calm.matches ? 0 : 150 * Math.sqrt(t));
      flash.setAttribute("opacity", 0.9 * (1 - t));
    });
    await play(200, (t) => pose(1 - ease(t)));
    busy = false;
  });
}

// ---------------------------------------------------------------- sitting on the last line

export function sitter(box) {
  const svg = el("svg", { viewBox: "-65 -152 130 152" }, box);
  const e = new Engineer(svg);
  e.hold("laptop");
  e.back.setAttribute("transform", "translate(2 -22) scale(.82)");
  const pose = (a) => e.draw({ hip: [0, -9], footL: [-12 + 9 * Math.sin(a), 62, 0], footR: [16 + 9 * Math.sin(a + 2), 62, 0], kneeL: -1, kneeR: -1, handL: [-22, -20], handR: [27, -20], look: [0, 0.7], tilt: 3 + 3 * Math.sin(a * 1.5) });
  pose(0);
  return () => play(4200, (t) => pose(Math.sin(t * Math.PI) * 0.6 * Math.sin(t * 16)));
}
