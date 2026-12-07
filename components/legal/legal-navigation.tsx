"use client";

import { createContext, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import type { LegalHeading } from "@/lib/data/legal";
import s from "./legal.module.css";

export function LegalDrawer({ children }: { children: ReactNode }) {
  const drawer = useRef<HTMLDialogElement>(null);
  return <>
    <button className={s.drawerTrigger} type="button" aria-haspopup="dialog" onClick={() => drawer.current?.showModal()}>
      <svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" aria-hidden="true"><path d="M1 4h14M1 8h14M1 12h14"/></svg>
      Legal documents
    </button>
    <dialog ref={drawer} className={s.drawer} aria-label="Redwood Legal Center"
      onClick={e => { if (e.target instanceof Element && e.target.closest("a")) drawer.current?.close(); }}>
      <form method="dialog"><button aria-label="Close legal navigation">Close ×</button></form>
      {children}
    </dialog>
  </>;
}

const ActiveHeading = createContext("privacy-policy");

export function LegalNavigationState({ headings, children }: { headings: LegalHeading[]; children: ReactNode }) {
  const [active, setActive] = useState(headings[0].id);

  useEffect(() => {
    const targets = headings.map(h => document.getElementById(h.id)).filter((el): el is HTMLElement => el !== null);
    let frame = 0;
    function sync() {
      frame = 0;
      if (!targets.length) return;
      if (window.scrollY + window.innerHeight >= document.documentElement.scrollHeight - 2) {
        setActive(targets[targets.length - 1].id);
        return;
      }
      let id = targets[0].id;
      for (const el of targets) {
        if (el.getBoundingClientRect().top > 32) break;
        id = el.id;
      }
      setActive(id);
    }
    function schedule() {
      if (!frame) frame = requestAnimationFrame(sync);
    }
    const observer = new IntersectionObserver(schedule, { rootMargin: "-30px 0px 0px 0px" });
    targets.forEach(el => observer.observe(el));
    window.addEventListener("scroll", schedule, { passive: true });
    sync();
    return () => {
      observer.disconnect();
      window.removeEventListener("scroll", schedule);
      cancelAnimationFrame(frame);
    };
  }, [headings]);

  return <ActiveHeading.Provider value={active}>{children}</ActiveHeading.Provider>;
}

export function DocumentAnchor({ id, label }: { id: string; label: string }) {
  const current = useContext(ActiveHeading).split("--")[0];
  return <a className={s.sideLink} href={"#" + id} aria-current={current === id ? "location" : undefined}>{label}</a>;
}

export function TableOfContents({ headings }: { headings: LegalHeading[] }) {
  const active = useContext(ActiveHeading);
  const documentId = active.split("--")[0];
  const rail = useRef<HTMLElement>(null);
  useEffect(() => {
    const nav = rail.current;
    const link = nav?.querySelector<HTMLAnchorElement>('a[aria-current="location"]');
    if (!nav || !link || !nav.clientHeight) return;
    const item = link.getBoundingClientRect();
    const box = nav.getBoundingClientRect();
    if (item.top < box.top) nav.scrollTop += item.top - box.top;
    else if (item.bottom > box.bottom) nav.scrollTop += item.bottom - box.bottom;
  }, [active]);

  const links = <ol>{headings.filter(heading => heading.id === documentId || heading.id.startsWith(documentId + "--")).map(heading => <li key={heading.id} data-nested={heading.nested || undefined}>
    <a href={"#" + heading.id} aria-current={active === heading.id ? "location" : undefined}>{heading.title}</a>
  </li>)}</ol>;

  return <>
    <aside className={s.right}><div className={s.tocBox}><h2>On this page</h2>
      <nav ref={rail} aria-label="On this page" className={s.toc}>{links}</nav>
    </div></aside>
    <details className={s.mobileToc} onClick={e => {
      if (e.target instanceof Element && e.target.closest("a")) e.currentTarget.open = false;
    }}><summary>On this page</summary><nav className={s.toc} aria-label="On this page">{links}</nav></details>
  </>;
}
