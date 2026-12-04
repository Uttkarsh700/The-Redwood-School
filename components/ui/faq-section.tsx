import Link from "next/link";
import faqs from "@/lib/data/faqs.json";
import s from "./closing.module.css";

const generalQuestions = faqs.filter(item => item.category === "General");

export function FAQAccordion({ question, answer }: { question: string; answer: string }) {
  return <details className={s.accordion}>
    <summary>{question}<span aria-hidden="true" /></summary>
    <div className={s.answer}>{answer.split("\n\n").map(paragraph => paragraph.startsWith("- ")
      ? <ul key={paragraph}>{paragraph.split("\n").map(line => <li key={line}>{line.slice(2)}</li>)}</ul>
      : <p key={paragraph}>{paragraph}</p>)}</div>
  </details>;
}

export function FAQSection() {
  return <section id="faq" className={s.faq} aria-labelledby="faq-title">
    <header><p className={s.label}>General questions</p><h2 id="faq-title">Good questions deserve clear answers.</h2>
      <p className={s.lead}>Get to know Redwood, who can study here, and what experience you need to get started.</p></header>
    <div>
      {generalQuestions.map(item => <FAQAccordion key={item.question} {...item} />)}
      <Link className={s.allQuestions} href="/resources/faq">Explore all FAQs <span aria-hidden="true">↗</span></Link>
    </div>
    <aside className={s.help}><div><h3>Still have questions?</h3><p>Every learning journey is different. We’re here to help you understand yours.</p></div>
      <a className={s.textLink} href="#admissions">Talk to us <span aria-hidden="true">↗</span></a></aside>
  </section>;
}
