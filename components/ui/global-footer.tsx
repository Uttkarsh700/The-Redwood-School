import Link from "next/link";
import { programs } from "@/lib/data/programs";
import { CopyrightYear } from "./cookie-settings";
import { FooterContact } from "./footer-contact";
import s from "./closing.module.css";

const groups = [
  { title: "Programs", items: programs.map(program => [program.name, program.href]) },
  { title: "About the school", items: [["Our Story", "/#our-story"], ["Learning Experience", "/#experience"], ["Career Support", "/#career-support"], ["Projects", "/#projects"]] },
  { title: "Resources", items: [["Blog", "/blog"], ["Market Intelligence", "/#market-heading"], ["Career Guides", "/blog#guides"], ["FAQs", "/resources/faq"], ["Contact", "/#admissions"]] },
];
export function GlobalFooter() {
  return <footer className={s.footer}>
    <div className={s.footerTop}>
      <div><Link className={"brand " + s.brand} href="/" aria-label="The Redwood School home"><img src="/assets/redwood.svg" alt="" width="340" height="75" /></Link>
        <p>Professional learning, designed around practical work and meaningful career development.</p>
        <FooterContact /></div>
      {groups.map(group => <nav key={group.title} aria-label={"Footer " + group.title}>
        <h2>{group.title}</h2>{group.items.map(([name, href]) => <a key={href} href={href}>{name}</a>)}
      </nav>)}
    </div>
    <div className={s.legal}><small>© <CopyrightYear initial={new Date().getUTCFullYear()} /> The Redwood School. All rights reserved.</small>
      <div><Link href="/policies#terms-of-service">Terms of Service</Link><Link href="/policies#privacy-policy">Privacy Policy</Link>
        <Link href="/policies#terms-of-service">Enrollment Terms</Link><Link href="/policies#refund-policy">Refund Policy</Link><Link href="/policies#cookie-settings">Cookie settings</Link></div></div>
  </footer>;
}
