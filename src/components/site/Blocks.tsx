import { Link } from "react-router-dom";
import type { ReactNode } from "react";
import { finalCta } from "@/content/site";
import { Reveal } from "./Reveal";

/** FieldAI-style status label, e.g. [  IN DEVELOPMENT  ]. */
export const Bracket = ({ children }: { children: ReactNode }) => <em className="bracket">{children}</em>;

export const Arrow = () => <span aria-hidden="true">→</span>;

/** Top of every inner page: eyebrow, light/bold headline and lead, with the lagoon rule on the left. */
export const PageHero = ({ eyebrow, title, sub, lead, children }: {
  eyebrow: ReactNode; title: ReactNode; sub?: ReactNode; lead?: ReactNode; children?: ReactNode;
}) => (
  <section className="phero">
    <div className="wrap">
      <div className="herotext">
        <p className="eyebrow">{eyebrow}</p>
        <h1>{title}</h1>
        {sub && <p className="sub">{sub}</p>}
        {lead && <p className="lead">{lead}</p>}
        {children}
      </div>
    </div>
  </section>
);

export const SectionHead = ({ eyebrow, title, intro, className = "" }: {
  eyebrow?: ReactNode; title: ReactNode; intro?: ReactNode; className?: string;
}) => (
  <Reveal className={`head ${className}`}>
    {eyebrow && <p className="eyebrow">{eyebrow}</p>}
    <h2>{title}</h2>
    {intro && <div className="prose">{intro}</div>}
  </Reveal>
);

/** Closing call to action shared by inner pages. */
export const CtaBand = () => (
  <section className="sec vision">
    <div className="wrap">
      <Reveal>
        <p className="eyebrow">Get involved</p>
        <h2 className="statement">{finalCta.headline}</h2>
        <p className="prose narrow">{finalCta.body}</p>
        <div className="ctas">
          <Link className="btn" to="/contact">{finalCta.primary} <Arrow /></Link>
          <Link className="btn btn-ghost" to="/partnerships">{finalCta.secondary}</Link>
        </div>
      </Reveal>
    </div>
  </section>
);
