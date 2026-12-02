import { Link } from "react-router-dom";
import { reefledger, whatWeDo } from "@/content/site";
import { Arrow, Bracket, CtaBand, PageHero, SectionHead } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import { LedgerDuo } from "./Index";

const ReefLedgerPage = () => (
  <>
    <PageHero
      eyebrow={<>{reefledger.eyebrow} <Bracket>{reefledger.status}</Bracket></>}
      title={<span className="big" style={{ display: "block", fontSize: "inherit" }}>{reefledger.name}</span>}
      sub={reefledger.subhead}
      lead={reefledger.intro}
    >
      <div className="ctas">
        <Link className="btn" to="/contact?topic=reefledger">Ask About ReefLedger <Arrow /></Link>
        <Link className="btn btn-ghost" to="/partnerships">Shape the Pilot With Us</Link>
      </div>
    </PageHero>

    <section className="sec">
      <div className="wrap">
        <SectionHead eyebrow="Two connected components" title="One for the operators. One for the destination." />
        <LedgerDuo ids />
      </div>
    </section>

    <section className="sec">
      <div className="wrap split">
        <SectionHead eyebrow="The idea" title={reefledger.why.headline} />
        <Reveal className="prose">{reefledger.why.body.map((p) => <p key={p}>{p}</p>)}</Reveal>
      </div>
    </section>

    <section className="sec" id="pilot">
      <div className="wrap split">
        <SectionHead eyebrow={reefledger.geography.eyebrow} title={reefledger.geography.headline} />
        <Reveal className="prose">
          <p>{reefledger.geography.body}</p>
          <p className="note" style={{ marginTop: 8 }}>{reefledger.geography.note}</p>
        </Reveal>
      </div>
    </section>

    <section className="sec">
      <div className="wrap">
        <SectionHead eyebrow="How it is being developed" title="Evidence before scale." />
        <Reveal as="ol" className="steps">
          {reefledger.steps.map((s, i) => (
            <li key={s.title}><b>{String(i + 1).padStart(2, "0")}</b><h3>{s.title}</h3><p>{s.text}</p></li>
          ))}
        </Reveal>
        <p className="note" style={{ marginTop: 48 }}>{whatWeDo.disclaimer}</p>
      </div>
    </section>

    <CtaBand />
  </>
);

export default ReefLedgerPage;
