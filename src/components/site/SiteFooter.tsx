import { Link } from "react-router-dom";
import { brand, footer } from "@/content/site";
import { Logo } from "./Brand";

export const SiteFooter = () => (
  <footer className="foot">
    <div className="wrap footin">
      <div>
        <Link className="brand" to="/" aria-label="Groundcurrent home"><Logo /></Link>
        <p className="muted small">{footer.blurb}</p>
      </div>
      <div className="fcols">
        {footer.columns.map((col) => (
          <div key={col.title}>
            <b>{col.title}</b>
            {col.links.map((l) => <Link key={l.to} to={l.to}>{l.label}</Link>)}
          </div>
        ))}
      </div>
    </div>
    <div className="wrap legal">
      <span>© {new Date().getFullYear()} {brand.name}</span>
      <span>{footer.status}</span>
    </div>
  </footer>
);
