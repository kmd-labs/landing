/**
 * Christmas tree drawn by wind and water streamlines.
 *
 * Same visual grammar as the landing hero (vortex-canvas.component.ts): lines coloured by speed,
 * a bright head, a trail that fades to nothing, and the hero's vortex profile as the wind field.
 *
 * Every line is a fixed path with a visible window [tail, head] that is a pure function of loop
 * time, so frame(t) === frame(t + 1) and the loop is exact by construction.
 */
const TAU = Math.PI * 2;
const GOLDEN = Math.PI * (3 - Math.sqrt(5));
const clamp = (x, a = 0, b = 1) => Math.max(a, Math.min(b, x));
const lerp = (a, b, t) => a + (b - a) * t;
const smooth = (t) => ((t = clamp(t)), t * t * (3 - 2 * t));
const mod1 = (x) => ((x % 1) + 1) % 1;

function random(seed) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) | 0;
    let t = Math.imul(a ^ (a >>> 15), 1 | a);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

/** Tangential speed of the hero's vortex at distance `ratio` (in core radii). */
const vortexSpeed = (ratio, peak) => (peak * 2 * ratio) / (1 + Math.pow(ratio, 1.6));

export function buildScene(cfg) {
  const rnd = random(cfg.seed);
  const range = (a, b) => a + (b - a) * rnd();
  const cx = cfg.width / 2;
  const sinT = Math.sin(cfg.cameraTilt);
  const cosT = Math.cos(cfg.cameraTilt);
  const lines = [];
  const lights = [];

  // x right, y up, z towards the viewer -> [screenX, screenY, depth -1..1]
  const project = (x, y, z) => [
    cx + x,
    cfg.treeBaseY - y * cosT + z * sinT,
    clamp(z / cfg.treeRadius, -1, 1)
  ];

  /** Wind: a steady drift to the right, slow waves, and the hero's vortex behind the tree. */
  const eye = { x: cx - 20, y: cfg.height * 0.42, core: cfg.width * 0.3 };
  function wind(x, y) {
    let u = 2.3 + 0.35 * Math.sin(y / 170 + 0.6);
    let v = -0.55 + 0.85 * Math.sin(x / 235 + y / 410);
    const dx = x - eye.x;
    const dy = y - eye.y;
    const r = Math.hypot(dx, dy) + 1e-3;
    const swirl = vortexSpeed(r / eye.core, 1.15) * Math.exp(-r / (eye.core * 2.6));
    u += (-dy / r) * swirl;
    v += (dx / r) * swirl;
    return [u, v];
  }

  /** Resample to even spacing; pts are [x, y, depth, speed]. `marks` are point indexes to keep. */
  function makePath(pts, marks = [], step = 7) {
    const at = [0];
    for (let i = 1; i < pts.length; i++) {
      at.push(at[i - 1] + Math.hypot(pts[i][0] - pts[i - 1][0], pts[i][1] - pts[i - 1][1]));
    }
    const length = at[at.length - 1];
    const n = Math.max(2, Math.ceil(length / step));
    const out = [];
    let j = 1;
    for (let i = 0; i <= n; i++) {
      const s = (length * i) / n;
      while (j < pts.length - 1 && at[j] < s) j++;
      const f = clamp((s - at[j - 1]) / (at[j] - at[j - 1] || 1));
      out.push(pts[j].map((v, k) => lerp(pts[j - 1][k], v, f)));
    }
    return { pts: out, length, step: length / n, marks: marks.map((m) => at[m]) };
  }

  /** Let go of a tip: keep its direction, then bend smoothly into the wind. */
  function blowOff(from, to, distance) {
    let [x, y, depth, speed] = to;
    let dx = to[0] - from[0];
    let dy = to[1] - from[1];
    const len = Math.hypot(dx, dy) || 1;
    dx /= len;
    dy /= len;
    const out = [];
    const gust = range(-0.75, 0.1);
    const sway = range(0, TAU);
    for (let d = 0; d < distance; d += 8) {
      const [u, v] = wind(x, y);
      const m = Math.hypot(u, v);
      const k = smooth(d / 200);
      let tx = lerp(dx, u / m, k);
      let ty = lerp(dy, v / m + gust + 0.45 * Math.sin(d / 95 + sway), k);
      const tl = Math.hypot(tx, ty) || 1;
      x += (tx / tl) * 8;
      y += (ty / tl) * 8;
      out.push([x, y, depth, lerp(speed, 3.6, k)]);
    }
    return out;
  }

  const H = cfg.treeHeight / cosT;
  const boughStart = (h) => lerp(cfg.drawStart, cfg.drawEnd, Math.pow(h, 0.85));
  const release = (h) => lerp(cfg.releaseStart, cfg.releaseEnd, h);
  const trunkBend = (h) => 7 * Math.sin(h * 5.2 + 0.7) * (1 - h);

  function makeBough(h, azimuth) {
    const low = smooth((h + 0.02) / 0.1); // The skirt is slightly tucked in
    const reach =
      cfg.treeRadius * Math.pow(1 - h, 0.88) * lerp(0.8, 1, low) * (1 + range(-1, 1) * cfg.irregularity) *
      (1 - 0.65 * Math.max(0, Math.cos(azimuth)) * (1 - smooth(h / 0.14))) + 9; // Lowest front boughs stay short
    const y0 = lerp(cfg.trunkClear, 0.975, h) * H;
    const rise = lerp(0.1, 0.95, Math.pow(h, 1.5)) + range(-0.07, 0.07);
    const droop = cfg.droop * lerp(1.1, 0.6, h) * range(0.8, 1.2) * lerp(1, 0.6, Math.max(0, Math.cos(azimuth)) * (1 - h));
    const lift = cfg.tipLift * range(0.7, 1.35);
    const curl = range(-0.3, 0.3);
    const at = (s) => {
      const r = reach * s;
      const a = azimuth + curl * s * s;
      const y = y0 + reach * (rise * s - droop * 1.7 * s * s + lift * s * s * s * s);
      return [trunkBend(h) + r * Math.sin(a), y, r * Math.cos(a)];
    };
    return { h, azimuth, reach, y0, at };
  }

  // Lead-ins -----------------------------------------------------------------------------------
  function windLeadIn(b) {
    const dir = rnd() < 0.5 ? 1 : -1;
    const turns = cfg.windSwirl * range(0.7, 1.25);
    const far = cfg.width * range(0.75, 1.05);
    const fall = range(60, 230);
    const wobble = range(0, TAU);
    const out = [];
    const N = 110;
    for (let i = 0; i < N; i++) {
      const u = i / N;
      const a = b.azimuth - dir * turns * TAU * (1 - u);
      const r = far * Math.pow(1 - u, 1.25);
      const y = b.y0 - fall * (1 - u) + 24 * Math.sin(u * 7 + wobble) * (1 - u);
      const p = project(r * Math.sin(a), y, r * Math.cos(a));
      out.push([...p, lerp(3.8, 2.7, smooth((u - 0.55) / 0.45))]);
    }
    return out;
  }

  function waterLeadIn(b) {
    const dir = rnd() < 0.5 ? 1 : -1;
    const turns = cfg.waterSwirl * range(0.75, 1.25);
    const far = cfg.width * range(0.7, 0.95);
    const wobble = range(0, TAU);
    const spin = b.azimuth + range(-0.4, 0.4);
    const out = [];
    const N = 100;
    for (let i = 0; i < N; i++) {
      const u = i / N;
      const a = spin - dir * turns * TAU * (1 - u);
      const r = lerp(far, 13, Math.pow(u, 0.8));
      const y = 9 * Math.sin(u * 16 + wobble) * (1 - u);
      out.push([...project(r * Math.sin(a), y, r * Math.cos(a)), lerp(0.95, 1.7, u)]);
    }
    const climb = Math.max(6, Math.round(b.y0 / 9));
    for (let i = 1; i < climb; i++) {
      const u = i / climb;
      const a = spin + dir * u * (b.y0 / 230);
      const r = 13 * (1 - 0.6 * u);
      const h = clamp((u * b.y0) / H);
      out.push([...project(trunkBend(h) + r * Math.sin(a), u * b.y0, r * Math.cos(a)), 1.8]);
    }
    return out;
  }

  // Boughs and twigs ---------------------------------------------------------------------------
  const total = cfg.windLines + cfg.waterLines;
  const boughs = [];
  for (let i = 0; i < cfg.boughs; i++) {
    const h = Math.pow((i + 0.5) / cfg.boughs, 1.12);
    boughs.push(makeBough(clamp(h + range(-0.012, 0.012)), i * GOLDEN + range(-0.25, 0.25)));
  }

  const carriers = [];
  for (let i = 0; i < Math.max(total, cfg.boughs); i++) {
    // Spread every incoming line evenly over the tree, whatever the counts are
    const index = i < cfg.boughs ? i : Math.floor(((i - cfg.boughs + 0.5) / (total - cfg.boughs)) * cfg.boughs);
    carriers.push({ bough: boughs[index], second: i >= cfg.boughs });
  }
  // Water feeds mostly the lower tree, wind mostly the upper tree
  const order = carriers
    .map((c, i) => ({ i, key: c.bough.h + range(-0.32, 0.32) }))
    .sort((a, b) => a.key - b.key);
  order.forEach(({ i }, rank) => {
    carriers[i].kind = rank < cfg.waterLines ? 'water' : rank < total ? 'wind' : 'none';
  });

  const drawEase = (x) => 1 - Math.pow(1 - clamp(x), 1.7);
  const drawEaseInverse = (s) => 1 - Math.pow(1 - clamp(s), 1 / 1.7);

  for (const { bough: b, second, kind } of carriers) {
    const start = boughStart(b.h) + (second ? range(0.005, 0.03) : 0);
    const letGo = release(b.h) + range(-0.012, 0.012);
    const lead = kind === 'wind' ? windLeadIn(b) : kind === 'water' ? waterLeadIn(b) : [];
    const off = second ? range(3, 8) * (rnd() < 0.5 ? -1 : 1) : 0;
    const body = [];
    for (let i = 0; i <= 26; i++) {
      const s = i / 26;
      const [x, y, z] = b.at(s);
      const p = project(x, y + off * Math.sin(s * Math.PI), z);
      body.push([...p, lerp(2.15, 2.62, s * s) + range(-0.03, 0.03)]);
    }
    const tail = blowOff(body[25], body[26], cfg.blowAway * range(0.6, 1.25));
    lines.push({
      ...makePath([...lead, ...body, ...tail], [lead.length, lead.length + 26]),
      start, draw: cfg.boughDraw, letGo, kind: 'bough', head: 1,
      width: cfg.lineWidth, alpha: 1, phase: rnd()
    });
    if (second) continue;

    // Twigs fan out on both sides of the bough and hang slightly, like spruce
    const count = Math.max(4, Math.round(cfg.twigsPerBough * lerp(1, 0.45, b.h)));
    for (let k = 0; k < count; k++) {
      const s0 = lerp(0.13, 0.97, (k + range(0.2, 0.8)) / count);
      const side = k % 2 ? 1 : -1;
      const [x0, y0, z0] = b.at(s0);
      const [x1, y1, z1] = b.at(s0 + 0.02);
      const heading = Math.atan2(x1 - x0, z1 - z0);
      const slope = (y1 - y0) / (Math.hypot(x1 - x0, z1 - z0) || 1);
      const len =
        b.reach * cfg.twigLength * Math.pow(1 - s0, 0.6) * lerp(0.75, 1, smooth(s0 / 0.35)) * range(0.7, 1.2) + 13;
      const angle = side * range(0.65, 1.0);
      const hang = range(0.1, 0.42);
      const pts = [];
      for (let i = 0; i <= 10; i++) {
        const q = i / 10;
        const a = heading + angle * (1 - 0.5 * q); // Curves back towards the bough's direction
        const y = y0 + len * (slope * 0.75 * q - hang * q * q + 0.16 * q * q * q * q);
        const p = project(x0 + len * q * Math.sin(a), y, z0 + len * q * Math.cos(a));
        pts.push([...p, lerp(2.12, 2.66, q) + range(-0.04, 0.04)]);
      }
      const flies = rnd() < 0.16;
      const out = blowOff(pts[9], pts[10], flies ? cfg.blowAway * range(0.3, 0.8) : 24);
      lines.push({
        ...makePath([...pts, ...out], [0, 10], 6),
        start: start + cfg.boughDraw * drawEaseInverse(s0), draw: range(0.035, 0.06),
        letGo: letGo + cfg.releaseTime * 0.6 * s0, kind: 'twig', head: flies ? 0.7 : 0,
        width: cfg.lineWidth * 0.66, alpha: 0.8, phase: rnd()
      });
    }
  }

  // Trunk: a few strands that climb first and leave last
  for (let i = 0; i < 9; i++) {
    const a0 = (i / 9) * TAU;
    const pts = [];
    for (let j = 0; j <= 60; j++) {
      const h = j / 60;
      const r = 15 * (1 - h) + 24 * Math.exp(-h * 38);
      const a = a0 + h * 3;
      pts.push([...project(trunkBend(h) + r * Math.sin(a), h * H * 0.985, r * Math.cos(a)), lerp(3.7, 2.5, smooth(h * 2.2))]);
    }
    lines.push({
      ...makePath(pts, [0, 60]),
      start: cfg.drawStart - 0.03, draw: cfg.drawEnd - cfg.drawStart + 0.1, linear: true,
      letGo: cfg.releaseStart, drain: cfg.releaseEnd - cfg.releaseStart + 0.05,
      kind: 'trunk', head: 0, width: cfg.lineWidth * 0.9, alpha: 0.62, phase: rnd()
    });
  }

  // Lights sit near the tips of front-facing boughs, spaced apart
  const spots = boughs
    .filter((b) => Math.cos(b.azimuth) > -0.35 && b.h < 0.93)
    .map((b) => ({ b, s: range(0.5, 1), order: rnd() }))
    .sort((p, q) => p.order - q.order);
  for (const gap of [70, 48, 30]) {
    for (const { b, s } of spots) {
      if (lights.length >= cfg.lights) break;
      const [x, y] = project(...b.at(s));
      if (lights.some((l) => Math.hypot(l.x - x, l.y - y) < gap)) continue;
      lights.push({
        x, y: y + 5,
        on: boughStart(b.h) + cfg.boughDraw * drawEaseInverse(s) + 0.02,
        off: release(b.h),
        size: cfg.lightRadius * range(0.75, 1.2),
        rgb: lights.length % 4 === 3 ? [125, 211, 252] : lights.length % 4 === 1 ? [250, 204, 90] : cfg.accent,
        phase: rnd(), cycles: 1 + Math.floor(rnd() * 3)
      });
    }
  }

  // Background wind: streamlines of the field, each repeating once per loop
  const ambient = [];
  for (let i = 0; i < cfg.ambientLines; i++) {
    let x = range(-350, cfg.width * 0.75);
    let y = lerp(-60, cfg.height * 0.86, (i + rnd()) / cfg.ambientLines);
    const pts = [];
    const distance = range(500, 1150);
    for (let d = 0; d < distance; d += 8) {
      const [u, v] = wind(x, y);
      const m = Math.hypot(u, v);
      pts.push([x, y, 0, clamp(m * 1.25, 2.2, 3.8)]);
      x += (u / m) * 8;
      y += (v / m) * 8;
    }
    ambient.push({ ...makePath(pts), phase: rnd(), trail: cfg.lineDecay * range(0.45, 0.95) });
  }

  // Water surface: wavy rings around the trunk, with streaks orbiting whole turns per loop
  const ripples = [];
  for (let i = 0; i < cfg.ripples; i++) {
    const u = (i + 1) / cfg.ripples;
    const r0 = 34 + (cfg.rippleRadius - 34) * Math.pow(u, 1.15);
    const waves = 3 + i;
    const shift = range(0, TAU);
    const pts = [];
    for (let j = 0; j < 240; j++) {
      const a = (j / 240) * TAU;
      const r = r0 * (1 + 0.022 * Math.sin(a * waves + shift) + 0.03 * Math.sin(a * 2 + shift * 2));
      pts.push(project(r * Math.sin(a), 0, r * Math.cos(a)));
    }
    ripples.push({
      pts, fade: Math.pow(1 - u, 0.7) * 0.9 + 0.1, speed: lerp(1.75, 0.8, u),
      streaks: 2 + Math.floor(i / 3), phase: rnd()
    });
  }

  const star = { x: cx + trunkBend(1), y: project(0, H, 0)[1] - 6, on: cfg.drawEnd + 0.07, off: cfg.releaseEnd - 0.01 };
  return { cfg, lines, lights, ambient, ripples, star, drawEase };
}

// Rendering --------------------------------------------------------------------------------------
const COLOUR_BINS = 40;
const ALPHA_BINS = 18;

function rampColour(ramp, speed) {
  if (speed <= ramp[0].speed) return ramp[0].rgb;
  for (let i = 1; i < ramp.length; i++) {
    if (speed <= ramp[i].speed) {
      const f = (speed - ramp[i - 1].speed) / (ramp[i].speed - ramp[i - 1].speed);
      return ramp[i].rgb.map((c, k) => Math.round(lerp(ramp[i - 1].rgb[k], c, f)));
    }
  }
  return ramp[ramp.length - 1].rgb;
}

/** Groups segments by colour, opacity and width so thousands of lines need few stroke calls. */
class Batch {
  constructor(ctx, ramp) {
    this.ctx = ctx;
    this.lo = ramp[0].speed;
    this.hi = ramp[ramp.length - 1].speed;
    this.colours = Array.from({ length: COLOUR_BINS }, (_, i) =>
      rampColour(ramp, lerp(this.lo, this.hi, i / (COLOUR_BINS - 1))).join(','));
    this.paths = new Map();
    this.last = null;
  }
  segment(a, b, speed, alpha, width) {
    const al = Math.round(clamp(alpha) * ALPHA_BINS);
    if (!al) return (this.last = null);
    const c = Math.round(clamp((speed - this.lo) / (this.hi - this.lo)) * (COLOUR_BINS - 1));
    const w = Math.max(1, Math.round(width * 5));
    const key = (w * 64 + c) * 64 + al;
    let entry = this.paths.get(key);
    if (!entry) this.paths.set(key, (entry = { path: new Path2D(), c, al, w }));
    if (this.last !== a || this.lastKey !== key) entry.path.moveTo(a[0], a[1]);
    entry.path.lineTo(b[0], b[1]);
    this.last = b;
    this.lastKey = key;
  }
  flush() {
    const { ctx } = this;
    ctx.lineCap = 'butt';
    ctx.lineJoin = 'round';
    for (const { path, c, al, w } of this.paths.values()) {
      ctx.strokeStyle = `rgba(${this.colours[c]},${al / ALPHA_BINS})`;
      ctx.lineWidth = w / 5;
      ctx.stroke(path);
    }
    this.paths.clear();
    this.last = null;
  }
}

/** Hero trail: 0.92 at the head, 0.40 at 62%, transparent at the tail. */
const trailAlpha = (f) => (f < 0.62 ? lerp(0.92, 0.4, f / 0.62) : lerp(0.4, 0, (f - 0.62) / 0.38));

/** Background lines fade in and out instead of starting with a hard cut. */
const edgeFade = (line, s) => smooth(s / 160) * smooth((line.length - s) / 160);

function pointAt(line, s) {
  const i = clamp(s / line.step, 0, line.pts.length - 1);
  const i0 = Math.min(line.pts.length - 2, Math.floor(i));
  const f = i - i0;
  return line.pts[i0].map((v, k) => lerp(v, line.pts[i0 + 1][k], f));
}

/** Visit the visible part [tail, head] of a line, with exact fractional ends. */
function walk(line, tail, head, visit) {
  if (head - tail < 0.5) return;
  let prev = pointAt(line, tail);
  let prevS = tail;
  for (let i = Math.floor(tail / line.step) + 1; i * line.step < head; i++) {
    visit(prev, line.pts[i], (prevS + i * line.step) / 2);
    prev = line.pts[i];
    prevS = i * line.step;
  }
  visit(prev, pointAt(line, head), (prevS + head) / 2);
}

function dot(ctx, x, y, r, rgb, alpha, glow = 0) {
  if (alpha <= 0.01 || r <= 0.05) return;
  if (glow) {
    const g = ctx.createRadialGradient(x, y, 0, x, y, r * glow);
    g.addColorStop(0, `rgba(${rgb},${0.42 * alpha})`);
    g.addColorStop(0.35, `rgba(${rgb},${0.13 * alpha})`);
    g.addColorStop(1, `rgba(${rgb},0)`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.arc(x, y, r * glow, 0, TAU);
    ctx.fill();
  }
  ctx.fillStyle = `rgba(${rgb},${alpha})`;
  ctx.beginPath();
  ctx.arc(x, y, r, 0, TAU);
  ctx.fill();
}

function drawBackdrop(ctx, cfg) {
  ctx.fillStyle = cfg.background;
  ctx.fillRect(0, 0, cfg.width, cfg.height);
  ctx.strokeStyle = cfg.graticule;
  ctx.lineWidth = 1.2;
  ctx.setLineDash([5, 8]);
  ctx.beginPath();
  for (let x = cfg.graticuleStep / 2; x < cfg.width; x += cfg.graticuleStep) {
    ctx.moveTo(x, 0);
    ctx.lineTo(x, cfg.height);
  }
  for (let y = cfg.graticuleStep / 2; y < cfg.height; y += cfg.graticuleStep) {
    ctx.moveTo(0, y);
    ctx.lineTo(cfg.width, y);
  }
  ctx.stroke();
  ctx.setLineDash([]);
}

function drawLine(ctx, batch, line, t, cfg, drawEase) {
  const [a, b] = line.marks;
  const drain = line.drain ?? cfg.releaseTime;
  const end = line.letGo + drain;
  const flight = line.length - b;
  const flightTime = flight / (cfg.lineSpeed * 0.95);
  const arrive = line.start - a / cfg.lineSpeed;
  if (t < arrive || t > end + flightTime) return;

  // Head: fly in, draw the bough, wait, fly off
  const x = (t - line.start) / line.draw;
  let head = t < line.start ? a - cfg.lineSpeed * (line.start - t) : a + (b - a) * (line.linear ? clamp(x) : drawEase(x));
  if (t > line.letGo) head = b + flight * clamp((t - line.letGo) / (drain + flightTime) * 1.25);

  // Lead-in: a moving trail that keeps decaying after the head has landed
  const virtualHead = a - cfg.lineSpeed * (line.start - t);
  const leadTail = Math.max(0, virtualHead - cfg.lineDecay);
  if (leadTail < a) {
    walk(line, leadTail, Math.min(a, virtualHead), (p, q, s) => {
      const f = (virtualHead - s) / cfg.lineDecay;
      batch.segment(p, q, q[3], trailAlpha(clamp(f)) * smooth(s / 160) * lerp(0.6, 1, (q[2] + 1) / 2), cfg.lineWidth * lerp(1.45, 0.75, clamp(f)));
    });
  }

  // Tree section: stays lit until released, then drains from the trunk outwards
  if (t > line.start) {
    const out = clamp((t - line.letGo) / drain);
    const from = a + (b - a) * out * out;
    const fresh = Math.exp(-Math.max(0, t - line.start - line.draw * 0.5) / 0.05);
    const pulse = mod1(t * cfg.shimmerCycles + line.phase) * 1.6 - 0.3;
    walk(line, from, Math.min(b, head), (p, q, s) => {
      const f = (s - a) / (b - a);
      const near = Math.exp(-(head - s) / 60) * fresh;
      const glow = cfg.shimmer * Math.exp(-Math.pow((f - pulse) / 0.16, 2));
      const depth = lerp(0.3, 1, Math.pow((q[2] + 1) / 2, 0.9));
      const alpha = line.alpha * cfg.treeAlpha * depth * (1 + 0.5 * glow) + near * 0.5;
      const speed = q[3] + near * 1.1 + glow * 0.2;
      batch.segment(p, q, speed, alpha, line.width * lerp(1.2, 0.8, f) * (1 + near * 0.5));
    });
  }

  // Flight: released into the wind
  if (t > line.letGo && head > b) {
    const span = Math.min(cfg.lineDecay * 0.8, flight * 0.75);
    const gone = clamp((t - end) / flightTime);
    walk(line, Math.max(b, head - span, b + flight * gone), head, (p, q, s) => {
      const fade = trailAlpha(clamp((head - s) / span)) * (1 - smooth((s - b) / flight * 0.9));
      batch.segment(p, q, q[3], fade * line.alpha, line.width * 1.15);
    });
  }

  const moving = t < line.start + line.draw * 0.85 || t > line.letGo;
  if (line.head && moving && head > 1) {
    const p = pointAt(line, head);
    const fade = t > line.letGo ? 1 - smooth((head - b) / flight) : a > 0 ? smooth(head / 160) : 1;
    return { p, r: cfg.headRadius * line.head, alpha: fade * lerp(0.55, 1, (p[2] + 1) / 2) };
  }
}

function drawStar(ctx, star, t, cfg) {
  const on = smooth((t - star.on) / 0.07);
  const off = smooth((t - star.off) / 0.05);
  const k = on * (1 - off);
  if (k <= 0) return;
  const R = cfg.starRadius * (on < 1 ? on * (1 + 0.35 * Math.sin(on * Math.PI)) : 1) * (1 + off * 0.7);
  const rgb = cfg.accent;
  const breathe = 1 + 0.07 * Math.sin(t * TAU * 2);
  dot(ctx, star.x, star.y, R * 0.16, rgb, k, 13 * breathe);
  // Tapered arms with a slight bend: a tiny vortex rather than a clip-art star
  const spin = (1 - on) * -1.6 + off * 1.2;
  for (let i = 0; i < 8; i++) {
    const long = i % 2 === 0;
    const a = -Math.PI / 2 + (i / 8) * TAU + spin;
    const r = R * (long ? (i === 0 || i === 4 ? 1.15 : 0.95) : 0.52) * breathe;
    const half = R * 0.13;
    const at = (q, side) => [
      star.x + r * q * Math.cos(a) - (side + r * 0.09 * Math.sin(q * Math.PI)) * Math.sin(a),
      star.y + r * q * Math.sin(a) + (side + r * 0.09 * Math.sin(q * Math.PI)) * Math.cos(a)
    ];
    const g = ctx.createRadialGradient(star.x, star.y, 0, star.x, star.y, r);
    g.addColorStop(0, `rgba(255,226,170,${k})`);
    g.addColorStop(0.45, `rgba(255,170,50,${k})`);
    g.addColorStop(1, `rgba(${rgb},${k * 0.5})`);
    ctx.fillStyle = g;
    ctx.beginPath();
    ctx.moveTo(...at(0, half));
    ctx.quadraticCurveTo(...at(0.35, half * 0.25), ...at(1, 0));
    ctx.quadraticCurveTo(...at(0.35, -half * 0.25), ...at(0, -half));
    ctx.fill();
  }
  dot(ctx, star.x, star.y, R * 0.13, [255, 240, 212], k);
}

/** Draw loop position `time` (any number; only its fractional part matters). */
export function renderFrame(ctx, scene, time, logo) {
  const { cfg, lines, lights, ambient, ripples, star } = scene;
  const t = mod1(time + cfg.startOffset);
  ctx.save();
  ctx.scale(ctx.canvas.width / cfg.width, ctx.canvas.height / cfg.height);
  drawBackdrop(ctx, cfg);
  const batch = new Batch(ctx, cfg.ramp);
  const heads = [];

  for (const line of ambient) {
    const head = mod1(t + line.phase) * (line.length + line.trail);
    walk(line, Math.max(0, head - line.trail), Math.min(line.length, head), (p, q, s) => {
      batch.segment(p, q, q[3], trailAlpha(clamp((head - s) / line.trail)) * cfg.ambientAlpha * edgeFade(line, s), cfg.lineWidth);
    });
    if (head < line.length) heads.push({ p: pointAt(line, head), r: cfg.headRadius * 0.85, alpha: cfg.ambientAlpha * 1.2 * edgeFade(line, head) });
  }

  for (const ring of ripples) {
    const n = ring.pts.length;
    for (let i = 0; i < n; i++) {
      const u = i / n;
      const wake = mod1((t + ring.phase - u * 1) * ring.streaks);
      const light = 0.13 + 0.75 * Math.pow(1 - wake, 3);
      const p = ring.pts[i];
      batch.segment(p, ring.pts[(i + 1) % n], ring.speed + 0.3 * light, light * ring.fade * lerp(0.5, 1, (p[2] + 1) / 2), cfg.lineWidth * 0.9);
    }
  }
  batch.flush();

  // Lines may start before 0 or finish after 1, so also draw the neighbouring loops
  for (const shift of [-1, 0, 1]) {
    for (const line of lines) {
      const head = drawLine(ctx, batch, line, t + shift, cfg, scene.drawEase);
      if (head) heads.push(head);
    }
  }
  batch.flush();
  for (const { p, r, alpha } of heads) dot(ctx, p[0], p[1], r, rampColour(cfg.ramp, p[3]), clamp(alpha));

  for (const shift of [-1, 0, 1]) {
    const now = t + shift;
    for (const l of lights) {
      const on = clamp((now - l.on) / 0.05);
      const k = smooth(on) * (1 - smooth((now - l.off) / 0.04));
      if (k <= 0) continue;
      const twinkle = 0.8 + 0.2 * Math.sin((t * l.cycles + l.phase) * TAU);
      dot(ctx, l.x, l.y, l.size * k * (1 + 0.5 * Math.sin(on * Math.PI)), l.rgb, k * twinkle, 6);
    }
    drawStar(ctx, star, now, cfg);
  }

  if (logo) {
    const w = cfg.logoWidth;
    const h = (w * logo.naturalHeight) / logo.naturalWidth;
    const x = cfg.width - cfg.logoMargin - w;
    // Quiet zone: lines dissolve before they reach the logo
    ctx.save();
    ctx.translate(x + w / 2, cfg.logoMargin + h / 2);
    ctx.scale(1, 0.62);
    const g = ctx.createRadialGradient(0, 0, w * 0.5, 0, 0, w);
    g.addColorStop(0, cfg.background);
    g.addColorStop(1, `${cfg.background}00`);
    ctx.fillStyle = g;
    ctx.fillRect(-w, -w, w * 2, w * 2);
    ctx.restore();
    ctx.drawImage(logo, x, cfg.logoMargin, w, h);
  }
  ctx.restore();
}
