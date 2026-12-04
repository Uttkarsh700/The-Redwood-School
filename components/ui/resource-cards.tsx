import Image from "next/image";
import Link from "next/link";
import { guides } from "@/lib/data/guides";
import s from "./closing.module.css";

export function ResourceCards() {
  return <section id="resources" className={s.resources} aria-labelledby="resources-title">
    <div className={s.sectionHead}>
      <div><p className={s.label}>The Redwood Perspective</p><h2 id="resources-title">Stay curious. Stay ahead.</h2></div>
      <Link className={s.textLink} href="/blog#guides">Explore resources <span aria-hidden="true">↗</span></Link>
    </div>
    <p className={s.lead}>Explore ideas, practical guides, and perspectives on technology, artificial intelligence, and the future of work.</p>
    <div className={s.cards}>
      {guides.map(guide => <Link className={s.card} key={guide.slug} href={"/blog/" + guide.slug}>
        <div className={s.photo}><Image src={"/assets/perspective/" + guide.image + ".webp"} alt={guide.alt} fill sizes="(max-width: 680px) 90vw, (max-width: 1440px) 29vw, 420px" /><span aria-hidden="true">↗</span></div>
        <p className={s.label}>{guide.category}</p><h3>{guide.title}</h3><p className={s.summary}>{guide.description}</p>
      </Link>)}
    </div>
  </section>;
}
