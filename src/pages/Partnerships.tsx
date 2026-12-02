import { Link } from "react-router-dom";
import { partnerships } from "@/content/site";
import { Arrow, CtaBand, PageHero, SectionHead } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";
import { PartnerChips } from "./Index";

const Partnerships = () => (
  <>
    <PageHero eyebrow={partnerships.eyebrow} title={<>Partnerships for <b>Real-World Coastal Impact</b></>} lead={partnerships.body[0]}>
      <div className="ctas"><Link className="btn" to="/contact?topic=partnership">{partnerships.cta} <Arrow /></Link></div>
    </PageHero>

    <section className="sec tight">
      <div className="wrap split">
        <SectionHead eyebrow="Ways to collaborate" title="Pick a starting point." intro={<p>Each option opens the contact form with your choice filled in.</p>} />
        <Reveal><PartnerChips /></Reveal>
      </div>
    </section>

    <section className="sec">
      <div className="wrap split">
        <SectionHead eyebrow="Who we would like to hear from" title="People who know the coast and the systems behind it." />
        <Reveal as="ul" className="list">
          {partnerships.who.map((w, i) => <li key={w}><i>{String(i + 1).padStart(2, "0")}</i>{w}</li>)}
        </Reveal>
      </div>
    </section>

    <CtaBand />
  </>
);

export default Partnerships;
