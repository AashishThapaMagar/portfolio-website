import { useEffect, useRef, useState } from "react";
import { motion, useReducedMotion } from "framer-motion";
import {
  awards, buildLog, chapters, experience, festivals, heroStats, itch, profile, projects, resumes, runtime, skills, status, trailer,
} from "./content";

const NAV = [
  { href: "#trailer", label: "Trailer" },
  { href: "#who-won", label: "Making of" },
  { href: "#work", label: "Work" },
  { href: "#journey", label: "Journey" },
  { href: "#film", label: "Film" },
];

function Reveal({ children, delay = 0 }: { children: React.ReactNode; delay?: number }) {
  const still = useReducedMotion();
  return (
    <motion.div
      initial={still ? false : { opacity: 0, y: 24 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: "-80px" }}
      transition={{ duration: 0.8, delay, ease: [0.2, 0.7, 0.2, 1] }}
    >
      {children}
    </motion.div>
  );
}

/** A chapter title card: black, the number small, the title large. */
function ChapterCard({ id }: { id: string }) {
  const chapter = chapters.find((c) => c.id === id)!;
  const still = useReducedMotion();
  return (
    <motion.div
      className="chapter-card"
      initial={still ? false : { opacity: 0 }}
      whileInView={{ opacity: 1 }}
      viewport={{ once: true, margin: "-120px" }}
      transition={{ duration: 1.2 }}
    >
      <span className="mono">Chapter {chapter.number}</span>
      <span className="chapter-rule" aria-hidden="true" />
      <span className="chapter-title">{chapter.title}</span>
    </motion.div>
  );
}

/** The right-hand reel: the current chapter and a running timecode. */
function Reel() {
  const [state, setState] = useState({ chapter: chapters[0], progress: 0 });
  useEffect(() => {
    const update = () => {
      const max = document.documentElement.scrollHeight - innerHeight;
      const progress = max > 0 ? Math.min(1, scrollY / max) : 0;
      let chapter = chapters[0];
      for (const c of chapters) {
        const el = document.getElementById(c.id);
        if (el && el.getBoundingClientRect().top < innerHeight * 0.45) chapter = c;
      }
      setState({ chapter, progress });
    };
    update();
    addEventListener("scroll", update, { passive: true });
    addEventListener("resize", update);
    return () => { removeEventListener("scroll", update); removeEventListener("resize", update); };
  }, []);
  const t = state.progress * runtime;
  const pad = (n: number) => String(Math.floor(n)).padStart(2, "0");
  const timecode = `00:${pad(t / 60)}:${pad(t % 60)}:${pad((t % 1) * 24)}`;
  return (
    <aside className="rail" aria-hidden="true">
      <div className="rail-track"><div className="rail-fill" style={{ height: `${state.progress * 100}%` }} /></div>
      <div className="rail-tag" style={{ top: `calc(${state.progress * 100}% - 22px)` }}>
        <b>{timecode}</b>
        <span>{state.chapter.number ? `Ch. ${state.chapter.number} · ` : ""}{state.chapter.title}</span>
      </div>
    </aside>
  );
}

function Header() {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  useEffect(() => {
    const on = () => setSolid(scrollY > 40);
    on();
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`top ${solid ? "solid" : ""}`}>
      <a className="brand" href="#top" aria-label="Aashish Thapa Magar, back to top">
        <svg viewBox="0 0 40 24" width="34" height="20" aria-hidden="true"><rect x="1" y="3" width="38" height="18" rx="2" fill="none" stroke="currentColor" strokeWidth="1.5" /><path d="M16 8 L26 12 L16 16 Z" fill="currentColor" /></svg>
        <span><b>AASHISH THAPA MAGAR</b><small>AI · GAMES · FILM</small></span>
      </a>
      <nav className={open ? "open" : ""} aria-label="Chapters">
        {NAV.map((n) => <a key={n.href} href={n.href} onClick={() => setOpen(false)}>{n.label}</a>)}
        <a className="btn btn-solid" href="#contact" onClick={() => setOpen(false)}>Get in touch</a>
      </nav>
      <button className="menu" aria-expanded={open} onClick={() => setOpen(!open)}>
        Menu <i aria-hidden="true" />
      </button>
    </header>
  );
}

function Hero() {
  const still = useReducedMotion();
  return (
    <section id="top" className="hero">
      {still ? (
        <img className="hero-media" src="/frontier/hero.webp" alt="" />
      ) : (
        <video className="hero-media" src="/frontier/hero.mp4" poster="/frontier/hero.webp" autoPlay muted loop playsInline aria-hidden="true" />
      )}
      <div className="hero-shade" />
      <div className="grain" aria-hidden="true" />
      <div className="letterbox top-bar" aria-hidden="true" />
      <div className="letterbox bottom-bar" aria-hidden="true" />
      <div className="hero-inner wrap">
        <p className="eyebrow">Aashish Thapa Magar presents</p>
        <h1>Building worlds<br />worth <em>playing.</em></h1>
        <p className="lede">
          I'm Aashish, an AI engineer, game developer and filmmaker from Nepal, finishing computer science at
          UNT in December 2026. I released a 3D fighting game, built the AI behind an award-winning wardrobe app, and
          made a short film that took Best Micro Short.
        </p>
        <div className="actions">
          <a className="btn btn-solid" href="#trailer">Watch the trailer <span aria-hidden="true">▶</span></a>
          <a className="btn btn-line" href={itch} target="_blank" rel="noreferrer">Play Who Won? ↗</a>
        </div>
      </div>
      <dl className="hero-stats">
        {heroStats.map((s) => (
          <div key={s.label}><dt>{s.label}</dt><dd>{s.value}</dd></div>
        ))}
      </dl>
    </section>
  );
}

function Trailer() {
  const video = useRef<HTMLVideoElement>(null);
  const [playing, setPlaying] = useState(false);
  const play = () => {
    setPlaying(true);
    requestAnimationFrame(() => video.current?.play().catch(() => {}));
  };
  return (
    <section id="trailer" className="section wrap">
      <ChapterCard id="trailer" />
      <Reveal>
        <h2>WHO WON? <em>Official trailer</em></h2>
        <p className="intro">
          My 3D fighting game, cut like a film: the fighters, the arenas, power blows, knockout replays and a story
          told in pictures. Music by Supreme Khatiwada.
        </p>
      </Reveal>
      <div className="screen">
        <video
          ref={video}
          src={trailer.src}
          poster={trailer.poster}
          controls={playing}
          playsInline
          preload="metadata"
          onEnded={() => setPlaying(false)}
        />
        {!playing && (
          <button className="play" onClick={play} aria-label={`Play the Who Won? trailer, ${trailer.length}`}>
            <span className="play-disc" aria-hidden="true">▶</span>
            <span className="mono">Play · {trailer.length}</span>
          </button>
        )}
      </div>
      <div className="screen-meta">
        <span className="mono dim">Who Won? · Aananda Games · 2026 · Windows & Android</span>
        <a className="links-inline" href={itch} target="_blank" rel="noreferrer">Play it free on itch.io ↗</a>
      </div>
    </section>
  );
}

function MakingOf() {
  const [active, setActive] = useState(0);
  const steps = useRef<(HTMLLIElement | null)[]>([]);
  useEffect(() => {
    const seen = new IntersectionObserver(
      (entries) => entries.forEach((e) => e.isIntersecting && setActive(Number((e.target as HTMLElement).dataset.i))),
      { rootMargin: "-45% 0px -45% 0px" },
    );
    steps.current.forEach((s) => s && seen.observe(s));
    return () => seen.disconnect();
  }, []);
  const step = buildLog[active];
  return (
    <section id="who-won" className="section wrap">
      <ChapterCard id="who-won" />
      <Reveal>
        <h2>A fighting game, made <em>scene by scene</em></h2>
        <p className="intro">
          Seven fighters, AI opponents, local two-player, knockout replays and a story mode told as a narrated picture
          film. Here is how it came together, straight from the commit log.
        </p>
      </Reveal>
      <div className="log">
        <div className="log-side">
          <div className="log-head">
            <h3>Who Won?</h3>
            <p className="mono dim">Godot 4 · GDScript · Python · Blender</p>
            <dl className="mini-stats">
              <div><dd>65</dd><dt>Days</dt></div>
              <div><dd>358</dd><dt>Commits</dt></div>
              <div><dd>7</dd><dt>Fighters</dt></div>
            </dl>
          </div>
          <figure className="log-figure">
            <img key={step.image} src={step.image} alt={`Who Won?: ${step.title}`} />
            <figcaption><span className="mono">Scene {String(active + 1).padStart(2, "0")}</span> {step.title}</figcaption>
          </figure>
          <a className="btn btn-solid wide" href={itch} target="_blank" rel="noreferrer">Play it free on itch.io ↗</a>
        </div>
        <ol className="log-days">
          {buildLog.map((d, i) => (
            <li key={d.day + d.title} data-i={i} ref={(el) => { steps.current[i] = el; }} className={i === active ? "on" : ""}>
              <span className="mono day">Scene {String(i + 1).padStart(2, "0")}</span>
              <div>
                <h4>{d.title}</h4>
                <p>{d.text}</p>
                <span className="mono dim">Day {d.day} · {d.date}, 2026</span>
              </div>
              <span className="mono metric">{d.commits}<small>commits</small></span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Work() {
  const kindBadge = (title: string, links: { label: string }[]) =>
    title.includes("MYRA") ? "Award" : title.startsWith("Yatra — Open-World") ? "Online races" : title.startsWith("Yatra") ? "In development" : title.startsWith("Gadi") ? "Early access"
      : links.some((l) => /live/i.test(l.label)) ? "Live" : "Code";
  return (
    <section id="work" className="section wrap">
      <ChapterCard id="work" />
      <Reveal>
        <h2>Nine builds, <em>in frame</em></h2>
        <p className="intro">Three more games from Nepal, then applied AI, full-stack products and civic tech.</p>
      </Reveal>
      <div className="cards">
        {projects.map((p, i) => (
          <Reveal key={p.title} delay={(i % 3) * 0.08}>
            <article className="card">
              <div className="card-media" style={{ ["--accent" as string]: p.accent }}>
                {p.image ? <img src={p.image} alt="" loading="lazy" /> : <span className="glyph" aria-hidden="true">{p.title.split(" ")[0]}</span>}
                <span className="badge">{kindBadge(p.title, p.links)}</span>
              </div>
              <div className="card-body">
                <h3>{p.title.split(" — ")[0]}</h3>
                <p className="mono">{p.title.split(" — ")[1] ?? p.kind} · {p.year}</p>
                <p className="blurb">{p.blurb}</p>
                <ul className="tags">{p.stack.slice(0, 4).map((s) => <li key={s}>{s}</li>)}</ul>
                <div className="card-foot">
                  <span className="mono dim">{p.kind}</span>
                  <span className="links">
                    {p.links.map((l) => <a key={l.href} href={l.href} target="_blank" rel="noreferrer">{l.label} →</a>)}
                  </span>
                </div>
              </div>
            </article>
          </Reveal>
        ))}
      </div>
    </section>
  );
}

function Journey() {
  return (
    <section id="journey" className="section wrap">
      <ChapterCard id="journey" />
      <Reveal>
        <h2>From Kathmandu <em>to Texas</em></h2>
      </Reveal>
      <div className="journey">
        <aside className="permit">
          <p className="mono dim">Now showing</p>
          <p className="big">Open to <em>new-grad</em> roles</p>
          <p className="small">AI / ML engineer, game developer, gameplay and tools programmer, software engineer.</p>
          <dl>{status.map((s) => <div key={s.key}><dt>{s.key}</dt><dd>{s.value}</dd></div>)}</dl>
          <a className="btn btn-solid wide" href="#contact">Get in touch</a>
          <p className="mono dim">Résumés</p>
          <div className="resume-links">
            <a href={resumes.ai} target="_blank" rel="noreferrer">AI / ML résumé ↓</a>
            <a href={resumes.game} target="_blank" rel="noreferrer">Game dev résumé ↓</a>
            <a href={resumes.gameLetter} target="_blank" rel="noreferrer">Game dev cover letter ↓</a>
          </div>
        </aside>
        <ol className="stops">
          <li>
            <span className="mono day">2026</span>
            <div>
              <h4>B.S. Computer Science, University of North Texas</h4>
              <p>GPA 3.66. Senior Design Award, 1st place, for MYRA. Graduating December 2026.</p>
            </div>
            <span className="mono metric">Denton<small>TX</small></span>
          </li>
          <li>
            <span className="mono day">2026</span>
            <div>
              <h4>Game Developer, Aananda Games</h4>
              <p>Designed, programmed and released Who Won? for Windows and Android.</p>
            </div>
            <span className="mono metric">Irving<small>TX</small></span>
          </li>
          <li>
            <span className="mono day">2024</span>
            <div>
              <h4>A.S., Dallas College</h4>
              <p>Associate of Science, then on to UNT.</p>
            </div>
            <span className="mono metric">Dallas<small>TX</small></span>
          </li>
          {experience.map((e) => (
            <li key={e.role}>
              <span className="mono day">{e.dates.slice(-4)}</span>
              <div>
                <h4>{e.role}, {e.company}</h4>
                <p>{e.points.join(" ")}</p>
                <span className="mono dim">{e.dates}</span>
              </div>
              <span className="mono metric">Kathmandu<small>Nepal</small></span>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}

function Film() {
  return (
    <section id="film" className="section wrap">
      <ChapterCard id="film" />
      <Reveal>
        <h2>The camera came <em>first</em></h2>
        <p className="intro">
          Before games, I made films: no film school, a DJI camera and natural light. That eye is why Who Won? has a
          long-lens story mode and a trailer cut like a film.
        </p>
      </Reveal>
      <div className="reel" tabIndex={0} aria-label="Awards, scroll sideways">
        {awards.map((a) => (
          <figure key={a.title} className="reel-card">
            <img src={a.image} alt={a.alt} loading="lazy" />
            <figcaption>
              <span className="mono dim">{a.kicker}</span>
              <h4>{a.title}</h4>
              <p>{a.text}</p>
            </figcaption>
          </figure>
        ))}
        {festivals.slice(0, 2).map((f) => (
          <figure key={f} className="reel-card text">
            <span className="laurel" aria-hidden="true">✦</span>
            <figcaption>
              <span className="mono dim">Official selection</span>
              <h4>{f.split(" — ")[0]}</h4>
            </figcaption>
          </figure>
        ))}
      </div>
    </section>
  );
}

function Toolkit() {
  const total = skills.reduce((n, g) => n + g.items.length, 0);
  return (
    <section id="kit" className="section wrap">
      <ChapterCard id="kit" />
      <Reveal>
        <h2>The toolkit, <em>{total} tools</em></h2>
      </Reveal>
      <div className="kit">
        {skills.map((g) => (
          <div key={g.group} className="kit-group">
            <h4>{g.group}<span className="mono dim">{g.items.length}</span></h4>
            <ul>{g.items.map((s) => <li key={s}><span aria-hidden="true">—</span>{s}</li>)}</ul>
          </div>
        ))}
      </div>
    </section>
  );
}

function Contact() {
  const [copied, setCopied] = useState(false);
  const [time, setTime] = useState("");
  useEffect(() => {
    const fmt = () => setTime(new Date().toLocaleTimeString("en-US", { timeZone: "America/Chicago", hour: "numeric", minute: "2-digit" }));
    fmt();
    const id = setInterval(fmt, 30000);
    return () => clearInterval(id);
  }, []);
  const copy = () => {
    navigator.clipboard?.writeText(profile.email).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1800); }).catch(() => {});
  };
  return (
    <section id="contact" className="section wrap contact">
      <ChapterCard id="contact" />
      <Reveal>
        <h2>Let's build something <em>worth playing.</em></h2>
        <p className="intro">Hiring for AI, games or software? I reply within a day.</p>
      </Reveal>
      <div className="contact-row">
        <button className="email" onClick={copy}>{profile.email}<span className="mono">{copied ? "Copied" : "Copy"}</span></button>
        <p className="now"><i aria-hidden="true" /> Now in Irving, TX · {time} local</p>
      </div>
      <div className="contact-links">
        <a href={profile.linkedin} target="_blank" rel="noreferrer">LinkedIn ↗</a>
        <a href={profile.github} target="_blank" rel="noreferrer">GitHub ↗</a>
        <a href={itch} target="_blank" rel="noreferrer">itch.io ↗</a>
        <a href={resumes.ai} target="_blank" rel="noreferrer">AI résumé ↓</a>
        <a href={resumes.game} target="_blank" rel="noreferrer">Game résumé ↓</a>
        <a href={resumes.gameLetter} target="_blank" rel="noreferrer">Cover letter ↓</a>
      </div>
    </section>
  );
}

export default function App() {
  return (
    <>
      <a className="skip" href="#trailer">Skip to the trailer</a>
      <Header />
      <Reel />
      <main>
        <Hero />
        <Trailer />
        <MakingOf />
        <Work />
        <Journey />
        <Film />
        <Toolkit />
        <Contact />
      </main>
      <footer className="foot wrap">
        <span>© 2026 {profile.name}</span>
        <span className="mono dim">Written, directed and coded in Irving, TX</span>
      </footer>
    </>
  );
}
