import { Link } from "react-router-dom";
import { aboutSection, brand, careers, hero, jobs, narrative, partnerships, reefledger, slug, vision, whatWeDo } from "@/content/site";
import { Arrow, Bracket } from "@/components/site/Blocks";
import { Evidence } from "@/components/site/Evidence";
import { InquiryForm } from "@/components/site/InquiryForm";
import { Reveal } from "@/components/site/Reveal";

/** The two ReefLedger components joined by the lagoon-to-coral arrow. Shared with the ReefLedger page. */
export const LedgerDuo = ({ ids = false }: { ids?: boolean }) => {
  const [ops, dest] = reefledger.components;
  const Panel = ({ c, tag, id }: { c: typeof ops; tag: string; id?: string }) => (
    <article className="panel" id={id}>
      <p className="tag">{tag}</p>
      <h3>{c.title}</h3>
      <p>{c.text}</p>
      <ul>{c.points.map((p) => <li key={p}>{p}</li>)}</ul>
    </article>
  );
  return (
    <Reveal className="duo">
      <Panel c={ops} tag="For operators" id={ids ? "operations" : undefined} />
      <div className="link" aria-hidden="true"><span /></div>
      <Panel c={dest} tag="For the destination" id={ids ? "destination" : undefined} />
    </Reveal>
  );
};

/** Open roles as a table; stays in "introduce yourself" mode while the jobs list is empty. */
export const RolesTable = () => (
  <div className="table">
    <div className="tr th"><span>Role</span><span>Team</span><span>Location</span><span>Type</span></div>
    {jobs.length ? jobs.map((j) => (
      <Link key={j.title} className="tr" to={`/careers#${slug(j.title)}`}><span>{j.title}</span><span>{j.team}</span><span>{j.location}</span><span>{j.type}</span></Link>
    )) : (
      <div className="tr empty"><span>No open roles are posted right now. Introduce yourself and we’ll keep you in mind as the team grows.</span></div>
    )}
    <div className="areas">{careers.areas.map((a) => <span key={a.t}>{a.t}</span>)}</div>
  </div>
);

export const PartnerChips = () => (
  <div className="chips">
    {partnerships.types.map((t) => (
      <Link key={t} to={`/contact?topic=partnership&type=${encodeURIComponent(t)}`}>{t}</Link>
    ))}
  </div>
);

const Index = () => (
  <>
    <section className="hero">
      <div className="wrap heroin">
        <div className="herotext">
          <h1><span className="l1">{brand.tagline[0]}</span> <span className="l2">{brand.tagline[1]}</span></h1>
          <p className="sub">{hero.subhead}</p>
          <p className="lead">{hero.description}</p>
          <div className="ctas">
            <Link className="btn" to="/reefledger">{hero.primaryCta} <Arrow /></Link>
            <Link className="btn btn-ghost" to="/partnerships">{hero.secondaryCta}</Link>
          </div>
        </div>
        <div aria-hidden="true" />
      </div>
    </section>

    <section className="facts">
      <div className="wrap factrow">
        <div><b>Company</b><span>Canadian environmental innovation startup</span></div>
        <div><b>First initiative</b><span>ReefLedger <Bracket>{reefledger.status}</Bracket></span></div>
        <div><b>Pilot geography</b><span>Exploring Sanur, Bali, Indonesia</span></div>
        <div><b>Focus</b><span>Coastal wastewater accountability</span></div>
      </div>
    </section>

    <section className="sec" id="about">
      <div className="wrap split">
        <Reveal><p className="eyebrow">{aboutSection.eyebrow}</p><h2>{aboutSection.headline}</h2></Reveal>
        <Reveal className="prose">
          {aboutSection.body.map((p) => <p key={p}>{p}</p>)}
          <p className="muted">{narrative.body[1]}</p>
        </Reveal>
      </div>
    </section>

    <section className="sec" id="approach">
      <div className="wrap">
        <Reveal className="head"><p className="eyebrow">What we do</p><h2>{whatWeDo.headline}</h2></Reveal>
        <div className="cards4">
          {whatWeDo.services.map((s, i) => (
            <Reveal key={s.title} as="article" delay={i * 70}>
              <Link className="card" to={`/what-we-do#${slug(s.title)}`} style={{ height: "100%" }}>
                <span className="no">{String(i + 1).padStart(2, "0")}</span>
                <h3>{s.title}</h3>
                <p>{s.text}</p>
              </Link>
            </Reveal>
          ))}
        </div>
      </div>
    </section>

    <section className="sec feature" id="reefledger">
      <div className="wrap">
        <Reveal className="head row">
          <div>
            <p className="eyebrow">{reefledger.eyebrow} <Bracket>{reefledger.status}</Bracket></p>
            <h2 className="big">{reefledger.name}</h2>
            <p className="sub2">{reefledger.subhead}</p>
          </div>
          <Link className="btn" to="/reefledger">{reefledger.cta} <Arrow /></Link>
        </Reveal>
        <p className="prose intro">ReefLedger is being developed as a practical operating and destination-level accountability system for coastal tourism destinations. It has two connected components.</p>
        <LedgerDuo />
        <p className="note">{reefledger.geography.body} ReefLedger is not yet deployed.</p>
      </div>
    </section>

    <section className="sec vision">
      <div className="wrap">
        <Reveal>
          <p className="eyebrow">{vision.eyebrow}</p>
          <h2 className="statement">{vision.headline}</h2>
          <p className="prose narrow">{vision.body}</p>
        </Reveal>
      </div>
    </section>

    <Evidence />

    <section className="sec" id="careers">
      <div className="wrap split">
        <Reveal>
          <p className="eyebrow">{careers.eyebrow}</p>
          <h2>{careers.headline}</h2>
          <p className="prose" style={{ marginTop: 18 }}>{careers.body}</p>
          <div className="ctas"><Link className="btn" to="/careers#interest">{careers.cta} <Arrow /></Link></div>
        </Reveal>
        <Reveal><RolesTable /></Reveal>
      </div>
    </section>

    <section className="sec" id="partners">
      <div className="wrap split">
        <Reveal><p className="eyebrow">{partnerships.eyebrow}</p><h2>{partnerships.headline}</h2></Reveal>
        <Reveal className="prose">
          <p>{partnerships.body[0]}</p>
          <PartnerChips />
        </Reveal>
      </div>
    </section>

    <section className="sec" id="contact">
      <div className="wrap split">
        <Reveal>
          <p className="eyebrow">Contact</p>
          <h2>Get in Touch</h2>
          <p className="prose" style={{ marginTop: 18 }}>General questions, partnerships, jobs, ReefLedger or research collaboration. Tell us what you have in mind and it will reach the right person.</p>
        </Reveal>
        <Reveal><InquiryForm compact /></Reveal>
      </div>
    </section>
  </>
);

export default Index;
