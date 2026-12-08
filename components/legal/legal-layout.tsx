import Link from "next/link";
import type { ReactNode } from "react";
import { legalGroups, type LegalHeading } from "@/lib/data/legal";
import { FooterContact } from "@/components/ui/footer-contact";
import { LegalDrawer, LegalNavigationState, DocumentAnchor, TableOfContents } from "./legal-navigation";
import s from "./legal.module.css";

export function LegalSidebar() {
  return <nav aria-label="Legal documents" className={s.directory}>
    <a href="#legal-document" className={s.centerName}>Redwood Legal Center</a>
    {legalGroups.map(group => <div key={group.title} className={s.group}>
      <p>{group.title}</p>
      <ul>{group.entries.map(item => <li key={item.id}>
        <DocumentAnchor id={item.id} label={item.label} />
      </li>)}</ul>
    </div>)}
  </nav>;
}

export function LegalCallout({ title, children }: { title: string; children: ReactNode }) {
  return <aside className={s.callout} aria-label={title}>
    <svg viewBox="0 0 20 20" width="18" height="18" aria-hidden="true"><circle cx="10" cy="10" r="9" fill="currentColor"/><path d="M10 9v5m0-8v.2" stroke="white" strokeWidth="2" strokeLinecap="round"/></svg>
    <div><strong>{title}</strong>{children}</div>
  </aside>;
}

type DocumentLink = { title: string; href: string };
type Pagination = { previous?: DocumentLink; next?: DocumentLink };

export function LegalPagination({ previous, next }: Pagination) {
  return <nav className={s.pagination} aria-label="Document navigation">
    {previous && <a href={previous.href}><small>Previous</small><span>← {previous.title}</span></a>}
    {next && <a href={next.href} className={s.next}><small>Next</small><span>{next.title} →</span></a>}
  </nav>;
}

export function LegalLayout({ headings, children }: {
  headings: LegalHeading[]; children: ReactNode;
}) {
  return <LegalNavigationState headings={headings}><div className={s.layout}>
    <a className={s.skip} href="#legal-document">Skip to document</a>
    <aside className={s.left}><div className={s.sticky}><LegalSidebar /></div></aside>
    <div className={s.mobileBar}><LegalDrawer><LegalSidebar /></LegalDrawer></div>
    <main id="legal-document" tabIndex={-1} className={s.document}>
      <Link className={`brand ${s.brand}`} href="/" aria-label="The Redwood School home">
        <img src="/assets/redwood.svg" width="340" height="75" alt="" />
      </Link>
      {children}
      <footer className={s.footer}>
        <p>© The Redwood School. All rights reserved.</p>
        <nav aria-label="Legal footer">
          {legalGroups[0].entries.map(item => <a key={item.id} href={"#" + item.id}>{item.label}</a>)}
        </nav>
        <FooterContact />
      </footer>
    </main>
    <TableOfContents headings={headings} />
  </div></LegalNavigationState>;
}
