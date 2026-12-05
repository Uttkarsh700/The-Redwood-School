"use client";

import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { analyticsProgram } from "@/lib/data/analytics-program";
import { programs } from "@/lib/data/programs";
import s from "./site-header.module.css";

type NavLink = { label: string; href: string; detail?: string; image?: string };
type Menu = { label: string; links: NavLink[]; footer?: NavLink; cards?: boolean };

const programPhotos: Record<string, string> = {
  "01": "/assets/programs/analytics-studio.webp",
  "02": "/assets/experience/code-review.jpg",
  "03": "/assets/programs/applied-engineering-studio.webp",
};

const siteMenus: Menu[] = [
  {
    label: "Programs",
    links: programs.map(program => ({
      label: program.name, href: program.href, detail: program.duration + " · " + program.audience,
      image: programPhotos[program.id],
    })),
    footer: { label: "Explore all programs", href: "/#programs" },
  },
  {
    label: "Inside Redwood", cards: true,
    links: [
      { label: "The Redwood Experience", href: "/#experience", image: "/assets/story/review.webp" },
      { label: "Global network", href: "/#global-network", image: "/world-map.svg" },
    ],
  },
  {
    label: "Resources",
    links: [
      { label: "Market Intelligence", href: "/#market-heading" },
      { label: "Project showcase", href: "/#projects" },
      { label: "Program guides", href: "/blog/choose-your-data-and-ai-path" },
      { label: "Frequently Asked Questions", href: "/resources/faq" },
    ],
  },
];

function courseMenus(pathname: string): Menu[] {
  return [
    { label: "Program", links: [
      { label: "Overview", href: "#overview" },
      { label: "Curriculum", href: "#curriculum" },
      { label: "Projects", href: pathname === analyticsProgram.href ? "#project" : "#projects" },
    ] },
    { label: "Learning & support", links: [
      { label: "Learning experience", href: "#support" },
      { label: "Career support", href: "#career-support" },
    ] },
    { label: "Tuition & FAQ", links: [
      { label: "Tuition", href: "#tuition" },
      { label: "Program FAQ", href: "#program-faq" },
    ] },
  ];
}

function Dropdown({ menu, index, direction, pointer, close }: {
  menu: Menu; index: number; direction: number; pointer: number; close: () => void;
}) {
  const reduced = useReducedMotion();
  const present = useIsPresent();
  return (
    <motion.div className={s.flyout} id="redwood-dropdown" role="region"
      aria-labelledby={"redwood-tab-" + index} inert={!present}
      initial={{ opacity: 0, y: reduced ? 0 : 6 }} animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reduced ? 0 : 4 }} transition={{ duration: reduced ? 0 : .15 }}>
      <motion.span aria-hidden="true" className={s.pointer} initial={false} animate={{ left: pointer }}
        transition={{ duration: reduced ? 0 : .2 }} />
      <div className={s.surface}>
        <motion.div key={menu.label} initial={{ opacity: reduced ? 1 : .65, x: reduced ? 0 : direction * 36 }}
          animate={{ opacity: 1, x: 0 }} transition={{ duration: reduced ? 0 : .2, ease: "easeOut" }}>
          <ul className={menu.cards ? s.cards : s.links}>
            {menu.links.map(link => <li key={link.href}>
              <Link href={link.href} onClick={close}>
                {link.image && <img src={link.image} alt="" />}
                <span>{link.label}{link.detail && <small>{link.detail}</small>}</span>
              </Link>
            </li>)}
          </ul>
          {menu.footer && <Link href={menu.footer.href} className={s.panelFooter} onClick={close}>
            {menu.footer.label}<span aria-hidden="true">→</span>
          </Link>}
        </motion.div>
      </div>
    </motion.div>
  );
}

function Navigation({ pathname }: { pathname: string }) {
  const isProgram = programs.some(program => program.href === pathname);
  const menus = isProgram ? courseMenus(pathname) : siteMenus;
  const header = useRef<HTMLElement>(null);
  const nav = useRef<HTMLElement>(null);
  const mobileToggle = useRef<HTMLButtonElement>(null);
  const triggers = useRef<(HTMLButtonElement | null)[]>([]);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [open, setOpen] = useState<number | null>(null);
  const [direction, setDirection] = useState(0);
  const [pointer, setPointer] = useState(0);
  const focusPanel = useRef(false);

  function closeMenus() {
    focusPanel.current = false;
    setOpen(null);
    setMobileOpen(false);
  }

  function select(index: number) {
    if (open !== index) setDirection(open === null ? 0 : Math.sign(index - open));
    setOpen(index);
  }

  useLayoutEffect(() => {
    if (open === null) return;
    const trigger = triggers.current[open];
    const container = nav.current;
    if (!trigger || !container) return;
    function measure() {
      const box = trigger!.getBoundingClientRect();
      setPointer(box.left + box.width / 2 - container!.getBoundingClientRect().left);
    }
    measure();
    const observer = new ResizeObserver(measure);
    observer.observe(container);
    observer.observe(trigger);
    if (focusPanel.current) {
      container.querySelector<HTMLAnchorElement>("#redwood-dropdown a")?.focus();
      focusPanel.current = false;
    }
    return () => observer.disconnect();
  }, [open]);

  useEffect(() => {
    function outside(event: PointerEvent) {
      if (!header.current?.contains(event.target as Node)) closeMenus();
    }
    const narrow = matchMedia("(max-width: 860px)");
    document.addEventListener("pointerdown", outside);
    narrow.addEventListener("change", closeMenus);
    window.addEventListener("popstate", closeMenus);
    return () => {
      document.removeEventListener("pointerdown", outside);
      narrow.removeEventListener("change", closeMenus);
      window.removeEventListener("popstate", closeMenus);
    };
  }, []);

  useEffect(() => {
    if (open === null && !mobileOpen) return;
    function escape(event: KeyboardEvent) {
      if (event.key !== "Escape") return;
      if (open !== null) {
        if (header.current?.contains(document.activeElement)) triggers.current[open]?.focus();
        setOpen(null);
      } else {
        closeMenus();
        mobileToggle.current?.focus();
      }
    }
    document.addEventListener("keydown", escape);
    return () => document.removeEventListener("keydown", escape);
  }, [open, mobileOpen]);

  const logo = <img src="/assets/redwood.svg" alt={isProgram ? "The Redwood School" : ""} width="340" height="75" />;
  return (
    <header ref={header} className={s.header} data-course={isProgram || undefined}
      onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMenus(); }}>
      {isProgram ? <span className="brand">{logo}</span> :
        <Link className="brand" href="/" aria-label="The Redwood School home" onClick={closeMenus}>{logo}</Link>}
      <button ref={mobileToggle} className={s.toggle} type="button" aria-expanded={mobileOpen}
        aria-controls="primary-navigation" aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
        onClick={() => { setMobileOpen(!mobileOpen); setOpen(null); }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d={mobileOpen ? "m6 6 12 12M18 6 6 18" : "M3 7h18M3 12h18M3 17h18"} />
        </svg>
      </button>
      <nav ref={nav} id="primary-navigation" aria-label={isProgram ? "Program sections" : "Main navigation"}
        className={s.nav} data-open={mobileOpen}
        onPointerLeave={event => {
          if (!mobileOpen && event.pointerType === "mouse" && !nav.current?.querySelector("#redwood-dropdown :focus")) setOpen(null);
        }}>
        {menus.map((menu, index) => <button key={menu.label} id={"redwood-tab-" + index}
          ref={element => { triggers.current[index] = element; }} className={s.tab} type="button"
          aria-expanded={open === index} aria-controls={open === index ? "redwood-dropdown" : undefined}
          onPointerEnter={event => { if (!mobileOpen && event.pointerType === "mouse") select(index); }}
          onClick={event => {
            if (open === index && (mobileOpen || event.detail === 0)) setOpen(null);
            else select(index);
          }}
          onKeyDown={event => {
            if (event.key === "ArrowLeft" || event.key === "ArrowRight") {
              event.preventDefault();
              const next = (index + (event.key === "ArrowRight" ? 1 : -1) + menus.length) % menus.length;
              triggers.current[next]?.focus();
              select(next);
              return;
            }
            if (event.key !== "ArrowDown") return;
            event.preventDefault();
            if (open === index) nav.current?.querySelector<HTMLAnchorElement>("#redwood-dropdown a")?.focus();
            else { focusPanel.current = true; select(index); }
          }}>
          {menu.label}<svg width="14" height="14" viewBox="0 0 16 16" fill="none" aria-hidden="true">
            <path d="m4 6 4 4 4-4" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
          </svg>
        </button>)}
        <AnimatePresence>
          {open !== null && <Dropdown index={open} menu={menus[open]} direction={direction} pointer={pointer} close={closeMenus} />}
        </AnimatePresence>
        <Link href={isProgram ? "/#programs" : "/blog"} className={s.direct}
          aria-current={pathname === "/blog" ? "page" : undefined} onClick={closeMenus}
          onFocus={() => setOpen(null)} onPointerEnter={event => { if (event.pointerType === "mouse") setOpen(null); }}>
          {isProgram ? "← Back to programs" : "Blog"}
        </Link>
      </nav>
      <Link href={isProgram ? "#admissions" : "/#admissions"} className={s.cta} onFocus={closeMenus} onClick={closeMenus}>Book a call</Link>
    </header>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  return <Navigation key={pathname} pathname={pathname} />;
}
