import { AdmissionsCTA } from "@/components/ui/admissions-cta";
import { FAQAccordion } from "@/components/ui/faq-section";
import faqs from "@/lib/data/faqs.json";
import s from "./page.module.css";

export const metadata = {
  title: "Frequently Asked Questions | The Redwood School",
  description: "Find answers about Redwood programs, live classes, career support, tuition, admissions, and technical requirements.",
};

const topics = [
  ["General", "About Redwood"],
  ["Learning", "Programs and learning"],
  ["Career Support", "Career support"],
  ["Admissions", "Tuition and admissions"],
  ["Technical", "Technical requirements"],
];

export default function FAQPage() {
  return <main>
    <div className={s.backdrop}>
      <div className={s.content}>
        <header className={s.intro}>
          <p className={s.label}>Resources / FAQ</p>
          <h1>Get answers to<br />your questions.</h1>
          <p>Choosing a program is a big decision. Explore what you’ll learn, how classes work, and what to expect before you enroll.</p>
        </header>
        <section className={s.topics} aria-label="Frequently asked questions by topic">
          {topics.map(([category, label]) => <details className={s.topic} key={category}>
            <summary>{label}<span aria-hidden="true" /></summary>
            <div className={s.questions}>{faqs.filter(item => item.category === category).map(item =>
              <FAQAccordion key={item.question} {...item} />)}</div>
          </details>)}
        </section>
      </div>
    </div>
    <AdmissionsCTA />
  </main>;
}
