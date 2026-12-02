import { insights, insightsPage } from "@/content/site";
import { CtaBand, PageHero } from "@/components/site/Blocks";
import { Reveal } from "@/components/site/Reveal";

const Insights = () => (
  <>
    <PageHero eyebrow="Insights" title={<b>{insightsPage.title}</b>} lead={insightsPage.lead}>
      <div className="areas">{insightsPage.topics.map((t) => <span key={t}>{t}</span>)}</div>
    </PageHero>
    <section className="sec tight">
      <div className="wrap">
        {insights.length ? (
          <div className="cards3">
            {insights.map((n) => (
              <Reveal key={n.href} as="article">
                <a className="card" href={n.href} style={{ height: "100%" }}>
                  <span className="bracket">{n.date}</span>
                  <h3>{n.title}</h3>
                  <p>{n.summary}</p>
                </a>
              </Reveal>
            ))}
          </div>
        ) : (
          <p className="note" style={{ marginTop: 0 }}>{insightsPage.empty}</p>
        )}
      </div>
    </section>
    <CtaBand />
  </>
);

export default Insights;
