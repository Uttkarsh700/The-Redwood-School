"use client";

import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import s from "./site-header.module.css";

const menus = [
  { label: "Programs", links: [
    ["Explore all programs", "/#programs"],
    ["Project showcase", "/#projects"],
    ["Program guides", "/blog/choose-your-data-and-ai-path"],
  ] },
  { label: "Inside Redwood", links: [
    ["The Redwood Experience", "/#experience"],
    ["Global network", "/#global-network"],
  ] },
  { label: "Resources", links: [
    ["Market Intelligence", "/#market-heading"],
    ["Frequently Asked Questions", "/resources/faq"],
    ["Blog", "/blog"],
  ] },
];

export function SiteHeader() {
  const header = useRef<HTMLElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [open, setOpen] = useState<string | null>(null);

  function closeMenus() { setOpen(null); setMobileOpen(false); }

  useEffect(() => {
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) closeMenus();
    }
    const desktop = matchMedia("(min-width: 801px)");
    document.addEventListener("pointerdown", outside);
    desktop.addEventListener("change", closeMenus);
    window.addEventListener("popstate", closeMenus);
    return () => {
      document.removeEventListener("pointerdown", outside);
      desktop.removeEventListener("change", closeMenus);
      window.removeEventListener("popstate", closeMenus);
    };
  }, []);

  return <header ref={header} className={s.header}
    onBlur={e => { if (e.relatedTarget && !e.currentTarget.contains(e.relatedTarget)) closeMenus(); }}
    onKeyDown={e => {
      if (e.key !== "Escape") return;
      if (open) {
        header.current?.querySelector<HTMLButtonElement>('[data-nav-trigger][aria-expanded="true"]')?.focus();
        setOpen(null);
      } else if (mobileOpen) { closeMenus(); mobileToggle.current?.focus(); }
    }}>
    <Link className="brand" href="/" aria-label="The Redwood School home" onClick={closeMenus}>
      <img src="/assets/redwood.svg" alt="" width="340" height="75" />
    </Link>
    <button ref={mobileToggle} className={s.toggle} type="button" aria-expanded={mobileOpen}
      aria-controls="primary-navigation" aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
      onClick={() => { setMobileOpen(!mobileOpen); setOpen(null); }}>
      <svg width="22" height="22" viewBox="0 0 24 24" aria-hidden="true" fill="none" stroke="currentColor" strokeWidth="1.7">
        <path d={mobileOpen ? "m6 6 12 12M18 6 6 18" : "M3 7h18M3 12h18M3 17h18"}/>
      </svg>
    </button>
    <nav id="primary-navigation" className={s.nav} data-open={mobileOpen} aria-label="Main navigation">
      {menus.map(({label,links},i) => <div key={label} className={s.group}>
        <button data-nav-trigger type="button" aria-expanded={open===label} aria-controls={"nav-links-"+i}
          onClick={() => setOpen(open===label ? null : label)}>
          {label}<svg width="12" height="12" viewBox="0 0 12 12" aria-hidden="true"><path d="m2 4 4 4 4-4" fill="none" stroke="currentColor" strokeWidth="1.45"/></svg>
        </button>
        <ul id={"nav-links-"+i} hidden={open!==label} className={s.dropdown}>
          {links.map(([text,href]) => <li key={href}><Link href={href} onClick={closeMenus}>{text}</Link></li>)}
        </ul>
      </div>)}
    </nav>
    <Link className={s.cta} href="/#admissions" onClick={closeMenus}>Book a call</Link>
  </header>;
}
