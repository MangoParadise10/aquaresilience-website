import { Outlet, useLocation } from "react-router-dom";
import { useEffect } from "react";
import { SiteHeader } from "./SiteHeader";
import { SiteFooter } from "./SiteFooter";
import { Seo } from "./Seo";
import { ReefCanvas } from "./ReefCanvas";

/** Scrolls to the top on a new page, or to the anchor when the link has one. */
const ScrollManager = () => {
  const { pathname, hash } = useLocation();
  useEffect(() => {
    if (!hash) { window.scrollTo(0, 0); return; }
    const id = decodeURIComponent(hash.slice(1));
    const t = window.setTimeout(() => {
      const el = document.getElementById(id);
      if (el) window.scrollTo({ top: el.getBoundingClientRect().top + window.scrollY - 90 });
    }, 60);
    return () => window.clearTimeout(t);
  }, [pathname, hash]);
  return null;
};

export const Layout = () => (
  <>
    <ReefCanvas />
    <ScrollManager />
    <Seo />
    <SiteHeader />
    <main id="main">
      <Outlet />
    </main>
    <SiteFooter />
  </>
);
