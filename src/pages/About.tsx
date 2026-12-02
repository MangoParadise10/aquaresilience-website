import { useState } from "react";
import { about, aboutSection, brand, narrative, team, vision } from "@/content/site";
import { CtaBand, PageHero, SectionHead } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";

const TeamGrid = () => {
  const [open, setOpen] = useState<string | null>(null);
  if (!team.length) return null;
  return (
    <section className="sec">
      <div className="wrap">
        <SectionHead eyebrow="People" title="The team behind Groundcurrent." />
        <div className="cards4">
          {team.map((m) => (
            <Reveal key={m.name} as="article" className="card static">
              {m.photo && <img src={m.photo} alt={m.name} style={{ width: "100%", aspectRatio: "4/5", objectFit: "cover", borderRadius: 8 }} />}
              <h3>{m.name}</h3>
              <p>{m.role}</p>
              {m.linkedin && <a className="tag" href={m.linkedin}>LinkedIn →</a>}
              <button className="tag" style={{ background: "none", border: 0, padding: 0, textAlign: "left", cursor: "pointer" }} onClick={() => setOpen(open === m.name ? null : m.name)} aria-expanded={open === m.name}>
                {open === m.name ? "Hide bio" : "Bio +"}
              </button>
              {open === m.name && <p>{m.bio}</p>}
            </Reveal>
          ))}
        </div>
      </div>
    </section>
  );
};

const About = () => (
  <>
    <PageHero eyebrow={about.title} title={<>{brand.tagline[0]} <b>{brand.tagline[1]}</b></>} lead={about.lead} />

    <section className="sec tight">
      <div className="wrap split">
        <SectionHead eyebrow="Why we exist" title={aboutSection.headline} />
        <Reveal className="prose">
          {aboutSection.body.map((p) => <p key={p}>{p}</p>)}
          {narrative.body.map((p) => <p key={p} className="muted">{p}</p>)}
        </Reveal>
      </div>
    </section>

    <section className="sec">
      <div className="wrap">
        <SectionHead eyebrow="How we work" title="Focus, method, standard." />
        <div className="cards3">
          {about.pmv.map((v, i) => (
            <Reveal key={v.title} as="article" className="card static" delay={i * 80}>
              <span className="no">{String(i + 1).padStart(2, "0")}</span>
              <h3>{v.title}</h3>
              <p>{v.text}</p>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="sec">
      <div className="wrap split">
        <SectionHead eyebrow="Origin of the name" title={about.name.headline} />
        <Reveal className="duo" >
          <article className="panel"><p className="tag">Ground</p><p>{about.name.ground}</p></article>
          <div className="link" aria-hidden="true"><span /></div>
          <article className="panel"><p className="tag">Current</p><p>{about.name.current}</p></article>
        </Reveal>
      </div>
    </section>

    <section className="sec vision" id="vision">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">{vision.eyebrow}</p>
          <h2 className="statement">{vision.headline}</h2>
          <p className="prose narrow">{vision.body}</p>
        </Reveal>
      </div>
    </section>

    <section className="sec">
      <div className="wrap split">
        <SectionHead eyebrow="Stage" title={about.stage.headline} intro={<p>Groundcurrent is an early-stage company. These describe work in progress, not operating results.</p>} />
        <Reveal as="ul" className="list">
          {about.stage.items.map((a, i) => <li key={a}><i>{String(i + 1).padStart(2, "0")}</i>{a}</li>)}
        </Reveal>
      </div>
    </section>

    <TeamGrid />
    <CtaBand />
  </>
);

export default About;
