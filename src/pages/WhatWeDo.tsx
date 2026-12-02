import { Link } from "react-router-dom";
import { reefledger, slug, whatWeDo } from "@/content/site";
import { Arrow, Bracket, CtaBand, PageHero } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";

const WhatWeDo = () => (
  <>
    <PageHero eyebrow="What we do" title={<>Four disciplines, <b>one upstream focus.</b></>} lead={whatWeDo.intro} />

    <section className="sec tight">
      <div className="wrap">
        <div className="cards4">
          {whatWeDo.services.map((s, i) => (
            <Reveal key={s.title} as="article" id={slug(s.title)} className="card" delay={i * 70}>
              <span className="no">{String(i + 1).padStart(2, "0")}</span>
              <h3>{s.title}</h3>
              <p>{s.text}</p>
            </Reveal>
          ))}
        </div>
        <p className="note">{whatWeDo.disclaimer}</p>
      </div>
    </section>

    <section className="sec">
      <div className="wrap head row" style={{ marginBottom: 0 }}>
        <Reveal>
          <p className="eyebrow">Where it comes together <Bracket>{reefledger.status}</Bracket></p>
          <h2 className="big">{reefledger.name}</h2>
          <p className="sub2">{reefledger.subhead}</p>
        </Reveal>
        <Link className="btn" to="/reefledger">{reefledger.cta} <Arrow /></Link>
      </div>
    </section>

    <CtaBand />
  </>
);

export default WhatWeDo;
