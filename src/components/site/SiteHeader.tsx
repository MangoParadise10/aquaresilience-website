import { useEffect, useState } from "react";
import { Link, NavLink, useLocation } from "react-router-dom";
import { navItems } from "@/content/site";
import { Logo } from "./Brand";

export const SiteHeader = () => {
  const [open, setOpen] = useState(false);
  const [solid, setSolid] = useState(false);
  const { pathname, hash } = useLocation();

  useEffect(() => { setOpen(false); }, [pathname, hash]);
  useEffect(() => {
    const onScroll = () => setSolid(window.scrollY > 30);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header className={`nav${solid ? " solid" : ""}${open ? " open" : ""}`}>
      <a className="skip btn btn-sm" href="#main">Skip to content</a>
      <div className="wrap navin">
        <Link className="brand" to="/" aria-label="Groundcurrent home"><Logo /></Link>
        <nav className={`links${open ? " open" : ""}`} id="links" aria-label="Main">
          {navItems.map((item) => (
            <div className="item" key={item.to}>
              <NavLink to={item.to} end={item.to === "/"} className={({ isActive }) => `top${isActive ? " on" : ""}`}>
                {item.label}{item.children && <i className="chev" aria-hidden="true" />}
              </NavLink>
              {item.children && (
                <div className="drop">
                  {item.children.map((c) => <Link key={c.to} to={c.to}>{c.label}</Link>)}
                </div>
              )}
            </div>
          ))}
          <div className="item mobonly">
            <NavLink to="/contact" className={({ isActive }) => `top${isActive ? " on" : ""}`}>Contact</NavLink>
          </div>
        </nav>
        <Link className="btn btn-sm navcta" to="/contact">Contact</Link>
        <button className="menu" aria-label={open ? "Close menu" : "Open menu"} aria-expanded={open} aria-controls="links" onClick={() => setOpen((o) => !o)}>
          <span /><span /><span />
        </button>
      </div>
    </header>
  );
};
