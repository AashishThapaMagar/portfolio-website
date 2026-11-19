// The arena portal: a rounded window, drawn on a canvas over the section,
// through which the next arena's footage shows. The footage is locked to the
// section (cover-fit), so the window moves over a still picture, and the
// window leans toward the pointer in fake 3D. Travelling grows the window to
// fill the section, then the next arena becomes the background.
const FOCAL = 850;
const RADIUS = 90;

const ease = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

function animate(set: (v: number) => void, ms: number): Promise<void> {
  return new Promise((done) => {
    const start = performance.now();
    const step = (now: number) => {
      const t = Math.min(1, (now - start) / ms);
      set(ease(t));
      if (t < 1) requestAnimationFrame(step);
      else done();
    };
    requestAnimationFrame(step);
  });
}

type Media = HTMLVideoElement | HTMLImageElement;

export type Portal = {
  travel: (to?: number) => Promise<void>;
  dispose: () => void;
};

export function startPortal(opts: {
  section: HTMLElement;
  canvas: HTMLCanvasElement;
  window: HTMLElement;
  media: Media[];
  current: () => number;
  commit: (to: number) => void;
  reveal: () => void;
}): Portal {
  const { section, canvas, window: frame, media } = opts;
  const ctx = canvas.getContext("2d")!;
  const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
  let w = 0;
  let h = 0;
  let rotX = 0;
  let rotY = 0;
  let targetX = 0;
  let targetY = 0;
  let expansion = 0;
  let maskScale = 0;
  let showing = (opts.current() + 1) % media.length;
  let busy = false;
  let raf = 0;
  let last = performance.now();
  let visible = false;

  const size = () => {
    const r = section.getBoundingClientRect();
    const d = Math.min(devicePixelRatio || 1, 2);
    w = r.width;
    h = r.height;
    canvas.width = Math.round(w * d);
    canvas.height = Math.round(h * d);
    canvas.style.width = `${w}px`;
    canvas.style.height = `${h}px`;
    ctx.setTransform(d, 0, 0, d, 0, 0);
  };

  const drawCover = (m: Media) => {
    const mw = (m as HTMLVideoElement).videoWidth || (m as HTMLImageElement).naturalWidth;
    const mh = (m as HTMLVideoElement).videoHeight || (m as HTMLImageElement).naturalHeight;
    if (!mw || !mh) return;
    const s = Math.max(w / mw, h / mh);
    ctx.drawImage(m, (w - mw * s) / 2, (h - mh * s) / 2, mw * s, mh * s);
  };

  // A rounded rectangle as points, centred on the origin.
  const outline = (rw: number, rh: number, r: number) => {
    r = Math.min(r, rw / 2, rh / 2);
    const arcs: [number, number, number, number][] = [
      [rw / 2 - r, -rh / 2 + r, -Math.PI / 2, 0],
      [rw / 2 - r, rh / 2 - r, 0, Math.PI / 2],
      [-rw / 2 + r, rh / 2 - r, Math.PI / 2, Math.PI],
      [-rw / 2 + r, -rh / 2 + r, Math.PI, Math.PI * 1.5],
    ];
    const pts: [number, number][] = [];
    for (const [cx, cy, a0, a1] of arcs) {
      for (let i = 0; i <= 10; i++) {
        const a = a0 + ((a1 - a0) * i) / 10;
        pts.push([cx + Math.cos(a) * r, cy + Math.sin(a) * r]);
      }
    }
    return pts;
  };

  const draw = (now: number) => {
    raf = requestAnimationFrame(draw);
    const dt = Math.min(now - last, 40);
    last = now;
    if (!visible) return;
    rotX += (targetX - rotX) * Math.min(1, dt * 0.009);
    rotY += (targetY - rotY) * Math.min(1, dt * 0.009);
    ctx.clearRect(0, 0, w, h);
    const sr = section.getBoundingClientRect();
    const r = frame.getBoundingClientRect();
    const e = expansion;
    const rcx = r.left - sr.left + r.width / 2;
    const rcy = r.top - sr.top + r.height / 2;
    const cx = rcx + (w / 2 - rcx) * e;
    const cy = rcy + (h / 2 - rcy) * e;
    const scale = e ? 1 : maskScale;
    const bw = (r.width + (w - r.width) * e) * scale;
    const bh = (r.height + (h - r.height) * e) * scale;
    if (bw < 1 || bh < 1) return;
    const ax = (rotX * (1 - e) * Math.PI) / 180;
    const ay = (rotY * (1 - e) * Math.PI) / 180;
    const pts = outline(bw, bh, RADIUS * (1 - e) * scale);
    ctx.save();
    ctx.beginPath();
    pts.forEach(([x, y], i) => {
      const xx = x * Math.cos(ay);
      const yy = y * Math.cos(ax);
      const z = x * Math.sin(ay) - y * Math.sin(ax);
      const p = FOCAL / (FOCAL + z);
      if (i) ctx.lineTo(cx + xx * p, cy + yy * p);
      else ctx.moveTo(cx + xx * p, cy + yy * p);
    });
    ctx.closePath();
    ctx.clip();
    ctx.fillStyle = "#030303";
    ctx.fillRect(0, 0, w, h);
    drawCover(media[showing]);
    ctx.restore();
  };

  const reveal = async () => {
    maskScale = 0;
    opts.reveal();
    await animate((v) => (maskScale = v), reduced ? 1 : 1050);
  };

  const onMove = (e: PointerEvent) => {
    if (busy || e.pointerType !== "mouse") return;
    const r = section.getBoundingClientRect();
    targetY = ((e.clientX - r.left) / r.width - 0.5) * 37.4;
    targetX = ((e.clientY - r.top) / r.height - 0.5) * -33;
  };
  const onLeave = () => {
    targetX = targetY = 0;
  };
  section.addEventListener("pointermove", onMove);
  section.addEventListener("pointerleave", onLeave);
  const ro = new ResizeObserver(size);
  ro.observe(section);
  const io = new IntersectionObserver(([entry]) => {
    visible = entry.isIntersecting;
    if (visible && maskScale === 0 && !busy) reveal();
  });
  io.observe(section);
  size();
  raf = requestAnimationFrame(draw);

  const travel = async (to?: number) => {
    if (busy) return;
    const next = to ?? (opts.current() + 1) % media.length;
    if (next === opts.current()) return;
    busy = true;
    targetX = targetY = 0;
    try {
      showing = next;
      const m = media[next];
      if (m instanceof HTMLVideoElement) {
        m.currentTime = 0;
        await m.play().catch(() => undefined);
      }
      section.classList.add("is-travelling");
      await animate((v) => (expansion = v), reduced ? 1 : 1100);
      opts.commit(next);
      await new Promise((r) => requestAnimationFrame(() => requestAnimationFrame(r)));
      expansion = 0;
      maskScale = 0;
      showing = (next + 1) % media.length;
      const following = media[showing];
      if (following instanceof HTMLVideoElement) following.play().catch(() => undefined);
      section.classList.remove("is-travelling");
      await reveal();
    } finally {
      expansion = 0;
      maskScale = 1;
      section.classList.remove("is-travelling");
      busy = false;
    }
  };

  return {
    travel,
    dispose: () => {
      cancelAnimationFrame(raf);
      ro.disconnect();
      io.disconnect();
      section.removeEventListener("pointermove", onMove);
      section.removeEventListener("pointerleave", onLeave);
    },
  };
}
