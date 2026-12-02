import { metrics, partners, projects } from "@/content/site";
import { SectionHead } from "./Blocks";
import { Reveal } from "./Reveal";

/** Verified projects, metrics and partners. Renders nothing until src/content/site.ts has real entries. */
export const Evidence = () => {
  if (!projects.length && !metrics.length && !partners.length) return null;
  return (
    <section className="sec">
      <div className="wrap">
        {metrics.length > 0 && (
          <div className="facts" style={{ marginBottom: 64 }}>
            <div className="factrow">
              {metrics.map((m) => (
                <div key={m.label}><b>{m.label}</b><span style={{ fontSize: 34, fontFamily: "var(--display)", fontWeight: 700 }}>{m.value}</span><span className="muted" style={{ fontSize: 12 }}>{m.source}</span></div>
              ))}
            </div>
          </div>
        )}
        {projects.length > 0 && (
          <>
            <SectionHead eyebrow="Projects" title="Work in the field." />
            <div className="cards3">
              {projects.map((p) => (
                <Reveal key={p.title} as="article" className="card">
                  <span className="bracket">{p.status}</span>
                  <h3>{p.title}</h3>
                  <p>{p.location}</p>
                  <p>{p.summary}</p>
                  {p.href && <a className="tag" href={p.href}>Read more →</a>}
                </Reveal>
              ))}
            </div>
          </>
        )}
        {partners.length > 0 && (
          <div style={{ marginTop: 64 }}>
            <p className="eyebrow">Partners</p>
            <div className="areas">
              {partners.map((p) => (
                <a key={p.name} href={p.href}>{p.logo ? <img src={p.logo} alt={p.name} style={{ height: 40 }} /> : p.name}</a>
              ))}
            </div>
          </div>
        )}
      </div>
    </section>
  );
};
