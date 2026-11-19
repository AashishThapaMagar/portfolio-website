import { ArrowUpRight, Download } from "lucide-react";
import { profile } from "../data";
import { Reveal } from "./ui";

export function CareerPaths() {
  return <section id="career" className="section career-paths" aria-labelledby="career-heading">
    <Reveal><p className="eyebrow">For recruiters &amp; collaborators</p>
      <h2 id="career-heading">Two disciplines. <span className="gold">One engineering practice.</span></h2>
      <p className="lede">Choose the work most relevant to your team. Each resume is tailored to its role.</p>
    </Reveal>
    <div className="career-grid">
      <article><span className="career-index">01 / SOFTWARE &amp; AI</span><h3>From data to a usable product.</h3>
        <p>Backend APIs, full-stack interfaces and computer vision pipelines. Award-winning team work on MYRA, with individual projects in video understanding and public-data monitoring.</p>
        <div className="chips"><span>Python / FastAPI</span><span>React / TypeScript</span><span>Computer vision / LLMs</span></div>
        <div className="career-actions"><a className="btn primary" href={profile.resume} target="_blank" rel="noreferrer"><Download size={16}/> Software resume</a><a className="arrow-link" href="#projects">Explore projects <ArrowUpRight size={16}/></a></div>
      </article>
      <article><span className="career-index">02 / GAMEPLAY &amp; TOOLS</span><h3>Systems that make a fight feel right.</h3>
        <p>Combat state, animation timing, opponent behavior and developer tools. Who Won? brings these together with local multiplayer and a cinematic journey rooted in Nepal.</p>
        <div className="chips"><span>Godot / GDScript</span><span>Python / Blender</span><span>Animation integration</span></div>
        <div className="career-actions"><a className="btn ghost" href={profile.gameResume} target="_blank" rel="noreferrer"><Download size={16}/> Gameplay resume</a><a className="arrow-link" href="#game">View the game <ArrowUpRight size={16}/></a></div>
      </article>
    </div>
  </section>;
}
