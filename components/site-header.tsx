"use client";

import { AnimatePresence, motion, useIsPresent, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useEffect, useLayoutEffect, useRef, useState } from "react";
import { analyticsProgram } from "@/lib/data/analytics-program";
import { programs } from "@/lib/data/programs";
import { ProgramQuiz } from "./program-quiz";
import s from "./site-header.module.css";

type NavLink = { label: string; href: string; detail?: string; image?: string };
type Menu = { label: string; links?: NavLink[]; cards?: boolean };

const programPhotos: Record<string, string> = {
  "01": "/assets/programs/analytics-studio.webp",
  "02": "/assets/experience/code-review.jpg",
  "03": "/assets/programs/applied-engineering-studio.webp",
};

const siteMenus: Menu[] = [
  { label: "Programs" },
  {
    label: "About the school", cards: true,
    links: [
      { label: "How we teach", href: "/#experience", image: "/assets/story/review.webp" },
      { label: "Global network", href: "/#global-network", image: "/world-map.svg" },
    ],
  },
  {
    label: "Resources",
    links: [
      { label: "Market Intelligence", href: "/#market-heading" },
      { label: "Project showcase", href: "/#projects" },
      { label: "Program guides", href: "/blog/choose-your-data-and-ai-path" },
      { label: "FAQs", href: "/resources/faq" },
    ],
  },
];

const courseLinks = [
  ["Intro", "#overview"], ["Curriculum", "#curriculum"], ["Projects", "#projects"],
  ["How we teach", "#support"], ["Career support", "#career-support"],
  ["Tuition", "#tuition"], ["FAQs", "#program-faq"],
] as const;

function ProgramChoices({ close, startQuiz }: { close: () => void; startQuiz: () => void }) {
  return <>
    <div className={s.choices}>
      {(["For beginners", "For tech professionals"] as const).map(audience => (
        <section key={audience}>
          <h2>{audience}</h2>
          <ul className={s.links}>{programs.filter(program => program.audience === audience).map(program => (
            <li key={program.id}><Link href={program.href} onClick={close}>
              <img src={programPhotos[program.id]} alt="" />
              <span>{program.name}<small>{program.duration}</small></span>
            </Link></li>
          ))}</ul>
        </section>
      ))}
    </div>
    <Link className={s.panelFooter} href="/#programs" onClick={close}>Explore all programs <span aria-hidden="true">→</span></Link>
    <div className={s.quizPrompt}><span>Not sure where to start?</span><button type="button" onClick={startQuiz}>Take the quiz <span aria-hidden="true">→</span></button></div>
  </>;
}

function Dropdown({ menu, index, direction, pointer, close, startQuiz }: {
  menu: Menu; index: number; direction: number; pointer: number; close: () => void; startQuiz: () => void;
}) {
  const reduced = useReducedMotion();
  const present = useIsPresent();
  return (
    <motion.div className={s.flyout} data-programs={index === 0 || undefined} id="redwood-dropdown" role="region"
      aria-labelledby={"redwood-tab-" + index} inert={!present}
      initial={{ opacity: 0, y: reduced ? 0 : 6 }} animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: reduced ? 0 : 4 }} transition={{ duration: reduced ? 0 : .15 }}>
      <motion.span aria-hidden="true" className={s.pointer} initial={false} animate={{ left: pointer }}
        transition={{ duration: reduced ? 0 : .2 }} />
      <div className={s.surface}>
        <motion.div key={menu.label} initial={{ opacity: reduced ? 1 : .65, x: reduced ? 0 : direction * 36 }}
          animate={{ opacity: 1, x: 0 }} transition={{ duration: reduced ? 0 : .2, ease: "easeOut" }}>
          {index === 0 ? <ProgramChoices close={close} startQuiz={startQuiz} /> : <ul className={menu.cards ? s.cards : s.resourceLinks}>
            {menu.links?.map(link => <li key={link.href}>
              <Link href={link.href} onClick={close}>
                {link.image && <img src={link.image} alt="" />}
                <span>{link.label}{link.detail && <small>{link.detail}</small>}</span>
                {!menu.cards && <span aria-hidden="true" className={s.resourceArrow}>→</span>}
              </Link>
            </li>)}
          </ul>}
        </motion.div>
      </div>
    </motion.div>
  );
}

function Navigation({ pathname }: { pathname: string }) {
  const isProgram = programs.some(program => program.href === pathname);
  const menus = isProgram ? siteMenus.slice(0, 1) : siteMenus;
  const [quizOpen, setQuizOpen] = useState(false);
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
  return (<>
    <header ref={header} className={s.header} data-course={isProgram || undefined} data-blog={pathname === "/blog" || undefined}
      onBlur={event => { if (event.relatedTarget && !event.currentTarget.contains(event.relatedTarget)) closeMenus(); }}>
      {isProgram ? <span className="brand">{logo}</span> :
        <Link className="brand" href="/" aria-label="The Redwood School home" onClick={closeMenus}>{logo}</Link>}
      {!isProgram && <button ref={mobileToggle} className={s.toggle} type="button" aria-expanded={mobileOpen}
        aria-controls="primary-navigation" aria-label={mobileOpen ? "Close navigation" : "Open navigation"}
        onClick={() => { setMobileOpen(!mobileOpen); setOpen(null); }}>
        <svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.7" aria-hidden="true">
          <path d={mobileOpen ? "m6 6 12 12M18 6 6 18" : "M3 7h18M3 12h18M3 17h18"} />
        </svg>
      </button>}
      <nav ref={nav} id="primary-navigation" aria-label="Main navigation"
        className={s.nav} data-open={mobileOpen}
        onPointerLeave={event => {
          if (event.pointerType === "mouse" && !matchMedia("(max-width: 860px)").matches && !nav.current?.contains(document.activeElement)) setOpen(null);
        }}>
        {menus.map((menu, index) => <button key={menu.label} id={"redwood-tab-" + index}
          ref={element => { triggers.current[index] = element; }} className={s.tab} type="button"
          aria-expanded={open === index} aria-controls={open === index ? "redwood-dropdown" : undefined}
          onPointerEnter={event => { if (event.pointerType === "mouse" && !matchMedia("(max-width: 860px)").matches) select(index); }}
          onClick={event => {
            if (open === index && (matchMedia("(max-width: 860px), (hover: none)").matches || event.detail === 0)) setOpen(null);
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
          {open !== null && <Dropdown index={open} menu={menus[open]} direction={direction} pointer={pointer} close={closeMenus}
            startQuiz={() => { closeMenus(); setQuizOpen(true); }} />}
        </AnimatePresence>
        {!isProgram && <Link href="/blog" className={s.direct}
          aria-current={pathname === "/blog" ? "page" : undefined} onClick={closeMenus}
          onFocus={() => setOpen(null)} onPointerEnter={event => { if (event.pointerType === "mouse") setOpen(null); }}>
          Blog
        </Link>}
      </nav>
      {isProgram && <nav className={s.courseLinks} aria-label="Program sections" onFocus={() => setOpen(null)}>
        {courseLinks.map(([label, target]) => <a key={target}
          href={target === "#projects" && pathname === analyticsProgram.href ? "#project" : target}
          onClick={closeMenus}>{label}</a>)}
      </nav>}
      <Link href={isProgram ? "#admissions" : "/#admissions"} className={s.cta} onFocus={closeMenus} onClick={closeMenus}>Book a call</Link>
    </header>
    {quizOpen && <ProgramQuiz onClose={() => {
      setQuizOpen(false);
      const toggle = mobileToggle.current;
      (toggle?.getClientRects().length ? toggle : triggers.current[0])?.focus();
    }} />}
    </>
  );
}

export function SiteHeader() {
  const pathname = usePathname();
  return <Navigation key={pathname} pathname={pathname} />;
}
