import { motion, useScroll, useTransform, type MotionValue } from "framer-motion";
import { useCallback, useEffect, useRef, useState } from "react";
import {
  arenas, awards, commands, experience, fighterModel, game, itch, profile, projectSignatures,
  projects, reelRows, skills, stats,
} from "./content";
import { startFighter, type FighterStage } from "./fighter";
import { startPortal, type Portal } from "./portal";

const NAV = [
  { label: "Arena", href: "#arena" },
  { label: "Work", href: "#work" },
  { label: "Moves", href: "#moves" },
  { label: "Contact", href: "#contact" },
];
const ROUNDS: Record<string, string> = {
  top: "Select",
  about: "Round 1 · The fighter",
  arena: "Round 2 · The arena",
  reel: "Highlight reel",
  work: "Round 3 · The work",
  moves: "Round 4 · Move list",
  contact: "Final round",
};
const reduced = () => matchMedia("(prefers-reduced-motion: reduce)").matches;

// ATM, Aashish's mark: a red slash through gold italic letters.
function Mark({ size = 34 }: { size?: number }) {
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-hidden="true">
      <rect width="64" height="64" rx="14" fill="#07080c" stroke="rgba(255,255,255,.18)" />
      <polygon points="40,0 52,0 24,64 12,64" fill="#e0334c" />
      <text x="32" y="43" textAnchor="middle" fontFamily="Anton, Impact, sans-serif" fontSize="24" fontStyle="italic"
        fill="#f2b84b" stroke="#07080c" strokeWidth="3" paintOrder="stroke">ATM</text>
    </svg>
  );
}

function Sparkle() {
  return (
    <svg className="badge-star" width="16" height="18" viewBox="0 0 24 24" fill="currentColor" aria-hidden="true">
      <path d="M12 2.6C12.55 2.6 12.88 3.15 13.08 4.7c.62 4.7 1.52 5.6 6.22 6.22 1.55.2 2.1.53 2.1 1.08s-.55.88-2.1 1.08c-4.7.62-5.6 1.52-6.22 6.22-.2 1.55-.53 2.1-1.08 2.1s-.88-.55-1.08-2.1c-.62-4.7-1.52-5.6-6.22-6.22C3.15 12.88 2.6 12.55 2.6 12s.55-.88 2.1-1.08c4.7-.62 5.6-1.52 6.22-6.22C11.12 3.15 11.45 2.6 12 2.6Z" />
    </svg>
  );
}

// ---------------------------------------------------------------- preloader

function Preloader({ progress, done }: { progress: number; done: boolean }) {
  return (
    <div className={`preloader${done ? " is-done" : ""}`} aria-hidden={done}>
      <div className="preloader-count" role="status" aria-live="polite">
        <span>{Math.round(progress * 100)}</span>
        <span className="percent">%</span>
      </div>
      <div className="preloader-line" style={{ transform: `scaleX(${progress})` }} />
    </div>
  );
}

// ---------------------------------------------------------------- header

function Header({ round, progress }: { round: string; progress: number }) {
  const [open, setOpen] = useState(false);
  useEffect(() => {
    document.body.classList.toggle("menu-open", open);
    const onKey = (e: KeyboardEvent) => e.key === "Escape" && setOpen(false);
    const onResize = () => innerWidth > 900 && setOpen(false);
    addEventListener("keydown", onKey);
    addEventListener("resize", onResize);
    return () => {
      removeEventListener("keydown", onKey);
      removeEventListener("resize", onResize);
    };
  }, [open]);
  return (
    <header className="header">
      <div className="menu-backdrop" onClick={() => setOpen(false)} />
      <a className="logo appear appear--scale" href="#top" aria-label="Aashish Thapa Magar, home" style={{ ["--d" as string]: "0.08s" }}>
        <span className="logo-slot"><Mark /></span>
        <span className="logo-word">Aashish<span className="logo-suffix"> Thapa Magar</span></span>
      </a>
      <nav id="site-nav" aria-label="Primary">
        {NAV.map((n, i) => (
          <a key={n.href} className={`pill appear ${i % 2 ? "appear--soft" : "appear--scale"}`} href={n.href}
            style={{ ["--d" as string]: `${0.16 + i * 0.12}s` }} onClick={() => setOpen(false)}>
            {n.label}
          </a>
        ))}
      </nav>
      <div className="header-end">
        <a className="btn btn-solid header-cta appear appear--scale" href={profile.resume} target="_blank" rel="noreferrer"
          style={{ ["--d" as string]: "0.34s" }}>
          Résumé
        </a>
        <button className="burger appear appear--scale" type="button" aria-controls="site-nav" aria-expanded={open}
          aria-label={open ? "Close menu" : "Open menu"} onClick={() => setOpen(!open)} style={{ ["--d" as string]: "0.34s" }}>
          <span /><span /><span />
        </button>
      </div>
      <div className="hud" aria-hidden="true">
        <span className="hud-p1">P1 · AASHISH</span>
        <span className="hud-bar"><span style={{ transform: `scaleX(${progress})` }} /></span>
        <span className="hud-round">{round}</span>
      </div>
    </header>
  );
}

// ---------------------------------------------------------------- hero

function StatIcon({ kind }: { kind: "game" | "trophy" | "film" }) {
  if (kind === "game")
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2.4" y="6" width="19.2" height="12" rx="6" fill="#f2b84b" />
        <path d="M7.5 10v4M5.5 12h4" stroke="#111" strokeWidth="1.8" strokeLinecap="round" />
        <circle cx="15.6" cy="11" r="1.2" fill="#111" /><circle cx="18" cy="13.2" r="1.2" fill="#111" />
      </svg>
    );
  if (kind === "trophy")
    return (
      <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
        <rect x="2.4" y="2.4" width="19.2" height="19.2" rx="6.2" fill="#fff" />
        <path d="M8.5 7h7v3.2a3.5 3.5 0 0 1-7 0zM12 13.7V16M9.5 17h5" stroke="#111" strokeWidth="1.7" strokeLinecap="round" fill="none" />
      </svg>
    );
  return (
    <svg width="20" height="20" viewBox="0 0 24 24" aria-hidden="true">
      <rect x="2.4" y="4.6" width="19.2" height="14.8" rx="3.4" fill="none" stroke="#e8e8e8" strokeWidth="1.6" />
      <path d="M10 9.2v5.6l4.6-2.8z" fill="#e0334c" />
    </svg>
  );
}

function Hero() {
  return (
    <section className="hero" id="top" data-round="top">
      <div className="hero-copy">
        <span className="badge appear appear--pop" style={{ ["--d" as string]: "0.22s" }}>
          <Sparkle /> Open to new-grad roles · Graduating Dec 2026
        </span>
        <h1>
          <span className="headline-line"><span className="appear appear--mask" style={{ ["--d" as string]: "0.42s" }}>
            I build <em>worlds</em> worth playing
          </span></span>
          <span className="headline-line"><span className="appear appear--mask" style={{ ["--d" as string]: "0.62s" }}>
            with code, AI and film.
          </span></span>
        </h1>
        <p className="lede appear appear--soft" style={{ ["--d" as string]: "0.82s" }}>
          I’m Aashish Thapa Magar, a computer science senior at UNT. My latest project brings two players
          onto the same rope for a climb up Everest.
        </p>
        <div className="hero-actions">
          <ProjectBrowser />
          <a className="btn btn-ghost btn-hero appear appear--btn" href={itch} target="_blank" rel="noreferrer" style={{ ["--d" as string]: "0.96s" }}>
            Play Who Won?
          </a>

        </div>
      </div>
      <footer className="stats">
        <span className="stat appear appear--stat" style={{ ["--d" as string]: "1.12s" }}>
          <StatIcon kind="game" /> Seven-fighter 3D game, released free
        </span>
        <span className="stat appear appear--stat" style={{ ["--d" as string]: "1.28s" }}>
          <StatIcon kind="trophy" /> UNT Senior Design Award 2026
        </span>
        <span className="stat appear appear--stat" style={{ ["--d" as string]: "1.44s" }}>
          <StatIcon kind="film" /> Best Micro Short Film, Golden Lion 2026
        </span>
      </footer>
    </section>
  );
}

// ---------------------------------------------------------------- about

const ABOUT =
  "I'm Aashish, a computer science senior at UNT, from Nepal. I build backend services in Python and Java, AI tools people can actually use, and a 3D fighting game that taught me performance, tooling and how to ship. I direct short films too, so I care how things feel, not only how they work.";

function Char({ ch, i, n, progress }: { ch: string; i: number; n: number; progress: MotionValue<number> }) {
  const start = i / n;
  const opacity = useTransform(progress, [start, Math.min(1, start + 0.08)], [0.18, 1]);
  return <motion.span style={{ opacity }}>{ch}</motion.span>;
}

function RevealText({ text }: { text: string }) {
  const ref = useRef<HTMLParagraphElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start 0.85", "end 0.35"] });
  const chars = [...text];
  return (
    <p ref={ref} className="reveal-text" aria-label={text}>
      <span aria-hidden="true">
        {chars.map((ch, i) => <Char key={i} ch={ch} i={i} n={chars.length} progress={scrollYProgress} />)}
      </span>
    </p>
  );
}

function About({ fighter }: { fighter: FighterStage | null }) {
  const keys: [string, string, string][] = [["J", "jab", "Jab"], ["K", "kick", "Kick"], ["U", "uppercut", "Uppercut"], ["T", "taunt", "Taunt"]];
  return (
    <section className="about sec" id="about" data-round="about"
      data-fighter={JSON.stringify({ x: 0.5, y: -0.9, s: 1, yaw: -32, clip: "idle", phone: { x: 0.45, y: -0.96, s: 0.6, yaw: -25 } })}>
      <div className="sec-inner about-grid">
        <div>
          <p className="kicker">Round 01 — The fighter</p>
          <h2 className="display">About</h2>
          <RevealText text={ABOUT} />
          <dl className="about-stats">
            {stats.map((s) => (
              <div key={s.label}>
                <dt>{s.value.toFixed(s.decimals)}</dt>
                <dd>{s.label}<small>{s.note}</small></dd>
              </div>
            ))}
          </dl>
          <div className="keycaps">
            <span className="keycaps-label">Try him:</span>
            {keys.map(([k, clip, label]) => (
              <button key={k} type="button" className="keycap" onClick={() => fighter?.play(clip)} disabled={!fighter}>
                <kbd>{k}</kbd>{label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- arena portal

function Arena() {
  const section = useRef<HTMLElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const windowRef = useRef<HTMLButtonElement>(null);
  const videos = useRef<HTMLVideoElement[]>([]);
  const [current, setCurrent] = useState(0);
  const currentRef = useRef(0);
  const portal = useRef<Portal | null>(null);
  const [revealKey, setRevealKey] = useState(0);
  const [hover, setHover] = useState(false);
  const cursor = useRef<HTMLDivElement>(null);
  const next = (current + 1) % arenas.length;

  useEffect(() => {
    const el = section.current!;
    // Only the arena on screen and the next one play.
    const io = new IntersectionObserver(([entry]) => {
      videos.current.forEach((v, i) => {
        const wanted = entry.isIntersecting && (i === currentRef.current || i === (currentRef.current + 1) % arenas.length);
        if (wanted) v.play().catch(() => undefined);
        else v.pause();
      });
    });
    io.observe(el);
    portal.current = startPortal({
      section: el,
      canvas: canvas.current!,
      window: windowRef.current!,
      media: videos.current,
      current: () => currentRef.current,
      commit: (to) => {
        const old = currentRef.current;
        currentRef.current = to;
        setCurrent(to);
        videos.current.forEach((v, i) => i !== to && i !== (to + 1) % arenas.length && i !== old && v.pause());
      },
      reveal: () => setRevealKey((k) => k + 1),
    });
    return () => {
      io.disconnect();
      portal.current?.dispose();
    };
  }, []);

  // The ring cursor over the window (mouse only).
  useEffect(() => {
    const el = section.current!;
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    const move = (e: PointerEvent) => {
      if (e.pointerType !== "mouse") return;
      x = e.clientX;
      y = e.clientY;
      cursor.current?.classList.add("is-visible");
    };
    const leave = () => cursor.current?.classList.remove("is-visible");
    const loop = () => {
      raf = requestAnimationFrame(loop);
      cx += (x - cx) * 0.2;
      cy += (y - cy) * 0.2;
      if (cursor.current) cursor.current.style.transform = `translate3d(${cx}px, ${cy}px, 0)`;
    };
    el.addEventListener("pointermove", move);
    el.addEventListener("pointerleave", leave);
    loop();
    return () => {
      cancelAnimationFrame(raf);
      el.removeEventListener("pointermove", move);
      el.removeEventListener("pointerleave", leave);
    };
  }, []);

  const a = arenas[current];
  return (
    <section ref={section} className="arena" id="arena" data-round="arena">
      <div className="arena-bg" aria-hidden="true">
        {arenas.map((ar, i) => (
          <video key={ar.name} ref={(v) => { if (v) videos.current[i] = v; }} className={i === current ? "is-visible" : ""}
            src={ar.video} poster={ar.poster} muted loop playsInline preload={i < 2 ? "auto" : "metadata"} />
        ))}
      </div>
      <div className="arena-shade" aria-hidden="true" />
      <canvas ref={canvas} className="portal-canvas" aria-hidden="true" />
      <p className="kicker arena-kicker">Round 02 — Choose your arena</p>
      <ol className="arena-list" aria-label="Arenas">
        {arenas.map((ar, i) => (
          <li key={ar.name}>
            <button type="button" className={i === current ? "active" : ""} aria-current={i === current}
              onClick={() => portal.current?.travel(i)}>
              {ar.name}
            </button>
          </li>
        ))}
      </ol>
      <div className="portal-wrap">
        <div className="portal-heading" key={`h${revealKey}`}>
          <span>Next:</span>
          <span><span className="mono">[{String(next + 1).padStart(2, "0")}]</span> <strong>{arenas[next].name}</strong></span>
        </div>
        <button ref={windowRef} type="button" className="portal" aria-label={`Travel to ${arenas[next].name}`}
          onClick={() => portal.current?.travel()} onPointerEnter={() => setHover(true)} onPointerLeave={() => setHover(false)} />
      </div>
      <div className="arena-content" key={`c${current}`}>
        <h2 className="arena-title">{a.name}</h2>
        <dl className="facts">
          <div className="fact"><dt>Time</dt><dd>{a.time}</dd></div>
          <div className="fact"><dt>Setting</dt><dd>{a.setting}</dd></div>
          <div className="fact"><dt>On screen</dt><dd>{a.fight}, real gameplay</dd></div>
          <div className="fact"><dt>Play it</dt><dd><a href={itch} target="_blank" rel="noreferrer">Free on itch.io ↗</a></dd></div>
        </dl>
      </div>
      <div ref={cursor} className={`ring-cursor${hover ? " is-enter" : ""}`} aria-hidden="true">
        <span className="cursor-orbit" /><span className="cursor-dot" /><span className="cursor-label">Enter</span>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- highlight reel

function Reel() {
  const ref = useRef<HTMLElement>(null);
  const rows = useRef<(HTMLDivElement | null)[]>([]);
  useEffect(() => {
    if (reduced()) return;
    const onScroll = () => {
      const el = ref.current;
      if (!el) return;
      const offset = (scrollY - el.offsetTop + innerHeight) * 0.3;
      if (rows.current[0]) rows.current[0].style.transform = `translate3d(${offset - 600}px,0,0)`;
      if (rows.current[1]) rows.current[1].style.transform = `translate3d(${-(offset - 200)}px,0,0)`;
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);
  return (
    <section ref={ref} className="reel" id="reel" data-round="reel" aria-label="Highlight reel">
      <div className="reel-head sec-inner">
        <p className="kicker">Highlight reel</p>
        <p className="reel-note">Every frame below is from Who Won?, recorded in the game.</p>
      </div>
      {reelRows.map((row, r) => (
        <div key={r} className="reel-row" ref={(el) => { rows.current[r] = el; }}>
          {[...row, ...row, ...row].map((src, i) => (
            <img key={i} src={src} alt="" loading="lazy" decoding="async" />
          ))}
        </div>
      ))}
    </section>
  );
}

// ---------------------------------------------------------------- work

type Card = {
  title: string;
  kind: string;
  year: string;
  blurb: string;
  highlights: string[];
  stack: string[];
  links: { label: string; href: string }[];
  image?: string;
  accent: string;
};

const cards: Card[] = [
  {
    title: game.title,
    kind: "Game",
    year: "2026",
    blurb: game.summary,
    highlights: game.points.slice(0, 3),
    stack: game.stack.filter((s) => s !== "Mixamo"),
    links: [{ label: "Play free", href: itch }, { label: "Code", href: game.repo }],
    image: "/media/ww-ko.webp",
    accent: "#f2b84b",
  },
  ...projects.map((p) => ({ ...p, highlights: p.highlights.slice(0, 3) })),
];

function ProjectBrowser() {
  const modal = useRef<HTMLDialogElement>(null);
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const results = cards.filter(card =>
    (category === "All" || category === card.kind) &&
    [card.title, card.blurb, ...card.stack].join(" ").toLowerCase().includes(query.trim().toLowerCase())
  );
  return <>
    <button className="btn btn-solid btn-hero appear appear--btn" aria-haspopup="dialog"
      style={{ ["--d" as string]: "0.9s" }} onClick={() => modal.current?.showModal()}>
      Browse projects
    </button>
    <dialog ref={modal} className="catalog" aria-labelledby="project-heading">
      <header>
        <div>
          <h2 id="project-heading">Project index</h2>
          <button onClick={() => modal.current?.close()} aria-label="Close projects">Close ×</button>
        </div>
        <input type="search" autoFocus placeholder="Search by title or technology" aria-label="Search projects"
          value={query} onChange={event => setQuery(event.target.value)} />
        <div role="group" aria-label="Project category">
          {["All", ...new Set(cards.map(card => card.kind))].map(kind =>
            <button key={kind} aria-pressed={category === kind} onClick={() => setCategory(kind)}>{kind}</button>
          )}
          <span role="status">{results.length} / {cards.length}</span>
        </div>
      </header>
      <section key={category + query}>
        {results.length === 0 && <p>No matches. Try a different technology or category.</p>}
        {results.map(card => <details key={card.title} name="project">
          <summary>
            {card.image ? <img loading="lazy" src={card.image} alt="" /> : <b style={{color: card.accent}}>{card.title[0]}</b>}
            <span><small>{card.kind} · {card.year}</small>{card.title}</span>
          </summary>
          <article>
            <p>{card.blurb}</p>
            <ul>{card.highlights.map(item => <li key={item}>{item}</li>)}</ul>
            <small>{card.stack.join(" · ")}</small>
            {card.links.map(link => <a key={link.href} href={link.href} target="_blank" rel="noreferrer">{link.label} ↗</a>)}
          </article>
        </details>)}
      </section>
    </dialog>
  </>;
}

function WorkCard({ card, i, n, progress }: { card: Card; i: number; n: number; progress: MotionValue<number> }) {
  const target = 1 - (n - 1 - i) * 0.03;
  const scale = useTransform(progress, [i / n, 1], [1, target]);
  const sig = projectSignatures[card.title];
  return (
    <div className="card-slot">
      <motion.article className="card" style={{ scale, top: `calc(var(--card-top) + ${i * 22}px)`, ["--accent" as string]: card.accent }}>
        <div className="card-top">
          <span className="card-num">{String(i + 1).padStart(2, "0")}</span>
          <div className="card-titles">
            <span className="card-kind">{card.kind} · {card.year}</span>
            <h3>{card.title}</h3>
          </div>
          <div className="card-links">
            {card.links.map((l) => (
              <a key={l.href} className="btn btn-ghost" href={l.href} target="_blank" rel="noreferrer">{l.label} ↗</a>
            ))}
          </div>
        </div>
        <div className="card-body">
          <div className="card-text">
            <p>{card.blurb}</p>
            <ul>{card.highlights.map((h) => <li key={h}>{h}</li>)}</ul>
            <div className="chips">{card.stack.map((s) => <span key={s}>{s}</span>)}</div>
          </div>
          <div className="card-media">
            {card.image ? (
              <img src={card.image} alt={`${card.title}`} loading="lazy" />
            ) : (
              <div className="card-sig">
                <strong>{sig?.value ?? card.kind}</strong>
                <span>{sig?.label}</span>
              </div>
            )}
          </div>
        </div>
      </motion.article>
    </div>
  );
}

const NUMBERS = ["Zero", "One", "Two", "Three", "Four", "Five", "Six", "Seven", "Eight", "Nine", "Ten", "Eleven", "Twelve"];
const KINDS = ["All", ...Array.from(new Set(cards.map((c) => c.kind)))];
const plural = (k: string) => (k === "All" || k === "AI" || k.endsWith("tech") || k.endsWith("stack") ? k : `${k}s`);

function Work() {
  const ref = useRef<HTMLDivElement>(null);
  const top = useRef<HTMLDivElement>(null);
  const { scrollYProgress } = useScroll({ target: ref, offset: ["start start", "end end"] });
  const [kind, setKind] = useState("All");
  const shown = kind === "All" ? cards : cards.filter((c) => c.kind === kind);
  const games = shown.filter((c) => c.kind === "Game").length;
  const count = NUMBERS[shown.length] ?? String(shown.length);
  const pick = (k: string) => {
    setKind(k);
    const y = top.current ? top.current.getBoundingClientRect().top + window.scrollY - 90 : 0;
    if (window.scrollY > y) window.scrollTo({ top: y, behavior: "smooth" });
  };
  return (
    <section className="work sec" id="work" data-round="work">
      <div className="sec-inner" ref={top}>
        <p className="kicker">Round 03 — The work</p>
        <h2 className="display">
          {count} {shown.length === 1 ? "build" : "builds"},<br />
          <em>{kind === "All" ? `${NUMBERS[games]?.toLowerCase() ?? games} of them games.` : `filed under ${plural(kind)}.`}</em>
        </h2>
        <div className="work-filter" role="group" aria-label="Filter projects">
          {KINDS.map((k) => {
            const n = k === "All" ? cards.length : cards.filter((c) => c.kind === k).length;
            return (
              <button key={k} aria-pressed={kind === k} className={kind === k ? "on" : ""} onClick={() => pick(k)}>
                {plural(k)} <span>{n}</span>
              </button>
            );
          })}
        </div>
      </div>
      <div ref={ref} className="cards sec-inner" key={kind}>
        {shown.map((c, i) => <WorkCard key={c.title} card={c} i={i} n={shown.length} progress={scrollYProgress} />)}
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- move list

function Moves() {
  return (
    <section className="moves sec" id="moves" data-round="moves"
      data-fighter={JSON.stringify({ x: -0.55, y: -0.9, s: 0.95, yaw: 34, clip: "block", phone: { x: 0.45, y: -0.96, s: 0.5, yaw: -20 } })}>
      <div className="sec-inner moves-grid">
        <div className="moves-list">
          <p className="kicker">Round 04 — Move list</p>
          <h2 className="display">Moves</h2>
          <ol>
            {skills.map((s, i) => (
              <li key={s.group}>
                <span className="command mono" aria-hidden="true">{commands[i % commands.length]}</span>
                <span className="move-name">{s.group}</span>
                <span className="move-items">{s.items.join(" · ")}</span>
              </li>
            ))}
          </ol>
          <div className="record">
            {experience.map((e) => (
              <div key={e.role} className="record-item">
                <span className="mono">{e.dates}</span>
                <strong>{e.role}</strong>
                <span>{e.company}, {e.place}</span>
              </div>
            ))}
            {awards.map((a) => (
              <div key={a.title} className="record-item">
                <span className="mono">{a.kicker}</span>
                <strong>{a.title}</strong>
                <span>{a.text}</span>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

// ---------------------------------------------------------------- finale

function Finale() {
  const [copied, setCopied] = useState(false);
  const copy = useCallback(() => {
    navigator.clipboard?.writeText(profile.email).then(
      () => {
        setCopied(true);
        setTimeout(() => setCopied(false), 1800);
      },
      () => undefined,
    );
  }, []);
  return (
    <section className="finale sec" id="contact" data-round="contact"
      data-fighter={JSON.stringify({ x: 0.52, y: -0.9, s: 1.05, yaw: -12, clip: "victory", phone: { x: 0.3, y: -0.96, s: 0.5, yaw: -10 } })}>
      <div className="sec-inner finale-inner">
        <p className="kicker">Final round</p>
        <h2 className="display finale-title">Ready for<br /><em>round two?</em></h2>
        <p className="lede">I'm looking for new-grad roles in software, applied AI and gameplay or tools engineering, starting after December 2026.</p>
        <div className="email-row">
          <a className="email mono" href={`mailto:${profile.email}`}>{profile.email}</a>
          <button type="button" className="btn btn-ghost" onClick={copy}>{copied ? "Copied" : "Copy"}</button>
        </div>
        <div className="hero-actions finale-actions">
          <a className="btn btn-solid btn-hero" href={profile.resume} target="_blank" rel="noreferrer">Software résumé</a>
          <a className="btn btn-ghost btn-hero" href={profile.gameResume} target="_blank" rel="noreferrer">Gameplay résumé</a>
          <a className="btn btn-ghost btn-hero" href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
          <a className="btn btn-ghost btn-hero" href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        </div>
      </div>
      <footer className="foot sec-inner">
        <span>© 2026 {profile.name} · {profile.location}</span>
        <span>The fighter is Ananta, from <a href={itch} target="_blank" rel="noreferrer">Who Won?</a></span>
        <a href="/classic.html">Classic site →</a>
      </footer>
    </section>
  );
}

// ---------------------------------------------------------------- app

export default function App() {
  const canvas = useRef<HTMLCanvasElement>(null);
  const [fighter, setFighter] = useState<FighterStage | null>(null);
  const [progress, setProgress] = useState(0);
  const [done, setDone] = useState(false);
  const [round, setRound] = useState(ROUNDS.top);
  const [scrolled, setScrolled] = useState(0);
  const [settled, setSettled] = useState(false);

  // The mark flies from the middle of the screen to the header, then the
  // header's own copy takes over.
  useEffect(() => {
    if (!done) return;
    const t = setTimeout(() => {
      document.body.classList.add("logo-settled");
      setSettled(true);
    }, reduced() ? 0 : 1650);
    return () => clearTimeout(t);
  }, [done]);

  // Preloader: the counter follows the fighter's download, but never runs
  // faster than ~2.4 s, so the opening has time to breathe.
  useEffect(() => {
    let loaded = 0;
    let finished = false;
    const started = performance.now();
    const floor = reduced() ? 0 : 650;
    let raf = 0;
    const tick = () => {
      const time = Math.min(1, (performance.now() - started) / floor || 1);
      const p = Math.min(loaded, time);
      setProgress(p);
      if (p >= 1 && !finished) {
        finished = true;
        setDone(true);
        document.body.classList.add("intro-ready");
        return;
      }
      raf = requestAnimationFrame(tick);
    };
    raf = requestAnimationFrame(tick);
    // Never hold the page longer than 7 s, even on a slow line.
    const bail = setTimeout(() => (loaded = 1), 2200);
    let stage: FighterStage | null = null;
    startFighter(canvas.current!, fighterModel, (p) => (loaded = Math.max(loaded, p)))
      .then((s) => {
        stage = s;
        setFighter(s);
      })
      .catch(() => (loaded = 1));
    return () => {
      cancelAnimationFrame(raf);
      clearTimeout(bail);
      stage?.dispose();
    };
  }, []);

  // Keys J/K/U/T throw his moves.
  useEffect(() => {
    if (!fighter) return;
    const map: Record<string, string> = { j: "jab", k: "kick", u: "uppercut", t: "taunt" };
    const onKey = (e: KeyboardEvent) => {
      const target = e.target as HTMLElement;
      if (e.metaKey || e.ctrlKey || e.altKey || target.closest("input,textarea,dialog")) return;
      const clip = map[e.key.toLowerCase()];
      if (clip) fighter.play(clip);
    };
    addEventListener("keydown", onKey);
    return () => removeEventListener("keydown", onKey);
  }, [fighter]);

  // The HUD: page progress and the round under the middle of the screen.
  useEffect(() => {
    const onScroll = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      setScrolled(max > 0 ? scrollY / max : 0);
      document.body.classList.toggle("is-scrolled", scrollY > innerHeight * 0.6);
      const middle = innerHeight * 0.5;
      for (const el of document.querySelectorAll<HTMLElement>("[data-round]")) {
        const r = el.getBoundingClientRect();
        if (r.top <= middle && r.bottom >= middle) {
          setRound(ROUNDS[el.dataset.round!] ?? "");
          break;
        }
      }
    };
    onScroll();
    addEventListener("scroll", onScroll, { passive: true });
    return () => removeEventListener("scroll", onScroll);
  }, []);

  // Entrance motion: each element settles for good once its animation ends;
  // if animations never run, show everything at once.
  useEffect(() => {
    if (!done) return;
    const els = document.querySelectorAll<HTMLElement>(".appear");
    els.forEach((el) => el.addEventListener("animationend", () => el.classList.add("is-in"), { once: true }));
    requestAnimationFrame(() =>
      requestAnimationFrame(() => {
        const running = [...els].some((el) => el.getAnimations().some((a) => a.playState === "running" || a.playState === "finished"));
        if (!running) els.forEach((el) => el.classList.add("is-in"));
      }),
    );
  }, [done]);

  return (
    <>
      <div className="grain" aria-hidden="true" />
      <video className="hero-video" src="/frontier/hero.mp4" poster="/frontier/hero.webp" autoPlay muted loop playsInline aria-hidden="true" />
      <div className="hero-scrim" aria-hidden="true" />
      <canvas ref={canvas} className="fighter-canvas" aria-hidden="true" />
      <Preloader progress={progress} done={done} />
      <div className={`floating-logo${done ? " is-docked" : ""}${settled ? " is-gone" : ""}`} aria-hidden="true"><Mark size={76} /></div>
      <Header round={round} progress={scrolled} />
      <main>
        <Hero />
        <About fighter={fighter} />
        <Arena />
        <Reel />
        <Work />
        <Moves />
        <Finale />
      </main>
    </>
  );
}
